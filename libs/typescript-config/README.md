# @monorepo/typescript-config

Shared `tsconfig` presets. Extend one from a project's `tsconfig.json`:

```jsonc
{
  "extends": "@monorepo/typescript-config/nestjs.json",
  "compilerOptions": { "outDir": "./dist", "rootDir": "." },
}
```

| Preset        | For                                                          |
| ------------- | ------------------------------------------------------------ |
| `base.json`   | Strict defaults shared by everything                         |
| `node.json`   | Node.js ESM packages (`module`/`moduleResolution: nodenext`) |
| `nestjs.json` | NestJS apps/libs (decorators + metadata)                     |

Add it as a dev dependency: `"@monorepo/typescript-config": "workspace:*"`.
