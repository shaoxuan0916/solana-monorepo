import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../app.module';

describe('SolanaController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/solana/transactions-count (POST) should return expected format', async () => {
    const response = await request(app.getHttpServer())
      .post('/solana/transactions-count')
      .send({ blockNumber: 123 })
      .expect({ transactionCount: 5 });

    expect(response.body).toHaveProperty('transactionCount');
    expect(typeof response.body.transactionCount).toBe('number');
  });
});
