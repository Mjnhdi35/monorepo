# Monorepo

Nx 24 + Yarn 4 workspace (Node.js, NestJS 12 on Express, TypeScript 6, ESM). Apps live in `apps/`, shared libs in `libs/`.
No Nx Cloud: caching is local only (`neverConnectToCloud` in `nx.json`).

- `apps/backend`: NestJS API (Nx project `backend`). Its own notes: `apps/backend/AGENTS.md`.
- `libs/typescript-config` (`@monorepo/typescript-config`): shared tsconfig presets (`base`, `node`, `nestjs`).
- `libs/eslint-config` (`@monorepo/eslint-config`): shared ESLint flat configs on `@nx/eslint-plugin`, incl. module boundaries.

## Working with Nx

Run everything from the repo root through Nx, scoped to what you changed:

- One project: `yarn nx lint backend`, `yarn nx test backend`, `yarn nx build backend`, `yarn nx run backend:test:e2e`.
- Several projects: `yarn nx affected -t lint test build` (base is `develop`). Use `run-many` on all projects only when asked.
- Inspect instead of reading config files: `yarn nx show projects`, `yarn nx show project backend --json`.
  Targets come from each `package.json`'s scripts plus `@nx/eslint/plugin` (a `lint` target for any project with an `eslint.config.*`).
- Call `eslint` / `tsc` / `vitest` directly only for a single file inside one project folder.
- Results are cached; use `--skip-nx-cache` only when debugging the cache itself. `yarn nx reset` clears the cache and daemon if Nx acts stale.
- New lib: `libs/<name>/package.json` with `nx.name` and `nx.tags` (`type:app` | `type:lib` | `type:config`, plus `scope:*`),
  add it to the consumer as `"@monorepo/<name>": "workspace:*"`, then `yarn install`. Allowed dependencies between tags are in `libs/eslint-config/base.js`.

## Definition of done

- A change is done when `yarn format:check` and `yarn nx affected -t lint test build` pass. Quote the command and its summary
  output as evidence; don't just say "tests pass".
- Behaviour changes come with a focused test. For a bug, write a failing test that reproduces it first, then fix it.
- Run `yarn format` before finishing; CI fails on `yarn format:check`.
- `.env*` files are secret and unreadable (denied in settings). New variables go in the app's Zod schema (`apps/backend/src/config/env.schema.ts`) and its `.env.example`; read config via `ConfigService`, not `process.env`.
- `.env.example` holds no secrets but is caught by the Read deny: the user allows creating and editing it with Bash
  (`cat`, heredoc, `sed`), and creating `.env` from it with `cp .env.example .env`. Never print, `cat` or `grep` a real `.env`;
  to change one, use `sed -i` on a specific key without echoing values.

## Token hygiene

- Never browse or Grep `node_modules` broadly. For a version use `yarn why <pkg>` or `yarn info <pkg> version`;
  open one specific `.d.ts` only when you really need an API signature.
- Don't read generated files: `dist/`, `.nx/`, `coverage/`, `*.tsbuildinfo`, `yarn.lock` (reads are denied in `.claude/settings.json`).
- Search with the Grep/Glob tools and a narrow `path` (`apps/backend/src`, `libs/eslint-config`), not the repo root.
  Don't use `grep -r` / `find` in Bash: they bypass the read denies and walk `node_modules`.
- Pipe long command output through `tail` / `grep`; Nx output is plain text (`NX_TUI=false`, `FORCE_COLOR=0`).

## Worktrees

- At the start, check `git status -sb` and `git log -1 origin/develop`: rebase onto `origin/develop` if behind,
  and run `yarn install` if `node_modules` is missing (each worktree has its own).
- Work only inside the session's own folder; don't `cd` into the main checkout or another worktree under `.claude/worktrees/`.
- From a worktree session the main checkout's `.claude/` can't be edited: change `.claude/` on your branch and merge it.
- The main checkout stays on `develop`. After a PR merges, run `git pull --ff-only` there.

## Git

These rules apply to every agent and session. A hook (`.claude/hooks/check-git-commit.mjs`)
blocks `git commit` on a branch that breaks them.

### Consent

- Never run `git commit`, `git push`, `git merge`, `git rebase` or create/edit/merge/close a PR
  unless the user asked for that action in this conversation. Finish the change, show the diff summary
  and checks, then stop and ask. Approval covers only the action named ("commit" is not "push" or "open a PR").
  `.claude/settings.json` makes these commands ask for permission as a backstop.

### Branches

- Name: `<type>/<kebab-slug>`, lowercase, short, describing the change.
  Examples: `feat/user-auth`, `fix/login-redirect`, `chore/nx-eslint-shared-configs`.
- `type` is one of: `feat`, `fix`, `chore`, `refactor`, `docs`, `test`, `perf`, `build`, `ci`, `style`, `revert`.
- `develop` is the default branch and every PR targets it (one task = one branch = one PR), merged with
  "Squash and merge" (the only method allowed). The PR branch is deleted on merge.
- `main` is the released state. Nobody commits or opens PRs to it: when CI passes on a push to `develop`,
  the `promote` job fast-forwards `main` to that commit. Never commit directly on `develop` or `main`;
  GitHub rulesets block force pushes and deletion on both and require the `main` CI check.
- Sessions start on a temporary `wip/<name>` branch (app setting). Before the first commit,
  rename it: `git branch -m <type>/<kebab-slug>`. Never push a `wip/` or `claude/` branch.
- Before starting work in a worktree, make sure it is up to date with `develop`
  (`git merge --ff-only develop` when it has no commits of its own).

### Commits

- [Conventional Commits](https://www.conventionalcommits.org): `<type>(<optional scope>): <summary>`.
  Examples: `feat(backend): add health check endpoint`, `chore: add shared eslint config lib`.
- Summary in English, imperative mood, lowercase start, no trailing period, ≤ 72 chars.
- Scope is the Nx project name when the change is limited to one project (`backend`, `eslint-config`, ...).
- No attribution / `Co-Authored-By` lines.
