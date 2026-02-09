import { Injectable,Inject } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { randomInt } from 'crypto';
import { UserORM } from './entities/user.entity';
import Redis from 'ioredis';
import { REDIS_CLIENT } from 'src/common/providers/redis.provider';


@Injectable()
export class UserService {
  private readonly otpTTL: number;
  private readonly redisOtpKey: string;

  constructor(
    @InjectRepository(UserORM)
    private readonly userModel: Repository<UserORM>,
    @Inject(REDIS_CLIENT)
    private readonly redis: Redis,
  ) {}

  /** ------------------ SIGNUP ------------------ */
  async myprofile() {
    const existing = await this.userModel.findOne({
      where: [{id: USER_ID}],
    });
    if (existing){
      return {data:[existing],resKey:'USER.PROFILE'};
    } 
  }
}


