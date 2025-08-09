import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import type { Cache } from 'cache-manager';

@Injectable()
export class CacheService {
  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}
  async set(key: string, value: unknown, ttl?: number) {
    return await this.cacheManager.set(key, value, ttl);
  }

  async get<T>(key: string) {
    return await this.cacheManager.get<T>(key);
  }

  async del(key: string) {
    return await this.cacheManager.del(key);
  }
}
