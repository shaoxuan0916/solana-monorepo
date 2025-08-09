export interface TransactionCountResponse {
  blockNumber: number;
  transactionCount: number;
}

export interface ApiError {
  statusCode: number;
  message: string;
}
