import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserService } from './user.service';
import { JwtStrategy } from './strategies/jwt.strategy';
import { RefreshStrategy } from './strategies/refresh.strategy';
import { UserORM } from './entities/user.entity';
import { ChangeDetector } from './entities/change-detector.entity';
import { AppSettings } from './entities/app_settings.entity';
import { FeatureFlag } from './entities/feature_flags.entity';
import { MenuItem } from './entities/menu_items.entity';
import { RefreshToken } from './entities/refresh-token.entity';
import { VersionControl } from '../../common/guards/version.entity';
import { ApplicationDetails } from './entities/application_details.entity';
import { Cities } from './entities/cities.entity';
import { States } from './entities/states.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserORM,
      RefreshToken,
      ChangeDetector,
      AppSettings,
      FeatureFlag,
      MenuItem,
      ApplicationDetails,
      VersionControl,
      Cities,
      States
    ]),
  ],
  providers: [AuthService, UserService, JwtStrategy, RefreshStrategy],
  controllers: [AuthController],
})
export class AuthModule {}
