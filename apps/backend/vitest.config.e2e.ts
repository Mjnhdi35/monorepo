import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
    // The app requires every env var (src/config/env.schema.ts); tests set their own.
    env: { NODE_ENV: 'test', PORT: '3000' },
  },
});
