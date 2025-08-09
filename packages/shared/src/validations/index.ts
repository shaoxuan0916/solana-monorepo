import { z } from "zod";

export const getTransactionCountSchema = z.object({
  blockNumber: z.number().int().min(0),
});

export type GetTransactionCountSchema = z.infer<
  typeof getTransactionCountSchema
>;
