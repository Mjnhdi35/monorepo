import type { DataSourceOptions } from 'typeorm';
import type { DbEnv } from '../config/env.schema.js';

/** Connection options shared by the app and the TypeORM CLI. */
export function databaseOptions(env: DbEnv) {
  return {
    type: 'mysql',
    host: env.DB_HOST,
    port: env.DB_PORT,
    username: env.DB_USER,
    password: env.DB_PASSWORD,
    database: env.DB_NAME,
    charset: 'utf8mb4',
    timezone: 'Z',
    // Schema changes go through migrations only.
    synchronize: false,
  } satisfies DataSourceOptions;
}
