import { existsSync } from 'node:fs';
import { defineConfig } from 'vitest/config';

// e2e tests need a real MySQL: the one from .env locally (yarn nx run
// backend:db:up), the service container in CI.
if (existsSync('.env')) process.loadEnvFile('.env');

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
    // The app requires every env var (src/config/env.schema.ts).
    env: {
      NODE_ENV: 'test',
      PORT: '3000',
      DB_HOST: process.env.DB_HOST ?? '127.0.0.1',
      DB_PORT: process.env.DB_PORT ?? '3306',
      DB_USER: process.env.DB_USER ?? 'test',
      DB_PASSWORD: process.env.DB_PASSWORD ?? 'test',
      DB_NAME: process.env.DB_NAME ?? 'test',
    },
  },
});
