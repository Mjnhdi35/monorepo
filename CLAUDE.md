# Monorepo

Nx 24 + Yarn 4 workspace. Apps live in `apps/`, shared libs in `libs/`.

- Shared TypeScript presets: `libs/typescript-config` (`@monorepo/typescript-config`).
- Shared ESLint flat configs: `libs/eslint-config` (`@monorepo/eslint-config`), built on `@nx/eslint-plugin`.
- Run tasks through Nx: `yarn nx run-many -t lint build test`, or `yarn nx lint backend`.

## Git

These rules apply to every agent and session. A hook (`.claude/hooks/check-git-commit.mjs`)
blocks `git commit` on a branch that breaks them.

### Branches

- Name: `<type>/<kebab-slug>`, lowercase, short, describing the change.
  Examples: `feat/user-auth`, `fix/login-redirect`, `chore/nx-eslint-shared-configs`.
- `type` is one of: `feat`, `fix`, `chore`, `refactor`, `docs`, `test`, `perf`, `build`, `ci`, `style`, `revert`.
- Never commit directly on `main`.
- Sessions start on a temporary `wip/<name>` branch (app setting). Before the first commit,
  rename it: `git branch -m <type>/<kebab-slug>`. Never push a `wip/` or `claude/` branch.
- Before starting work in a worktree, make sure it is up to date with `main`
  (`git merge --ff-only main` when it has no commits of its own).

### Commits

- [Conventional Commits](https://www.conventionalcommits.org): `<type>(<optional scope>): <summary>`.
  Examples: `feat(backend): add health check endpoint`, `chore: add shared eslint config lib`.
- Summary in English, imperative mood, lowercase start, no trailing period, ≤ 72 chars.
- Scope is the Nx project name when the change is limited to one project (`backend`, `eslint-config`, ...).
- No attribution / `Co-Authored-By` lines.
