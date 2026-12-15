/*  Runs every suite in .tests/ and fails on the first one that does.

    Exists so CI has one command, and so the macOS build machine runs
    the same checks the web build does. A broken build should fail in
    two minutes on Codemagic, not a week later in App Review.        */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, '.tests');
const files = fs.readdirSync(DIR)
  .filter(f => f.endsWith('.js'))
  .sort();

let failed = 0, ran = 0;
for (const f of files) {
  try {
    execFileSync(process.execPath, [path.join(DIR, f)], { stdio: 'pipe' });
    ran++;
  } catch (e) {
    failed++;
    console.error('\nFAILED: ' + f);
    console.error(String(e.stdout || '').split('\n').filter(l => /^FAIL/.test(l)).join('\n'));
  }
}
console.log('\n' + ran + '/' + (ran + failed) + ' suites passed');
process.exit(failed ? 1 : 0);
