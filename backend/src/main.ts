import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import compression from 'compression';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.set('trust proxy', 1); // behind nginx: real client IP for rate limiting
  app.setGlobalPrefix('api');
  app.use(helmet());
  app.use(compression());

  const origins = (process.env.CORS_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  app.enableCors({ origin: origins.length ? origins : true, credentials: true });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const docs = new DocumentBuilder()
    .setTitle('Sagar–Pahar API')
    .setDescription('Trip planning, rules, packages and bookings for Bangladesh destinations')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  SwaggerModule.setup('api/docs', app, SwaggerModule.createDocument(app, docs));

  app.enableShutdownHooks();
  const port = process.env.PORT ?? 4000;
  await app.listen(port);
  console.log(`Sagar-Pahar API running on http://localhost:${port}/api`);
}
bootstrap();
