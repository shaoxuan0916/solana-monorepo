import { z } from "zod";

export const apiConfigSchema = z.object({
  nodeEnv: z.enum(["development", "production"]),
  port: z.coerce.number().int().optional().default(3333),
  solanaRpcUrl: z.string().url(),
});

export type ApiConfig = z.infer<typeof apiConfigSchema>;
