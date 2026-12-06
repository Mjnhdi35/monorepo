import { createNestConfig } from '@monorepo/eslint-config/nestjs';

export default createNestConfig({ tsconfigRootDir: import.meta.dirname });
