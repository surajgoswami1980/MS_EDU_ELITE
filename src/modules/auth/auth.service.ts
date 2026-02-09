import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { randomInt } from 'crypto';
import { UserORM } from './entities/user.entity'
import { RefreshToken } from './entities/refresh-token.entity';
import { ChangeDetector } from './entities/change-detector.entity';
import { Inject } from '@nestjs/common';
import Redis from 'ioredis';
import { REDIS_CLIENT } from 'src/common/providers/redis.provider';
import { classify } from 'src/common/helpers/identifier.helper';
import * as bcrypt from 'bcryptjs';
import { AppSettings } from './entities/app_settings.entity';
import { FeatureFlag } from './entities/feature_flags.entity';
import { MenuItem } from './entities/menu_items.entity';
import { ApplicationDetails } from './entities/application_details.entity'
import { VersionControl } from '../../common/guards/version.entity';
import { Cities } from './entities/cities.entity';
import { States } from './entities/states.entity';


@Injectable()
export class AuthService {
  private readonly otpTTL: number;
  private readonly redisOtpKey: string;
  private readonly now: number;

  constructor(
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    @InjectRepository(UserORM)
    private readonly userModel: Repository<UserORM>,
    @InjectRepository(ChangeDetector)
    private readonly ChangeDetectorModel: Repository<ChangeDetector>,
    @InjectRepository(VersionControl)
    private readonly versionControlModel: Repository<VersionControl>,
    @InjectRepository(AppSettings)
    private readonly appSettingsRepo: Repository<AppSettings>,

    @InjectRepository(FeatureFlag)
    private readonly featureFlagRepo: Repository<FeatureFlag>,

    @InjectRepository(MenuItem)
    private readonly menuItemRepo: Repository<MenuItem>,
    @InjectRepository(ApplicationDetails)
    private readonly applicationDetailsModel: Repository<ApplicationDetails>,
    @InjectRepository(Cities)
    private readonly cityModel: Repository<Cities>,
    @InjectRepository(States)
    private readonly stateModel: Repository<States>,
    @InjectRepository(RefreshToken)
    private readonly rtRepo: Repository<RefreshToken>,
    @Inject(REDIS_CLIENT)
    private readonly redis: Redis,
    
  ) {
    this.otpTTL = +this.config.get<number>('OTP_TTL', 3600);
    this.redisOtpKey = 'redisOtpKey';
    this.now = Math.floor(Date.now() / 1000);
  }

  /***----------- SIGNUP FORM --------------------***/

  async signup_form(){
    const data =  await this.applicationDetailsModel.findOne({
      select:['id','app_id','form_json'],
      where:[{app_id:APP_ID}]
    });
    if(data){
      return {data:data,resKey:"USER.SIGNUP_FORM"};
    }else{
      return {data:[],resKey:"NOT_FOUND"};
    }
  }

  /** ------------------ SIGNUP ------------------ */
  async signup(dto:any) {
    
    const existing = await this.userModel.findOne({
      where: [{ email: dto.email }, { mobile: dto.mobile }],
    });
    if (existing){
      return {data:[],resKey:'USER.ALREADY_REGISTERED'};
    } 
    
    // console.log('CreateUserDto',dto);
    const hashed = await bcrypt.hash(dto.password, 10);
    const payload = { 
      ...dto, 
      password: hashed,
      created_by:0,
      user_type:1,
      created_at:this.now,
      updated_at:this.now,
    };
    const user = await this.userModel.save(payload);
    let token = this.generateTokens(user);
    // console.log(token);
    return {data:{'token':token},resKey:'USER.CREATED'};
  }

  /** ------------------ LOGIN ------------------ */
  async login_251025(dto:any) {
    const user = await this.findByIdentifier(dto.mobile);
    let is_verified = false;
    if (!user) return {
      data:[],resKey:'USER.NOT_FOUND'
    };
    if (dto.isOtpLogin === 0) {
      if (!dto.password) return {data:[],resKey:'AUTH.PASSWORD_REQUIRED'};
      const ok = await bcrypt.compare(dto.password, user.password);
      if (!ok) {
        return {data:[],resKey:'AUTH.INVALID_PASSWORD'};
      }else{
        is_verified = true;
      }
    }else{
      // OTP login
      if (!dto.otp){
        return this.sendOtp(dto.mobile);
      }else{
        let otp_verified =  this.verifyOtp(dto.mobile, dto.otp);
        if (!otp_verified) {
          return {data:[],resKey:'AUTH.INVALID_OTP'};
        }else{
          is_verified = true;
        }
      } 
    }
    if(is_verified){
      let token =  this.generateTokens(user);
      const merged = {...user,...token};
      return {data:merged,resKey:'AUTH.LOGIN_SUCCESSFULL'};
    } 
  }
  async login(dto:any) {
    const user = await this.findByIdentifier(dto.mobile);
    let is_verified = false;
    if (!user) return {
      data:[],resKey:'USER.NOT_FOUND'
    };
    if (dto.mobile_password_login === 1 || dto.email_password_login === 1) {
      if (!dto.password) return {data:[],resKey:'AUTH.PASSWORD_REQUIRED'};
      const ok = await bcrypt.compare(dto.password, user.password);
      if (!ok) {
        return {data:[],resKey:'AUTH.INVALID_PASSWORD'};
      }else{
        is_verified = true;
      }
    }else if (dto.mobile_otp_login === 1 || dto.email_otp_login === 1) {
      // OTP login
      if (!dto.otp){
        return this.sendOtp(dto.mobile);
      }else{
        let otp_verified =  this.verifyOtp(dto.mobile, dto.otp);
        if (!otp_verified) {
          return {data:[],resKey:'AUTH.INVALID_OTP'};
        }else{
          is_verified = true;
        }
      } 
    }
    if(is_verified){
      let token =  this.generateTokens(user);
      const merged = {...user,...token};
      return {data:merged,resKey:'AUTH.LOGIN_SUCCESSFULL'};
    } 
  }

  /** ------------------ SEND OTP ------------------ */
  async sendOtp(rawIdentifier: string) {
    // const { type, value } = classify(rawIdentifier);
    const user = await this.findByIdentifier(rawIdentifier);
    if (!user) return {data:[],resKey:'USER.NOT_FOUND'};
    const otp = await this.generateOtp(rawIdentifier);
    return {data:[{otp:otp}],resKey:'AUTH.OTP_SENT'};
  }

  /** ------------------ VERIFY OTP ------------------ */
   private async verifyOtp(rawIdentifier: string, otp: string) {
    const key = `${this.redisOtpKey}:${rawIdentifier}`;
    const stored = await this.redis.get(key);
    console.log('stored',stored);
    if (!stored || stored !== otp){
      return false;
    }else{
      await this.redis.del(key);
      return true;
    }

  }

   async verifyOtpOnly(req: any) {
    const key = `${this.redisOtpKey}:${req.mobile}`;
    const stored = await this.redis.get(key);
    console.log('stored',stored);
    if (!stored || stored !== req.otp){
      return {data:[],resKey:'AUTH.INVALID_OTP'};
    }else{
      await this.redis.del(key);
      return {data:[],resKey:'AUTH.VERIFIED'};
    }

  }

  /** --------------------- changeDetector ------------------------- */

  async changeDetector(){
    // console.log('changes');
    // return {data:[],resKey:'AUTH.CACHING_FOUND'};
    // return false?;
    let changes =  await this.ChangeDetectorModel.findOne({where:{app_id:APP_ID }});
    let versions =  await this.versionControlModel.findOne({ where:{app_id:Number(APP_ID),status:1,platform:1}});
    // console.log('changes',versions);
    const merged = { ...changes, ...versions };
        if (merged){
          return {data:merged,resKey:'AUTH.CACHING_FOUND'};
        }else{
          return {data:[],resKey:'AUTH.CACHING_NOT_FOUND'};
        }

  }

  /** --------------------- changeDetector ------------------------- */
  async appSetting() {
    console.log('Fetching app settings for app_id:', APP_ID);

    // 1️⃣ Get App Settings
    const appSettings = await this.appSettingsRepo.findOne({
      where: { app_id: APP_ID, status: 1 },
    });

    if (!appSettings) {
      return { data: null, resKey: 'AUTH.APP_SETTING_NOT_FOUND' };
    }

    // 3️⃣ Get Menu Items (bottom + sidebar)
    const menuItems = await this.menuItemRepo.find({
      where: { app_id: APP_ID, status: 1 },
      order: { position: 'ASC' },
    });

    // Split menus by type
    const bottomMenu = menuItems.filter((m) => m.type === 'bottom');
    const sidebarMenu = menuItems.filter((m) => m.type === 'sidebar');

      const featureFlags = await this.featureFlagRepo.createQueryBuilder('ff')
      .leftJoin(
        'feature_flag_relations',
        'ffr',
        'ff.id = ffr.feature_id AND ffr.app_id = :appId',
        { appId: APP_ID } // apply app_id condition in JOIN to preserve LEFT JOIN
      )
      .select([
        'ff.id AS id',
        'ff.key_name AS key_name',
        'ff.description AS description',
        `CASE WHEN ff.status = 0 THEN 0 WHEN ffr.id IS NOT NULL AND ffr.is_enable = 1 THEN 1 ELSE 0 END AS is_enable`
      ])
      // .where('ff.status = :status', { status: 1 })
      .getRawMany();

    // 4️⃣ Prepare response
    const data = {
      appSettings: {
        app_name: appSettings.app_name,
        logo_url: appSettings.logo_url,
        color_primary: appSettings.primary_color,
        color_toolbar: appSettings.secondary_color,
        color_statusbar: appSettings.secondary_color,
        splash_enabled: appSettings.splash_enabled,
        splash_type: appSettings.splash_type,
        splash_image_url: appSettings.splash_image_url,
        splash_duration: appSettings.splash_duration,
        version: appSettings.version,
      },
      featureFlags: Object.fromEntries(featureFlags.map(item => [item.key_name, item.is_enable])),
      menus: {
        bottom: bottomMenu.map((m) => ({
          label: m.label,
          thumbnail: m.icon,
          route: m.route,
          position: m.position,
        })),
        sidebar: sidebarMenu.map((m) => ({
          label: m.label,
          thumbnail: m.icon,
          route: m.route,
          position: m.position,
        })),
      },
    };

    return { data, resKey: 'AUTH.APP_SETTING_FOUND' };
  }

  /** ------------------ REFRESH TOKEN ------------------ */
  async refresh(userId: number) {
    const user = await this.userModel.findOne({ where: { id: userId } });
    if (!user) throw { message: 'User not found', errorCode: 'USER_NOT_FOUND', statusCode: 404 };

    return this.generateTokens(user);
  }



  /** ------------------ LOGOUT ------------------ */
  async logout(userId: number, refreshTokenId: string) {
    await this.rtRepo.delete({ id: refreshTokenId });
  }

  async checkUser_251025(req:any) {
    const user = await this.findByIdentifier(req.mobile);
    let otp:any = null;
    let nextmsg:any = null;
    if(req.isOtpLogin === 1){
          otp = await this.generateOtp(req.mobile);
          nextmsg = "Verify OTP to OTP login.";
    }else{
      if(!user && req.isOtpLogin === 0){
        otp = await this.generateOtp(req.mobile);
        nextmsg = "Verify OTP to OTP login.";
      }else if(user && req.isOtpLogin === 0){
        otp = await this.generateOtp(req.mobile);
        nextmsg = "Verify OTP and proceed to password login.";
      }else{
        nextmsg = "Proceed to password login.";
      }
    }
    if (user) {
      return { data: { exists: true, otp :otp,whatnext: nextmsg }, resKey: 'USER.ALREADY_REGISTERED' };
    } else {
      return { data: { exists: false, otp :otp,whatnext: nextmsg }, resKey: 'USER.NOT_FOUND' };
    } 
  }
  async checkUser(req:any) {
    const user = await this.findByIdentifier(req.mobile);
    let otp:any = null;
    let nextmsg:any = null;
    
    if(req.mobile_otp_login === 1){
          otp = await this.generateOtp(req.mobile);
          nextmsg = "Verify Mobile OTP to login.";
    }else if(req.email_otp_login === 1){
        otp = await this.generateOtp(req.mobile);
        nextmsg = "Verify Email OTP to login.";
    }else if(req.email_password_login === 1){
        if(!user){
            otp = await this.generateOtp(req.mobile);
            nextmsg = "User not found. Verify OTP to register and proceed to email password login.";
        }else{
          nextmsg = "Proceed to email password login.";
        }
    }else if(req.mobile_password_login === 1){
      if(!user){
            otp = await this.generateOtp(req.mobile);
            nextmsg = "User not found. Verify OTP to register and proceed to mobile password login.";
        }else{
          nextmsg = "Proceed to mobile password login.";
        }
    }
    if (user) {
      return { data: { exists: true, otp :otp,whatnext: nextmsg }, resKey: 'USER.ALREADY_REGISTERED' };
    } else {
      return { data: { exists: false, otp :otp,whatnext: nextmsg }, resKey: 'USER.NOT_FOUND' };
    } 
  }

  async cities(state_id: any){
    const result = await this.cityModel.find({ where: { state_id: state_id, status: 1 } });
    if(result && result.length > 0){
      return { data: result, resKey: 'AUTH.CITIES_FOUND' };
    }else{
      return { data: [], resKey: 'NOT_FOUND' };
    }
  }

  async states(){
    const result = await this.stateModel.find({ where: { status: 1 } });
    if(result && result.length > 0){
      return { data: result, resKey: 'AUTH.STATES_FOUND' };
    }else{
      return { data: [], resKey: 'NOT_FOUND' };
    }
  }

  /** ------------------ HELPERS ------------------ */
  private async findByIdentifier(identifier: string) {
    const { type, value } = classify(identifier);
    if (type === 'email') return this.userModel.findOne({ where: { email: value } });
    return this.userModel.findOne({ where: { mobile: value } });
  }

  private async generateOtp(value: string) {
    const otp = randomInt(100_000, 999_999).toString();
    const key = `${this.redisOtpKey}:${value}`;
    await this.redis.set(key, otp, 'EX', this.otpTTL);
    // TODO: integrate sendSms/sendEmail
    return otp;
  }

  private generateTokens(user: UserORM) {
    const payload = { sub: user.id, email: user.email, mobile: user.mobile };
    const accessToken = this.jwtService.sign(payload, { expiresIn: '7d' });
    const refreshToken = this.jwtService.sign({ sub: user.id, type: 'refresh' }, { expiresIn: '7d' });

    return { accessToken, refreshToken };
  }

}
