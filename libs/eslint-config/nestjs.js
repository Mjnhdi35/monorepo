// NestJS projects: Node config tuned for Nest's decorator/DI style.
import { createNodeConfig } from './node.js';

/**
 * @param {{ tsconfigRootDir: string }} options
 * @returns {import('eslint').Linter.Config[]}
 */
export function createNestConfig(options) {
  return [
    ...createNodeConfig(options),
    {
      files: ['**/*.ts'],
      rules: {
        '@typescript-eslint/no-explicit-any': 'off',
        // Nest modules and DTOs are often empty classes carrying decorators.
        '@typescript-eslint/no-extraneous-class': 'off',
      },
    },
  ];
}

export default createNestConfig;
