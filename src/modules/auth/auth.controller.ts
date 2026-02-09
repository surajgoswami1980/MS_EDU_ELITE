import { Body, Controller, Post,Get, UseGuards, Req,Query, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginRequestDto, CheckUserDto , VerifyOtpDto, ForgotPasswordDto, CreateUserDto } from './dto/auth.dto';
import { AuthGuard } from '@nestjs/passport';
import { UserService } from './user.service';
import { ApiExcludeEndpoint } from '@nestjs/swagger';
import { ApiDocs } from 'src/common/decorators/swagger_auth.decorators';



@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService
  ) {}

  @ApiDocs('Detect changes in the backend', ['AUTH.CACHING_FOUND','AUTH.CACHING_NOT_FOUND'])
  @Get('change-detector')
  async change_detector(){
    return this.authService.changeDetector();
  }

  @ApiDocs('Get app settings', ['AUTH.APP_SETTING_FOUND', 'AUTH.APP_SETTING_NOT_FOUND'])
  @Get('app-setting')
  // @UseGuards(AuthGuard('jwt-refresh'))
  // @HttpCode(HttpStatus.OK)
  async appSetting() {
    return this.authService.appSetting();
  }


  @ApiDocs('Get signup form details', ['USER.SIGNUP_FORM', 'NOT_FOUND'])
  @Get('signup_form')
  async signup_form() {
    return this.authService.signup_form();
  }

  @ApiDocs('Get states', ['AUTH.STATES_FOUND', 'NOT_FOUND'])
  @Get('states')
  async states() {
    return this.authService.states();
  }

  @ApiDocs('Get list of cities by state_id', ['AUTH.CITIES_FOUND', 'NOT_FOUND'])
  @Get('cities')
  async cities(@Query('state_id') state_id: string) {
    console.log(state_id);
    return this.authService.cities(state_id);
  }

  @ApiDocs('Check if user exists', ['USER.NOT_FOUND', 'USER.ALREADY_REGISTERED'], CheckUserDto)
  @Post('check-user')
  async checkUser(@Body() dto: CheckUserDto) {
    return this.authService.checkUser(dto);
  }

  @ApiDocs('Create a new user', ['USER.ALREADY_REGISTERED', 'USER.CREATED'], CreateUserDto)
  @Post('signup')
  async signup(@Body() dto: CreateUserDto) {
    return this.authService.signup(dto);
  }


  @ApiDocs('Send OTP to user mobile number/ Email for password reset', ['USER.NOT_FOUND', 'AUTH.OTP_SENT'], ForgotPasswordDto)
  @Post('forgot-password')
  async forgotPassword(@Body() body: ForgotPasswordDto) {
    return this.authService.sendOtp(body.mobile);
  }


  @ApiDocs('Login with mobile number/ email and password/ OTP', ['USER.NOT_FOUND', 'AUTH.PASSWORD_REQUIRED','AUTH.INVALID_PASSWORD','AUTH.INVALID_OTP','AUTH.LOGIN_SUCCESSFULL'], LoginRequestDto)
  @Post('login')
  async login(@Body() dto: LoginRequestDto) {
    return this.authService.login(dto);
  }

  @ApiDocs('Verify OTP for login or password reset', ['AUTH.VERIFIED','AUTH.INVALID_OTP'], VerifyOtpDto)
  @Post('verify-otp')
  async verifyOtp(@Body() dto: VerifyOtpDto) {
    return this.authService.verifyOtpOnly(dto);
  }


  @ApiDocs('Get my profile details', ['USER.PROFILE'])
  @Get('my-profile')
  // @UseGuards(AuthGuard('jwt-refresh'))
  // @HttpCode(HttpStatus.OK)
  async myProfile() {
    return this.userService.myprofile();
  }



  @ApiExcludeEndpoint()
  @Post('refresh')
  @UseGuards(AuthGuard('jwt-refresh'))
  @HttpCode(HttpStatus.OK)
  async refresh(@Req() req: any) {
    return this.authService.refresh(req.user.userId);
  }



  @Post('logout')
  @UseGuards(AuthGuard('jwt-refresh'))
  @HttpCode(HttpStatus.NO_CONTENT)
  async logout(@Req() req: any) {
    await this.authService.logout(req.user.userId, req.user.refreshToken);
    return;
  }


  

}
