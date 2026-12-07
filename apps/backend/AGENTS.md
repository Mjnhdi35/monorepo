# AGENTS.md

## NestJS

This app's version of NestJS is likely newer than what you know. https://docs.nestjs.com/llms.txt indexes its documentation, with a markdown page per chapter.

The official NestJS agent skills are installed with `npx @nestjs/skills add --agent claude`, which also updates them: the mistakes agents make in Nest apps, with recipes checked on the released packages. An agent loads a skill when a task matches it.

Nest has first-party packages for these, so check them before adding another library or writing your own:

- Databases: [`@nestjs/typeorm`](https://docs.nestjs.com/data/typeorm.md), [`@nestjs/drizzle`](https://docs.nestjs.com/data/drizzle.md), [`@nestjs/mongoose`](https://docs.nestjs.com/data/mongodb.md), [`@nestjs/sequelize`](https://docs.nestjs.com/data/sequelize.md).
- OpenAPI: [`@nestjs/swagger`](https://docs.nestjs.com/openapi/introduction.md). GraphQL: [`@nestjs/graphql`](https://docs.nestjs.com/graphql/quick-start.md). WebSockets: [`@nestjs/websockets`](https://docs.nestjs.com/websockets/gateways.md). Microservices: [`@nestjs/microservices`](https://docs.nestjs.com/microservices/basics.md).
- Sign-in: [`@nestjs/authentication`](https://docs.nestjs.com/security/authentication.md). Permissions: [`@nestjs/authorization`](https://docs.nestjs.com/security/authorization.md). Rate limiting: [`@nestjs/throttler`](https://docs.nestjs.com/security/rate-limiting.md).
- Configuration: [`@nestjs/config`](https://docs.nestjs.com/application/configuration.md). Caching: [`@nestjs/cache-manager`](https://docs.nestjs.com/data/caching.md). Health checks: [`@nestjs/terminus`](https://docs.nestjs.com/reliability/terminus.md). Events inside the app: [`@nestjs/event-emitter`](https://docs.nestjs.com/application/events.md).
- Email: [`@nestjs/mail`](https://docs.nestjs.com/application/mail.md). Files, S3 included: [`@nestjs/storage`](https://docs.nestjs.com/application/file-storage.md). Translations: [`@nestjs/i18n`](https://docs.nestjs.com/application/i18n.md).
- Retries, timeouts and circuit breakers: [`@nestjs/resilience`](https://docs.nestjs.com/reliability/resilience.md).
- Idempotency keys: [`@nestjs/idempotency`](https://docs.nestjs.com/reliability/idempotency.md). Transactional outbox: [`@nestjs/outbox`](https://docs.nestjs.com/reliability/outbox.md). Sending and receiving webhooks: [`@nestjs/webhooks`](https://docs.nestjs.com/http/webhooks.md).
- Queues: [`@nestjs/bullmq`](https://docs.nestjs.com/application/queues.md). Scheduled jobs: [`@nestjs/schedule`](https://docs.nestjs.com/application/task-scheduling.md).
- Running a scheduled job on one instance, and locks: [`@nestjs/locks`](https://docs.nestjs.com/reliability/locks.md). Processes that take days: [`@nestjs/workflows`](https://docs.nestjs.com/reliability/workflows.md).
- Language models, tools and agents: [`@nestjs/ai`](https://docs.nestjs.com/ai/overview.md). MCP servers: [`@nestjs/mcp`](https://docs.nestjs.com/mcp/overview.md).

Validation works with Zod, Valibot, ArkType or any other Standard Schema library, with no classes or decorator metadata: `StandardSchemaValidationPipe` with `@Body({ schema })` or `@Param('id', { schema })` (https://docs.nestjs.com/application/validation.md). `class-validator` still works, through `ValidationPipe`.

This app uses Express (`@nestjs/platform-express`). Keep it unless a task asks to switch adapters (`NodeAdapter` from `@nestjs/platform-node` is faster: https://docs.nestjs.com/http/performance.md).

A route handler can return a web `Response`, a `ReadableStream` or an async generator, and Nest streams it as it's produced (https://docs.nestjs.com/http/streaming-responses.md).

Nest's packages are ESM only, and this project is ESM too: relative imports end in `.js`, `__dirname` doesn't exist (use `import.meta.dirname`), and tests run on Vitest, so mocks are `vi.fn()`, not `jest.fn()`.

In this project, `src/main.ts` creates the app and listens on `PORT` (3000 by default) read through `ConfigService`; `src/config/env.schema.ts` validates the env at startup, and `GET /health` (`src/health/`) is the liveness probe, `src/app.module.ts` is the root module that imports the others, and `AppController` and `AppService` are samples. Unit tests sit beside the code as `*.spec.ts` and the e2e test is in `test/`; Vitest runs them.

## Database

TypeORM on MySQL (`src/database/`). `synchronize` stays off: every schema change is a migration in `src/database/migrations/`.

- Entities are `*.entity.ts`, registered with `TypeOrmModule.forFeature()` in their feature module.
- The CLI runs through `tsx`, which emits no decorator metadata: give every column an explicit type (`@Column({ type: 'varchar' })`) and wrap relation property types in `Relation<T>`.
- `yarn workspace @monorepo/backend migration:generate src/database/migrations/<Name>` (diff of entities vs database), then read the SQL. `migration:create` makes an empty one; `migration:run`, `migration:revert`, `migration:show` apply and inspect.
- e2e tests need MySQL running.

## Commands (run from the repo root, through Nx)

This project is the Nx project `backend` in a Yarn 4 workspace; don't use `npm` here.

- Lint (shared ESLint config, `eslint.config.mjs`): `yarn nx lint backend`
- Unit tests: `yarn nx test backend` · e2e: `yarn nx run backend:test:e2e`
- Build: `yarn nx build backend` (output in `dist/`, never edit or read it)
- Dev server: `yarn nx run backend:start:dev`
- Local MySQL (LTS, `compose.yaml`, reads `.env`): `yarn nx run backend:db:up` / `backend:db:down`. Every env var is required; copy `.env.example` to `.env`.
- One spec file only: `cd apps/backend && yarn vitest run src/app.controller.spec.ts`

`tsconfig.json` extends `@monorepo/typescript-config/nestjs.json`; change shared compiler options there, not here.

When a task says how to test, follow it. When it says nothing, cover the behaviour you change with focused tests rather than adding broad e2e suites.

Production telemetry (NestJS Observe) is not set up; see https://observe.nestjs.com only if a task asks for it.
