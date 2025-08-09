import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ZodConfigService } from './zod-config.service';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [ZodConfigService],
  exports: [ZodConfigService],
})
export class ZodConfigModule {}
