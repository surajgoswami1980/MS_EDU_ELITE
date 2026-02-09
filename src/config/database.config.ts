import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { FullQueryLogger } from '../common/logger/typeorm-full-query-logger';

// import { UserORM } from '../modules/auth/entities/user.entity';
// import { ChangeDetector } from '../modules/auth/entities/change-detector.entity'
// import { VersionControl } from '../common/guards/version.entity';
// import { AppSettings } from '../modules/auth/entities/app_settings.entity';
// import { FeatureFlag } from '../modules/auth/entities/feature_flags.entity';
// import { MenuItem } from '../modules/auth/entities/menu_items.entity';
// import { ApplicationDetails } from '../modules/auth/entities/application-details'
// import { BannerMaster } from '../modules/home/entities/banner.entity';
// import { CourseMaster } from '../modules/course/entities/course.entity';

export default registerAs(
  'database',
  (): TypeOrmModuleOptions => ({
    type: 'mysql',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? 3306),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    // entities: [UserORM, VersionControl,ChangeDetector,AppSettings,FeatureFlag,MenuItem,CourseMaster,ApplicationDetails,BannerMaster],
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
    synchronize: false, // NEVER enable in prod
    extra: {
      connectionLimit: 10,   // pool size (default is 10)
      connectTimeout: 20000, // 20s connection timeout
      idleTimeout: 60000,    // disconnect idle connections
      keepAliveInitialDelay: 10000, // helps prevent idle disconnects
      // debug: true,
    },
    logger: new FullQueryLogger(), // ✅ our custom logger
  logging: ['query', 'error'],
  }),
);
