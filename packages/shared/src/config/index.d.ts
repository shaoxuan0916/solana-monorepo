import { z } from "zod";
export declare const apiConfigSchema: z.ZodObject<{
    nodeEnv: z.ZodEnum<{
        development: "development";
        production: "production";
    }>;
    port: z.ZodDefault<z.ZodOptional<z.ZodCoercedNumber<unknown>>>;
    solanaRpcUrl: z.ZodString;
}, z.core.$strip>;
export type ApiConfig = z.infer<typeof apiConfigSchema>;
