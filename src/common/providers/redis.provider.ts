import { Provider } from '@nestjs/common';
import Redis, { RedisOptions } from 'ioredis';
import { ConfigService } from '@nestjs/config';

export const REDIS_CLIENT = 'REDIS_CLIENT';

export const RedisProvider: Provider = {
  provide: REDIS_CLIENT,
  inject: [ConfigService],
  useFactory: (config: ConfigService) => {
    const redisCfg: RedisOptions = config.get('redis') ?? {
      host: process.env.REDIS_HOST || '127.0.0.1',
      port: Number(process.env.REDIS_PORT) || 6379,
      password: process.env.REDIS_PASSWORD,
    };

    const client = new Redis({
      ...redisCfg,
      // 🔁 retry strategy – exponential backoff up to 2s
      retryStrategy: (times) => Math.min(times * 100, 2000),
      reconnectOnError: (err) => {
        console.error('Redis reconnectOnError:', err.message);
        return true;
      },
      maxRetriesPerRequest: null, // ⚠️ prevents crashing on command retries
      enableReadyCheck: true,     // ensures Redis is ready before use
      connectTimeout: 10000,      // 10s connect timeout
    });

    // 📌 Attach event listeners for debugging
    client.on('connect', () => console.log('✅ Redis connected'));
    client.on('ready', () => console.log('🚀 Redis ready for commands'));
    client.on('error', (err) => console.error('❌ Redis error:', err.message));
    client.on('close', () => console.warn('⚠️ Redis connection closed'));
    client.on('reconnecting', (time) =>
      console.log(`🔄 Redis reconnecting in ${time}ms`),
    );

    return client;
  },
};
