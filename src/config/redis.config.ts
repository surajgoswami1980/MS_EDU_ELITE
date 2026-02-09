import { registerAs } from '@nestjs/config';
import { RedisOptions } from 'ioredis';

export default registerAs(
  'redis',
  (): RedisOptions => ({
  //   host: process.env.REDIS_HOST ?? '13.233.96.241',
  //   port: Number(process.env.REDIS_PORT ?? 6379), // safe conversion
    host: '13.233.96.241',
    port: 6379,
  }),
);