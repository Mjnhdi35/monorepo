import { envSchema } from './env.schema.js';

describe('envSchema', () => {
  it('parses a complete env and coerces PORT', () => {
    expect(envSchema.parse({ NODE_ENV: 'test', PORT: '8080' })).toEqual({
      NODE_ENV: 'test',
      PORT: 8080,
    });
  });

  it.each(['NODE_ENV', 'PORT'])('fails when %s is missing', (key) => {
    const env: Record<string, string> = { NODE_ENV: 'test', PORT: '8080' };
    delete env[key];
    expect(() => envSchema.parse(env)).toThrow();
  });

  it('rejects an invalid PORT', () => {
    expect(() => envSchema.parse({ NODE_ENV: 'test', PORT: 'abc' })).toThrow();
  });
});
