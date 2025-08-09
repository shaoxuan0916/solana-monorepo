import { Module } from '@nestjs/common';
import KeyvRedis from '@keyv/redis';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SolanaModule } from './solana/solana.module';
import { CacheModule as NestCacheModule } from '@nestjs/cache-manager';
import { CacheModule } from './shared/modules/cache/cache.module';
import { ZodConfigModule } from './shared/modules/config/zod-config.module';

@Module({
  imports: [
    ZodConfigModule,
    SolanaModule,
    NestCacheModule.registerAsync({
      isGlobal: true,
      useFactory: () => {
        return {
          stores: [
            new KeyvRedis({
              socket: {
                host: 'localhost',
                port: 6379,
              },
            }),
          ],
          namespace: 'cache',
          ttl: 3 * 60 * 1000, // 3 minutes
        };
      },
    }),
    CacheModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
