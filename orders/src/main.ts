import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module';
import config from './config/config';
import { AllExceptionsFilter } from './filters';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const orderServicePort = configService.get('ORDER_SERVICE_PORT');

  app.connectMicroservice(config.microservicesConfig);

  app.enableCors({
    origin: configService.get('CLIENT_URL'),
  });

  app
    .useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }))
    .useGlobalFilters(new AllExceptionsFilter());

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Orders API examples')
    .setDescription('The orders APIS')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api', app, document);

  await app.startAllMicroservices();
  await app.listen(orderServicePort);
}

bootstrap();
