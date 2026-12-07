# @monorepo/eslint-config

Shared ESLint flat configs built on `@nx/eslint-plugin`. Nx's `@nx/eslint/plugin`
(registered in `nx.json`) adds a cached `lint` target to every project that has an
`eslint.config.*` file.

| Entry                            | For                                                              |
| -------------------------------- | ---------------------------------------------------------------- |
| `@monorepo/eslint-config`        | Nx base/TS/JS presets, `@nx/enforce-module-boundaries`, Prettier |
| `@monorepo/eslint-config/node`   | `createNodeConfig()` – base + Node globals + type-aware rules    |
| `@monorepo/eslint-config/nestjs` | `createNestConfig()` – Node config tuned for NestJS              |

```js
// apps/<name>/eslint.config.mjs
import { createNestConfig } from '@monorepo/eslint-config/nestjs';

export default createNestConfig({ tsconfigRootDir: import.meta.dirname });
```

Add it as a dev dependency: `"@monorepo/eslint-config": "workspace:*"`.

Module boundaries use project tags: `type:app` → `type:lib`/`type:config`,
`type:lib` → `type:lib`/`type:config`, `type:config` → `type:config`.
