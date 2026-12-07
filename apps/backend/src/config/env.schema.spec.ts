import { envSchema } from './env.schema.js';

describe('envSchema', () => {
  it('applies defaults', () => {
    expect(envSchema.parse({})).toEqual({
      NODE_ENV: 'development',
      PORT: 3000,
    });
  });

  it('coerces PORT to a number', () => {
    expect(envSchema.parse({ PORT: '8080' }).PORT).toBe(8080);
  });

  it('rejects an invalid PORT', () => {
    expect(() => envSchema.parse({ PORT: 'abc' })).toThrow();
  });
});
