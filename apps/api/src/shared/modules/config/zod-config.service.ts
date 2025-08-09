import { Injectable } from '@nestjs/common';
import { config } from './config.env';
import { type ApiConfig, apiConfigSchema } from '@shared/src/config';

@Injectable()
export class ZodConfigService {
  public config: ApiConfig;
  constructor() {
    this.config = apiConfigSchema.parse(config);
  }
}
