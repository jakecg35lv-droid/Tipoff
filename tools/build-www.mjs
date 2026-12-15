/*  Collects the shipped web app into www/, which is what Capacitor
    bundles into the iOS binary.

    ── WHY A COPY STEP AND NOT webDir: '.' ──────────────────
    Pointing Capacitor at the repository root would ship the whole
    thing inside the app: functions/ with its Cloud Functions source,
    .tests/ with forty suites, tools/, .git. Dead weight in the
    download, and a copy of the server-side code sitting on every
    user's phone where anybody who unzips an .ipa can read it.

    This copies exactly the files the browser already loads, and
    nothing else.

    ── WHY THE FILES ARE BUNDLED AT ALL ─────────────────────
    Capacitor can point a WebView at a live URL with `server.url`.
    Doing that is the single most reliable way to fail App Store
    review under Guideline 4.2: a wrapper that loads a website is a
    repackaged website, and Capacitor's own documentation says
    server.url is not meant for production. Bundling also means the
    app opens instantly and works on a plane.

    Run: npm run build                                               */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'www');

//  Exactly what index.html references, plus the PWA furniture. If you
//  add an asset to index.html you must add it here, which is why the
//  check at the bottom exists: it fails the build rather than
//  shipping an app with a missing file.
const FILES = [
  'index.html',
  'manifest.json',
  'firebase-config.js',
  'favicon.ico', 'favicon-16.png', 'favicon-32.png', 'favicon-48.png',
  'apple-touch-icon.png', 'logo-icon.png', 'logo-wordmark.png',
];
const DIRS = ['src', 'data', 'icons'];

/*  sw.js is deliberately NOT copied. A service worker inside a
    Capacitor WebView intercepts requests against a capacitor://
    origin and caches an app that is already local — at best
    pointless, at worst it serves a stale build that no amount of
    reinstalling clears, because the cache outlives the app update.
    The web build keeps its service worker; the native build does
    not need one.                                                  */

/*  Clearing www/ can fail on a cloud-synced folder (OneDrive holds
    handles open and unlink returns EPERM). A failed clean must not
    stop the build, but a silently stale file left behind is a real
    hazard: an asset deleted from the repo would keep shipping. So
    it falls back to emptying the files it can and says what it could
    not remove.                                                      */
function rmrf(p) {
  try { fs.rmSync(p, { recursive: true, force: true }); return []; }
  catch (e) {
    const stuck = [];
    (function sweep(d) {
      if (!fs.existsSync(d)) return;
      for (const en of fs.readdirSync(d, { withFileTypes: true })) {
        const f = path.join(d, en.name);
        if (en.isDirectory()) sweep(f);
        else { try { fs.unlinkSync(f); } catch (_) { stuck.push(path.relative(p, f)); } }
      }
    })(p);
    return stuck;
  }
}
function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, entry.name), b = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(a, b);
    else fs.copyFileSync(a, b);
  }
}

const stuck = rmrf(OUT);
fs.mkdirSync(OUT, { recursive: true });
if (stuck.length) {
  console.warn('  note: could not delete', stuck.length,
    'existing file(s) — they will be overwritten, but a file removed from the repo may persist:',
    stuck.slice(0, 5).join(', '));
}

const missing = [];
for (const f of FILES) {
  const src = path.join(ROOT, f);
  if (!fs.existsSync(src)) { missing.push(f); continue; }
  fs.copyFileSync(src, path.join(OUT, f));
}
for (const d of DIRS) {
  const src = path.join(ROOT, d);
  if (!fs.existsSync(src)) { missing.push(d + '/'); continue; }
  copyDir(src, path.join(OUT, d));
}

/*  Strip the service worker registration from the bundled copy only.
    The source file keeps it for the web build; editing index.html
    itself would mean the two targets need different sources, and
    they do not.                                                    */
const idx = path.join(OUT, 'index.html');
const sourceHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
let html = fs.readFileSync(idx, 'utf8');

/*  Remove ONLY the script element that registers the service worker.

    The first version of this was:

        /<script[^>]*>[\s\S]*?serviceWorker[\s\S]*?<\/script>/g

    which looks non-greedy but is not bounded to one element. The
    lazy span is forced to run from the FIRST <script> in the file
    all the way to the first </script> after the word serviceWorker
    — swallowing every script tag in between. It deleted all 11,
    including app.js and the Firebase SDK, and produced an app that
    launches to a blank white screen.

    Matching each element first, then testing its contents, cannot
    cross a boundary.                                               */
let removed = 0;
html = html.replace(/<script\b[^>]*>([\s\S]*?)<\/script>/g, function (whole, inner) {
  if (!/serviceWorker/.test(inner)) return whole;
  removed++;
  return '<!-- service worker registration removed for the native build -->';
});
fs.writeFileSync(idx, html);

/*  Verified against the SOURCE html, not the stripped copy.

    The first version checked the stripped file, so deleting the
    script tags also deleted the references it was looking for and
    the check passed on a completely broken build. A verification
    that can be satisfied by destroying the thing it verifies is
    worse than no verification: it is a green light on a blank app. */
const refs = [...new Set((sourceHtml.match(/(?:src|href)="([^"]+?)\?v=\d+"/g) || [])
  .map(s => s.replace(/.*?="([^"]+?)\?v=\d+".*/, '$1')))];
const brokenRefs = refs.filter(r => !/^https?:/.test(r) && !fs.existsSync(path.join(OUT, r)));

if (missing.length || brokenRefs.length) {
  console.error('BUILD FAILED');
  if (missing.length) console.error('  missing from the repo:', missing.join(', '));
  if (brokenRefs.length) console.error('  referenced by index.html but not copied:', brokenRefs.join(', '));
  process.exit(1);
}

let count = 0;
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    e.isDirectory() ? walk(path.join(d, e.name)) : count++;
  }
})(OUT);

/*  The scripts must still be there. This is the specific failure the
    regex above caused, so it is asserted rather than assumed. */
const scriptCount = (html.match(/<script\b/g) || []).length;
const sourceScripts = (sourceHtml.match(/<script\b/g) || []).length;
if (scriptCount < sourceScripts - 1) {
  console.error('BUILD FAILED: www/index.html has', scriptCount, 'script tags, source has',
    sourceScripts, '— the strip removed more than the service worker');
  process.exit(1);
}

console.log('www/ built —', count, 'files,', refs.length, 'versioned assets verified,',
  scriptCount + '/' + sourceScripts, 'script tags kept,', removed, 'service worker block removed');
