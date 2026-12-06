// Node.js projects: base + Node globals + type-aware TypeScript rules.
import globals from 'globals';
import base from './base.js';

/**
 * @param {{ tsconfigRootDir: string }} options
 *   tsconfigRootDir: the project's folder, normally `import.meta.dirname`.
 * @returns {import('eslint').Linter.Config[]}
 */
export function createNodeConfig({ tsconfigRootDir }) {
  return [
    ...base,
    {
      languageOptions: {
        globals: { ...globals.node },
      },
    },
    {
      files: ['**/*.ts', '**/*.cts', '**/*.mts'],
      languageOptions: {
        parserOptions: {
          projectService: true,
          tsconfigRootDir,
        },
      },
      rules: {
        '@typescript-eslint/no-floating-promises': 'error',
        '@typescript-eslint/no-misused-promises': 'error',
        '@typescript-eslint/await-thenable': 'error',
      },
    },
  ];
}

export default createNodeConfig;
