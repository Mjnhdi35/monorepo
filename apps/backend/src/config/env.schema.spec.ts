import { envSchema } from './env.schema.js';

const complete = {
  NODE_ENV: 'test',
  PORT: '8080',
  DB_HOST: '127.0.0.1',
  DB_PORT: '3306',
  DB_USER: 'user',
  DB_PASSWORD: 'password',
  DB_NAME: 'app',
};

describe('envSchema', () => {
  it('parses a complete env and coerces the ports', () => {
    expect(envSchema.parse(complete)).toEqual({
      ...complete,
      PORT: 8080,
      DB_PORT: 3306,
    });
  });

  it.each(Object.keys(complete))('fails when %s is missing', (key) => {
    const env: Record<string, string> = { ...complete };
    delete env[key];
    expect(() => envSchema.parse(env)).toThrow();
  });

  it.each(['PORT', 'DB_PORT'])('rejects an invalid %s', (key) => {
    expect(() => envSchema.parse({ ...complete, [key]: 'abc' })).toThrow();
  });
});
