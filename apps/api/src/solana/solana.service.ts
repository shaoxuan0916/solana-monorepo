import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
} from '@nestjs/common';
import type { GetTransactionCountSchema } from '@shared/src/validations';
import { Connection } from '@solana/web3.js';
import { CacheService } from '../shared/modules/cache/cache.service';
import { ZodConfigService } from '../shared/modules/config/zod-config.service';

@Injectable()
export class SolanaService {
  private connection: Connection;
  private readonly logger = new Logger(SolanaService.name);
  constructor(
    private readonly cacheService: CacheService,
    private readonly zodConfigService: ZodConfigService,
  ) {
    const url = this.zodConfigService.config.solanaRpcUrl;
    this.connection = new Connection(url, 'confirmed');
  }

  async getTransactionCount(
    query: GetTransactionCountSchema,
  ): Promise<{ transactionCount: number }> {
    const { blockNumber } = query;
    const cacheKey = `solana_block_${blockNumber}_tx_count`;

    try {
      // Try to get from cache first
      const cachedResult = await this.cacheService.get<{
        transactionCount: number;
      }>(cacheKey);

      if (cachedResult) {
        this.logger.log(`Cache hit for block ${blockNumber}`);
        return cachedResult;
      }

      this.logger.log(`Cache miss for block ${blockNumber}, fetching from RPC`);

      // Fetch from Solana RPC
      const block = await this.connection.getBlock(blockNumber);
      if (!block?.transactions) {
        throw new BadRequestException('Block not found.');
      }
      const transactionCount = block.transactions.length || 0;
      const result = { transactionCount };

      // Cache the result for 1 minute
      await this.cacheService.set(cacheKey, result, 1000 * 60);
      this.logger.log(`Cached result for block ${blockNumber}`);

      return result;
    } catch (err) {
      console.error(err);
      throw new HttpException(
        'Failed to fetch block from Solana RPC',
        HttpStatus.BAD_GATEWAY,
      );
    }
  }
}
