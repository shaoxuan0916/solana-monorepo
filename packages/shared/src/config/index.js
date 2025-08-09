"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiConfigSchema = void 0;
const zod_1 = require("zod");
exports.apiConfigSchema = zod_1.z.object({
    nodeEnv: zod_1.z.enum(["development", "production"]),
    port: zod_1.z.coerce.number().int().optional().default(3333),
    solanaRpcUrl: zod_1.z.string().url(),
});
