import { z } from 'zod';

// Database connection, also used on its own by the TypeORM CLI
// (src/database/data-source.ts). The names match compose.yaml.
export const dbEnvSchema = z.object({
  DB_HOST: z.string().min(1),
  DB_PORT: z.coerce.number().int().positive(),
  DB_USER: z.string().min(1),
  DB_PASSWORD: z.string().min(1),
  DB_NAME: z.string().min(1),
});

// Every variable the app reads, all required: a missing or invalid value stops
// the app at boot. Validated once by ConfigModule; document new ones in
// apps/backend/.env.example.
export const envSchema = dbEnvSchema.extend({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().int().positive(),
});

export type DbEnv = z.infer<typeof dbEnvSchema>;
export type Env = z.infer<typeof envSchema>;
