import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { ZodConfigService } from './shared/modules/config/zod-config.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const { port } = app.get(ZodConfigService).config;

  await app.listen(port);
  const logger = new Logger('Bootstrap');
  logger.log(`Application is running on port ${port}`);
}

bootstrap();
