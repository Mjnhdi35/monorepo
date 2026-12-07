// DataSource for the TypeORM CLI (migration scripts in package.json). It runs
// outside Nest, so it loads .env itself instead of using ConfigService.
import 'reflect-metadata';
import { existsSync } from 'node:fs';
import { DataSource } from 'typeorm';
import { dbEnvSchema } from '../config/env.schema.js';
import { databaseOptions } from './database.options.js';

if (existsSync('.env')) process.loadEnvFile('.env');

// .ts when run with tsx, .js from dist/ (so .d.ts files are never loaded).
const extension = import.meta.filename.endsWith('.ts') ? 'ts' : 'js';

export default new DataSource({
  ...databaseOptions(dbEnvSchema.parse(process.env)),
  entities: [`${import.meta.dirname}/../**/*.entity.${extension}`],
  migrations: [`${import.meta.dirname}/migrations/*.${extension}`],
});
