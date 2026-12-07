#!/usr/bin/env node
// SessionStart hook: prints a short status of the checkout so the agent knows
// where it is working and whether it must sync or install first. Never blocks.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

let raw = '';
try {
  for await (const chunk of process.stdin) raw += chunk;
} catch {
  /* no stdin */
}
let input = {};
try {
  input = JSON.parse(raw || '{}');
} catch {
  /* ignore */
}

const cwd = input.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd();
const git = (...args) => {
  try {
    return execFileSync('git', args, {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
};

const top = git('rev-parse', '--show-toplevel');
if (!top) process.exit(0);

const branch = git('branch', '--show-current') || '(detached HEAD)';
const gitDir = git('rev-parse', '--absolute-git-dir');
const commonDir = git('rev-parse', '--git-common-dir');
const isWorktree =
  gitDir && commonDir && resolve(cwd, commonDir) !== resolve(gitDir);

const lines = [
  `Repo status: ${isWorktree ? 'worktree' : 'main checkout'} at ${top}, branch ${branch}.`,
];
const warn = (s) => lines.push(`WARNING: ${s}`);

const count = (range) => {
  const n = git('rev-list', '--count', range);
  return n === null ? null : Number(n);
};

const hasMain =
  git('rev-parse', '--verify', '--quiet', 'refs/heads/main') !== null;
if (hasMain && branch !== 'main') {
  const behind = count('HEAD..main');
  if (behind > 0) {
    const ahead = count('main..HEAD');
    warn(
      ahead === 0
        ? `this branch is ${behind} commit(s) behind local main. Run \`git merge --ff-only main\` before working.`
        : `this branch is ${behind} commit(s) behind local main and has ${ahead} of its own. Rebase or merge main before working.`,
    );
  }
}
if (
  hasMain &&
  git('rev-parse', '--verify', '--quiet', 'refs/remotes/origin/main') !== null
) {
  const unpushed = count('origin/main..main');
  if (unpushed > 0) {
    warn(
      `local main is ${unpushed} commit(s) ahead of origin/main; new worktrees start from origin/main, so they will be stale until main is pushed.`,
    );
  }
}

if (!existsSync(join(top, 'node_modules'))) {
  warn(
    'node_modules is missing in this checkout. Run `yarn install` (about 1 minute) before any nx/eslint/tsc/vitest command.',
  );
}

process.stdout.write(lines.join('\n') + '\n');
process.exit(0);
