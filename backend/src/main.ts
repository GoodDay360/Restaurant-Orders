/**
 * Application entry point.
 * Creates the Nest app, applies global settings (API prefix, CORS, request
 * validation and the Prisma error filter) and starts the HTTP server.
 */
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { PrismaExceptionFilter } from './common/filters/prisma-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Every endpoint lives under /api (e.g. GET /api/menu-items).
  app.setGlobalPrefix('api');

  // Only the configured frontend origins may call the API from a browser.
  app.enableCors({
    origin: (process.env.FRONTEND_ORIGIN ?? 'http://localhost:5173').split(','),
    credentials: true,
  });

  // Validate every request body/query against its DTO.
  // whitelist removes unknown fields and forbidNonWhitelisted rejects them,
  // transform also converts query strings ("2") into the declared number type.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // Turn Prisma errors (duplicate, missing record, ...) into the same
  // { statusCode, message, error } JSON shape as the other errors.
  app.useGlobalFilters(new PrismaExceptionFilter());

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
