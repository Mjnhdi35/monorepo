#!/usr/bin/env node
// PostToolUse hook (Edit|Write): formats the edited file with the repo's Prettier.
// Never blocks: any problem (no prettier installed, unknown file type) is ignored.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join, relative, isAbsolute } from 'node:path';

let raw = '';
for await (const chunk of process.stdin) raw += chunk;

try {
  const input = JSON.parse(raw);
  const file = input?.tool_input?.file_path;
  const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const rel = file ? relative(root, file) : '';
  const prettier = join(
    root,
    'node_modules',
    'prettier',
    'bin',
    'prettier.cjs',
  );
  if (
    file &&
    rel &&
    !rel.startsWith('..') &&
    !isAbsolute(rel) &&
    existsSync(prettier)
  ) {
    execFileSync(
      process.execPath,
      [prettier, '--write', '--ignore-unknown', '--log-level', 'silent', file],
      {
        cwd: root,
        stdio: 'ignore',
        timeout: 20000,
      },
    );
  }
} catch {
  // formatting is best effort
}
process.exit(0);
