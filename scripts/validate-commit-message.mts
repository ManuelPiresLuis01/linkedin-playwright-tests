import { error } from 'node:console';
import { readFileSync } from 'node:fs';
import { argv, exit } from 'node:process';

const messageFile = argv[2];
if (!messageFile) {
  error('Commit message file path was not provided.');
  exit(1);
}

const subject = readFileSync(messageFile, 'utf8').split(/\r?\n/, 1)[0] ?? '';
const allowedTypes = 'feat|fix|hotfix|release|docs|style|refactor|test|chore|build|ci|perf|revert';
const commitPattern = new RegExp(`^(${allowedTypes})(\\([a-zA-Z0-9._/-]+\\))?!?: .+`);

if (!commitPattern.test(subject)) {
  error(
    `Invalid commit message: "${subject}"\n` +
      'Use a prefix such as feat:, fix:, hotfix:, release:, docs:, refactor:, test: or chore: ' +
      '(optional scope: feat(ui): ...).',
  );
  exit(1);
}
