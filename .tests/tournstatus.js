/*  "Feast Week is over and the app still says Underway."

    The only date any tournament carried was startMs, so the banner
    could answer "has it started" and nothing else. Once an event
    began it called itself live forever — a week after the final, in
    December, Feast Week was still Underway.

    The fix reads two independent witnesses and makes them agree:

      the SCHEDULE — when the event was always going to end
      the GAMES    — whether everything we know about has finished

    Neither is sufficient alone, and the tests below are mostly about
    that. The schedule alone calls a weather-delayed final over. The
    games alone call an event over at 2am on night two, when every
    game played so far is complete and tomorrow's have not been
    written yet. Both, or it stays Underway.                        */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(ROOT, 'src/app.js'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'src/styles.css'), 'utf8');
const A = app.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

let pass = 0, fail = 0;
const ok = (n, c, d) => { c ? (pass++, console.log('PASS  ' + n)) : (fail++, console.log('FAIL  ' + n + (d ? '  -> ' + d : ''))); };
ok('stripper works', !/still says Underway/.test(A));

// ── Lift the real functions and run them ────────────────
const endSrc = app.slice(app.indexOf('function tournamentEndMs(t)'), app.indexOf('const TOURN_END_GRACE_MS'));
const tournamentEndMs = new Function('return (' + endSrc + ')')();

const statusSrc = app.slice(app.indexOf('function tournamentStatus(t)'), app.indexOf('function renderTournamentBanner()'));
function makeStatus(now, liveGames) {
  return new Function('_liveGames', '_tournDaysAway', 'Date', 'tournamentEndMs', 'TOURN_END_GRACE_MS',
    statusSrc + '; return tournamentStatus;')(
      liveGames,
      function (ms) { return 'in ' + Math.ceil((ms - now) / 86400000) + ' days'; },
      Object.assign(function () {}, Date, { now: () => now }),
      tournamentEndMs,
      8 * 60 * 60 * 1000);
}

// ── Every real date string in the app parses ────────────
const a = app.indexOf('const TOURNAMENTS = {');
let i = app.indexOf('{', a), d = 0, end = -1;
for (; i < app.length; i++) { if (app[i] === '{') d++; else if (app[i] === '}') { d--; if (d === 0) { end = i + 1; break; } } }
const T = eval('(' + app.slice(app.indexOf('{', a), end) + ')');
const events = [];
Object.keys(T).forEach(sec => (T[sec] || []).forEach(t => events.push(t)));

ok('found the tournament list', events.length > 10, String(events.length));
//  "a day in its date string" means a month followed by a day
//  number. The first version of this matched any digits, which
//  "Mar 2027" satisfies via the year — so it demanded a parse from
//  the five events that deliberately have no day.
//  The lookahead matters: without it "Mar 2027" matches via the
//  first two digits of the YEAR, and the test then demands a parse
//  from the five events that deliberately carry no day at all.
const dated = events.filter(t => /[A-Za-z]{3}[a-z]*\s+\d{1,2}(?!\d)/.test(String(t.dates || '')));
const parsed = dated.filter(t => tournamentEndMs(t) != null);
ok('every tournament with a day in its date string parses',
  parsed.length === dated.length,
  dated.filter(t => tournamentEndMs(t) == null).map(t => t.id + ':' + t.dates).join(' | '));

events.forEach(function (t) {
  const e = tournamentEndMs(t);
  if (e == null) return;
  ok(t.id + ': end is not before start', !t.startMs || e >= t.startMs,
    t.dates + ' -> ' + new Date(e).toDateString());
});

//  The cross-month case is the one a naive regex gets wrong: it
//  matches the opening half and returns March instead of April.
const ncaa = events.find(t => t.id === 'ncaa-2027');
if (ncaa) {
  const e = new Date(tournamentEndMs(ncaa));
  ok('a cross-month range ends in the SECOND month',
    e.getMonth() === 3 && e.getDate() === 5, e.toDateString());
}
ok('a vague date never resolves', tournamentEndMs({ dates: 'Mar 2027' }) === null,
  'a null end means it can never claim the event is finished');
ok('no date at all is safe', tournamentEndMs({}) === null && tournamentEndMs(null) === null);
ok('an explicit endMs wins over the string',
  tournamentEndMs({ endMs: 12345, dates: 'Mar 2027' }) === 12345);

// ── The state machine ───────────────────────────────────
const FEAST = { id: 'feast-2026', dates: 'Nov 23–28, 2026', startMs: new Date('2026-11-23').getTime() };
const endOfFeast = tournamentEndMs(FEAST);
const DAY = 86400000;

const before = makeStatus(FEAST.startMs - 3 * DAY, {})(FEAST);
ok('before it starts: upcoming', before.state === 'upcoming', JSON.stringify(before));

const during = makeStatus(FEAST.startMs + 1 * DAY, { g1: { completed: true } })(FEAST);
ok('mid-event with everything so far complete is still UNDERWAY',
  during.state === 'underway', JSON.stringify(during));
ok('  (this is the 2am-on-night-two trap)', during.state !== 'final');

const justAfter = makeStatus(endOfFeast + 1000, { g1: { completed: true } })(FEAST);
ok('one second past the end is NOT yet final', justAfter.state === 'underway',
  'the grace period exists for a late tip on the last night');

const after = makeStatus(endOfFeast + 2 * DAY, { g1: { completed: true }, g2: { completed: true } })(FEAST);
ok('two days later with every game complete: FINAL', after.state === 'final', JSON.stringify(after));

const stillPlaying = makeStatus(endOfFeast + 2 * DAY, { g1: { completed: true }, g2: { completed: false } })(FEAST);
ok('past the end but a game is unfinished: FINISHING, not final',
  stillPlaying.state === 'finishing', JSON.stringify(stillPlaying));
ok('  (a delayed final must not be declared over)', stillPlaying.state !== 'final');

const noFeed = makeStatus(endOfFeast + 2 * DAY, {})(FEAST);
ok('past the end with no game data: trust the schedule', noFeed.state === 'final', JSON.stringify(noFeed));

const vague = makeStatus(Date.parse('2027-06-01'), {})({ id: 'x', dates: 'Mar 2027', startMs: Date.parse('2027-03-06') });
ok('an unparseable date never goes final', vague.state === 'underway',
  'being stuck on Underway is better than falsely declaring a result');

// ── Wiring ──────────────────────────────────────────────
ok('the banner asks for the status', /const st = tournamentStatus\(t\);/.test(A));
ok('and renders Final', /tb-final">Final</.test(A));
ok('and Finishing', /Finishing</.test(A));
ok('the old always-underway line is gone',
  !/\(away \? '<span class="tb-countdown">' \+ away \+ '<\/span>' : '<span class="tb-countdown tb-live">Underway<\/span>'\)/.test(A));
ok('Final is styled differently from live', /\.tb-countdown\.tb-final \{/.test(css));

ok('a finished, unarchived event offers close-out',
  /tournamentStatus\(t\)\.state === 'final' &&/.test(A) && /tbCloseOutBtn/.test(A),
  'otherwise the result is lost when the next tournament is chosen');
ok('it is commissioner-only', /isCom && tournamentStatus\(t\)\.state === 'final'/.test(A));
ok('and hidden once already archived', /!\(state\.seasonHistory && state\.seasonHistory\[t\.id\]\)/.test(A));
ok('the button is wired', /co\.addEventListener\('click', closeOutTournament\)/.test(A));
ok('tournamentStatus writes nothing', !/save\(|saveState\(|\.set\(/.test(statusSrc));

const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const build = (sw.match(/BUILD = '(\d+)'/) || [])[1];
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
ok('CACHE_NAME matches BUILD', sw.includes('tipoff-v' + build), build);
ok('index.html asks for it', [...new Set(html.match(/\?v=(\d+)/g) || [])].join() === '?v=' + build, build);

console.log('\n' + pass + '/' + (pass + fail) + ' tournament status checks pass');
process.exit(fail ? 1 : 0);
