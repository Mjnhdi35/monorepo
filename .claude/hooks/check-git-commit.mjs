#!/usr/bin/env node
// PreToolUse hook: blocks `git commit` from an agent unless the current branch
// follows the repo convention `<type>/<kebab-slug>` (see CLAUDE.md → Git).
import { execFileSync } from 'node:child_process';

const TYPES = ['feat', 'fix', 'chore', 'refactor', 'docs', 'test', 'perf', 'build', 'ci', 'style', 'revert'];
const BRANCH_RE = new RegExp(`^(${TYPES.join('|')})/[a-z0-9]+(-[a-z0-9]+)*$`);

let raw = '';
for await (const chunk of process.stdin) raw += chunk;

let input;
try {
  input = JSON.parse(raw);
} catch {
  process.exit(0);
}

const command = String(input?.tool_input?.command ?? '');
if (!/\bgit\b[^;&|\n]*\bcommit\b/.test(command)) process.exit(0);

let branch = '';
try {
  branch = execFileSync('git', ['branch', '--show-current'], {
    cwd: input.cwd || process.cwd(),
    encoding: 'utf8',
  }).trim();
} catch {
  process.exit(0); // not a git repo: nothing to enforce
}

if (BRANCH_RE.test(branch)) process.exit(0);

const msg = [
  `Blocked: committing on branch "${branch || '(detached HEAD)'}".`,
  `Branches must be named <type>/<kebab-slug>, type one of: ${TYPES.join(', ')}.`,
  'Never commit directly on main. Rename the branch first, e.g.:',
  '  git branch -m chore/nx-eslint-shared-configs',
  'See CLAUDE.md → Git.',
].join('\n');
process.stderr.write(msg + '\n');
process.exit(2);
