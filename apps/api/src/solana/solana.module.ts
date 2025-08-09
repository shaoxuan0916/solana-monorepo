import { Module } from '@nestjs/common';
import { SolanaController } from './solana.controller';
import { SolanaService } from './solana.service';
import { CacheModule } from '../shared/modules/cache/cache.module';
import { ZodConfigModule } from '../shared/modules/config/zod-config.module';

@Module({
  imports: [CacheModule, ZodConfigModule],
  controllers: [SolanaController],
  providers: [SolanaService],
})
export class SolanaModule {}
