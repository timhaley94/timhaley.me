#!/usr/bin/env node
// `npm run editor` — runs the local writing setup:
//   1. the Astro dev server (site + editor UI at http://localhost:4321/admin)
//   2. Decap's local proxy in git mode (reads/writes this repo, commits each save)
//   3. a watcher that pushes those commits to GitHub, so Netlify redeploys
//
// Pass --no-push to commit locally without pushing.
import { spawn, execFileSync } from 'node:child_process';

const PUSH_PREFIX = 'cms:'; // keep in sync with src/admin/config.ts
const shouldPush = !process.argv.includes('--no-push');

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const log = (msg) => console.log(`\x1b[35m[editor]\x1b[0m ${msg}`);

const children = [
  spawn('node_modules/.bin/astro', ['dev'], { stdio: 'inherit' }),
  spawn('node_modules/.bin/decap', ['dev', '--mode', 'git'], { stdio: 'inherit' }),
];

const stop = () => {
  children.forEach((c) => c.kill('SIGTERM'));
  process.exit(0);
};
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
children.forEach((c) => c.on('exit', (code) => code && stop()));

let lastHead = git('rev-parse', 'HEAD');
const branch = git('rev-parse', '--abbrev-ref', 'HEAD');

setInterval(() => {
  const head = git('rev-parse', 'HEAD');
  if (head === lastHead) return;
  lastHead = head;

  const subject = git('log', '-1', '--format=%s');
  if (!subject.startsWith(PUSH_PREFIX)) return;
  if (!shouldPush) return log(`committed locally: ${subject}`);

  log(`pushing "${subject}" to origin/${branch}…`);
  try {
    execFileSync('git', ['push', 'origin', `HEAD:${branch}`], { stdio: 'inherit' });
    log('pushed ✓');
  } catch {
    log('push failed — your commit is safe locally. Fix the issue (e.g. `git pull --rebase`) and run `git push`.');
  }
}, 2000);

setTimeout(() => log(`write at http://localhost:4321/admin  (saves commit to ${branch}${shouldPush ? ' and push' : ''})`), 3000);
