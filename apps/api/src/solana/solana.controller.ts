import { Body, Controller, Post } from '@nestjs/common';
import { SolanaService } from './solana.service';
import type { GetTransactionCountSchema } from '@shared/src/validations';

@Controller('solana')
export class SolanaController {
  constructor(private readonly solanaService: SolanaService) {}

  @Post('transactions-count')
  async getTxCount(@Body() data: GetTransactionCountSchema) {
    return this.solanaService.getTransactionCount(data);
  }
}
