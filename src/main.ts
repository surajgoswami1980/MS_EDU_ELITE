import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { VersionGuard } from './common/guards/version.guard';
import { getRepositoryToken } from '@nestjs/typeorm';
import { VersionControl } from './common/guards/version.entity';
import { CryptoInterceptor, HeaderConstantsInterceptor } from './common/interceptors/crypto.interceptor';
import { DecryptMiddleware } from './common/middlewares/decrypt.middleware';
import { AllExceptionsFilter } from './common/filters/all-exception.filter';

// Swagger imports
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as basicAuth from 'express-basic-auth';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS
  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: '*',
  });

  // Global exception filter
  app.useGlobalFilters(new AllExceptionsFilter());

  // Global validation
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Global guards
  // app.useGlobalGuards(new VersionGuard(app.get(getRepositoryToken(VersionControl))));
  app.useGlobalGuards(app.get(VersionGuard));


  // Global interceptors
  app.useGlobalInterceptors(new CryptoInterceptor(), new HeaderConstantsInterceptor());

  // Decrypt middleware
  app.use(new DecryptMiddleware().use);

  // ──────────────────────────────────────────────
  // 🧩 Swagger setup (API Docs)
  // ──────────────────────────────────────────────

  // Optional: protect Swagger with Basic Auth (recommended for staging/prod)
  if (process.env.SWAGGER_AUTH === 'true') {
    app.use(
      ['/api-docs', '/api-docs-json'],
      basicAuth({
        users: {
          [process.env.SWAGGER_USER || 'admin']: process.env.SWAGGER_PASS || 'changeme',
        },
        challenge: true,
      }),
    );
  }

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Educrypt NestJS API')
    .setDescription('API documentation for frontend developers. <br><p>Created By Deepak Maurya.</p>')
    .setVersion('1.0')
    .addBearerAuth() // Adds JWT "Authorize" button
    .addApiKey(
    { type: 'apiKey', name: 'app_id', in: 'header', description: 'App ID for multi-tenant access' },
      'app_id',
    )
    .addApiKey(
      { type: 'apiKey', name: 'platform', in: 'header', description: 'User Platform' },
      'platform',
    )
    .addApiKey(
      { type: 'apiKey', name: 'user_id', in: 'header', description: 'User ID' },
      'user_id',
    )
    .addApiKey(
      { type: 'apiKey', name: 'version', in: 'header', description: 'App Version' },
      'version',
    )
    .addApiKey(
      { type: 'apiKey', name: 'token', in: 'header', description: 'App Token' },
      'token',
    )
    .addSecurityRequirements('app_id')
    .addSecurityRequirements('platform')
    .addSecurityRequirements('user_id')
    .addSecurityRequirements('version')
    .addSecurityRequirements('token')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true, // Keeps JWT token after reload
    },
  });

  // ──────────────────────────────────────────────

  await app.listen(process.env.PORT || 3000);
  console.log(`🚀 Server running on http://localhost:${process.env.PORT || 3000}`);
  console.log(`📘 Swagger Docs available at http://localhost:${process.env.PORT || 3000}/api-docs`);
}

bootstrap();
