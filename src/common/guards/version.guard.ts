import {
  Injectable,
  Inject,
  CanActivate,
  ExecutionContext,
  HttpStatus,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Response } from 'express';
import { sendResponse } from '../helpers/response.helper';
import { VersionControl } from './version.entity';
import { Repository } from 'typeorm';
import { decrypt } from '../helpers/crypto.helper';
import { Redis } from "ioredis";
import { REDIS_CLIENT } from "src/common/providers/redis.provider"; 


@Injectable()
export class VersionGuard implements CanActivate {
  constructor(
    @InjectRepository(VersionControl)
    private readonly repo: Repository<VersionControl>,
    @Inject(REDIS_CLIENT)
    private readonly redis: Redis,
  ) {
    
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    if (req.method === 'GET' && req.url==='/health') return true;
    const res = context.switchToHttp().getResponse<Response>();
    
      if (typeof req.body === 'string') {
        try {
          req.body = decrypt(req.body);
        } catch {
          sendResponse(res, null, 'Malformed payload', HttpStatus.BAD_REQUEST);
          return false;
        }
      }

    
    /* 1️⃣  Grab headers */
    /* 0️⃣  Skip website (platform = 3) */
    const platformNum = Number(req.headers['platform'] ?? 0);
    const app_id   = Number(req.headers['app_id']);
    const platform = platformNum as 1 | 2;
    const version  = req.headers['version'] as string;
    // console.log('VersionGuard:', Number(version));

    /* 2️⃣  Missing / invalid → allow */

    /* 1½️⃣  Validate presence & format */
      const errors: string[] = [];
      if (!Number.isInteger(app_id) || app_id <= 0)
        errors.push('app_id must be a positive integer');
      if (![1, 2, 3].includes(platform))
        errors.push('platform must be 1, 2 or 3');
      if(Number(version)<=0){
        errors.push('version must be a greater than 0');
      }
      if (errors.length) {
        sendResponse(
          res,
          { errors },
          'Missing or invalid custom headers',
          HttpStatus.BAD_REQUEST,
        );
        return false;
      }

    if (platformNum === 3) return true;

    /* 3️⃣  Fetch rule */
    let rule:any = await this.redis.get(`version_control_${app_id}`);
    if (!rule) {
      rule = await this.repo.findOne({ where: { app_id, platform } });
      this.redis.set(`version_control_${app_id}`, rule, 'EX', 60);
    }
    // console.log('Version rule:', rule);
    if (!rule) {
      sendResponse(
        res,
        null,
        'Version control rule not found',
        HttpStatus.NOT_FOUND,
      );
      return false;
    }
    /* 4️⃣  SemVer compare helper */
   const cmp = (a?: string, b?: string) =>
  (a ?? "").localeCompare(b ?? "", undefined, { numeric: true });

      /* single, gentle if-else chain */
      if (rule.current_version && cmp(version, rule.current_version) > 0) {
        sendResponse(
          res,
          { error: 'Requested version exceeds current release', currentVersion: rule.current_version },
          'Version not yet available',
          HttpStatus.BAD_REQUEST,
        );
        return false;
      } else if (rule.force_update === 1 && cmp(version, rule.min_version!) < 0) {
        sendResponse(
          res,
          { needsUpdate: true, needsForceUpdate: true, min_version: rule.min_version },
          'Force update required'
        );
        return false;
      } else if (cmp(version, rule.min_version!) < 0) {
        sendResponse(
          res,
          { needsUpdate: true, needsForceUpdate: false, min_version: rule.min_version },
          'Version no longer supported',
          HttpStatus.CONFLICT,
        );
        return false;
      }



    return true;
  }
}