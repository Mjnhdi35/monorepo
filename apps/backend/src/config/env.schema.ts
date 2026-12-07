import { z } from 'zod';

// Every variable the app reads, all required: a missing or invalid value stops
// the app at boot. Validated once by ConfigModule; document new ones in
// apps/backend/.env.example.
export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().int().positive(),
});

export type Env = z.infer<typeof envSchema>;
