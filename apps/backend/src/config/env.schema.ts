import { z } from 'zod';

// Every variable the app reads. Validated once at startup by ConfigModule;
// document new ones in apps/backend/.env.example.
export const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
});

export type Env = z.infer<typeof envSchema>;
