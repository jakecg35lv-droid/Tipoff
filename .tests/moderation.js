/*  App Store Review Guideline 1.2 — user-generated content.

    Three controls are required of any app with UGC. The app had one:

      report objectionable content   — was built
      BLOCK abusive users            — was missing
      filter objectionable material  — was missing

    Missing either of the last two is among the most common UGC
    rejections, and it is not a formality. A league is eight people
    who know each other, right up until it isn't.

    These checks exist because all three are easy to quietly break:
    a render path that forgets the block filter, a send path that
    stores raw text, a block with no way to undo it.                */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(ROOT, 'src/app.js'), 'utf8');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'src/styles.css'), 'utf8');
const A = app.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

let pass = 0, fail = 0;
const ok = (n, c, d) => { c ? (pass++, console.log('PASS  ' + n)) : (fail++, console.log('FAIL  ' + n + (d ? '  -> ' + d : ''))); };
ok('stripper works', !/right up until it isn/.test(A));

// ── Run the real filter ─────────────────────────────────
const fsrc = app.slice(app.indexOf('const FILTER_WORDS'), app.indexOf('function renderBlockedList'));
const filterText = new Function(fsrc + '; return filterText;')();

ok('profanity is masked', filterText('what the fuck') === 'what the f***', filterText('what the fuck'));
ok('the first letter survives, so it still reads as censored',
  filterText('shit')[0] === 's' && filterText('shit').indexOf('*') === 1);
ok('plurals and suffixes are caught', filterText('bitches') !== 'bitches', filterText('bitches'));
ok('slurs are covered', filterText('retard') !== 'retard');
ok('case is ignored', filterText('FUCK') !== 'FUCK', filterText('FUCK'));

/*  The Scunthorpe problem. A filter that cannot write ordinary words
    is worse than no filter, because it corrupts innocent messages
    and the sender cannot tell why. Word boundaries, not substrings. */
['class', 'assassin', 'Scunthorpe', 'analysis', 'grape', 'basement', 'cockpit', 'Dickens', 'shiitake']
  .forEach(w => ok('does not mangle "' + w + '"', filterText(w) === w, filterText(w)));

ok('empty and null are safe', filterText('') === '' && filterText(null) === '' && filterText(undefined) === '');

// ── Blocking ────────────────────────────────────────────
ok('blockSender exists', /function blockSender\(name\)/.test(A));
ok('unblockSender exists', /function unblockSender\(name\)/.test(A));
ok('isBlocked exists', /function isBlocked\(name\)/.test(A));
ok('blocks are stored per ACCOUNT, not per league',
  /const BLOCK_KEY = 'mmfantasy-blocked';/.test(A) && !/BLOCK_KEY \+ state\.leagueId/.test(A),
  'a block should follow you into the next league');
ok('matching ignores case and whitespace', /function _normSender/.test(A));
ok('you cannot block yourself', /You cannot block yourself/.test(A),
  'it would hide your own messages with no obvious way back');
ok('blocking is confirmed before it happens', /confirm\('Block ' \+ who/.test(A));

ok('blocked senders are filtered out of chat', /\.filter\(m => !isBlocked\(m\.sender\)\)/.test(A));
ok('they vanish rather than leaving a stub', !/message hidden/i.test(A),
  'a stub is a reminder, and blocking is a request not to be reminded');
ok('a Block control is on every other-person message', /data-chat-block="/.test(A));
ok('it is not on your own messages',
  A.indexOf('data-chat-block') > A.indexOf('data-chat-report'),
  'both live in the non-self branch');
ok('the control is labelled for screen readers', /aria-label="Block this person"/.test(A));
ok('it is wired through the delegated handler', /closest\('\[data-chat-block\]'\)/.test(A));

// ── Filtering applied on BOTH paths ─────────────────────
ok('messages are filtered when sent', /text: filterText\(text\)/.test(A));
ok('and filtered again when rendered', /esc\(filterText\(msg\.text\)\)/.test(A),
  'messages written before the filter existed are still stored raw');

// ── Reversible, and findable ────────────────────────────
ok('Settings lists blocked people', /id="blockedList"/.test(html));
ok('the section hides when nobody is blocked', /id="blockedRow" style="display:none;"/.test(html));
ok('each entry has an Unblock button', /data-unblock="/.test(A));
ok('the list renders on opening Settings', /renderBlockedList\(\);/.test(A));
ok('and it is styled', /\.blk-row \{/.test(css));

// ── Reporting still intact ──────────────────────────────
ok('reporting survives', /data-chat-report="/.test(A) && /function reportChatMessage/.test(app));

// ── Terms ───────────────────────────────────────────────
ok('governing law matches where he lives', /laws of the State of Indiana/.test(html));
ok('arbitration venue matches too', /conducted in Indiana/.test(html),
  'the clause named Nevada in two places; fixing one leaves a contradiction');
ok('no Nevada left anywhere', !/nevada/i.test(html));

// ── Other Apple requirements already in place ───────────
ok('account deletion exists', /deleteAccountBtn/.test(html), 'Apple rejects apps without it');
ok('an age gate exists', /age/i.test(html));

const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const build = (sw.match(/BUILD = '(\d+)'/) || [])[1];
ok('CACHE_NAME matches BUILD', sw.includes('tipoff-v' + build), build);
ok('index.html asks for it', [...new Set(html.match(/\?v=(\d+)/g) || [])].join() === '?v=' + build, build);

console.log('\n' + pass + '/' + (pass + fail) + ' moderation checks pass');
process.exit(fail ? 1 : 0);
