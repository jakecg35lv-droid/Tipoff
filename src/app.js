/* ══════════════════════════════════════════════════════════
   TIPOFF FANTASY: app.js
   Vanilla JS, no frameworks, localStorage persistence
══════════════════════════════════════════════════════════ */

'use strict';

// ── SCHOOL COLORS (primary color per school, no logos for copyright) ────
const SCHOOL_COLORS = {
  'Auburn': '#E87722',
  'Michigan State': '#18453B',
  'Iowa State': '#C8102E',
  'Texas A&M': '#500000',
  'Michigan': '#00274C',
  'Mississippi': '#CE1126',
  'Marquette': '#003082',
  'Louisville': '#AD0000',
  'Creighton': '#005CA9',
  'New Mexico': '#BA0C2F',
  'San Diego State': '#CC0033',
  'UC San Diego': '#182B49',
  'Yale': '#00356B',
  'Lipscomb': '#4F2D7F',
  'Bryant': '#C8102E',
  'High Point': '#4F2D7F',
  'Duke': '#001A57',
  'Alabama': '#9E1B32',
  'Wisconsin': '#C5050C',
  'Arizona': '#0C234B',
  'Ohio State': '#BB0000',
  'Illinois': '#E84A27',
  'Xavier': '#002F6C',
  'Indiana': '#990000',
  'Iowa': '#FFCD00',
  'Vanderbilt': '#866D4B',
  'McNeese State': '#005DAA',
  'Liberty': '#002868',
  'Morehead State': '#002F6C',
  'Winthrop': '#990000',
  'SIU Edwardsville': '#C8102E',
  'Houston': '#C8102E',
  'Tennessee': '#FF8200',
  'Kentucky': '#0033A0',
  'Purdue': '#CEB888',
  'Gonzaga': '#002967',
  'Baylor': '#003015',
  "St. John's": '#C8102E',
  'Georgia': '#BA0C2F',
  'Florida': '#003087',
  'Oregon': '#154733',
  'Texas': '#BF5700',
  'UCLA': '#2D68C4',
  'Akron': '#005EB8',
  'Long Beach State': '#231F20',
  'Texas Southern': '#002147',
  'Kansas': '#0051A5',
  'UConn': '#000E2F',
  'Arkansas': '#9D2235',
  'North Carolina': '#4B9CD3',
  'Villanova': '#003366',
  'Clemson': '#F66733',
  'Georgetown': '#041E42',
  'Syracuse': '#D44500',
  'Virginia': '#232D4B',
  'Pittsburgh': '#003594',
  'Penn State': '#001E44',
  'Grand Canyon': '#522498',
  'Vermont': '#007A53',
  'Samford': '#003087',
  'Montana State': '#003B71',
  'Longwood': '#003B71',
  'Louisiana State': '#461D7C',
  'LSU': '#461D7C',
  'Notre Dame': '#0C2340',
  'Miami': '#005030',
  'Florida State': '#782F40',
  'Missouri': '#F1B82D',
  'Oklahoma': '#841617',
  'Oklahoma State': '#FF6600',
  'TCU': '#4D1979',
  'West Virginia': '#002855',
  'NC State': '#CC0000',
  'Wake Forest': '#9E7E38',
  'Memphis': '#003087',
  'Cincinnati': '#E00122',
  'Temple': '#9D2235',
  'Connecticut': '#000E2F',
  'Dayton': '#C8102E',
  'Richmond': '#003366',
  'VCU': '#FDBD10',
  'St. Mary\'s': '#002366',
  'BYU': '#002E5D',
  'Utah State': '#00263A',
  'Nevada': '#003366',
  'Boise State': '#0033A0',
  'Colorado State': '#1E4D2B',
  'Colorado': '#CFB87C',
  'Arizona State': '#8C1D40',
  'Utah': '#CC0000',
  'Washington': '#4B2E83',
  'Stanford': '#8C1515',
  'California': '#003262',
  'USC': '#990000',
  'Saint Louis': '#003DA5',
  'Davidson': '#CC0000',
  'Wichita State': '#000000',
  'Middle Tennessee': '#0066CC',
  'Belmont': '#003087',
  'Murray State': '#002147',
  'Eastern Washington': '#A10022',
  'Oral Roberts': '#002868',
  'Abilene Christian': '#582C83',
  'Drake': '#004B8D',
  'Colgate': '#821019',
  'North Texas': '#00853E',
  'James Madison': '#450084',
  'UAB': '#1E6B52',
  'Chattanooga': '#002855',
  'Furman': '#582C83',
  'Howard': '#003A63',
  'Kennesaw State': '#FDBB30',
  'UNC Asheville': '#003366',
  'Montana': '#990000',
};

function normalizeName(name) {
  const map = {
    'UConn': 'UConn', 'Uconn': 'UConn', 'UCONN': 'UConn',
    'UNC': 'North Carolina', 'North Carolina (UNC)': 'North Carolina',
    'Vandy': 'Vanderbilt',
    'LSU': 'Louisiana State',
    'Ole Miss': 'Mississippi',
    'Ole Miss (Mississippi)': 'Mississippi',
    "St John's": "St. John's", 'St Johns': "St. John's"
  };
  return map[name] || name;
}

function getSchoolLogoHTML(college, size) {
  const sz = size || 28;
  const norm = normalizeName(college || '');
  const color = SCHOOL_COLORS[norm] || SCHOOL_COLORS[college] || '#1e2235';
  const initials = (college || '?').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const fontSize = Math.max(7, Math.round(sz * 0.36));
  // Luminance check for text contrast
  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  const isLight = (r * 299 + g * 587 + b * 114) / 1000 > 145;
  const textColor = isLight ? 'rgba(0,0,0,0.82)' : 'rgba(255,255,255,0.93)';
  //  background-COLOR, not the background shorthand. The shorthand
  //  resets background-image, which kills the depth gradient the
  //  stylesheet layers on top of the school colour.
  //  sb-light flips the rim and text-shadow for pale school colours
  //  (Oregon yellow, Syracuse orange), which otherwise lose their
  //  letterforms against a dark panel.
  return '<span class="school-badge' + (isLight ? ' sb-light' : '') + '" style="width:' + sz + 'px;height:' + sz + 'px;background-color:' + color + ';font-size:' + fontSize + 'px;color:' + textColor + ';">' + initials + '</span>';
}

// ── BLOCKED TERMS ─────────────────────────────────────────
const BLOCKED_TERMS = ['admin', 'fuck', 'shit', 'bitch', 'asshole', 'nigger', 'cunt', 'faggot'];
function containsBlockedTerm(str) {
  const lower = str.toLowerCase();
  return BLOCKED_TERMS.some(t => lower.includes(t));
}

// ── STATE ─────────────────────────────────────────────────
const defaultState = {
  leagueId: null,
  leagueCode: null,
  commissioner: null,
  leagueName: 'My League',
  managers: [],
  rounds: 8,
  queues: {},               // manager -> ordered player ids
  bracketOverrides: {},   // "Region|rnd|match" -> team name, commissioner corrections
  currentPickIndex: 0,
  drafted: {},
  pickTimerSeconds: 90,
  pickTimerStartedAt: null,
  timerRunning: false,
  scoring: {
    active: ['points', 'rebounds', 'assists', 'steals', 'blocks'],
    weights: { points: 1, rebounds: 1.2, assists: 1.5, steals: 2, blocks: 2 }
  },
  players: [],
  activityFeed: [],
  trades: [],
  waivers: [],
  prevRankings: [],
  selectedTournament: null,
  maxManagers: 8,
  draftScheduledAt: null,

  // ── Season history ───────────────────────────────────────
  //  A MAP keyed by tournamentId, deliberately not an array.
  //  Firestore's merge:true replaces arrays wholesale, so a manager on
  //  a stale phone writing anything would blow away every tournament
  //  archived since their last read. Maps merge key by key, so two
  //  devices can each add a different tournament and both survive.
  //
  //  Shape of each entry: see archiveTournamentResult().
  seasonHistory: {}
};
// ── Fresh state, never a shared reference ─────────────────
//  freshState() is SHALLOW: every copy ends up
//  sharing defaultState's nested objects. Draft a player in one league
//  and defaultState.drafted itself is mutated, so the next league you
//  create starts with those picks already made — and the same goes for
//  queues, bracketOverrides, managers, activityFeed and the scoring
//  weights. Thirteen places copied it this way.
//
//  structuredClone gives each league genuinely its own objects.
function freshState() {
  if (typeof structuredClone === 'function') return structuredClone(defaultState);
  return JSON.parse(JSON.stringify(defaultState));   // older browsers
}


let state = freshState();
let timerInterval = null;
let poolSortCol = 'fpts';
let poolSortDir = 'desc';
let playerPoolSortCol = 'fpts';
let playerPoolSortDir = 'desc';
let pendingPickPlayerId = null;
//  The pickNumber the confirm modal was opened for, so the confirm can
//  refuse if the draft has moved on since.
let pendingPickNumber = null;
let tutStep = 0;
let simPrevRankings = [];
let expandedTeams = new Set();

// ── PERSISTENCE ───────────────────────────────────────────
// ── The player pool is reference data, never saved state ──
//  saveState used to serialize the WHOLE state object, player pool
//  included, and loadState restored it verbatim — only falling back to
//  window.MM_PLAYERS when the stored array was missing or empty. So a
//  browser that had ever loaded the app kept its original pool frozen
//  in localStorage forever, and regenerating data/players.js changed
//  nothing for existing users. That is how retired players survived a
//  full rebuild of the file.
//
//  players.js is now the single source of truth. Only draft results
//  and league settings persist.
function _stateForStorage() {
  const copy = Object.assign({}, state);
  delete copy.players;
  copy.poolVersion = POOL_VERSION;
  return copy;
}

function saveState() {
  state.lastSaved = Date.now();
  try {
    const payload = JSON.stringify(_stateForStorage());
    localStorage.setItem('mmfantasy-state', payload);
    if (state.leagueId) {
      localStorage.setItem('mmfantasy-league-' + state.leagueId, payload);
      updateLeaguesIndex();
      _saveLeagueToFirestore();
    }
  } catch (e) { console.error('saveState', e); }
}

function loadState() {
  try {
    const raw = localStorage.getItem('mmfantasy-state');
    if (raw) {
      const parsed = JSON.parse(raw);
      state = Object.assign(freshState(), parsed);
      state.scoring = Object.assign(freshState().scoring, parsed.scoring || {});
      state.scoring.weights = Object.assign({}, defaultState.scoring.weights, (parsed.scoring || {}).weights || {});
      rehydratePlayerPool(parsed.poolVersion);
      return true;
    }
  } catch (e) { console.error('loadState', e); }
  return false;
}

function updateLeaguesIndex() {
  try {
    const raw = localStorage.getItem('mmfantasy-leagues');
    const leagues = raw ? JSON.parse(raw) : [];
    const totalPicks = buildDraftOrder().length;
    const donePicks = state.currentPickIndex;
    const pct = totalPicks > 0 ? Math.round((donePicks / totalPicks) * 100) : 0;
    const entry = {
      leagueId: state.leagueId,
      leagueCode: state.leagueCode,
      leagueName: state.leagueName,
      commissioner: state.commissioner,
      managers: state.managers,
      draftPct: pct,
      lastActive: Date.now(),
      tournamentName: state.selectedTournament ? state.selectedTournament.name : null
    };
    const idx = leagues.findIndex(l => l.leagueId === state.leagueId);
    if (idx >= 0) leagues[idx] = entry;
    else leagues.push(entry);
    localStorage.setItem('mmfantasy-leagues', JSON.stringify(leagues));
  } catch (e) { console.error('updateLeaguesIndex', e); }
}

// ── SESSION ───────────────────────────────────────────────
function getSession() {
  try {
    const raw = localStorage.getItem('mmfantasy-session');
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}
function setSession(name, email, uid) {
  try { localStorage.setItem('mmfantasy-session', JSON.stringify({ name, email, uid: uid || null })); } catch (e) { }
}
//  Key families that belong to a signed-in person rather than to the
//  device. Everything here must go when the account changes.
//  'mm_theme', 'tipoff-season-theme' and 'mmfantasy-notif*' are
//  deliberately NOT here: they are device preferences, and wiping a
//  friend's dark-mode setting is not a privacy fix.
const USER_SCOPED_PREFIXES = [
  'mmfantasy-state',
  'mmfantasy-leagues',
  'mmfantasy-league-',
  'mmfantasy-code-',
  'mmfantasy-bracket-',
  'mmfantasy-chat-',
  'mmfantasy-chat-read-',
  'mmfantasy-chat-hidden-',
  'mmfantasy-avatar-',
  'mmfantasy-accent',
  'tipoff-season-v1',      // covers the ':<uid>' scoped buckets too
  //  Signing out must not leave a pointer into the league the
  //  previous account was looking at. It is uid-scoped, so the next
  //  person would not load it — but it would sit there forever, and
  //  the same person signing back in should land on their list, not
  //  mid-league.
  'tipoff-last-view'
];

function clearUserScopedStorage() {
  let keys = [];
  try { for (let i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i)); }
  catch (e) { return; }
  keys.forEach(k => {
    if (!k) return;
    if (USER_SCOPED_PREFIXES.some(p => k === p || k.indexOf(p) === 0)) {
      try { localStorage.removeItem(k); } catch (e) { /* ignore */ }
    }
  });
}

function clearSession() {
  //  This removed exactly two keys, which left the previous account's
  //  My Leagues list, cached league blobs, brackets, chats, avatar and
  //  — worst of all — their entire season league sitting on the device
  //  for the next person who signed in.
  //
  //  Record the uid we are leaving BEFORE deleting the session. Both
  //  "has the user changed?" checks compared against getSession(),
  //  which this function had just deleted, so on the ordinary
  //  sign-out then sign-in path they saw no previous user and skipped
  //  the cleanup entirely. A separate breadcrumb survives that.
  try {
    const s = getSession();
    if (s && s.uid) localStorage.setItem('mmfantasy-last-uid', s.uid);
  } catch (e) { /* ignore */ }

  localStorage.removeItem('mmfantasy-session');
  clearUserScopedStorage();
}

// ── FIREBASE HELPERS ──────────────────────────────────────
let _leagueUnsubscribe = null;

function _fbErrorMsg(code) {
  const msgs = {
    'auth/email-already-in-use': 'An account with this email already exists.',
    'auth/invalid-email': 'Invalid email address.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password.',
    'auth/too-many-requests': 'Too many attempts. Try again later.',
    'auth/invalid-credential': 'Invalid email or password.',
    'auth/network-request-failed': 'Network error. Check your connection.',
  };
  return msgs[code] || 'Something went wrong. Please try again.';
}

function _saveLeagueToFirestore() {
  if (!window._db || !state.leagueCode) return;
  const toSave = Object.assign({}, state);
  delete toSave.players; // static, large — loaded from players.js

  // ── Never overwrite the manager list ────────────────────
  //  Firestore's merge:true does NOT deep-merge arrays, it replaces
  //  the whole field. So a client holding a stale roster would wipe
  //  out anyone who joined since its last read — a manager silently
  //  disappearing mid-draft. arrayUnion makes the write additive and
  //  atomic, so two people joining at once cannot clobber each other.
  const mgrs = Array.isArray(state.managers) ? state.managers.filter(Boolean) : [];
  delete toSave.managers;

  toSave._updatedAt = firebase.firestore.FieldValue.serverTimestamp();
  toSave._commissionerUid = (window._fbUser && window._fbUser.uid) || null;
  if (mgrs.length) {
    toSave.managers = firebase.firestore.FieldValue.arrayUnion.apply(null, mgrs);
  }

  window._db.collection('leagues').doc(state.leagueCode).set(toSave, { merge: true })
    .catch(e => console.warn('[Firestore] saveLeague failed:', e.message));
}

/**
 * Remove a manager. This is the ONLY path that may shrink the roster,
 * because _saveLeagueToFirestore is additive by design and cannot.
 */
function removeManagerRemote(name) {
  if (!window._db || !state.leagueCode || !name) return Promise.resolve();
  return window._db.collection('leagues').doc(state.leagueCode).update({
    managers: firebase.firestore.FieldValue.arrayRemove(name),
    lastSaved: Date.now(),
  }).catch(e => console.warn('[Firestore] removeManager failed:', e.message));
}

/*  Tear down a league that no longer exists, then say so. Order
    matters: drop the listener first so nothing re-applies, clear the
    local copies so a reload cannot resurrect it, then show the
    notice and land on the splash. */
function _onLeagueDeleted(code) {
  if (_onLeagueDeleted._seen === code) return;      // one notice per league
  _onLeagueDeleted._seen = code;

  const name = (state && state.leagueName) || 'That league';
  if (_leagueUnsubscribe) { try { _leagueUnsubscribe(); } catch (e) { } _leagueUnsubscribe = null; }
  try { clearInterval(timerInterval); } catch (e) { }

  try {
    const id = localStorage.getItem('mmfantasy-code-' + code);
    if (id) localStorage.removeItem('mmfantasy-league-' + id);
    localStorage.removeItem('mmfantasy-code-' + code);
  } catch (e) { }
  //  Drop it from the account list too, or it keeps appearing on
  //  every device with a code that no longer resolves.
  try { forgetLeagueMembership(code); } catch (e) { }
  try { window.TipoffView && window.TipoffView.clear(); } catch (e) { }

  state = freshState();
  state.players = poolForCurrentTournament();
  try { track('league_deleted_remote', {}); } catch (e) { }
  window.TipoffLeagueGone(name, function () { showSplash(); });
}

function _subscribeLeague(code) {
  if (_leagueUnsubscribe) { _leagueUnsubscribe(); _leagueUnsubscribe = null; }
  if (!window._db || !code) return;
  _leagueUnsubscribe = window._db.collection('leagues').doc(code)
    .onSnapshot({ includeMetadataChanges: true }, doc => {
      if (!doc.exists) {
        /*  Deleted. Only act on a SERVER answer — Firestore serves a
            cached snapshot first and an empty cache is not evidence
            of anything — and only for the league we are actually
            sitting in, so a stale listener cannot evict someone from
            a different one. */
        const fromCache = !!(doc.metadata && doc.metadata.fromCache);
        if (!fromCache && state && state.leagueCode === code) _onLeagueDeleted(code);
        return;
      }
      const data = doc.data();

      // ── Managers are merged, never compared ──────────────
      //  lastSaved is Date.now() from whichever DEVICE wrote it, so the
      //  timestamp guard below is really comparing two different
      //  computers' clocks. A phone a second behind a laptop makes the
      //  laptop treat a real join as stale and discard it forever.
      //  Roster membership is too important to lose to clock skew, so
      //  it is unioned unconditionally and never removed by a remote
      //  snapshot.
      const remoteMgrs = Array.isArray(data.managers) ? data.managers : [];
      const localMgrs  = Array.isArray(state.managers) ? state.managers : [];
      const merged     = localMgrs.slice();
      let joined       = [];

      remoteMgrs.forEach(function (m) {
        if (m && merged.indexOf(m) === -1) { merged.push(m); joined.push(m); }
      });

      const remoteTs = data.lastSaved || 0;
      const localTs = state.lastSaved || 0;

      /*  ── A draft must not depend on two laptops agreeing ──────
          The rule below is `remoteTs > localTs + 1000`, and
          lastSaved is Date.now() from whichever DEVICE wrote it.
          The comment above already notes that this compares two
          different computers' clocks — which is why MANAGERS are
          unioned separately. Picks were never given the same
          protection.

          Modelled: with clocks 30 seconds apart and picks 20 seconds
          apart, the device whose clock is BEHIND writes a lastSaved
          lower than what the other already holds, so its pick is
          ignored outright and the two devices permanently disagree
          about who has been drafted. The faster the draft, the less
          skew it takes — during an autopick cascade picks land
          seconds apart.

          currentPickIndex is already a monotonic counter: every pick
          advances it by exactly one, on every device, with no clock
          involved. So during a draft, trust THAT. The timestamp rule
          still governs everything else (settings, scoring, roster
          edits), where it is adequate and where no counter exists. */
      /*  ── Measure this device's clock offset from the writer ──
          pickTimerStartedAt is an absolute Date.now() taken from
          whichever device started the clock, and getRemainingSeconds
          compares it against OUR Date.now(). Phone and laptop clocks
          routinely differ by tens of seconds, so a device running
          behind sees a far longer countdown and one running ahead
          opens its turn already expired. The season module hit both
          and fixed them this way; this path never got it.

          lastSaved is written by the same clock in the same write, so
          the gap between it and ours when the snapshot lands IS that
          writer's offset. Latency inflates it by a few hundred ms,
          which is noise next to the drift this cancels.           */
      if (typeof data.lastSaved === 'number' && data.lastSaved > 0) {
        const observed = data.lastSaved - Date.now();
        //  A wild value means a broken device clock; trusting it
        //  would be worse than ignoring it.
        _clockSkew = Math.abs(observed) > 6 * 3600e3 ? 0 : observed;
      }

      const remoteIdx = typeof data.currentPickIndex === 'number' ? data.currentPickIndex : -1;
      const localIdx = typeof state.currentPickIndex === 'number' ? state.currentPickIndex : -1;
      const draftMovedOn = remoteIdx > localIdx;

      if (draftMovedOn || remoteTs > localTs + 1000) { // 1s buffer to avoid echo
        _applyLeagueState(data);
        state.managers = merged;       // keep anyone the remote doc lacked
        try { localStorage.setItem('mmfantasy-league-' + state.leagueId, JSON.stringify(state)); } catch (e) { }
        render();
        //  A pick landing is not "League updated" — it is the draft
        //  moving, which the board already shows.
        if (!draftMovedOn) toast('League updated.', 'info');
        return;
      }

      // Remote looked "older" but carried a manager we do not have.
      // That is the clock-skew case. Apply just the roster change.
      if (joined.length) {
        state.managers = merged;
        try { localStorage.setItem('mmfantasy-league-' + state.leagueId, JSON.stringify(state)); } catch (e) { }
        render();
        joined.forEach(function (m) { addActivity(esc(m) + ' joined the league'); });
        toast(joined.join(', ') + (joined.length === 1 ? ' joined' : ' joined') + ' the league', 'success');
        track('league_joined', { managers: merged.length, observed_by: 'commissioner' });
      }
    }, e => console.warn('[Firestore] snapshot error:', e));
}

// ── DRAFT ORDER ───────────────────────────────────────────
function buildDraftOrder() {
  /*  ── The order is FROZEN once the draft starts ─────────────
      This read state.managers live, and the snapshot handler
      unions in any manager it sees — unconditionally, including
      mid-draft. Nothing stopped somebody joining after the first
      pick either.

      One late joiner therefore reshaped the entire snake.
      Modelled on a 4-manager, 3-round draft with 5 picks made:
      ALL SEVEN remaining picks changed hands, the five completed
      picks no longer matched their slots, and undoLastPick — which
      finds its entry by label — looked for "R2P1 by Ali" at a slot
      that had become "R1P5 by Nic".

      draftOrderManagers is captured when the draft starts and is
      what the order is built from thereafter. Falling back to
      state.managers keeps any draft that began before this shipped
      working exactly as it did.                                 */
  const mgrs = (Array.isArray(state.draftOrderManagers) && state.draftOrderManagers.length)
    ? state.draftOrderManagers
    : state.managers;
  if (!mgrs || mgrs.length === 0) return [];
  const order = [];
  for (let r = 1; r <= state.rounds; r++) {
    const fwd = r % 2 === 1;
    const list = fwd ? mgrs.slice() : mgrs.slice().reverse();
    list.forEach((m, i) => {
      order.push({ manager: m, round: r, pick: i + 1, pickNumber: order.length + 1, label: 'Round ' + r + ', Pick ' + (i + 1) });
    });
  }
  return order;
}

function currentPick() {
  const order = buildDraftOrder();
  return order[state.currentPickIndex] || null;
}

function isDraftComplete() {
  return state.managers.length > 0 && state.currentPickIndex >= buildDraftOrder().length;
}

function isCommissioner() {
  if (!state.commissioner) return false;
  const s = getSession();
  if (!s) return false;
  if (s.name === state.commissioner) return true;
  // Fallback: match by email (handles name changes / stale localStorage)
  if (state.commissionerEmail && s.email && s.email.toLowerCase() === state.commissionerEmail.toLowerCase()) return true;
  return false;
}

// ── FPTS ─────────────────────────────────────────────────
/*  ── EARNED points. Zero until a ball goes up. ───────────────
    `player.stats` means ONE thing: cumulative fantasy production in
    THIS tournament. It starts at zero and is only ever written by
    the live stat feed.

    It did not used to. The pool was seeded straight from
    data/players.js, whose `stats` are LAST SEASON'S PER-GAME
    AVERAGES, and this function summed them as though they had been
    scored. On 23 Nov 2026, before a single Feast Week game had
    tipped, Teams & Rosters showed "166.2 Fantasy Points" for a roster
    that had earned nothing. Not a crash, not a blank — a confident,
    completely wrong number, of exactly the kind a league believes.

    The rate still exists, on `player.seasonAvg`, and the draft board
    reads it through seasonFPTS() below. Two meanings, two fields,
    two function names. Do not merge them again.                   */
function calcFPTS(player) {
  const w = state.scoring.weights;
  const active = state.scoring.active || [];
  const s = player.stats || {};
  let total = 0;
  if (active.includes('points')) total += (s.points || 0) * (w.points || 1);
  if (active.includes('rebounds')) total += (s.rebounds || 0) * (w.rebounds || 1);
  if (active.includes('assists')) total += (s.assists || 0) * (w.assists || 1);
  if (active.includes('steals')) total += (s.steals || 0) * (w.steals || 1);
  if (active.includes('blocks')) total += (s.blocks || 0) * (w.blocks || 1);
  return Math.round(total * 10) / 10;
}

/*  ── RATE. What he averaged last season, per game. ───────────
    This is the draft board's number: who is worth picking. It is a
    forecast, never a score, and it must never be added to a team
    total or shown anywhere that says "Fantasy Points" without the
    word projected next to it.

    Falls back to `stats` only for a player with no seasonAvg at all,
    which can only happen for a pool built before seasonAvg existed.
    On a current pool that fallback is unreachable, and it reads zero
    rather than a tournament total because the two are now disjoint. */
function seasonFPTS(player) {
  const w = state.scoring.weights;
  const active = state.scoring.active || [];
  const s = (player && (player.seasonAvg || player._legacyStats)) || {};
  let total = 0;
  if (active.includes('points')) total += (s.points || 0) * (w.points || 1);
  if (active.includes('rebounds')) total += (s.rebounds || 0) * (w.rebounds || 1);
  if (active.includes('assists')) total += (s.assists || 0) * (w.assists || 1);
  if (active.includes('steals')) total += (s.steals || 0) * (w.steals || 1);
  if (active.includes('blocks')) total += (s.blocks || 0) * (w.blocks || 1);
  return Math.round(total * 10) / 10;
}

// ── A manager's total fantasy points ─────────────────────
//  This function was called in eleven places — the home hero leader,
//  the right panel, the standings table, the season archive — and
//  defined in none of them. Every call threw a ReferenceError, and
//  because renderStandings and renderRightPanel are both wrapped in
//  try/catch by navigateTo, the whole Standings page rendered blank
//  with nothing but a console warning to show for it.
//
//  It sums calcFPTS across the manager's roster, which is what all
//  eleven call sites were already assuming it did.
function managerFPTS(managerName) {
  let total = 0;
  Object.keys(state.drafted || {}).forEach(function (pid) {
    if (state.drafted[pid].manager !== managerName) return;
    const p = (state.players || []).find(function (x) { return x.id === pid; });
    if (p) total += calcFPTS(p);
  });
  return Math.round(total * 10) / 10;
}

function managerRoster(managerName) {
  return Object.entries(state.drafted)
    .filter(([, d]) => d.manager === managerName)
    .map(([pid, d]) => {
      const p = (state.players || []).find(x => x.id === pid);
      return p ? Object.assign({}, p, { _pick: d }) : null;
    }).filter(Boolean);
}

// ── ACTIVITY FEED ─────────────────────────────────────────
function addActivity(msg) {
  if (!Array.isArray(state.activityFeed)) state.activityFeed = [];
  state.activityFeed.unshift({ msg, ts: Date.now() });
  if (state.activityFeed.length > 60) state.activityFeed.pop();
}

function timeAgo(ts) {
  const diff = Math.floor((Date.now() - ts) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return Math.floor(diff / 60) + 'm ago';
  if (diff < 86400) return Math.floor(diff / 3600) + 'h ago';
  return Math.floor(diff / 86400) + 'd ago';
}

// ── TOAST ─────────────────────────────────────────────────
function toast(msg, type) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const t = document.createElement('div');
  t.className = 'toast toast-' + (type || 'info');
  t.textContent = msg;
  container.appendChild(t);
  t.addEventListener('click', () => dismissToast(t));
  setTimeout(() => dismissToast(t), 3200);
}

function dismissToast(el) {
  if (!el.parentNode) return;
  el.classList.add('toast-out');
  setTimeout(() => el.remove(), 300);
}

/* ══════════════════════════════════════════════════════════
   LAST VIEW — survive a reload

   A refresh used to dump you on the tournament home page no matter
   where you were. Worse, with two modes in one app, reloading inside
   a SEASON league could land you in a completely different league,
   because boot only ever considered the tournament state.

   One record, scoped per user so two accounts on one machine cannot
   restore into each other's league:

     { mode: 'season' | 'tournament', code, page, at }

   Written on every page change; read exactly once per page load.
   Reading once matters — restoring on every splash render would trap
   someone who deliberately left a league, reopening it under them
   every time they tried to get out.
══════════════════════════════════════════════════════════ */
const LAST_VIEW_KEY = 'tipoff-last-view';
let _viewRestored = false;          // one restore per page load, see above

/*  ── The uid has to be available SYNCHRONOUSLY ─────────────
    _uid() reads window._auth.currentUser, which Firebase fills in
    asynchronously. Every boot path below runs `lastViewWantsSeason()`
    to decide season-vs-tournament, and two of them run while that is
    still null — the branches that fall back to a localStorage session
    when Firebase reports no user. On those, _uid() is null by
    definition, not just sometimes.

    The consequence was the bug: the season module WRITES the record
    under `tipoff-last-view:<realUid>` once auth has landed, and boot
    READS `tipoff-last-view:anon`. Different key, nothing found, so
    the gate said "not season" and enterLeague() dropped the user into
    whatever tournament league state.leagueId happened to hold.

    The session in localStorage carries the uid and is readable with
    no network and no Firebase, so it closes the window.          */
function _sessionUid() {
  try { const s = getSession(); return (s && s.uid) || ''; } catch (e) { return ''; }
}
function _viewUid() {
  let uid = '';
  try { uid = _uid() || ''; } catch (e) { }
  return uid || _sessionUid() || '';
}
function _lastViewKey() {
  return LAST_VIEW_KEY + ':' + (_viewUid() || 'anon');
}
function rememberView(mode, code, page) {
  if (!mode || !page) return;
  try {
    localStorage.setItem(_lastViewKey(), JSON.stringify({
      mode: mode, code: code || null, page: page, at: Date.now()
    }));
  } catch (e) { /* private mode or quota */ }
}
function readLastView() {
  try {
    /*  Strictly per-uid. An earlier draft of this fix also scanned
        for records under OTHER uids as a last resort, which broke
        account isolation for no gain: _viewUid() already falls back
        to the session's uid, and the only case it cannot cover is
        "no session either" — where boot shows the landing page and
        never consults this at all.                                */
    const raw = localStorage.getItem(_lastViewKey());
    const v = raw ? JSON.parse(raw) : null;
    if (!v || !v.mode || !v.page) return null;
    //  A fortnight-old view is not where you "were", it is archaeology.
    //  Falling back to home is kinder than reopening a finished league.
    if (Date.now() - (v.at || 0) > 14 * 864e5) return null;
    return v;
  } catch (e) { return null; }
}
function clearLastView() {
  try { localStorage.removeItem(_lastViewKey()); } catch (e) { }
}
/*  ── Arriving from outside is not the same as refreshing ───
    Following a link from tipofffantasy.com or trivia.tipofffantasy.com
    should land on the league list — that person is starting
    something, not resuming it. Refreshing should resume.

    document.referrer alone cannot tell these apart: browsers keep the
    original referrer across a reload, so a refresh deep inside a
    league still looks like it came from the marketing site.

    Navigation Timing can. type 'reload' is a refresh, 'back_forward'
    is history, 'navigate' is a fresh arrival — and only then does the
    referrer's host decide. No referrer at all (typed, bookmark, or a
    PWA launched from the home screen) counts as resuming, because
    those are the ways a regular player opens the app.             */
function cameFromExternalLink() {
  try {
    let type = '';
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (nav && nav.type) type = nav.type;
    else if (performance.navigation) {
      type = performance.navigation.type === 1 ? 'reload'
           : performance.navigation.type === 2 ? 'back_forward' : 'navigate';
    }
    if (type === 'reload' || type === 'back_forward') return false;

    const ref = document.referrer || '';
    if (!ref) return false;
    return new URL(ref).hostname !== location.hostname;
  } catch (e) {
    return false;   // never strand someone on the wrong screen over this
  }
}

//  season.js is its own IIFE and cannot see these directly.
window.TipoffView = {
  remember: rememberView,
  read: readLastView,
  clear: clearLastView,
  external: cameFromExternalLink,
  taken: function () { const was = _viewRestored; _viewRestored = true; return was; }
};


/*  ── Which mode was this person last in? ───────────────────
    Boot used to enter the tournament league whenever one existed,
    without ever asking. The moment Jake made a test tournament, every
    reload inside a SEASON league jumped to the tournament instead.

    The last view decides. Only honoured when the league is actually
    held locally, so a stale pointer cannot strand someone on an empty
    splash while a perfectly good tournament league sits unopened.   */
function lastViewWantsSeason() {
  try {
    if (cameFromExternalLink()) return false;
    const lv = readLastView();
    if (!lv || lv.mode !== 'season' || !lv.code) return false;
    /*  Does ANY bucket hold this league? Keying this on the uid hit
        the same race: on the session-fallback boot paths the uid is
        null, the lookup missed, and a season refresh landed in the
        tournament. The league CODE is the identifier that matters
        here — whose bucket it sits in is decided at restore time by
        the season module, which checks the real uid.             */
    const code = String(lv.code).toUpperCase();
    const suffix = ':L:' + code;
    const uid = _viewUid();
    if (uid && localStorage.getItem('tipoff-season-v1:' + uid + suffix)) return true;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.indexOf('tipoff-season-v1:') === 0 && k.indexOf(suffix) === k.length - suffix.length) return true;
    }
    return false;
  } catch (e) { return false; }
}

// ── NAVIGATION ───────────────────────────────────────────
function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => {
    p.style.display = 'none';
    p.classList.remove('active-page');
  });
  // Reset scroll so previous page's position never bleeds into the new one
  const mc = document.querySelector('.main-content');
  if (mc) mc.scrollTop = 0;
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const pageEl = document.getElementById(page + 'Page');
  // Clear inline display; lets CSS decide (flex for chat-page, block for others)
  if (pageEl) { pageEl.style.display = ''; pageEl.classList.add('active-page'); }
  const navBtn = document.querySelector('.nav-btn[data-page="' + page + '"]');
  if (navBtn) navBtn.classList.add('active');
  // Mobile: the sheet trigger is the only visible nav, so it has to
  // carry the current page name or there is no orientation at all.
  try { markNavSheetActive(page); } catch (e) { }
  //  So a reload comes back here instead of the home page.
  try { rememberView('tournament', state && state.leagueCode, page); } catch (e) { }
  if (page === 'players') {
    //  Before anything else: once the draft is done this page is a
    //  team sheet, not a draft board.
    try { syncDraftTabMode(); } catch (e) { console.error('syncDraftTabMode', e); }
    try { renderMyTeam(); } catch (e) { console.error('renderMyTeam', e); }
    try { renderDraftGrid(); } catch (e) { console.error('renderDraftGrid', e); }
    try { renderDraftFeed(); } catch (e) { console.error('renderDraftFeed', e); }
    try { renderDraftOrderStrip(); } catch (e) { console.error('renderDraftOrderStrip', e); }
    try { renderPlayerPool(); } catch (e) { console.error('renderPlayerPool', e); }
    try {
      const cg = document.getElementById('playerCardGrid');
      if (cg && cg.classList.contains('active')) renderPlayerCardGrid();
    } catch (e) { console.error('renderPlayerCardGrid', e); }
  }
  if (page === 'teams') { try { renderTeams(); } catch (e) { console.error('renderTeams', e); } }
  if (page === 'bracket') {
    document.querySelectorAll('.bracket-tab').forEach(t => t.classList.remove('active'));
    const firstTab = document.querySelector('.bracket-tab');
    if (firstTab) firstTab.classList.add('active');
    try { renderBracket(); } catch (e) { console.error('renderBracket', e); }
  }
  if (page === 'chat') {
    renderChat();
    markChatRead();
    // Focus input
    setTimeout(() => { const inp = document.getElementById('chatInput'); if (inp) inp.focus(); }, 100);
  }
  if (page === 'standings') { try { renderStandings(); } catch (e) { console.error('renderStandings', e); } }
  if (page === 'season') { try { renderSeason(); } catch (e) { console.error('renderSeason', e); } }
  if (page === 'profile') {
    try { renderProfile(); } catch (e) { console.error('renderProfile', e); }
    try { refreshProfilePage(); } catch (e) { console.error('refreshProfilePage', e); }
  }
  if (page === 'settings') {
    try { syncNotifUI(); } catch (e) { }
    try { refreshSettingsPage(); } catch (e) { console.error('refreshSettingsPage', e); }
  }
  if (page === 'news') { try { renderNews(); } catch (e) { console.error('renderNews', e); } }

  try { trackPageView(page); } catch (e) { }

  // Keep right panel fresh on every navigation
  try { renderRightPanel(); } catch (e) { }
}

// ── Page-level analytics ──────────────────────────────────
//  Mapped rather than emitted as a generic page_view, so the funnel
//  reads in plain language instead of needing a property filter.
const PAGE_EVENTS = {
  standings: 'leaderboard_viewed',
  season:    'season_viewed',
  bracket:   'bracket_viewed',
  news:      'news_viewed',
  teams:     'live_score_viewed',
};

function trackPageView(page) {
  const evt = PAGE_EVENTS[page];
  if (!evt) return;

  track(evt, {
    draft_complete: isDraftComplete(),
    tournament: state.selectedTournament ? state.selectedTournament.id : null,
  });

  // THE retention question for this format: once your roster is dead,
  // do you still open the app? If this number collapses on day 2, the
  // game has an endgame problem that no amount of signups fixes.
  try {
    if (isDraftComplete() && myRosterFullyEliminated()) {
      track('session_after_elimination', { page: page });
    }
  } catch (e) { }
}

// True when every player this user drafted belongs to an eliminated team.
function myRosterFullyEliminated() {
  const session = getSession();
  const me = session ? session.name : null;
  if (!me) return false;

  const alive = getAliveTeamsInfo();
  const mine = Object.keys(state.drafted || {})
    .filter(pid => state.drafted[pid].manager === me);
  if (!mine.length) return false;

  return mine.every(function (pid) {
    const p = (state.players || []).find(x => x.id === pid);
    if (!p) return true;
    return !(alive[p.college] || alive[normalizeName(p.college)]);
  });
}

// ── SCREEN MANAGEMENT ─────────────────────────────────────
function showLanding() {
  var landing = document.getElementById('landingScreen');
  landing.classList.remove('reveal');
  landing.style.display = 'flex';
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('signupScreen').style.display = 'none';
  document.getElementById('splashScreen').style.display = 'none';
  document.getElementById('mainApp').style.display = 'none';
  var mmIntro = document.getElementById('mmIntro');
  if (mmIntro) mmIntro.style.display = 'none';
  // Double-rAF so the opacity:0 base state is painted before animation fires
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      landing.classList.add('reveal');
    });
  });
}

function showLogin() {
  document.getElementById('landingScreen').style.display = 'none';
  document.getElementById('loginScreen').style.display = 'flex';
  document.getElementById('signupScreen').style.display = 'none';
  document.getElementById('splashScreen').style.display = 'none';
  document.getElementById('mainApp').style.display = 'none';
  // Restart background logo animation every time login screen appears
  const bgLogo = document.querySelector('.auth-bg-logo');
  if (bgLogo) {
    bgLogo.classList.remove('animating');
    void bgLogo.offsetWidth; // force reflow to reset animation
    bgLogo.classList.add('animating');
  }
}

function showSignup() {
  document.getElementById('landingScreen').style.display = 'none';
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('signupScreen').style.display = 'flex';
  document.getElementById('splashScreen').style.display = 'none';
  document.getElementById('mainApp').style.display = 'none';
}

//  Shows which account the splash belongs to. Prefers the Firebase
//  user's real email over the stored session, because the session is a
//  local cache and the Firebase user is the identity the database will
//  actually act as — and when the two disagree, that disagreement is
//  the very thing worth seeing.
function renderSplashAccount() {
  const wrap = document.getElementById('splashAccount');
  if (!wrap) return;
  const session = getSession();
  const email = (window._fbUser && window._fbUser.email) || (session && session.email) || '';
  const name = (session && session.name) || (email ? email.split('@')[0] : '');

  if (!email && !name) { wrap.hidden = true; return; }
  wrap.hidden = false;

  const emailEl = document.getElementById('splashAccountEmail');
  if (emailEl) {
    emailEl.textContent = email || name;
    // Full address on hover/long-press, since the middle gets truncated.
    emailEl.title = email || name;
  }
  const av = document.getElementById('splashAccountAvatar');
  if (av) av.textContent = (name || email).trim().charAt(0).toUpperCase();
}

function showSplash(fromInit) {
  document.getElementById('landingScreen').style.display = 'none';
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('signupScreen').style.display = 'none';
  document.getElementById('mainApp').style.display = 'none';

  var splash = document.getElementById('splashScreen');
  var intro = document.getElementById('mmIntro');

  // Reset reveal & opacity so entrances always replay cleanly
  splash.classList.remove('reveal');
  splash.style.opacity = '0';
  splash.style.transition = '';
  splash.style.display = 'flex';
  renderSplashAccount();

  renderSavedLeagues();

  /*  Repaint the season half EXPLICITLY.

      It used to happen only as a side effect of a MutationObserver
      watching this element's style attribute, which fires as a
      microtask after this function returns. Depending on a style
      mutation to paint your primary content is fragile — if the
      splash was already display:flex, or the observer had not been
      installed yet, the season cards simply did not repaint and the
      screen came back without them. Calling it directly also means
      both halves are painted before the empty-state check below.  */
  try {
    window.TipoffSeason && window.TipoffSeason.refreshSplash &&
      window.TipoffSeason.refreshSplash();
  } catch (e) { }
  _syncLeagueEmptyState();

  //  The account listener can still land a moment later on a slow
  //  connection, which is the common case on a phone. One deferred
  //  re-check costs nothing and closes the window where both halves
  //  have painted empty and nothing is left to correct it.
  setTimeout(function () {
    try { renderSavedLeagues(); } catch (e) { }
    try {
      window.TipoffSeason && window.TipoffSeason.refreshSplash &&
        window.TipoffSeason.refreshSplash();
    } catch (e) { }
  }, 600);

  checkInviteURL();

  /*  ── Make sure the wordmark is drawn in the right face ─────
      The stylesheet loads Barlow Condensed with display=swap, so
      the first paint uses Arial Narrow / system-ui, which has
      different metrics.

      The PREVIOUS fix held .mm-intro-word at visibility:hidden
      until the font resolved, capped at 1200ms. But the word's
      animation is cued at 1050ms, so whenever the font took longer
      than a second the cap flipped visibility 150ms into a 450ms
      animation whose easing is front-loaded — the word appeared
      abruptly at about 85% of the way through, still a shade low
      and still tracked open. That is the "off centre for a
      fraction of a second" that survived the first fix: not a
      reflow any more, a pop.

      Now the font gate owns the ANIMATION, not visibility, and the
      delay is computed so it always plays from its first frame:

        · font ready before the cue  -> delay stays 1.05s (normal)
        · font ready after the cue   -> delay 0, plays immediately

      Either way the animation is never revealed partway through.

      The cap is 900ms so the common slow case still animates
      exactly on schedule (900 + 150 = 1050). If the font never
      loads at all, the word animates in the fallback face rather
      than going missing — and because the wordmark is centred with
      translateX(-50%), a later swap narrows the glyphs in place
      instead of shifting them sideways.                          */
  if (intro) {
    var WORD_CUE_MS = 1050;     // must match the CSS animation delay
    var FONT_CAP_MS = 900;      // leaves 150ms before the cue
    var _wordEl = intro.querySelector('.mm-intro-word');
    var markReady = function () {
      if (intro._fontsMarked) return;      // idempotent: race + cap both call
      intro._fontsMarked = true;
      try {
        /*  intro._playAt is stamped where .playing is added, below.
            If the font resolved BEFORE the intro started (a repeat
            visit with a warm cache, the common case) there is no
            elapsed time to subtract and the CSS cue stands. */
        if (_wordEl && intro._playAt) {
          var elapsed = (window.performance ? performance.now() : Date.now()) - intro._playAt;
          var delay = Math.max(0, WORD_CUE_MS - elapsed);
          _wordEl.style.animationDelay = (delay / 1000).toFixed(3) + 's';
        }
        intro.classList.add('fonts-ready');
      } catch (e) {
        //  The word is invisible until fonts-ready, so a failure
        //  here must still end with the class applied.
        try { intro.classList.add('fonts-ready'); } catch (_) { }
      }
    };
    if (document.fonts && document.fonts.load) {
      var cap = setTimeout(markReady, FONT_CAP_MS);
      Promise.race([
        document.fonts.load('600 1em "Barlow Condensed"'),
        new Promise(function (r) { setTimeout(r, FONT_CAP_MS); })
      ]).then(function () { clearTimeout(cap); markReady(); })
       .catch(function () { clearTimeout(cap); markReady(); });
    } else {
      markReady();   // no Font Loading API: nothing to wait for
    }
  }

  if (fromInit && intro) {
    // ── Bracket intro → crossfade → element entrances ────────
    // Reset any leftover intro state from a previous run
    intro.classList.remove('playing');
    intro.style.opacity = '';
    intro.style.transition = '';
    /*  Clear the computed delay from a previous run, or a second
        showSplash reuses the first run's catch-up value and the
        word arrives at the wrong moment. The font is cached by
        then, so the CSS cue is the right answer. */
    var _w = intro.querySelector('.mm-intro-word');
    if (_w) _w.style.animationDelay = '';
    void intro.offsetWidth; // flush pending styles

    // Show intro and kick off animations
    intro.style.display = 'flex';
    void intro.offsetWidth; // reflow so animations start clean
    /*  Stamped BEFORE .playing so markReady can work out how far
        into the timeline the font arrived. Everything in the CSS
        timeline is measured from this instant. */
    intro._playAt = (window.performance ? performance.now() : Date.now());
    intro.classList.add('playing');

    /*  BUDGET: 2.5s door to door, and these timers own most of it.
        The CSS timeline finishes its last motion at 1.50s; this holds
        to 1.70s, then crossfades for 0.55s, so the splash is usable
        at 2.25s with 250ms to spare.

        It used to wait 2.3s and crossfade for 0.8s against a sequence
        that ended at 2.06s — about 1.1s of dead air and a 3.15s gate.
        If you change a delay in the .playing block in styles.css,
        change these to match; nothing enforces it at runtime.      */
    setTimeout(function () {
      // Crisp crossfade
      intro.style.transition = 'opacity 0.55s ease';
      intro.style.opacity = '0';
      splash.style.transition = 'opacity 0.55s ease';
      splash.style.opacity = '1';

      setTimeout(function () {
        // Cleanup intro
        intro.style.display = 'none';
        intro.style.opacity = '';
        intro.style.transition = '';
        intro.classList.remove('playing');
        splash.style.transition = '';

        // Fire staggered element entrances now that splash is fully visible
        splash.classList.add('reveal');
      }, 560);
    }, 1700);

  } else {
    // ── No intro: fade splash in and immediately reveal elements ─
    if (intro) { intro.style.display = 'none'; }

    // Double-rAF ensures opacity:0 is painted before we start the transition
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        splash.style.transition = 'opacity 0.3s ease';
        splash.style.opacity = '1';
        splash.classList.add('reveal');
        setTimeout(function () { splash.style.transition = ''; }, 350);
      });
    });
  }
}

function enterLeague() {
  document.getElementById('landingScreen').style.display = 'none';
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('signupScreen').style.display = 'none';

  // Remember this league against the signed-in user so it shows up in
  // My Leagues later. Fire and forget: it must never block entry.
  try { recordLeagueMembership(state.leagueCode, state.leagueName); } catch (e) { }
  try { applyAccent(getAccent()); } catch (e) { }

  // If regenerating the player pool voided existing picks, say so.
  // Silently emptying somebody's roster is worse than the reset itself.
  try {
    if (state._poolReset) {
      const n = state._poolReset;
      state._poolReset = 0;
      setTimeout(function () {
        toast(n + ' pick' + (n === 1 ? '' : 's') + ' cleared: those players are no longer on a roster. Re-draft when ready.', 'error');
      }, 1200);
      addActivity('Player pool updated to current rosters. ' + n + ' outdated pick' + (n === 1 ? '' : 's') + ' cleared.');
      saveState();
    }
  } catch (e) { }

  // Returning-user signal. Guarded so re-renders inside one session
  // cannot inflate the count.
  try {
    if (!window._returnTracked) {
      window._returnTracked = true;
      const uid = _uid();
      if (uid && window.Analytics) window.Analytics.identify(uid, {});
      track('app_returned', {
        draft_complete: isDraftComplete(),
        has_tournament: !!state.selectedTournament,
      });
    }
  } catch (e) { }

  // Resume live stat listener if a tournament was already selected
  listenToLiveStats();
  listenToGameScores();

  // Fade the splash out smoothly before switching screens
  const splash = document.getElementById('splashScreen');
  splash.style.transition = 'opacity 0.3s ease';
  splash.style.opacity = '0';

  setTimeout(function () {
    splash.style.display = 'none';
    splash.style.opacity = '';
    splash.style.transition = '';

    const leoEl = document.getElementById('leoOverlay');
    const leoName = document.getElementById('leoName');
    if (leoEl) {
      if (leoName) leoName.textContent = state.leagueName || 'My League';
      leoEl.style.display = 'flex';

      /*  ── This overlay must ALWAYS come down ───────────────
          .leo is position:fixed, inset:0, z-index:9999. While it
          is up the app is completely unreachable — and the only
          thing that removed it was a bare setTimeout.

          Two ways that failed. Entering twice in quick succession
          (a double-tapped league card, or a snapshot re-triggering
          entry) started a second chain while the first was still
          armed, so one timer hid the overlay the other had just
          raised. And if anything between show and hide threw, the
          timer still fired but showMainApp never ran, leaving a
          black screen behind a blurred overlay with no way out.

          One timer, cancelled before re-arming, and the hide
          happens in a finally so a throw in showMainApp cannot
          strand it.                                           */
      if (enterLeague._leoT) clearTimeout(enterLeague._leoT);
      enterLeague._leoT = setTimeout(function () {
        enterLeague._leoT = null;
        try { showMainApp(); }
        finally { leoEl.style.display = 'none'; }
      }, 1150);
    } else {
      showMainApp();
    }
  }, 300);
}

// Single entry point into the app shell.
// Home is navigated to FIRST and each subsequent step is isolated, so a failure
// in bracket generation or render can never leave the user on the wrong page.
function showMainApp() {
  document.getElementById('mainApp').style.display = 'flex';

  // Landing page is always Home - do this before anything that can throw.
  //  Land where they left off, not always on home. Only for THIS
  //  league, only once per page load, and only for a page that still
  //  exists — a stale name would show a blank screen.
  let _start = 'home';
  try {
    const lv = readLastView();
    if (lv && lv.mode === 'tournament' && !_viewRestored && !cameFromExternalLink() &&
        (!lv.code || lv.code === state.leagueCode) &&
        document.getElementById(lv.page + 'Page')) {
      _start = lv.page;
    }
    _viewRestored = true;
  } catch (e) { }
  try { navigateTo(_start); } catch (e) {
    console.error('navigateTo(' + _start + ')', e);
    try { navigateTo('home'); } catch (_) { }
  }

  try {
    if (state.selectedTournament) generateBracketData(state.selectedTournament);
  } catch (e) { console.error('generateBracketData', e); }

  try { render(); } catch (e) { console.error('render', e); }
  try { updateCommissionerVisibility(); } catch (e) { console.error('updateCommissionerVisibility', e); }
  try { resumeTimerIfRunning(); } catch (e) { console.error('resumeTimerIfRunning', e); }

  // render() re-renders page content but must not change which page is showing.
  // Re-assert Home in case any render path navigated away.
  try {
    const homeEl = document.getElementById('homePage');
    if (homeEl && !homeEl.classList.contains('active-page')) navigateTo('home');
  } catch (e) { console.error('home re-assert', e); }

  // Startup is finished - deep links / notification jumps may act from here on.
  window._appReady = true;
}

function resumeTimerIfRunning() {
  if (!state.timerRunning) return;
  // If the end time has already passed, treat as expired
  const rem = getRemainingSeconds();
  if (rem <= 0) {
    state.timerRunning = false;
    state.pickTimerStartedAt = null;
    saveState();
    updateTimerBtnState();
    updateTimerDisplay();
    return;
  }
  clearInterval(timerInterval);
  timerInterval = setInterval(tickTimer, 500);
  updateTimerBtnState();
}

// ── AUTH ──────────────────────────────────────────────────
function _afterLoginNav() {
  //  File this device's push subscription under the uid that just
  //  signed in. The boot path does the same for a returning session;
  //  this covers a fresh sign-in, where onAuthStateChanged has
  //  already fired and will not run its boot branch again.
  try { window.TipoffPush && window.TipoffPush.refresh(); } catch (e) { }
  const loginScreen = document.getElementById('loginScreen');
  loginScreen.style.transition = 'opacity 0.4s ease';
  loginScreen.style.opacity = '0';
  setTimeout(() => {
    loginScreen.style.opacity = ''; loginScreen.style.transition = ''; loginScreen.style.display = 'none';
    if (loadState() && state.leagueId && !cameFromExternalLink() && !lastViewWantsSeason()) { enterLeague(); } else { showSplash(true); }
  }, 420);
}

/* ══════════════════════════════════════════════════════════
   FORGOT PASSWORD
   Firebase owns the hard parts: it generates the token, sends the
   mail and hosts the page where the new password is set. This just
   collects an address.
══════════════════════════════════════════════════════════ */

function openResetModal(prefill) {
  const modal = document.getElementById('resetModal');
  if (!modal) return;
  const input = document.getElementById('resetEmail');
  const err = document.getElementById('resetError');
  const sent = document.getElementById('resetSent');
  const btn = document.getElementById('resetSendBtn');

  // Carry over whatever they already typed on the sign-in form.
  if (input) input.value = (prefill || '').trim();
  if (err) { err.style.display = 'none'; err.textContent = ''; }
  if (sent) { sent.style.display = 'none'; sent.textContent = ''; }
  if (btn) { btn.textContent = 'Send reset link'; btn.disabled = false; btn.style.display = ''; }

  modal.style.display = 'flex';
  setTimeout(function () { if (input) input.focus(); }, 60);
}

function closeResetModal() {
  const modal = document.getElementById('resetModal');
  if (modal) modal.style.display = 'none';
}

function handlePasswordReset() {
  const input = document.getElementById('resetEmail');
  const err = document.getElementById('resetError');
  const sent = document.getElementById('resetSent');
  const btn = document.getElementById('resetSendBtn');
  const email = ((input && input.value) || '').trim();

  const fail = function (msg) {
    if (err) { err.textContent = msg; err.style.display = 'block'; }
    if (btn) { btn.textContent = 'Send reset link'; btn.disabled = false; }
  };

  if (err) err.style.display = 'none';
  if (!email || email.indexOf('@') === -1) { fail('Enter a valid email address.'); return; }
  if (!window._auth) { fail('Not connected. Check your connection and try again.'); return; }

  if (btn) { btn.textContent = 'Sending…'; btn.disabled = true; }

  // ── The same answer either way ───────────────────────────
  //  Firebase distinguishes auth/user-not-found from success, and it
  //  is tempting to pass that through. Doing so turns this box into
  //  an account checker: type an address, learn whether that person
  //  has an account here. We report the identical message for both,
  //  so the form cannot be used to enumerate users.
  const succeed = function () {
    if (sent) {
      sent.textContent = 'If an account exists for ' + email +
        ', a reset link is on its way. Check your spam folder if it does not arrive in a few minutes.';
      sent.style.display = 'block';
    }
    if (btn) btn.style.display = 'none';
  };

  /*  ── Send them back to the app afterwards ─────────────────
      Without actionCodeSettings, Firebase's hosted reset page is a
      dead end: you set a new password and then sit on a
      <project>.firebaseapp.com screen with no way back. People assume
      it half-worked and ask for another link.

      `url` adds a Continue button that returns them here.
      handleCodeInApp stays false because the reset form itself is
      Firebase's — we are not rebuilding that, only the way out.

      The domain MUST be listed in Firebase Console → Authentication →
      Settings → Authorized domains, or the send is rejected outright
      with auth/unauthorized-continue-uri. The retry below makes that
      misconfiguration degrade into "plain link" rather than "nobody
      can reset their password".                                      */
  const cont = { url: 'https://app.tipofffantasy.com/', handleCodeInApp: false };

  const onError = function (e) {
    const code = e && e.code;
    if (code === 'auth/user-not-found') { succeed(); return; }
    if (code === 'auth/invalid-email') { fail('That email address is not valid.'); return; }
    if (code === 'auth/too-many-requests') {
      fail('Too many attempts. Wait a few minutes and try again.');
      return;
    }
    fail(_fbErrorMsg(code));
  };

  window._auth.sendPasswordResetEmail(email, cont)
    .then(succeed)
    .catch(function (e) {
      const code = e && e.code;
      //  Continue-URL not authorised: still send the reset, just
      //  without the return link. A config gap must never be the
      //  reason somebody is locked out of their account.
      if (code === 'auth/unauthorized-continue-uri' || code === 'auth/invalid-continue-uri') {
        console.warn('[Auth] continue URL rejected (' + code +
          '); add app.tipofffantasy.com to Firebase Authorized domains. Sending without it.');
        window._auth.sendPasswordResetEmail(email).then(succeed).catch(onError);
        return;
      }
      onError(e);
    });
}

function handleLogin() {
  const email = (document.getElementById('loginEmail').value || '').trim();
  const password = (document.getElementById('loginPassword').value || '');
  const errEl = document.getElementById('loginError');
  errEl.style.display = 'none';

  if (!email.includes('@')) { errEl.textContent = 'Enter a valid email.'; errEl.style.display = 'block'; return; }
  if (password.length < 6) { errEl.textContent = 'Password must be at least 6 characters.'; errEl.style.display = 'block'; return; }

  if (window._auth) {
    const btn = document.getElementById('loginSubmitBtn');
    btn.textContent = 'Signing in…'; btn.disabled = true;
    window._auth.signInWithEmailAndPassword(email, password)
      .then(cred => {
        window._fbUser = cred.user;
        const namePromise = window._db
          ? window._db.collection('users').doc(cred.user.uid).get()
            .then(doc => (doc.exists && doc.data().displayName) || email.split('@')[0])
            .catch(() => email.split('@')[0])
          : Promise.resolve(email.split('@')[0]);
        return namePromise;
      })
      .then(name => {
        const prevSess = getSession();
        const uid = window._fbUser ? window._fbUser.uid : null;
        //  Fall back to the breadcrumb clearSession() leaves, so this
        //  still detects a change of account after a sign-out.
        let prevUid = (prevSess && prevSess.uid) || null;
        if (!prevUid) { try { prevUid = localStorage.getItem('mmfantasy-last-uid'); } catch (e) { } }
        if (prevUid && prevUid !== uid) {
          clearUserScopedStorage();
          state = freshState();
          state.players = poolForCurrentTournament();
        }
        try { localStorage.setItem('mmfantasy-last-uid', uid || ''); } catch (e) { }
        setSession(name, email, uid);
        try { window.TipoffSeason && window.TipoffSeason.onAuthChanged(uid); } catch (e) { }
        try { subscribeAccountLeagues(); } catch (e) { }
        btn.textContent = 'Sign In'; btn.disabled = false;
        _afterLoginNav();
      })
      .catch(e => {
        errEl.textContent = _fbErrorMsg(e.code);
        errEl.style.display = 'block';
        btn.textContent = 'Sign In'; btn.disabled = false;
      });
  } else {
    // Offline fallback
    const existingSession = getSession();
    const name = (existingSession && existingSession.email === email && existingSession.name)
      ? existingSession.name
      : (email.split('@')[0].replace(/[^a-zA-Z0-9]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()).trim() || 'Player');
    setSession(name, email, null);
    _afterLoginNav();
  }
}

function handleSignup() {
  const username = (document.getElementById('signupUsername').value || '').trim();
  const email = (document.getElementById('signupEmail').value || '').trim();
  const password = (document.getElementById('signupPassword').value || '');
  const confirm = (document.getElementById('signupConfirm').value || '');
  const errEl = document.getElementById('signupError');
  errEl.style.display = 'none';

  const tosChecked = document.getElementById('tosCheckbox') && document.getElementById('tosCheckbox').checked;
  if (!username) { errEl.textContent = 'Display name required.'; errEl.style.display = 'block'; return; }
  if (containsBlockedTerm(username)) { errEl.textContent = 'Please choose a different display name.'; errEl.style.display = 'block'; return; }
  if (!email.includes('@')) { errEl.textContent = 'Enter a valid email.'; errEl.style.display = 'block'; return; }
  if (password.length < 6) { errEl.textContent = 'Password must be at least 6 characters.'; errEl.style.display = 'block'; return; }
  if (password !== confirm) { errEl.textContent = 'Passwords do not match.'; errEl.style.display = 'block'; return; }

  // ── Age gate ────────────────────────────────────────────
  //  COPPA applies under 13, so that is a hard stop. 13-17 is allowed
  //  but flagged, because a minor flag is the thing you need in place
  //  BEFORE you start collecting analytics, not after.
  const dobRaw = (document.getElementById('signupDob') || {}).value || '';
  const age = ageFromDOB(dobRaw);
  if (age === null) {
    errEl.textContent = 'Enter your date of birth.';
    errEl.style.display = 'block'; return;
  }
  if (age < 0 || age > 120) {
    errEl.textContent = 'Enter a valid date of birth.';
    errEl.style.display = 'block'; return;
  }
  if (age < MIN_AGE) {
    errEl.textContent = 'You must be at least ' + MIN_AGE + ' years old to use Tipoff Fantasy.';
    errEl.style.display = 'block'; return;
  }

  if (!tosChecked) { errEl.textContent = 'You must accept the Terms of Service to create an account.'; errEl.style.display = 'block'; return; }

  function _afterSignupNav() {
    const signupScreen = document.getElementById('signupScreen');
    signupScreen.style.transition = 'opacity 0.4s ease';
    signupScreen.style.opacity = '0';
    setTimeout(() => {
      signupScreen.style.opacity = ''; signupScreen.style.transition = ''; signupScreen.style.display = 'none';
      showSplash(true);
    }, 420);
  }

  if (window._auth) {
    const btn = document.getElementById('signupSubmitBtn');
    btn.textContent = 'Creating account…'; btn.disabled = true;
    window._auth.createUserWithEmailAndPassword(email, password)
      .then(cred => {
        window._fbUser = cred.user;
        const writeProfile = window._db
          ? window._db.collection('users').doc(cred.user.uid).set({
            displayName: username,
            email: email,
            // Store the bracket, not the birth date. We needed the DOB
            // once to make a decision; keeping it is a liability with no
            // corresponding use.
            ageBracket: age < 18 ? 'minor' : 'adult',
            isMinor: age < 18,
            ageVerifiedAt: firebase.firestore.FieldValue.serverTimestamp(),
            //  The Terms are an agreement, and an agreement you cannot
            //  evidence is not much of one. Ticking a checkbox left no
            //  record at all: no version, no timestamp, nothing to show
            //  that this account ever saw the arbitration clause or the
            //  class-action waiver it is supposedly bound by. Record
            //  WHICH version was accepted, so amending the Terms later
            //  does not retroactively rewrite what anyone agreed to.
            tosVersion: TOS_VERSION,
            tosAcceptedAt: firebase.firestore.FieldValue.serverTimestamp(),
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
          })
          : Promise.resolve();
        return writeProfile;
      })
      .then(() => {
        setSession(username, email, window._fbUser ? window._fbUser.uid : null);

        // Identity is the UID. Not the email, not the display name.
        const uid = window._fbUser ? window._fbUser.uid : null;
        if (window.Analytics) {
          window.Analytics.identify(uid, { age_bracket: age < ADULT_AGE ? 'minor' : 'adult' });
        }
        track('account_created', Object.assign(
          { age_bracket: age < ADULT_AGE ? 'minor' : 'adult' },
          window.Analytics ? window.Analytics.acquisition() : {}
        ));

        btn.textContent = 'Create Account'; btn.disabled = false;
        _afterSignupNav();
      })
      .catch(e => {
        errEl.textContent = _fbErrorMsg(e.code);
        errEl.style.display = 'block';
        btn.textContent = 'Create Account'; btn.disabled = false;
      });
  } else {
    // Offline fallback
    setSession(username, email, null);
    _afterSignupNav();
  }
}

// ── SPLASH ────────────────────────────────────────────────
function _applyLeagueState(saved) {
  state = Object.assign(freshState(), saved);
  state.scoring = Object.assign(freshState().scoring, saved.scoring || {});
  state.scoring.weights = Object.assign({}, defaultState.scoring.weights, (saved.scoring || {}).weights || {});
  rehydratePlayerPool(saved && saved.poolVersion);
}

// ── Player pool rehydration ───────────────────────────────
//  ALWAYS rebuilds state.players from data/players.js, discarding
//  whatever a stored league happened to carry. Also prunes draft picks
//  that point at players who no longer exist, which happens whenever
//  the pool is regenerated and ids change.
const POOL_VERSION = '2026-09-21-espn';

// ── The ONE place the player pool is built ────────────────
//  Nine different code paths used to do
//    state.players = (window.MM_PLAYERS || []).slice()
//  which loads all 239 players across all three tournaments. Any of
//  them firing after a tournament was chosen silently repopulated the
//  draft board with players from the other events — so a Maui league
//  would see Xavier and Belmont players on the board. Restarting a
//  league and reloading the app both did exactly that.
//
//  Everything now goes through here, and here respects the selected
//  tournament. If a tournament is selected its pool is authoritative,
//  even when that pool is empty (an unannounced field). Only with no
//  tournament at all do we fall back to everybody.
// ── Always hand out CLONES, never the file's own objects ──
//  .slice() and .filter() copy the array but keep the same object
//  references, so state.players[i] IS window.MM_PLAYERS[j]. The live
//  stat listener writes player.stats.points directly, which means it
//  was permanently overwriting data/players.js in memory:
//
//    · leave a league mid-tournament and join another one, and your
//      new league's draft board shows the OLD league's running totals
//    · switch tournaments and the same thing happens
//    · the board never returns to season averages without a reload
//
//  Cloning on every pool build means each league starts from pristine
//  file data and live stats only ever touch the pool in play.

//  Bump this whenever the Terms of Service text in index.html changes
//  in substance. It is stored on the user record at signup so there is
//  a record of which version each account actually agreed to.
const TOS_VERSION = '2026-10-29';

function clonePlayer(p) {
  return Object.assign({}, p, {
    stats: Object.assign({}, p.stats),
    seasonAvg: p.seasonAvg ? Object.assign({}, p.seasonAvg) : undefined,
  });
}

function poolForCurrentTournament() {
  const t = state && state.selectedTournament;
  const base = t ? playersForTournament(t) : (window.MM_PLAYERS || []);
  const pool = base.map(clonePlayer);

  //  Belt and braces on the invented seeds. The generator no longer
  //  writes them, but a data/players.js built before that change still
  //  carries 1..8 per school, and the draft board prints whatever it
  //  is handed. Strip the number here, where we know whether the
  //  event actually seeds, so the app is right regardless of how old
  //  the data file is. Events that DO seed keep their seeds.
  if (t && t.seeded === false) {
    pool.forEach(p => { p.seed = null; });
  }
  return pool;
}

function rehydratePlayerPool(savedVersion) {
  state.players = poolForCurrentTournament();

  // ── Snapshot the season per-game averages ───────────────
  //  data/players.js ships PER-GAME averages. The live feed overwrites
  //  player.stats with CUMULATIVE tournament totals, which means after
  //  two games "points" is a running total, not a rate. The projection
  //  engine multiplies a rate by games remaining, so once live data
  //  arrived it would have been multiplying a cumulative total and
  //  producing wildly inflated forecasts.
  //
  //  Keeping an untouched copy of the season rate on each player gives
  //  the projection something honest to multiply.
  state.players.forEach(function (p) {
    if (!p.seasonAvg) {
      p.seasonAvg = {
        points: p.stats.points, rebounds: p.stats.rebounds, assists: p.stats.assists,
        steals: p.stats.steals, blocks: p.stats.blocks,
      };
    }

    /*  ── Then ZERO the earned column ─────────────────────────
        The rate has been copied to seasonAvg above; `stats` now
        means tournament-earned and nothing else, so it starts
        empty. Without this it starts at last season's averages and
        every roster shows a full score before tip-off — which is
        exactly what shipped into the first Feast Week draft.

        The live feed overwrites these five keys wholesale on its
        first snapshot, so zeroing costs nothing once games begin;
        it only changes what is true BEFORE they do.

        `_gamesPlayed` is set here too so "0 games" is a fact the UI
        can state rather than an absence it has to infer.         */
    p.stats = { points: 0, rebounds: 0, assists: 0, steals: 0, blocks: 0 };
    p._gamesPlayed = 0;
  });

  const valid = {};
  state.players.forEach(function (p) { valid[p.id] = true; });

  const drafted = state.drafted || {};
  const orphans = Object.keys(drafted).filter(function (pid) { return !valid[pid]; });

  if (orphans.length) {
    // A pool regeneration voids old picks. Dropping them loudly beats
    // leaving phantom players on rosters that can never score.
    orphans.forEach(function (pid) { delete drafted[pid]; });
    state.drafted = drafted;
    console.warn('[Pool] Dropped ' + orphans.length +
      ' draft pick(s) for players no longer in the pool (was ' +
      (savedVersion || 'pre-versioning') + ', now ' + POOL_VERSION + ').');
    state._poolReset = orphans.length;
  }

  state.poolVersion = POOL_VERSION;
}

function _leagueCardHTML(l) {
  const displayCode = l.leagueCode || l.leagueId || '--';
  const lookupId = l.leagueId || l.leagueCode || '--';
  //  A card built from the account index has no manager list or draft
  //  progress yet — claiming "0 managers · 0% drafted" would be a
  //  statement, and a false one. Say what it is instead.
  if (l._remoteOnly) {
    return '<div class="saved-league-card" data-code="' + esc(l.leagueCode || '') + '">' +
      '<div class="slc-left"><h4>' + esc(l.leagueName || 'League') + '</h4>' +
      '<p>Code: ' + esc(l.leagueCode || '--') + '</p>' +
      '<span class="slc-tournament slc-tournament--none">Not on this device yet</span></div>' +
      '<div class="slc-right"><div><button class="enter-btn">Open</button></div></div></div>';
  }
  const tournLine = l.tournamentName
    ? '<span class="slc-tournament">' + esc(l.tournamentName) + '</span>'
    : '<span class="slc-tournament slc-tournament--none">No tournament set</span>';
  return '<div class="saved-league-card" data-code="' + esc(lookupId) + '">' +
    '<div class="slc-left"><h4>' + esc(l.leagueName || 'League') + '</h4>' +
    '<p>' + esc(l.commissioner || '') + ' · ' + (l.managers ? l.managers.length : 0) + ' managers · Code: ' + esc(displayCode) + '</p>' +
    tournLine + '</div>' +
    '<div class="slc-right"><div class="slc-pct">' + (l.draftPct || 0) + '%</div><div class="slc-pct-label">drafted</div>' +
    '<div><button class="enter-btn">Enter</button></div></div></div>';
}

function _attachLeagueCardListeners(container) {
  container.querySelectorAll('.saved-league-card').forEach(function (card) {
    card.addEventListener('click', function () {
      _loadAndEnterLeague(card.dataset.code);
    });
  });
}

function _loadAndEnterLeague(code) {
  if (!code) return;
  if (window._db) {
    // Try Firestore first (leagueCode is the doc ID)
    // Strip 'league_' prefix if present (old format stored as leagueId)
    const fsCode = code.startsWith('league_') ? null : code;
    if (fsCode) {
      window._db.collection('leagues').doc(fsCode).get()
        .then(doc => {
          if (doc.exists) {
            _applyLeagueState(doc.data());
            saveState();
            _subscribeLeague(fsCode);
            enterLeague();
          } else {
            _loadAndEnterLeagueLocal(code);
          }
        })
        .catch(() => _loadAndEnterLeagueLocal(code));
      return;
    }
  }
  _loadAndEnterLeagueLocal(code);
}

function _loadAndEnterLeagueLocal(code) {
  try {
    const raw = localStorage.getItem('mmfantasy-league-' + code) ||
      localStorage.getItem('mmfantasy-league-league_' + code);
    if (raw) {
      _applyLeagueState(JSON.parse(raw));
      saveState();
      _subscribeLeague(state.leagueCode);
      enterLeague();
    }
  } catch (e) { console.error('loadLocal', e); }
}

//  The season league renders into its own slot above the tournament
//  list. Either list being empty is normal; "no leagues" is only true
//  when BOTH are.
function _hasSeasonCard() {
  const slot = document.getElementById('seasonLeagueSlot');
  return !!(slot && slot.innerHTML.trim().length);
}

/*  ── The empty state belongs to the SCREEN, not to either list ──
    This is what made the splash come up blank after All Leagues.

    Two separate renderers paint this screen: renderSavedLeagues()
    here for tournament leagues, and renderSplashCard() in the season
    module for season ones. They each used to decide the "No leagues
    yet" message by reading the OTHER one's innerHTML, mid-flight,
    with nothing re-checking afterwards. They do not run together:
    renderSavedLeagues runs synchronously inside showSplash(), while
    the season card is repainted from a MutationObserver that fires
    after showSplash returns.

    So the losing interleaving was:
      1. renderSavedLeagues finds no tournament leagues
      2. it peeks at the season slot, sees the PREVIOUS paint still
         sitting there, concludes "the season card is covering it"
         and writes nothing
      3. renderSplashCard then runs, finds its own list empty (the
         account listener had not come back yet) and clears the slot
      4. both halves are now blank, and nothing re-runs step 2

    Result: a completely empty screen with not even a message. More
    often on a phone, because the account read is slower there and
    the listener is more likely to have been dropped while the app
    was backgrounded — so step 3 finding nothing is the common case,
    not the rare one.

    One function now owns the message, both renderers call it when
    they finish, and it reads the DOM only after the fact. It is
    idempotent, so calling it twice costs nothing.                 */
function _syncLeagueEmptyState() {
  const wrap = document.querySelector('.splash-leagues');
  const container = document.getElementById('savedLeaguesList');
  if (!wrap || !container) return;

  const hasTournament = !!container.querySelector('.saved-league-card');
  const hasSeason = _hasSeasonCard();

  let msg = document.getElementById('noLeaguesMsg');
  if (hasTournament || hasSeason) {
    if (msg) msg.remove();
    return;
  }

  /*  "No leagues yet" is a factual claim, and we were making it
      before we had the facts. ACCOUNT_LEAGUES === null means the
      account document has not come back yet — on a cold Home Screen
      launch that can be several seconds, and if the listener never
      attached it is forever.

      A signed-in user with leagues was therefore told, in plain
      words, that they had none. That is worse than a spinner: it
      reads as data loss, and it is the message Jake saw after
      installing to the Home Screen. Say "loading" until we actually
      know, and only then say "none".                              */
  /*  Read defensively. The season module calls this through
      window.TipoffLeagues.syncEmpty inside its own try/catch, so a
      throw in here does not surface as an error — it silently skips
      the message and leaves a genuinely blank screen, which is the
      bug this function exists to prevent. Guard the state read so
      the worst case is the wrong wording, not no wording.        */
  let stillLoading = false;
  try {
    stillLoading = (typeof ACCOUNT_LEAGUES !== 'undefined' && ACCOUNT_LEAGUES === null) && !!_uid();
  } catch (e) { stillLoading = false; }
  const text = stillLoading
    ? 'Loading your leagues…'
    : 'No leagues yet. Create or join one above.';

  if (!msg) {
    msg = document.createElement('p');
    msg.id = 'noLeaguesMsg';
    msg.className = 'no-leagues';
    wrap.appendChild(msg);
  }
  msg.textContent = text;
  msg.classList.toggle('no-leagues-loading', stillLoading);
}

//  The season module paints the other half of this screen, so it has
//  to be able to tell app.js it has finished. Without this the two
//  renderers can only guess at each other through the DOM, which is
//  the bug above.
/*  The season module's account page lists tournament leagues too,
    and opening one means leaving that module. Exposing the loader
    is the whole bridge — season calls close() first, then this.  */
window.TipoffOpenTournamentLeague = function (code) {
  try { _loadAndEnterLeague(code); } catch (e) { console.warn('[Leagues] open tournament', e); }
};

/*  One news renderer, two mounts. The season module hands in its own
    container and its own "your schools" list; everything else — the
    fetch, the shared cache, the alias index, the two-tier split — is
    this file's single implementation.                             */
window.TipoffNews = {
  render: function (feedEl, teamNames, force) {
    try { renderNews(!!force, { feed: feedEl, teams: teamNames || null, refreshBtn: null }); }
    catch (e) { console.warn('[News] season render', e); }
  }
};

/*  ── Telling everyone else the league is gone ──────────────
    A commissioner deleting a league removes the Firestore document.
    Every other manager's onSnapshot then fired with doc.exists ===
    false, and BOTH modes did the same thing with it:

        if (!doc.exists) return;

    So nothing happened. They carried on in a league that no longer
    existed, kept writing picks and lineups to a dead document, and
    only found out when they reloaded and the league had vanished
    with no explanation.

    This is the notice both modes raise. Deliberately a blocking
    overlay rather than a toast: the league ending is not something
    to glance at and miss, and whatever is behind it is now stale.  */
window.TipoffLeagueGone = function (name, onDismiss) {
  //  One at a time. Both the season module and the tournament page
  //  can detect the same deletion within a frame of each other.
  if (document.getElementById('leagueGoneBackdrop')) return;

  const back = document.createElement('div');
  back.id = 'leagueGoneBackdrop';
  back.className = 'lg-gone-backdrop';
  const safe = String(name || 'That league').replace(/[&<>"]/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  back.innerHTML =
    '<div class="lg-gone" role="alertdialog" aria-labelledby="lgGoneTitle">' +
      '<div class="lg-gone-icon" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" ' +
        'stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/>' +
        '<path d="M12 7v6"/><path d="M12 16.5v.01"/></svg>' +
      '</div>' +
      '<h3 id="lgGoneTitle">This league has been closed</h3>' +
      '<p>“' + safe + '” was deleted by its commissioner, so it has ended for ' +
      'everyone. It cannot be restored.</p>' +
      '<p class="lg-gone-sub">Your other leagues are unaffected.</p>' +
      '<button class="btn-primary" id="lgGoneOk">Back to my leagues</button>' +
    '</div>';
  document.body.appendChild(back);

  const done = function () {
    try { back.remove(); } catch (e) { }
    try { onDismiss && onDismiss(); } catch (e) { }
  };
  back.querySelector('#lgGoneOk').addEventListener('click', done);
  //  No backdrop-click dismissal: this needs an acknowledgement, and
  //  a stray tap behind the card should not count as one.
  setTimeout(function () { try { back.querySelector('#lgGoneOk').focus(); } catch (e) { } }, 30);
};

/* ══════════════════════════════════════════════════════════
   FEEDBACK  —  getting a real bug report out of a real user
   ══════════════════════════════════════════════════════════
   Every problem in this app so far has been reported as a sentence
   ("the draft button does not register", "it lags out for 20
   seconds") and then cost a round of questions to pin down. What
   actually resolved them was context: which build, which league,
   which page, which device.

   So the form collects that automatically — and SHOWS it to the
   person before they send. A report that quietly harvests context
   is worse than one that asks.

   Delivery is two steps on purpose. The client writes ONLY to
   `feedback`, and a Cloud Function copies it into the Trigger Email
   extension's `mail` collection with the Admin SDK. If clients could
   write to `mail` directly, anyone could send arbitrary email from
   the domain — an open relay with the app's name on it.
══════════════════════════════════════════════════════════ */
const FEEDBACK_MAX = 1500;
let _fbKind = 'bug';

//  Everything that turned a vague report into a fixable one.
function _feedbackContext() {
  const ctx = {};
  try { ctx.build = (document.querySelector('script[src*="app.js"]') || {}).src || ''; } catch (e) { }
  ctx.build = (String(ctx.build).match(/\?v=(\d+)/) || [])[1] || 'unknown';
  try {
    //  Which half of the app, and where in it.
    const inSeason = document.body.classList.contains('ss-open');
    ctx.mode = inSeason ? 'season' : 'tournament';
    if (inSeason) {
      ctx.page = (window.TipoffSeason && window.TipoffSeason.currentPage &&
        window.TipoffSeason.currentPage()) || 'unknown';
      ctx.league = (window.TipoffSeason && window.TipoffSeason.currentCode &&
        window.TipoffSeason.currentCode()) || '';
    } else {
      const active = document.querySelector('.page.active-page');
      ctx.page = active ? active.id.replace(/Page$/, '') : 'unknown';
      ctx.league = (state && state.leagueCode) || '';
      ctx.commissioner = isCommissioner();
      if (state && state.selectedTournament) ctx.tournament = state.selectedTournament.id;
      if (state && typeof state.currentPickIndex === 'number') {
        ctx.draftPick = state.currentPickIndex;
        ctx.draftRunning = !!state.timerRunning;
      }
    }
  } catch (e) { }
  try {
    ctx.screen = window.innerWidth + 'x' + window.innerHeight;
    ctx.dpr = window.devicePixelRatio || 1;
    //  Home Screen install vs a browser tab changes a lot of
    //  behaviour, notifications especially.
    ctx.standalone = !!(window.TipoffPush && window.TipoffPush.standalone());
    ctx.ua = navigator.userAgent;
    ctx.online = navigator.onLine;
  } catch (e) { }
  return ctx;
}

//  Shown to the user, so it has to read like English rather than a
//  payload dump.
function _feedbackContextText(ctx) {
  const lines = [
    'Build: v' + ctx.build + '   Mode: ' + ctx.mode + '   Page: ' + (ctx.page || '-'),
  ];
  if (ctx.league) lines.push('League: ' + ctx.league +
    (ctx.commissioner ? ' (you are commissioner)' : ''));
  if (ctx.tournament) lines.push('Tournament: ' + ctx.tournament);
  if (typeof ctx.draftPick === 'number') {
    lines.push('Draft: pick ' + ctx.draftPick + (ctx.draftRunning ? ', clock running' : ', clock stopped'));
  }
  lines.push('Screen: ' + ctx.screen + ' @' + ctx.dpr + 'x' +
    (ctx.standalone ? '  (installed to Home Screen)' : '') +
    (ctx.online === false ? '  (OFFLINE)' : ''));
  lines.push('Device: ' + ctx.ua);
  return lines.join('\n');
}

function openFeedback() {
  const modal = document.getElementById('feedbackModal');
  if (!modal) return;

  /*  Wire on the way in, every time. This used to be called only from
      wireSettingsExtras(), which runs when somebody visits the
      TOURNAMENT settings page — so a report opened from season mode
      got a dialog whose Cancel, Send, kind chips and character
      counter were all dead. It looked fully rendered and did nothing.

      wireFeedback() is guarded by modal.dataset.wired, so calling it
      here is free after the first time. Opening the dialog is the
      only moment the handlers are actually needed, which makes this
      the one place that cannot be skipped by a navigation path
      nobody thought of.                                            */
  wireFeedback();

  const txt = document.getElementById('fbText');
  const err = document.getElementById('fbError');
  const diag = document.getElementById('fbDiag');
  const count = document.getElementById('fbCount');

  _fbKind = 'bug';
  modal.querySelectorAll('.fb-kind').forEach(function (b) {
    b.classList.toggle('is-on', b.dataset.fbKind === 'bug');
  });
  if (txt) txt.value = '';
  if (count) count.textContent = '0';
  if (err) { err.style.display = 'none'; err.textContent = ''; }
  if (diag) diag.textContent = _feedbackContextText(_feedbackContext());

  const btn = document.getElementById('fbSendBtn');
  if (btn) { btn.disabled = false; btn.textContent = 'Send report'; }

  modal.style.display = 'flex';
  setTimeout(function () { try { txt && txt.focus(); } catch (e) { } }, 40);
  try { track('feedback_opened', {}); } catch (e) { }
}

function closeFeedback() {
  const modal = document.getElementById('feedbackModal');
  if (modal) modal.style.display = 'none';
}

async function sendFeedback() {
  const txt = document.getElementById('fbText');
  const err = document.getElementById('fbError');
  const btn = document.getElementById('fbSendBtn');
  const body = ((txt && txt.value) || '').trim();

  const fail = function (msg) {
    if (err) { err.textContent = msg; err.style.display = 'block'; }
    if (btn) { btn.disabled = false; btn.textContent = 'Send report'; }
  };

  if (body.length < 10) {
    fail('Tell us a little more — even one sentence about what you were doing helps.');
    return;
  }
  if (!window._db) {
    fail('You appear to be offline. Try again once you have a connection.');
    return;
  }
  if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }

  const ctx = _feedbackContext();
  const s = getSession();
  try {
    await window._db.collection('feedback').add({
      kind: _fbKind,
      body: body.slice(0, FEEDBACK_MAX),
      ctx: ctx,
      //  Who to reply to. The uid is what ties it to an account; the
      //  email is what makes a reply possible.
      uid: _uid() || null,
      name: (s && s.name) || null,
      email: (s && s.email) || null,
      createdAt: Date.now(),
      status: 'new'
    });
    closeFeedback();
    toast('Thanks — report sent. We read every one.', 'success');
    try { track('feedback_sent', { kind: _fbKind, mode: ctx.mode, page: ctx.page }); } catch (e) { }
  } catch (e) {
    console.warn('[Feedback] send failed:', e && e.code, e && e.message);
    /*  Never swallow this. Somebody reporting that the app is broken
        and getting silence is the worst possible outcome, so if the
        write fails we say so and give them the address directly. */
    fail('That did not send (' + ((e && e.code) || 'error') +
         '). Please email admin@tipofffantasy.com and we will pick it up there.');
  }
}

function wireFeedback() {
  const modal = document.getElementById('feedbackModal');
  if (!modal || modal.dataset.wired === '1') return;
  modal.dataset.wired = '1';

  modal.querySelectorAll('.fb-kind').forEach(function (b) {
    b.addEventListener('click', function () {
      _fbKind = b.dataset.fbKind || 'bug';
      modal.querySelectorAll('.fb-kind').forEach(function (x) {
        x.classList.toggle('is-on', x === b);
      });
    });
  });

  const txt = document.getElementById('fbText');
  const count = document.getElementById('fbCount');
  if (txt && count) {
    txt.addEventListener('input', function () { count.textContent = String(txt.value.length); });
  }
  document.getElementById('fbCancelBtn')?.addEventListener('click', closeFeedback);
  document.getElementById('fbSendBtn')?.addEventListener('click', sendFeedback);
  //  Backdrop click closes, but only on the backdrop itself — not on
  //  a stray click inside the card, which would discard typing.
  modal.addEventListener('click', function (e) { if (e.target === modal) closeFeedback(); });
}

/*  ── The open button is wired at the DOCUMENT, once, forever ──
    It used to be bound inside wireFeedback(), which produced a quiet
    circular dependency: wireFeedback ran when you opened the dialog
    or visited tournament Settings, and the button that opens the
    dialog was itself only live after one of those had happened. It
    worked, but only because the button happens to sit on the page
    whose wiring attaches it — change that and it silently stops.

    Delegation removes the ordering question entirely. The listener
    exists from the moment this file is parsed, survives any re-render
    that replaces the button's markup, and picks up every future entry
    point for free: put data-tipoff-feedback on anything, anywhere, in
    either mode, and it opens the report form.

    This is the third fix to the same feature in one day. The first two
    were both ordering bugs. This one stops there being an order.    */
document.addEventListener('click', function (e) {
  const t = e.target;
  if (!t || !t.closest) return;
  const hit = t.closest('#openFeedbackBtn, [data-tipoff-feedback]');
  if (!hit) return;
  e.preventDefault();
  openFeedback();
});

//  The season module shares this one dialog rather than building a
//  second: one form, one collection, one place to read reports.
window.TipoffFeedback = { open: openFeedback };

window.TipoffLeagues = { syncEmpty: _syncLeagueEmptyState };

/*  ── ONE source of truth for "which leagues exist" ──────────
    users/{uid}.leagues is the account's membership list and is already
    written on create, join and delete. Everything on screen is now
    driven from it, live.

    Before this, each surface read its own localStorage list and then
    tried to repair itself against the account afterwards. That is why
    a laptop and a phone on the same account kept showing different
    leagues in different orders: the device was the authority and the
    account was an afterthought, so every surface could be wrong in its
    own way and nothing forced them to agree.

    ACCOUNT_LEAGUES is the cached copy of that list; the snapshot below
    keeps it current without a refresh.                              */
let ACCOUNT_LEAGUES = null;      // null = not read yet, [] = genuinely none
let _accountUnsub = null;
let _accountRetry = null;        // pending retry while auth resolves
let _accountRetries = 0;

function accountLeagues() { return ACCOUNT_LEAGUES || []; }

//  Leagues held locally that the account does not list yet — created
//  or joined while offline, or a write that failed. They must still
//  appear, or creating a league with a flaky connection would look
//  like it vanished. The account wins wherever both have a code.
function _localOnlyLeagues() {
  let local = [];
  try { local = JSON.parse(localStorage.getItem('mmfantasy-leagues') || '[]') || []; } catch (e) { }
  if (!Array.isArray(local)) local = [];
  if (ACCOUNT_LEAGUES === null) return local;        // account unknown: show what we have
  const known = {};
  accountLeagues().forEach(l => { if (l && l.code) known[String(l.code).toUpperCase()] = 1; });
  return local.filter(l => l && !known[String(l.leagueCode || l.code || '').toUpperCase()]);
}

//  Device-independent order. Never sort by anything written per device
//  (lastActive, "active league first"), or two screens on one account
//  disagree even when they hold identical data.
function _leagueOrder(a, b) {
  const an = String((a && (a.leagueName || a.name)) || '');
  const bn = String((b && (b.leagueName || b.name)) || '');
  return an.localeCompare(bn) ||
    String((a && (a.leagueCode || a.code)) || '').localeCompare(String((b && (b.leagueCode || b.code)) || ''));
}

//  Live. A league created on one device shows up on every other one
//  without anybody refreshing, and a league left anywhere disappears
//  everywhere.
function subscribeAccountLeagues() {
  if (_accountUnsub) { try { _accountUnsub(); } catch (e) { } _accountUnsub = null; }
  if (_accountRetry) { clearTimeout(_accountRetry); _accountRetry = null; }
  const ref = userDocRef();
  /*  No uid yet. This used to set ACCOUNT_LEAGUES = null and return
      forever: a single call made one tick before Firebase resolved
      currentUser meant the listener was never attached at all, and
      the only way back was a sign-out and sign-in. Keep trying for a
      few seconds, then stop — if auth has not landed by then the
      user is genuinely signed out and _wireAuthedUser will call us
      again when that changes.                                     */
  if (!ref) {
    ACCOUNT_LEAGUES = null;
    if (_accountRetries < 10) {
      _accountRetries++;
      _accountRetry = setTimeout(subscribeAccountLeagues, 500);
    }
    return;
  }
  _accountRetries = 0;
  _accountUnsub = ref.onSnapshot(function (snap) {
    const data = (snap.exists && snap.data()) || {};
    ACCOUNT_LEAGUES = Array.isArray(data.leagues) ? data.leagues : [];
    try { renderSavedLeagues(); } catch (e) { }
    //  The season module paints its own slot from the same list.
    try {
      window.TipoffSeason && window.TipoffSeason.setAccountLeagues &&
        window.TipoffSeason.setAccountLeagues(ACCOUNT_LEAGUES);
    } catch (e) { }
  }, function (e) {
    //  A failed listen is not evidence that anything was deleted.
    console.warn('[Leagues] account listen failed:', e && e.code);
  });
}
function unsubscribeAccountLeagues() {
  if (_accountUnsub) { try { _accountUnsub(); } catch (e) { } _accountUnsub = null; }
  //  Cancel any pending auth-wait retry too, or a sign-out leaves a
  //  timer that re-attaches the listener a moment later.
  if (_accountRetry) { clearTimeout(_accountRetry); _accountRetry = null; }
  _accountRetries = 0;
  ACCOUNT_LEAGUES = null;
}

/*  ── Re-attach on resume ────────────────────────────────────
    iOS suspends a Home Screen web app aggressively and does not
    always resume its network listeners. A Firestore onSnapshot that
    was torn down while the app was in the background simply stops
    delivering, with no error and no callback — so the league list
    freezes at whatever it last saw, or stays empty forever if the
    app was backgrounded before the first snapshot arrived.

    Nothing in this file listened for a resume at all. The symptom is
    indistinguishable from "my leagues disappeared", which is why it
    reads as data loss rather than a dead socket.

    Re-subscribing is cheap (one document listener) and idempotent:
    subscribeAccountLeagues tears the old one down first. Gated on
    actually being signed in, and on the page being visible, so a
    hidden tab does no work.                                      */
function _rewireAccountOnResume() {
  if (document.visibilityState === 'hidden') return;
  if (!_uid()) return;
  //  A live listener that is genuinely still delivering will simply
  //  re-fire its snapshot, which is a no-op repaint.
  try { subscribeAccountLeagues(); } catch (e) { }
  //  The active league's own listener dies the same way, and a stale
  //  draft board is worse than a stale league list.
  try { if (state && state.leagueCode) _subscribeLeague(state.leagueCode); } catch (e) { }
}

if (!window._accountResumeWired) {
  window._accountResumeWired = true;
  document.addEventListener('visibilitychange', _rewireAccountOnResume);
  window.addEventListener('focus', _rewireAccountOnResume);
  //  pageshow with persisted=true is the back/forward cache restore,
  //  which is how iOS most often brings a web app back.
  window.addEventListener('pageshow', _rewireAccountOnResume);
}

function renderSavedLeagues() {
  const container = document.getElementById('savedLeaguesList');
  if (!container) return;
  //  Built from the ACCOUNT, with the local cache supplying the detail
  //  (manager count, draft %) for leagues this device has already
  //  downloaded. localStorage no longer decides WHICH leagues exist —
  //  that was the whole bug. It only decides how much we can say about
  //  each one.
  let local = [];
  try { local = JSON.parse(localStorage.getItem('mmfantasy-leagues') || '[]') || []; } catch (e) { }
  if (!Array.isArray(local)) local = [];
  const byCode = {};
  local.forEach(l => { if (l && l.leagueCode) byCode[String(l.leagueCode).toUpperCase()] = l; });

  let rows;
  if (ACCOUNT_LEAGUES === null) {
    //  Account not read yet. Paint the cache so the screen is not
    //  blank; the snapshot replaces this within a moment.
    rows = local.slice();
  } else {
    rows = [];
    accountLeagues().forEach(l => {
      if (!l || !l.code) return;
      //  Season leagues render in their own slot above. Sending one
      //  down the tournament path would look up leagues/{code} and
      //  find nothing.
      if (l.kind === 'season') return;
      const code = String(l.code).toUpperCase();
      rows.push(byCode[code] || {
        leagueCode: code,
        leagueName: l.name || 'League',
        commissioner: '', managers: [], draftPct: 0,
        _remoteOnly: true
      });
    });
    //  Anything local the account has not caught up with yet, so a
    //  league created on a flaky connection does not look like it
    //  vanished.
    _localOnlyLeagues().forEach(l => rows.push(l));
  }

  //  This container holds tournament cards and nothing else. It no
  //  longer writes the "no leagues" message itself, because it cannot
  //  see whether the season slot is about to paint or about to clear.
  //  _syncLeagueEmptyState owns that decision for the whole screen.
  if (!rows.length) {
    container.innerHTML = '';
  } else {
    rows.sort(_leagueOrder);
    container.innerHTML = rows.map(_leagueCardHTML).join('');
    _attachLeagueCardListeners(container);
  }
  _syncLeagueEmptyState();

  //  Paint from the local cache first (instant), then reconcile against
  //  the account. This list used to be localStorage and nothing else,
  //  so it was a per-DEVICE list wearing an account's name: delete a
  //  league on your phone and your laptop went on showing it forever,
  //  because the laptop had its own unrelated copy and no reason to
  //  doubt it.
  reconcileSavedLeagues();
}

//  users/{uid}.leagues is the account's real membership list and is
//  already maintained on create, join and delete. Treat it as the
//  authority and prune anything local that it no longer contains.
async function reconcileSavedLeagues() {
  //  PRUNE ONLY. This used to paint as well, which meant two different
  //  functions wrote the same list from two different sources and the
  //  later one won by accident. renderSavedLeagues owns the pixels now;
  //  this keeps the local cache from accumulating leagues that were
  //  deleted on another device.
  const ref = userDocRef();
  if (!ref) return;                     // signed out: cache is all we have

  let account = null;
  try {
    const snap = await ref.get();
    if (snap.exists && Array.isArray(snap.data().leagues)) account = snap.data().leagues;
  } catch (e) {
    //  A failed read is not evidence a league is gone. Never prune on a
    //  network error - that is how someone loses a league by walking
    //  into a lift.
    console.warn('[Leagues] account read failed, keeping local list:', e.message);
    return;
  }
  if (!account) account = [];

  const live = {};
  account.forEach(l => { if (l && l.code) live[String(l.code).toUpperCase()] = 1; });

  let local = [];
  try { local = JSON.parse(localStorage.getItem('mmfantasy-leagues') || '[]') || []; } catch (e) { }
  if (!Array.isArray(local)) local = [];

  //  Only drop a local entry the account positively does not list. A
  //  league created seconds ago may not have been written yet, so keep
  //  anything too new to judge.
  const FRESH_MS = 120000;
  const now = Date.now();
  const kept = local.filter(l => {
    if (!l || !l.leagueCode) return false;
    if (live[String(l.leagueCode).toUpperCase()]) return true;
    return (now - (l.lastActive || 0)) < FRESH_MS;
  });

  if (kept.length !== local.length) {
    try { localStorage.setItem('mmfantasy-leagues', JSON.stringify(kept)); } catch (e) { }
    console.log('[Leagues] pruned ' + (local.length - kept.length) + ' league(s) deleted on another device');
    try { renderSavedLeagues(); } catch (e) { }
  }
}

//  League codes get read aloud down a phone and typed by somebody
//  else, so the alphabet drops every character people confuse:
//  I/1/L and O/0. The season module has always done this; the
//  tournament side used Math.random().toString(36), whose alphabet
//  contains ALL of them — so a perfectly correct code could be
//  retyped wrong and come back "no league found", which is already
//  the most common thing that goes wrong here.
//
//  That expression had a second flaw: it is not guaranteed to return
//  6 characters. Math.random() === 0.5 yields "I", and 0 yields "".
//  It never happened in 2,000,000 trial draws, so this was not the
//  bug anyone was hitting — but a league code of "" is unjoinable
//  forever, and the fix costs nothing.
const LEAGUE_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function makeLeagueCode() {
  const c = LEAGUE_CODE_ALPHABET;
  let o = '';
  const cr = (typeof crypto !== 'undefined' && crypto.getRandomValues) ? crypto : null;
  if (cr) {
    // Reject the ragged tail so the modulo stays uniform.
    const limit = 256 - (256 % c.length);
    const buf = new Uint8Array(12);
    while (o.length < 6) {
      cr.getRandomValues(buf);
      for (let k = 0; k < buf.length && o.length < 6; k++) {
        if (buf[k] < limit) o += c.charAt(buf[k] % c.length);
      }
    }
    return o;
  }
  for (let i = 0; i < 6; i++) o += c.charAt(Math.floor(Math.random() * c.length));
  return o;
}

function createLeague() {
  state = freshState();
  state.players = poolForCurrentTournament();
  state.leagueId = 'league_' + Date.now();
  state.leagueCode = makeLeagueCode();
  const session = getSession();
  state.commissioner = session ? session.name : 'Commissioner';
  state.commissionerEmail = session ? session.email : '';
  state.managers = session ? [session.name] : ['Commissioner'];
  state.leagueName = 'My League';
  try { localStorage.setItem('mmfantasy-code-' + state.leagueCode, state.leagueId); } catch (e) { }
  addActivity((state.commissioner || 'Commissioner') + ' created the league');
  saveState();

  // Claim the commissioner's display name immediately. Without this
  // the first joiner who happens to share the commissioner's name
  // finds it unowned, is let through, and the two share a roster.
  const _uid = (window._fbUser && window._fbUser.uid) || (session && session.uid) || null;
  if (window._db && _uid && state.commissioner) {
    const map = {};
    map[state.commissioner] = _uid;
    window._db.collection('leagues').doc(state.leagueCode)
      .set({ managerUids: map }, { merge: true })
      .catch(function (e) { console.warn('[Create] uid claim failed:', e.message); });
  }
  track('league_created', Object.assign(
    { max_managers: state.maxManagers || 8, rounds: state.rounds || 8 },
    window.Analytics ? window.Analytics.acquisition() : {}
  ));
}

// ── INVITE LINK ───────────────────────────────────────────
function getInviteURL(code) {
  return window.location.origin + window.location.pathname + '?join=' + code;
}

function shareInviteLink() {
  if (!state.leagueCode) { toast('No league code yet. Create a league first.', 'error'); return; }
  track('invite_sent', {
    method: navigator.share ? 'native_share' : 'clipboard',
    managers_so_far: (state.managers || []).length,
  });
  const url = getInviteURL(state.leagueCode);
  const text = 'Join my Tipoff Fantasy league "' + (state.leagueName || 'My League') + '"! Code: ' + state.leagueCode;

  // Try native share sheet (works great on iPhone)
  if (navigator.share) {
    // Only include URL when it's a real http/https address (file:// URLs are rejected by the share API)
    const shareData = { title: 'Tipoff Fantasy Invite', text };
    if (url.startsWith('http')) shareData.url = url;
    navigator.share(shareData)
      .then(() => toast('Invite sent!', 'success'))
      .catch(err => {
        // User cancelled share, so skip the error
        if (err && err.name === 'AbortError') return;
        // Share failed for another reason, so fall back to clipboard
        tryClipboardShare(url);
      });
    return;
  }

  tryClipboardShare(url);
}

function tryClipboardShare(url) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url)
      .then(() => toast('Invite link copied to clipboard!', 'success'))
      .catch(() => showShareFallback());
  } else {
    showShareFallback();
  }
}

function showShareFallback() {
  // Last resort: show the code so the user can share it manually
  const code = state.leagueCode || '--';
  const msg = 'Share your league code: ' + code + '\n\nFriends can join from the app splash screen.';
  // Use a simple prompt so they can copy it on any browser
  window.prompt('Copy your league code:', code);
}

// Reads ?join=CODE from the URL (or sessionStorage) and opens the join modal if present
function checkInviteURL() {
  let code = '';
  // First check URL params
  const params = new URLSearchParams(window.location.search);
  const urlCode = (params.get('join') || '').trim().toUpperCase();
  if (urlCode) {
    code = urlCode;
    // Strip param and save it so it survives a login redirect
    const clean = window.location.pathname + (window.location.hash || '');
    history.replaceState(null, '', clean);
    try { sessionStorage.setItem('mmfantasy-pending-join', code); } catch (e) { }
  } else {
    // Check if we saved one before login
    try { code = (sessionStorage.getItem('mmfantasy-pending-join') || '').trim().toUpperCase(); } catch (e) { }
  }
  if (!code) return;
  // Clear the pending join
  try { sessionStorage.removeItem('mmfantasy-pending-join'); } catch (e) { }
  // Open join modal pre-filled
  const input = document.getElementById('joinCodeInput');
  if (input) input.value = code;
  const sub = document.getElementById('joinModalSub');
  if (sub) sub.textContent = 'You were invited! Confirm the code below to join.';
  document.getElementById('joinModal').style.display = 'flex';
}

// ── JOIN LEAGUE ───────────────────────────────────────────
function handleJoin() {
  const code = (document.getElementById('joinCodeInput').value || '').trim().toUpperCase();
  const errEl = document.getElementById('joinError');
  errEl.style.display = 'none';
  if (code.length !== 6) { errEl.textContent = 'Code must be 6 characters.'; errEl.style.display = 'block'; return; }

  const btn = document.getElementById('joinConfirmBtn');

  function _finalize(saved) {
    const session = getSession();
    const name = session ? session.name : 'Player';
    const myUid = (window._fbUser && window._fbUser.uid) || (session && session.uid) || null;

    // A league doc written before managers existed, or one that got
    // partially merged, has no array here. Reading .includes off
    // undefined threw, which left the button stuck on "Joining…"
    // with nothing but a console error to explain it.
    if (!Array.isArray(saved.managers)) saved.managers = [];

    const fail = function (msg) {
      errEl.textContent = msg;
      errEl.style.display = 'block';
      if (btn) { btn.textContent = 'Join'; btn.disabled = false; }
    };

    if (code === state.leagueCode) { fail('You are already in this league.'); return; }

    const max = saved.maxManagers || 8;
    const already = saved.managers.indexOf(name) !== -1;

    // ── Display-name collision ───────────────────────────
    //  managers is a list of NAMES, and everything downstream keys
    //  off them: picks, standings, queues, rosters. Two people called
    //  "Jake" would silently share one team. managerUids records who
    //  owns each name so a genuine rejoin still works while a
    //  stranger with the same name is turned away.
    const uids = (saved.managerUids && typeof saved.managerUids === 'object') ? saved.managerUids : {};
    if (already) {
      const owner = uids[name];
      if (owner && myUid && owner !== myUid) {
        fail('Someone in this league already uses the name "' + name +
             '". Change your display name in Settings, then try again.');
        return;
      }
    }

    if (!already && saved.managers.length >= max) {
      fail('This league is full (' + max + '/' + max + ' managers).');
      return;
    }
    /*  ── No joining a draft that is already running ───────────
        Nothing checked this. A newcomer was appended to managers,
        and because the draft order was derived from that list
        live, every remaining pick was reassigned to a different
        manager mid-draft. The order is frozen now, so a late
        joiner would instead sit in the league with no picks at
        all — which is its own kind of broken. Turn them away with
        a reason.                                              */
    const draftRunning = !!(saved.timerRunning || saved.pickTimerStartedAt ||
      (typeof saved.currentPickIndex === 'number' && saved.currentPickIndex > 0));
    if (!already && draftRunning) {
      fail('This league has already started drafting, so it cannot take new managers.');
      return;
    }
    if (!already) saved.managers.push(name);

    // Claim the name. Written separately from saveState because
    // _saveLeagueToFirestore sends state, and managerUids is league
    // metadata that no single client should overwrite wholesale.
    if (window._db && myUid) {
      const claim = {};
      claim['managerUids.' + name] = myUid;
      window._db.collection('leagues').doc(code).update(claim)
        .catch(function (e) { console.warn('[Join] uid claim failed:', e.message); });
    }

    _applyLeagueState(saved);
    saveState();
    document.getElementById('joinModal').style.display = 'none';
    _subscribeLeague(state.leagueCode);

    const nowFull = saved.managers.length >= max;
    track('league_joined', Object.assign(
      { managers: saved.managers.length, max_managers: max, filled_league: nowFull },
      window.Analytics ? window.Analytics.acquisition() : {}
    ));
    if (nowFull) track('league_filled', { max_managers: max });

    enterLeague();
  }

  function _tryLocal() {
    const leagueId = localStorage.getItem('mmfantasy-code-' + code);
    const raw = leagueId ? localStorage.getItem('mmfantasy-league-' + leagueId) : null;
    if (!raw) { errEl.textContent = 'League not found. Check the code and try again.'; errEl.style.display = 'block'; if (btn) { btn.textContent = 'Join'; btn.disabled = false; } return; }
    let saved;
    try { saved = JSON.parse(raw); } catch (e) { errEl.textContent = 'League data is corrupted.'; errEl.style.display = 'block'; if (btn) { btn.textContent = 'Join'; btn.disabled = false; } return; }
    _finalize(saved);
  }

  if (window._db) {
    if (btn) { btn.textContent = 'Joining…'; btn.disabled = true; }
    window._db.collection('leagues').doc(code).get()
      .then(doc => {
        if (btn) { btn.textContent = 'Join'; btn.disabled = false; }
        if (doc.exists) {
          _finalize(doc.data());
        } else {
          _tryLocal();
        }
      })
      .catch(e => {
        console.warn('[Firestore] join lookup failed:', e.message);
        if (btn) { btn.textContent = 'Join'; btn.disabled = false; }
        _tryLocal();
      });
  } else {
    _tryLocal();
  }
}

// ── COMMISSIONER VISIBILITY ───────────────────────────────
function updateCommissionerVisibility() {
  const show = isCommissioner();
  document.querySelectorAll('.commissioner-only').forEach(el => {
    el.classList.toggle('comm-visible', show);
  });
}

// ── RENDER ────────────────────────────────────────────────
function render() {
  try { renderHome(); } catch (e) { console.error('renderHome', e); }
  try { renderDraft(); } catch (e) { console.error('renderDraft', e); }
  try { renderPlayerPool(); } catch (e) { console.error('renderPlayerPool', e); }
  try {
    const cg = document.getElementById('playerCardGrid');
    if (cg && cg.classList.contains('active')) renderPlayerCardGrid();
  } catch (e) { console.error('renderPlayerCardGrid', e); }
  try { renderTeams(); } catch (e) { console.error('renderTeams', e); }
  try { renderScoringSettings(); } catch (e) { console.error('renderScoringSettings', e); }
  try { renderActivityFeed(); } catch (e) { console.error('renderActivityFeed', e); }
  try { renderSidebarUser(); } catch (e) { console.error('renderSidebarUser', e); }
  try { renderRightPanel(); } catch (e) { console.error('renderRightPanel', e); }
  updateCommissionerVisibility();
  try { updateMobileClockBar(); } catch (e) { }
  try { updateTimerBtnState(); } catch (e) { }
}

// ── HOME ──────────────────────────────────────────────────
function renderHome() {
  const lnEl = document.getElementById('homeLeagueName');
  if (lnEl) lnEl.textContent = state.leagueName || 'My League';

  const pill = document.getElementById('homeStatusPill');
  if (pill) {
    let status = 'Setup', cls = 'status-setup';
    if (state.managers.length > 0 && state.currentPickIndex > 0 && !isDraftComplete()) { status = 'Draft'; cls = 'status-draft'; }
    else if (isDraftComplete()) { status = 'Active'; cls = 'status-active'; }
    pill.textContent = status;
    pill.className = 'status-pill ' + cls;
  }

  const pick = currentPick();
  const pmEl = document.getElementById('homePickManager');
  const plEl = document.getElementById('homePickLabel');
  if (pmEl) pmEl.textContent = pick ? pick.manager : (isDraftComplete() ? 'Draft Complete' : '-');
  if (plEl) plEl.textContent = pick ? pick.label : (isDraftComplete() ? 'Tournament in progress' : 'No draft started');

  const timerEl = document.getElementById('homeTimer');
  if (timerEl) {
    if (state.timerRunning || state.pickTimerStartedAt) {
      timerEl.textContent = formatTimer(getRemainingSeconds());
    } else {
      timerEl.textContent = formatTimer(state.pickTimerSeconds);
    }
  }

  // Stat tiles: My Rank, My FPTS, Picks Left, Leader
  const session = getSession();
  const me = session ? session.name : null;
  const ranked = state.managers.length
    ? state.managers.slice().sort((a, b) => managerFPTS(b) - managerFPTS(a))
    : [];
  const myRank = me ? ranked.indexOf(me) + 1 : 0;
  const myFpts = me ? managerFPTS(me) : 0;
  const totalPicks = buildDraftOrder().length;
  const picksLeft = Math.max(0, totalPicks - state.currentPickIndex);
  const leader = ranked[0] || null;
  const leaderFpts = leader ? managerFPTS(leader) : 0;

  const srankEl = document.getElementById('statMyRank');
  const sfptsEl = document.getElementById('statMyFpts');
  const spicksEl = document.getElementById('statPicksLeft');
  const sleaderEl = document.getElementById('statLeaderName');

  if (srankEl) srankEl.textContent = myRank ? '#' + myRank : '-';
  if (sfptsEl) sfptsEl.textContent = myFpts || '0';
  if (spicksEl) spicksEl.textContent = totalPicks > 0 ? picksLeft : '-';
  if (sleaderEl) {
    if (leader) {
      sleaderEl.textContent = leader === me ? 'You!' : leader.split(' ')[0];
      sleaderEl.title = leader + ' · ' + leaderFpts + ' pts';
    } else {
      sleaderEl.textContent = '-';
    }
  }

  const snEl = document.getElementById('setupLeagueName');
  if (snEl && !snEl.dataset.dirty) snEl.value = state.leagueName || '';
  // Sync draft setup panel
  const rounds = state.rounds || 8;
  const srndEl = document.getElementById('setupRounds');
  if (srndEl) srndEl.value = rounds;
  const dsRoundsVal = document.getElementById('dsRoundsVal');
  if (dsRoundsVal) dsRoundsVal.textContent = rounds;
  window._dsManagers = (state.managers || []).slice();
  renderDraftSetupList();

  // Update both home and settings copies (previously duplicate IDs, now distinct)
  document.querySelectorAll('#leagueCodeDisplay, #settingsLeagueCodeDisplay').forEach(el => { el.textContent = state.leagueCode || '--'; });
  const elnEl = document.getElementById('settingsEditLeagueName');
  if (elnEl && !elnEl.dataset.dirty) elnEl.value = state.leagueName || '';

  // Home top bar
  const homeUserNameEl = document.getElementById('homeUserName');
  if (homeUserNameEl) homeUserNameEl.textContent = session ? session.name : '-';
  const homeUserAvatarEl = document.getElementById('homeUserAvatar');
  if (homeUserAvatarEl) homeUserAvatarEl.innerHTML = makeAvatarHTML(session ? session.name : '-', 28);

  // Settings profile row
  const spName = document.getElementById('settingsProfileName');
  if (spName) spName.textContent = session ? session.name : '-';
  const spAvatar = document.getElementById('settingsProfileAvatar');
  if (spAvatar) spAvatar.innerHTML = makeAvatarHTML(session ? session.name : '-', 40);

  // Dynamic hero label: show round/pick info
  const heroRoundLabel = document.getElementById('heroRoundLabel');
  if (heroRoundLabel) heroRoundLabel.textContent = pick ? pick.label : (isDraftComplete() ? 'Draft Complete' : 'On the Clock');

  // Stat tile sub-labels
  const totalRounds = state.rounds || 8;
  const picksPerRound = state.managers.length || 1;
  const roundsLeft = Math.ceil(picksLeft / Math.max(picksPerRound, 1));
  const srankSubEl = document.getElementById('statMyRankSub');
  if (srankSubEl) {
    if (!myRank) srankSubEl.textContent = 'Join the league';
    else if (myRank === 1) srankSubEl.textContent = 'Top of the league';
    else srankSubEl.textContent = myRank + ' of ' + ranked.length + ' managers';
  }
  const spicksSubEl = document.getElementById('statPicksLeftSub');
  if (spicksSubEl) spicksSubEl.textContent = roundsLeft > 0 ? roundsLeft + ' Round' + (roundsLeft !== 1 ? 's' : '') + ' Remaining' : (isDraftComplete() ? 'Draft complete' : '-');
  const sleaderSubEl = document.getElementById('statLeaderSub');
  if (sleaderSubEl) {
    if (!leader) sleaderSubEl.textContent = '-';
    else if (leader === me) sleaderSubEl.textContent = 'Keep it up!';
    else sleaderSubEl.textContent = leaderFpts + ' pts';
  }

  // Ring progress initial render
  updateRingProgress();

  // Swaps itself in for the hero card once the draft is done.
  try { renderMyTeamCard(); } catch (e) { console.warn('renderMyTeamCard', e); }

  // Dynamic home card subtexts: live data on each re-render
  try {
    const chatUnread = (() => {
      try {
        const msgs = getChatMessages();
        const lastRead = getChatReadTime();
        return msgs.filter(m => m.sender !== (me || '') && m.timestamp > lastRead).length;
      } catch (e) { return 0; }
    })();
    document.querySelectorAll('#homePage .home-card[data-page]').forEach(card => {
      const sub = card.querySelector('.hc-sub');
      if (!sub) return;
      const pg = card.dataset.page;
      if (pg === 'players') {
        if (isDraftComplete()) sub.textContent = 'Draft complete ✓';
        else if (state.currentPickIndex > 0) sub.textContent = 'Pick #' + (state.currentPickIndex + 1) + ' active';
        else sub.textContent = 'Draft room & player pool';
      } else if (pg === 'standings') {
        if (me && myRank > 0) sub.textContent = myRank === 1 ? "You're leading!" : 'You\'re #' + myRank;
        else sub.textContent = 'Check the race';
      } else if (pg === 'teams') {
        sub.textContent = state.managers.length ? state.managers.length + ' teams' : 'View rosters';
      } else if (pg === 'chat') {
        if (chatUnread > 0) {
          sub.textContent = chatUnread + ' new message' + (chatUnread > 1 ? 's' : '');
          sub.classList.add('hc-sub--alert');
        } else {
          sub.textContent = 'League messages';
          sub.classList.remove('hc-sub--alert');
        }
        // Show/hide unread dot on chat card icon
        const icon = card.querySelector('.hc-icon');
        let dot = icon ? icon.querySelector('.hc-unread-dot') : null;
        if (chatUnread > 0 && icon && !dot) {
          dot = document.createElement('span');
          dot.className = 'hc-unread-dot';
          icon.style.position = 'relative';
          icon.appendChild(dot);
        } else if (chatUnread === 0 && dot) {
          dot.remove();
        }
      }
    });
  } catch (e) { /* ignore */ }

  renderTournamentBanner();
}

// ── AVATAR / PROFILE UTILS ────────────────────────────────
const AVATAR_COLORS = ['#4f8ff7', '#ff6b35', '#34d399', '#9b7fff', '#f6c54e', '#f04040', '#06b6d4'];
function getAvatarColor(name) {
  let hash = 0;
  for (let i = 0; i < (name || '').length; i++) hash = (name.charCodeAt(i) + ((hash << 5) - hash)) | 0;
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}
function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return parts.length > 1
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : name.slice(0, 2).toUpperCase();
}
function getStoredAvatar() {
  const s = getSession();
  if (!s) return null;
  try { return localStorage.getItem('mmfantasy-avatar-' + s.email) || null; } catch (e) { return null; }
}
function saveStoredAvatar(dataURL) {
  const s = getSession();
  if (!s) return;
  try { localStorage.setItem('mmfantasy-avatar-' + s.email, dataURL); } catch (e) {
    toast('Image too large to save. Try a smaller photo.', 'error');
  }
}
function compressAndSaveAvatar(file) {
  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement('canvas');
      const MAX = 200;
      const scale = Math.min(1, MAX / Math.max(img.width, img.height));
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataURL = canvas.toDataURL('image/jpeg', 0.82);
      saveStoredAvatar(dataURL);
      renderSidebarUser();
      renderProfile();
      toast('Profile photo updated!', 'success');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}
function makeAvatarHTML(name, size) {
  const color = getAvatarColor(name);
  const initials = getInitials(name);
  const fontSize = Math.round(size * 0.38);

  // ── The photo belongs to one person, not to every name ───
  //  This took a `name` argument and then ignored it, handing
  //  getStoredAvatar() — this device's own uploaded picture — to
  //  every manager it rendered. Your face appeared on your friend's
  //  row in the standings, on his pick in the draft order, and on
  //  his chat messages.
  //
  //  Other managers' photos are deliberately unreachable: the
  //  firestore rules make users/{uid} readable only by that uid, so
  //  nobody can pull somebody else's avatar. Initials on a colour
  //  derived from their name is the honest answer, and it stays
  //  stable for them across every surface.
  const session = getSession();
  const isMe = !!(session && session.name && name === session.name);
  const pic = isMe ? getStoredAvatar() : null;

  if (pic) {
    return '<div class="avatar" style="width:' + size + 'px;height:' + size + 'px;background:' + color + ';overflow:hidden;">' +
      '<img src="' + pic + '" style="width:100%;height:100%;object-fit:cover;" alt="" />' +
      '</div>';
  }
  return '<div class="avatar" style="width:' + size + 'px;height:' + size + 'px;background:' + color + ';font-size:' + fontSize + 'px;">' + esc(initials) + '</div>';
}

function renderSidebarUser() {
  const el = document.getElementById('sidebarUser');
  if (!el) return;
  const s = getSession();
  const name = s ? s.name : '';
  el.innerHTML = makeAvatarHTML(name, 34) +
    '<div class="sidebar-user-text"><span class="sidebar-profile-name">' + esc(name) + '</span>' +
    '<span class="sidebar-profile-sub">View Profile</span></div>';

  // Also populate the mobile clock bar profile avatar
  const mcbBtn = document.getElementById('mcbProfileBtn');
  if (mcbBtn) mcbBtn.innerHTML = makeAvatarHTML(name, 34);
}

// ── PROFILE PAGE ──────────────────────────────────────────
function renderProfile() {
  const session = getSession();
  if (!session) return;
  const name = session.name;
  const color = getAvatarColor(name);
  const initials = getInitials(name);

  // Hero background tinted to avatar color
  const heroBg = document.getElementById('profileHeroBg');
  if (heroBg) heroBg.style.background = 'linear-gradient(135deg, ' + color + '22 0%, ' + color + '0d 60%, transparent 100%)';

  // Avatar ring color
  const ring = document.getElementById('profileAvatarRing');
  if (ring) ring.style.background = 'conic-gradient(from 180deg, ' + color + ', ' + color + '88, ' + color + ')';

  // Avatar: show photo if uploaded, otherwise colored initials
  const avatarEl = document.getElementById('profileAvatar');
  if (avatarEl) {
    avatarEl.style.background = color;
    const pic = getStoredAvatar();
    if (pic) {
      avatarEl.innerHTML = '<img src="' + pic + '" style="width:100%;height:100%;object-fit:cover;" alt="" />';
    } else {
      avatarEl.innerHTML = '';
      avatarEl.textContent = initials;
    }
  }

  // Name + email
  const nameDisplay = document.getElementById('profileNameDisplay');
  if (nameDisplay) nameDisplay.textContent = name;
  const emailEl = document.getElementById('profileEmail');
  if (emailEl) emailEl.textContent = session.email || '';

  // Commissioner badge: place below name row
  const heroInfo = document.querySelector('.profile-hero-info');
  const existingBadge = heroInfo ? heroInfo.querySelector('.profile-commissioner-badge') : null;
  if (existingBadge) existingBadge.remove();
  if (isCommissioner() && heroInfo) {
    const badge = document.createElement('div');
    badge.className = 'profile-commissioner-badge';
    badge.textContent = 'Commissioner';
    heroInfo.appendChild(badge);
  }

  /*  ── CAREER: account-level ────────────────────────────────
      accountLeagues() is the users/{uid}.leagues list, so these
      numbers are the same on every device and do not change when
      you switch leagues. That is the whole distinction this page
      was missing.                                               */
  const careerEl = document.getElementById('profileCareer');
  const leagues = (function () { try { return accountLeagues(); } catch (e) { return []; } })();
  if (careerEl) {
    const season = leagues.filter(function (l) { return l && l.kind === 'season'; }).length;
    const tourn = leagues.length - season;
    //  Firebase records when the account was created. Fall back to
    //  nothing rather than inventing a date.
    let since = '';
    try {
      const ct = window._auth && window._auth.currentUser &&
        window._auth.currentUser.metadata && window._auth.currentUser.metadata.creationTime;
      if (ct) {
        const d = new Date(ct);
        if (!isNaN(d)) since = d.toLocaleDateString(undefined, { month: 'short', year: 'numeric' });
      }
    } catch (e) { }

    function tile(val, label) {
      return '<div class="pf-tile"><b>' + esc(String(val)) + '</b><span>' + esc(label) + '</span></div>';
    }
    careerEl.innerHTML =
      tile(leagues.length, leagues.length === 1 ? 'League' : 'Leagues') +
      tile(tourn, 'Tournament') +
      tile(season, 'Season') +
      (since ? tile(since, 'Member since') : '');
  }

  /*  ── EVERY league on the account ──────────────────────────
      Tapping one opens it. A profile that only knows about the
      league you are already inside is a league page.           */
  const lgEl = document.getElementById('profileLeagues');
  const lgCount = document.getElementById('profileLeagueCount');
  if (lgCount) lgCount.textContent = leagues.length ? String(leagues.length) : '';
  if (lgEl) {
    if (!leagues.length) {
      lgEl.innerHTML = '<p class="pf-empty">No leagues yet. Create or join one from the league list.</p>';
    } else {
      const here = String(state.leagueCode || '').toUpperCase();
      lgEl.innerHTML = leagues.slice().sort(_leagueOrder).map(function (l) {
        const code = String(l.code || '').toUpperCase();
        const isHere = code && code === here;
        return '<button class="pf-league' + (isHere ? ' is-here' : '') + '"' +
          ' data-code="' + esc(code) + '" data-kind="' + esc(l.kind || 'tournament') + '">' +
          '<span class="pf-lg-main"><b>' + esc(l.name || 'League') + '</b>' +
          '<span>' + esc(code) + '</span></span>' +
          '<span class="pf-lg-kind' + (l.kind === 'season' ? ' season' : '') + '">' +
            (l.kind === 'season' ? 'Season' : 'Tournament') + '</span>' +
          (isHere ? '<span class="pf-lg-here">Here</span>' : '<span class="pf-lg-go">&#8250;</span>') +
          '</button>';
      }).join('');
      lgEl.querySelectorAll('.pf-league').forEach(function (b) {
        b.addEventListener('click', function () {
          const code = b.dataset.code;
          if (!code || b.classList.contains('is-here')) return;
          if (b.dataset.kind === 'season') {
            try { window.TipoffSeason && window.TipoffSeason.open(code); } catch (e) { }
          } else {
            _loadAndEnterLeague(code);
          }
        });
      });
    }
  }

  //  Name the league these numbers belong to, so "#1 / 0 / 0" can
  //  never be mistaken for a career record again.
  const tlName = document.getElementById('profileThisLeagueName');
  if (tlName) tlName.textContent = state.leagueName || 'this league';
  const tlSec = document.getElementById('profileThisLeagueSec');
  if (tlSec) tlSec.style.display = state.leagueId ? '' : 'none';

  // Stats
  const statsEl = document.getElementById('profileStats');
  if (statsEl) {
    const real = hasRealStats();
    const fpts = managerFPTS(name);
    const projFpts = real ? managerProjectedFPTS(name) : null;
    const drafted = Object.values(state.drafted).filter(d => d.manager === name).length;
    const ranked = state.managers.slice().sort((a, b) => managerFPTS(b) - managerFPTS(a));
    const rank = ranked.indexOf(name) + 1;

    // FPTS card: show actual + projected sub-line if real stats exist
    const fptsCard =
      '<div class="profile-stat">' +
      '<div class="profile-stat-val">' + (fpts || '0') + '</div>' +
      '<div class="profile-stat-label">' + (real ? 'Actual FPTS' : 'Proj. FPTS') + '</div>' +
      (real && projFpts !== null
        ? '<div class="profile-stat-proj">Proj: ' + projFpts + '</div>'
        : '') +
      '</div>';

    const rankCard =
      '<div class="profile-stat">' +
      '<div class="profile-stat-val">' + (rank ? '#' + rank : '-') + '</div>' +
      '<div class="profile-stat-label">League Rank</div>' +
      '</div>';

    const draftCard =
      '<div class="profile-stat">' +
      '<div class="profile-stat-val">' + drafted + '</div>' +
      '<div class="profile-stat-label">Drafted</div>' +
      '</div>';

    statsEl.innerHTML = rankCard + fptsCard + draftCard;
  }
}

// ── DRAFT ─────────────────────────────────────────────────
function updateDraftTabLock() {
  const locked = !state.selectedTournament;
  document.querySelectorAll('.dit-btn').forEach(function (btn) {
    btn.classList.toggle('locked', locked);
  });
}

/* ══════════════════════════════════════════════════════════
   MY TEAM  —  what the Draft tab becomes once the draft is done
   ══════════════════════════════════════════════════════════
   Reported after the first live tournament draft: "the Draft tab
   needs to disappear or change after the draft is done", and "then
   you can see who your players are and how they played via stats".

   Both halves matter. A finished draft board is dead weight in the
   primary nav slot, and until now there was nowhere to see a
   player's actual tournament line — the Teams page shows totals for
   everyone, which answers who is winning, not how your guys played.

   Deliberately a third inner tab rather than a replacement for the
   Draft Room. People do go back to read the pick history, and
   destroying it to make room would trade one complaint for another.
══════════════════════════════════════════════════════════ */

//  Flip the page, and the nav label, between draft mode and team
//  mode. Idempotent: safe to call on every navigation.
function syncDraftTabMode() {
  const done = isDraftComplete();
  const btn = document.getElementById('ditMyTeamBtn');
  if (btn) btn.style.display = done ? '' : 'none';

  /*  The nav label follows the page. Leaving it reading "Draft"
      after the draft is the specific thing that was called out, and
      the icon stays as it is: a silhouette reads fine for both. */
  document.querySelectorAll('.nav-btn[data-page="players"]').forEach(function (nb) {
    const txt = Array.from(nb.childNodes).find(function (n) {
      return n.nodeType === 3 && n.textContent.trim();
    });
    if (txt) txt.textContent = done ? ' My Team ' : ' Draft ';
  });

  if (!done) return;

  /*  Default to My Team the first time the page is opened after the
      draft ends — but only once. Flipping the pane under somebody
      who deliberately clicked Draft Room would be worse than the
      problem being solved, so a one-shot flag guards it.          */
  if (syncDraftTabMode._landed) return;
  syncDraftTabMode._landed = true;
  const mtBtn = document.getElementById('ditMyTeamBtn');
  if (mtBtn) mtBtn.click();
}

/*  One player's row: his actual tournament production, plus what he
    was drafted on, so a manager can see the pick play out.

    `p.stats` is tournament-earned and starts at zero (see calcFPTS).
    `p.seasonAvg` is last season's per-game rate — shown greyed as
    context, never added to anything.                              */
function _myTeamRow(p, d) {
  const st = p.stats || {};
  const avg = p.seasonAvg || {};
  const games = p._gamesPlayed || 0;
  const earned = calcFPTS(p);
  const live = !!p._liveUpdated;
  const game = (typeof liveGameForSchool === 'function') ? liveGameForSchool(p.college) : null;

  //  Status line answers "is he still playing?" without a manager
  //  having to cross-reference the bracket.
  let status = '';
  if (live) status = '<span class="mt-live">LIVE</span>';
  else if (games) status = '<span class="mt-games">' + games + ' game' + (games === 1 ? '' : 's') + '</span>';
  else if (game && game.state === 'pre') status = '<span class="mt-soon">Yet to play</span>';
  else status = '<span class="mt-none">No games yet</span>';

  const cell = function (v) { return '<span class="mt-stat">' + (v || 0) + '</span>'; };

  return '<div class="mt-row' + (live ? ' is-live' : '') + '">' +
    '<div class="mt-who">' +
      getSchoolLogoHTML(p.college, 26) +
      '<div class="mt-id">' +
        '<span class="mt-name">' + esc(p.name) + '</span>' +
        '<span class="mt-sub">' + esc(p.position || '') + ' · ' + esc(p.college || '') +
          (d && d.label ? ' · ' + esc(d.label) : '') + '</span>' +
      '</div>' +
    '</div>' +
    '<div class="mt-line">' +
      cell(st.points) + cell(st.rebounds) + cell(st.assists) + cell(st.steals) + cell(st.blocks) +
    '</div>' +
    '<div class="mt-right">' +
      '<span class="mt-fpts">' + earned.toFixed(1) + '</span>' +
      '<span class="mt-proj" title="Last season per-game average, for context">' +
        (seasonFPTS(p) || 0).toFixed(1) + ' avg</span>' +
      status +
    '</div>' +
  '</div>';
}

function renderMyTeam() {
  const body = document.getElementById('myTeamBody');
  if (!body) return;

  const session = getSession();
  const me = session && session.name;
  if (!me) { body.innerHTML = '<div class="mt-empty">Sign in to see your team.</div>'; return; }

  //  Draft order, not alphabetical: the first name on the list should
  //  be your first-round pick.
  const mine = Object.keys(state.drafted || {})
    .map(function (pid) { return { pid: pid, d: state.drafted[pid] }; })
    .filter(function (x) { return x.d && x.d.manager === me; })
    .sort(function (a, b) { return (a.d.pickNumber || 0) - (b.d.pickNumber || 0); })
    .map(function (x) {
      return { p: (state.players || []).find(function (q) { return q.id === x.pid; }), d: x.d };
    })
    .filter(function (x) { return x.p; });

  if (!mine.length) {
    body.innerHTML = '<div class="mt-empty">' +
      '<h4>No players yet</h4><p>Your roster appears here as you draft.</p></div>';
    return;
  }

  const total = mine.reduce(function (sum, x) { return sum + calcFPTS(x.p); }, 0);
  const played = mine.filter(function (x) { return (x.p._gamesPlayed || 0) > 0; }).length;

  body.innerHTML =
    '<div class="mt-head">' +
      '<div class="mt-head-l"><h3>' + esc(me) + '</h3>' +
        '<span class="mt-head-sub">' + mine.length + ' players · ' + played + ' with games played</span></div>' +
      '<div class="mt-head-r"><span class="mt-total">' + (Math.round(total * 10) / 10).toFixed(1) + '</span>' +
        '<span class="mt-total-l">Fantasy Points</span></div>' +
    '</div>' +
    '<div class="mt-colhead">' +
      '<span class="mt-ch-who">Player</span>' +
      '<div class="mt-line"><span class="mt-stat">PTS</span><span class="mt-stat">REB</span>' +
        '<span class="mt-stat">AST</span><span class="mt-stat">STL</span><span class="mt-stat">BLK</span></div>' +
      '<span class="mt-ch-r">FPTS</span>' +
    '</div>' +
    mine.map(function (x) { return _myTeamRow(x.p, x.d); }).join('');
}

function renderDraft() {
  updateDraftTabLock();
  const tab = document.getElementById('draftRoomTab');

  // Gate: no tournament selected -- show an overlay, never wipe the tab innerHTML
  if (!state.selectedTournament) {
    let overlay = document.getElementById('draftLockOverlay');
    if (tab && !overlay) {
      overlay = document.createElement('div');
      overlay.id = 'draftLockOverlay';
      overlay.className = 'draft-lock-overlay';
      tab.appendChild(overlay);
    }
    if (overlay) {
      overlay.innerHTML = getLockHtml('the draft');
      overlay.style.display = 'flex';
      const btn = overlay.querySelector('#plSelectTournBtn');
      if (btn) btn.addEventListener('click', openTournamentSelector);
    }
    return;
  }

  // Hide the overlay when a tournament is active
  const overlay = document.getElementById('draftLockOverlay');
  if (overlay) overlay.style.display = 'none';

  const pick = currentPick();
  const complete = isDraftComplete();

  const dHeroSub = document.getElementById('draftHeroSub');
  if (dHeroSub) dHeroSub.textContent = complete ? 'Draft complete!' : (pick ? 'Round ' + pick.round + ' of ' + state.rounds : 'Waiting for draft to begin…');

  const dPickMgr = document.getElementById('draftPickManager');
  const dPickLabel = document.getElementById('draftPickLabel');
  if (dPickMgr) dPickMgr.textContent = pick ? pick.manager : (complete ? 'Done' : '-');
  if (dPickLabel) dPickLabel.textContent = pick ? pick.label : '';

  const dcbTimer = document.getElementById('dcbTimer');
  if (dcbTimer) dcbTimer.textContent = pick ? formatTimer(getRemainingSeconds()) : '';

  renderDraftOrderStrip();
  renderDraftGrid();
  renderRecentPicks();
}

// ── DRAFT SETUP PANEL (Settings) ──────────────────────────
function renderDraftSetupList() {
  const list = document.getElementById('draftOrderList');
  if (!list) return;
  const mgrs = window._dsManagers || [];
  list.innerHTML = mgrs.map((m, i) => {
    const isComm = m === state.commissioner;
    return '<li class="ds-item" draggable="true" data-index="' + i + '">' +
      '<span class="ds-grip"><svg viewBox="0 0 10 18" width="10" height="18" fill="currentColor">' +
      '<circle cx="3" cy="2" r="1.5"/><circle cx="7" cy="2" r="1.5"/>' +
      '<circle cx="3" cy="9" r="1.5"/><circle cx="7" cy="9" r="1.5"/>' +
      '<circle cx="3" cy="16" r="1.5"/><circle cx="7" cy="16" r="1.5"/>' +
      '</svg></span>' +
      '<span class="ds-pick-num">' + (i + 1) + '</span>' +
      '<span class="ds-name">' + esc(m) + (isComm ? ' <span class="ds-comm-tag">You</span>' : '') + '</span>' +
      (!isComm ? '<button class="ds-remove-btn" data-name="' + esc(m) + '" aria-label="Remove ' + esc(m) + '">×</button>' : '') +
      '</li>';
  }).join('');

  list.querySelectorAll('.ds-remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      window._dsManagers = (window._dsManagers || []).filter(m => m !== btn.dataset.name);
      renderDraftSetupList();
    });
  });
  setupDraftListDrag();
}

function setupDraftListDrag() {
  const list = document.getElementById('draftOrderList');
  if (!list) return;
  let draggingEl = null;

  list.querySelectorAll('.ds-item').forEach(item => {
    item.addEventListener('dragstart', e => {
      draggingEl = item;
      e.dataTransfer.effectAllowed = 'move';
      setTimeout(() => item.classList.add('ds-dragging'), 0);
    });
    item.addEventListener('dragend', () => {
      if (draggingEl) draggingEl.classList.remove('ds-dragging');
      list.querySelectorAll('.ds-item').forEach(i => i.classList.remove('ds-over'));
      draggingEl = null;
    });
    item.addEventListener('dragover', e => {
      e.preventDefault();
      if (!draggingEl || draggingEl === item) return;
      list.querySelectorAll('.ds-item').forEach(i => i.classList.remove('ds-over'));
      item.classList.add('ds-over');
    });
    item.addEventListener('drop', e => {
      e.preventDefault();
      if (!draggingEl || draggingEl === item) return;
      const fromIdx = parseInt(draggingEl.dataset.index);
      const toIdx = parseInt(item.dataset.index);
      const arr = (window._dsManagers || []).slice();
      const [moved] = arr.splice(fromIdx, 1);
      arr.splice(toIdx, 0, moved);
      window._dsManagers = arr;
      renderDraftSetupList();
    });
  });
}

function initDraftSetup() {
  // Rounds stepper
  function updateRoundsDisplay(delta) {
    const inp = document.getElementById('setupRounds');
    const disp = document.getElementById('dsRoundsVal');
    const current = parseInt(inp ? inp.value : 8) || 8;
    const next = Math.min(20, Math.max(1, current + delta));
    if (inp) inp.value = next;
    if (disp) disp.textContent = next;
  }
  document.getElementById('dsRoundsMinus')?.addEventListener('click', () => updateRoundsDisplay(-1));
  document.getElementById('dsRoundsPlus')?.addEventListener('click', () => updateRoundsDisplay(1));

  // Manual "add manager" removed. Joining with the league code is the
  // only way into a league, so this panel reorders and removes only.
}

function renderDraftOrderStrip() {
  const strip = document.getElementById('draftOrderStrip');
  if (!strip) return;
  const order = buildDraftOrder();
  strip.innerHTML = order.map((o, i) => {
    let cls = 'doc-chip';
    if (i === state.currentPickIndex) cls += ' current';
    else if (i < state.currentPickIndex) cls += ' done';
    return '<div class="' + cls + '"><span class="doc-pick-num">#' + o.pickNumber + '</span><span class="doc-manager">' + esc(o.manager) + '</span></div>';
  }).join('');
  const cur = strip.querySelector('.doc-chip.current');
  if (cur) cur.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

// Requirement chips: "G ✓ · F ✓ · C needed". Rendered for whoever is on
// the clock so the rule is visible before it bites, not after.
function renderRosterRequirements() {
  const host = document.getElementById('rosterReqBar');
  if (!host) return;

  const pick = currentPick();
  if (!pick) { host.innerHTML = ''; host.style.display = 'none'; return; }

  const unmet  = unmetRequirements(pick.manager);
  const forced = forcedPositionsFor(pick.manager);
  const left   = picksRemainingFor(pick.manager);

  host.style.display = '';
  host.innerHTML =
    '<span class="rr-label">' + esc(pick.manager) + '</span>' +
    ROSTER_POSITIONS.map(function (pos) {
      const met      = unmet.indexOf(pos) === -1;
      const required = forced.indexOf(pos) !== -1;
      const cls = 'rr-chip' + (met ? ' rr-chip--met' : '') + (required ? ' rr-chip--forced' : '');
      return '<span class="' + cls + '">' + POSITION_LABELS[pos] +
             (met ? ' ✓' : '') + '</span>';
    }).join('') +
    '<span class="rr-left">' + left + ' pick' + (left === 1 ? '' : 's') + ' left</span>' +
    (forced.length
      ? '<span class="rr-warn">Must take ' +
        forced.map(p => POSITION_LABELS[p]).join(' + ') + '</span>'
      : '');
}

function renderDraftGrid() {
  try { renderRosterRequirements(); } catch (e) { console.warn('renderRosterRequirements', e); }
  try { wireQueue(); wireQueueStars(); renderQueue(); } catch (e) { console.warn('renderQueue', e); }
  const grid = document.getElementById('draftPlayerGrid');
  if (!grid) return;
  const search = (document.getElementById('draftSearch') ? document.getElementById('draftSearch').value : '').toLowerCase();
  const posFilter = document.getElementById('draftPosFilter') ? document.getElementById('draftPosFilter').value : '';
  const players = getSortedPlayers(search, posFilter);
  if (players.length === 0) { grid.innerHTML = '<div style="padding:20px;color:var(--muted);text-align:center;">No players found.</div>'; return; }
  // Whose roster rule are we evaluating against? The manager on the
  // clock, since they are the only one who can pick right now.
  const _pick = currentPick();
  const _onClock = _pick ? _pick.manager : null;

  grid.innerHTML = players.map((p, i) => {
    const isDrafted = !!state.drafted[p.id];
    const isLocked  = !isDrafted && _onClock && !playerIsEligible(p, _onClock);
    const qPos = queuePosition(p.id);
    const fpts = seasonFPTS(p);   // draft board shows the RATE, not earned
    const seedCls = p.seed <= 4 ? ' seed-' + p.seed : '';
    return '<div class="pool-row' + (isDrafted ? ' drafted' : '') + (isLocked ? ' pool-row--locked' : '') + '" data-pid="' + p.id + '">' +
      '<span class="pool-rank">' + (i + 1) + '</span>' +
      '<div class="pool-player-cell">' + getSchoolLogoHTML(p.college, 26) +
      '<div class="pool-player-info"><div class="pool-player-name">' + esc(p.name) +
        (qPos ? '<span class="q-chip">Q' + qPos + '</span>' : '') +
      '</div><div class="pool-player-college">' + esc(p.college) + '</div></div>' +
      (isDrafted ? '' :
        '<button class="q-star' + (qPos ? ' q-star--on' : '') + '" data-queue="' + esc(p.id) + '"' +
        ' aria-label="' + (qPos ? 'Remove from queue' : 'Add to queue') + '" title="' +
        (qPos ? 'Remove from queue' : 'Add to queue') + '">&#9733;</button>') +
      '</div>' +
      '<span class="pool-seed-cell">' + (p.seed ? '<span class="seed-badge' + seedCls + '">' + p.seed + '</span>' : '') + '</span>' +
      '<span class="pool-stat">' + p.stats.points + '</span>' +
      '<span class="pool-stat">' + p.stats.rebounds + '</span>' +
      '<span class="pool-stat">' + p.stats.assists + '</span>' +
      '<span class="pool-stat">' + p.stats.steals + '</span>' +
      '<span class="pool-stat">' + p.stats.blocks + '</span>' +
      '<span class="pool-fpts">' + fpts + '</span>' +
      '<span class="pool-action">' + (isDrafted
        ? '<span class="drafted-badge">Drafted</span>'
        : '<button class="pick-btn" data-pid="' + p.id + '">Pick ›</button>') + '</span>' +
      '</div>';
  }).join('');

  grid.querySelectorAll('.pool-row').forEach(row => {
    row.addEventListener('click', (e) => {
      if (e.target.classList.contains('pick-btn')) {
        openDraftConfirm(e.target.dataset.pid);
      } else {
        showPlayerDetail(row.dataset.pid, row, false);
      }
    });
  });
}

function renderRecentPicks() {
  const el = document.getElementById('draftRecentPicks');
  const strip = el ? el.closest('.draft-recent-strip') : null;
  if (!el) return;
  const order = buildDraftOrder();
  const recentIdx = Math.max(0, state.currentPickIndex - 20);
  const recent = order.slice(recentIdx, state.currentPickIndex).reverse();
  if (strip) strip.style.display = '';
  if (recent.length === 0) { el.innerHTML = '<span class="rp-empty">No picks yet</span>'; return; }
  el.innerHTML = recent.map(o => {
    const player = Object.entries(state.drafted).find(([, d]) => d.label === o.label && d.manager === o.manager);
    if (!player) return '';
    const p = (state.players || []).find(x => x.id === player[0]);
    if (!p) return '';
    return '<div class="rp-chip">' +
      '<span class="rp-chip-num">#' + o.pickNumber + '</span>' +
      '<div class="rp-chip-info">' +
      '<div class="rp-chip-player">' + esc(p.name) + '</div>' +
      '<div class="rp-chip-mgr">' + esc(o.manager) + '</div>' +
      '</div>' +
      '</div>';
  }).filter(Boolean).join('');
}

// ── DRAFT CONFIRM ─────────────────────────────────────────
function openDraftConfirm(playerId) {
  const p = (state.players || []).find(x => x.id === playerId);
  if (!p || state.drafted[playerId]) return;

  // Refuse before the modal opens, so the reason lands on the tap
  // rather than after someone has committed to a player.
  if (!draftHasStarted()) {
    toast(isCommissioner()
      ? 'Start the draft before making a pick.'
      : 'The draft has not started yet. The commissioner starts it.', 'error');
    return;
  }

  // Enforce: only the current manager on the clock can pick
  const pick = currentPick();
  const session = getSession();
  if (pick && session && session.name !== pick.manager && !isCommissioner()) {
    toast("It's " + pick.manager + "'s pick, not yours.", 'error');
    return;
  }

  // Block the pick before the confirm modal opens, so the reason is
  // explained at the moment of the tap rather than after confirming.
  if (pick) {
    const rule = checkRosterRule(p, pick.manager);
    if (!rule.ok) {
      toast(rule.reason, 'error');
      track('roster_rule_blocked', {
        round: pick.round, forced: rule.forced.join('+'), position: p.position,
      });
      return;
    }
  }

  pendingPickPlayerId = playerId;
  /*  Which pick this modal belongs to. The turn is checked above, at
      selection — but confirmDraftPick() runs later, recomputes
      currentPick() fresh, and never re-checked. So if the turn moved
      while the modal was open (an autopick fired, or another manager
      picked) the confirm still went through and was recorded against
      whoever was on the clock BY THEN. You drafted a player onto
      somebody else's roster. */
  pendingPickNumber = pick ? pick.pickNumber : null;
  const modal = document.getElementById('draftConfirmModal');
  const logoEl = document.getElementById('confirmLogo');
  const nameEl = document.getElementById('confirmPlayerName');
  const detailEl = document.getElementById('confirmPlayerDetail');
  const statsEl = document.getElementById('confirmStats');
  if (logoEl) logoEl.innerHTML = getSchoolLogoHTML(p.college, 52);
  if (nameEl) nameEl.textContent = p.name;
  if (detailEl) detailEl.textContent = p.position + ' · ' + p.college +
      (p.seed ? ' · Seed ' + p.seed : '') + ' · ' + p.region;
  if (statsEl) {
    /*  Season rate, not tournament-earned. `p.stats` is now zero for
        everybody until games are played, so a draft dialog reading it
        would show a wall of noughts next to every name on the board
        and give a manager nothing to choose on. seasonAvg is the
        scouting line, which is what this dialog is for.          */
    const avg = p.seasonAvg || {};
    const fpts = seasonFPTS(p);
    statsEl.innerHTML = [
      { val: avg.points, label: 'PTS' },
      { val: avg.rebounds, label: 'REB' },
      { val: avg.assists, label: 'AST' },
      { val: avg.steals, label: 'STL' },
      { val: avg.blocks, label: 'BLK' },
      { val: fpts, label: 'FPTS' }
    ].map(s => '<div class="cs-item"><div class="cs-val">' + s.val + '</div><div class="cs-label">' + s.label + '</div></div>').join('');
  }
  if (modal) modal.style.display = 'flex';
}

// ══════════════════════════════════════════════════════════
// 🏀 ROSTER REQUIREMENTS
//   Every roster must end with at least one guard, one forward
//   and one center. The remaining picks are unrestricted.
//
//   The feed only gives us three buckets (G / F / C) plus
//   hyphenates like "F-C" and "G-F". A hyphenate counts for
//   EITHER of its buckets but only one at a time, which makes
//   this a small bipartite matching rather than a tally.
//
//   Enforcement is "don't paint yourself into a corner": a pick
//   is blocked only when taking it would make the requirements
//   impossible to finish. With 8 picks and 3 requirements you
//   have 5 completely free picks before anything locks.
// ══════════════════════════════════════════════════════════
const ROSTER_POSITIONS = ['G', 'F', 'C'];

const POSITION_LABELS = { G: 'Guard', F: 'Forward', C: 'Center' };

// Height in inches from ESPN's "6'9\"" format. 0 if unparseable.
function heightInches(h) {
  const m = /(\d+)\s*'\s*(\d+)/.exec(String(h || ''));
  return m ? (parseInt(m[1], 10) * 12 + parseInt(m[2], 10)) : 0;
}

const CENTER_ELIGIBLE_INCHES = 81;   // 6'9"

// 'F-C' -> Set{F,C} ;  'PG' -> Set{G} ;  'C' -> Set{C}
function positionBuckets(player) {
  const raw = String((player && player.position) || '').toUpperCase();
  const out = new Set();
  if (raw.indexOf('C') !== -1) out.add('C');
  if (raw.indexOf('G') !== -1) out.add('G');
  if (raw.indexOf('F') !== -1) out.add('F');

  // ── Why tall forwards count as centers ──────────────────
  //  ESPN labels almost every big as 'F', including 7-footers.
  //  Counting only literal 'C' left the real pools at 6 centers for
  //  8 Maui managers, 4 for 8 at Atlantis and 2 for 4 at the
  //  Showcase — the roster rule was mathematically unsatisfiable and
  //  a live draft would have deadlocked with players still on the
  //  board. Treating F at 6'9" or taller as center-eligible takes
  //  those pools to 24 / 29 / 9, which is comfortable.
  //
  //  This is eligibility, not relabelling: the player still displays
  //  as a Forward and can still fill the Forward requirement. He just
  //  also satisfies Center, the same way a genuine 'F-C' does.
  if (out.has('F') && !out.has('C') &&
      heightInches(player && player.height) >= CENTER_ELIGIBLE_INCHES) {
    out.add('C');
  }

  // Unknown or blank positions are treated as wildcards rather than
  // as unusable, so a data gap can never soft-lock someone's draft.
  if (out.size === 0) ROSTER_POSITIONS.forEach(p => out.add(p));
  return out;
}

// Maximum number of distinct requirements these players can cover.
// Augmenting-path matching; the search space is 3 wide so this is
// effectively free.
function maxPositionCover(bucketSets) {
  const matchOf = {};

  function tryAssign(i, seen) {
    const buckets = bucketSets[i];
    for (const pos of ROSTER_POSITIONS) {
      if (!buckets.has(pos) || seen.has(pos)) continue;
      seen.add(pos);
      if (matchOf[pos] === undefined || tryAssign(matchOf[pos], seen)) {
        matchOf[pos] = i;
        return true;
      }
    }
    return false;
  }

  let covered = 0;
  for (let i = 0; i < bucketSets.length; i++) {
    if (tryAssign(i, new Set())) covered++;
  }
  return covered;
}

function rosterPlayersFor(manager) {
  const out = [];
  Object.keys(state.drafted || {}).forEach(function (pid) {
    if (state.drafted[pid].manager !== manager) return;
    const p = (state.players || []).find(x => x.id === pid);
    if (p) out.push(p);
  });
  return out;
}

// How many picks this manager still has, including the one on the clock.
function picksRemainingFor(manager) {
  const rounds = state.rounds || 8;
  return Math.max(0, rounds - rosterPlayersFor(manager).length);
}

// Which of G/F/C this manager's current roster cannot yet cover.
// Used for the requirement chips on the draft board.
function unmetRequirements(manager) {
  const sets = rosterPlayersFor(manager).map(positionBuckets);
  const covered = maxPositionCover(sets);
  return ROSTER_POSITIONS.filter(function (pos) {
    return maxPositionCover(sets.concat([new Set([pos])])) > covered;
  });
}

/**
 * Can `manager` still finish a legal roster if they take `candidate` now?
 * Returns { ok, reason, forced }  where `forced` lists the positions they
 * are now obligated to take.
 */
/*  Which sub-event a player belongs to in a combined tournament.
    Returns null for any event that is not combined, so every caller
    below short-circuits on a normal tournament.                   */
function eventOfPlayer(p) {
  const t = state.selectedTournament;
  if (!t || t.bracketFormat !== 'combined' || !t.eventOf || !p) return null;
  return t.eventOf[p.college] || null;
}

/*  The effective cap for this league.

    A flat cap is a deadlock waiting to happen: the commissioner
    chooses the number of rounds in the setup wizard, and if rounds
    ever exceed cap x eventCount there is a pick with no legal player
    on the board and the draft stalls. The configured number is
    therefore a floor, raised just enough to keep a full roster
    reachable. Checked against the events that actually have players,
    not the nominal list, because an event whose rosters have not
    been generated yet supplies nobody.                            */
function eventCapFor(t) {
  if (!t || t.bracketFormat !== 'combined' || !t.eventCap) return 0;
  const base = t.eventCap.maxPerEvent || 0;
  if (!base) return 0;
  const rounds = state.rounds || 8;
  const events = {};
  (state.players || []).forEach(function (p) {
    const e = t.eventOf && t.eventOf[p.college];
    if (e) events[e] = 1;
  });
  const n = Object.keys(events).length || 1;
  //  +1 of headroom so the very last pick is never the one that has
  //  no legal option left.
  return Math.max(base, Math.ceil(rounds / n) + 1);
}

function eventCapCount(manager, eventId) {
  return rosterPlayersFor(manager).filter(function (r) {
    return eventOfPlayer(r) === eventId;
  }).length;
}

//  Display name for a sub-event id, for messages the manager reads.
function eventLabel(id) {
  const sub = findTournamentById(id);
  return sub ? sub.name : id;
}

function checkRosterRule(candidate, manager) {
  const rounds = state.rounds || 8;
  const roster = rosterPlayersFor(manager);

  /*  ── Feast Week: no more than N from either tournament ──────
      This is the rule that makes a combined draft worth drafting.
      Unchecked, the winning strategy is to take eight Maui players,
      build a lead across Nov 23-25 and have nothing left to watch on
      Thanksgiving — which is the exact outcome combining the events
      was meant to prevent.

      Checked here rather than only in the draft board because the
      board can be a pick or two stale when several managers act at
      once, and this function is already the server-of-record for
      roster legality.                                             */
  const t = state.selectedTournament;
  const cap = eventCapFor(t);
  if (cap > 0 && candidate) {
    const ev = eventOfPlayer(candidate);
    if (ev && eventCapCount(manager, ev) >= cap) {
      return {
        ok: false,
        forced: [],
        reason: 'You already have ' + cap + ' players from ' + eventLabel(ev) +
                '. Take someone from the other tournament.'
      };
    }
  }

  // Not enough rounds to satisfy the rule at all: disable it rather than
  // making the draft unwinnable (e.g. a 2-round test league).
  if (rounds < ROSTER_POSITIONS.length) return { ok: true, forced: [] };

  const afterSets = roster.map(positionBuckets);
  if (candidate) afterSets.push(positionBuckets(candidate));

  const coveredAfter  = maxPositionCover(afterSets);
  const stillMissing  = ROSTER_POSITIONS.length - coveredAfter;
  const picksLeftAfter = rounds - afterSets.length;

  if (stillMissing > picksLeftAfter) {
    const missing = ROSTER_POSITIONS.filter(function (pos) {
      const withPos = maxPositionCover(afterSets.concat([new Set([pos])]));
      return withPos > coveredAfter;
    });
    return {
      ok: false,
      forced: missing,
      reason: 'You need ' + missing.map(p => POSITION_LABELS[p]).join(' and ') +
              ' to complete a legal roster, and only ' + picksLeftAfter +
              ' pick' + (picksLeftAfter === 1 ? '' : 's') + ' left.',
    };
  }

  return { ok: true, forced: [] };
}

// Positions a manager MUST take with their remaining picks. Empty when
// they still have slack. Drives the draft board chips and the lockout.
function forcedPositionsFor(manager) {
  const rounds = state.rounds || 8;
  if (rounds < ROSTER_POSITIONS.length) return [];

  const sets = rosterPlayersFor(manager).map(positionBuckets);
  const covered = maxPositionCover(sets);
  const missing = ROSTER_POSITIONS.length - covered;
  const picksLeft = rounds - sets.length;

  if (missing < picksLeft) return [];   // still has slack

  return ROSTER_POSITIONS.filter(function (pos) {
    return maxPositionCover(sets.concat([new Set([pos])])) > covered;
  });
}

// True when this player is legal for the manager on the clock right now.
function playerIsEligible(player, manager) {
  if (!manager) return true;
  return checkRosterRule(player, manager).ok;
}

// ── Has the draft actually begun? ────────────────────────
//  currentPick() only answers "is the draft finished", so it happily
//  returns Round 1 Pick 1 before anyone has pressed Start. That let a
//  manager draft out of a room that still said "Waiting for draft to
//  begin" — and because picks are turn-ordered, whoever clicked first
//  simply took the first pick regardless of the draft order.
//
//  pickTimerStartedAt survives a pause, so a paused draft still counts
//  as started and can be resumed normally.
function draftHasStarted() {
  return !!(state.timerRunning || state.pickTimerStartedAt || state.currentPickIndex > 0);
}

function confirmDraftPick() {
  if (!pendingPickPlayerId) return;
  const pick = currentPick();
  if (!pick) { toast('Draft is complete or not started', 'error'); return; }
  if (!draftHasStarted()) {
    toast(isCommissioner()
      ? 'Start the draft before making a pick.'
      : 'The draft has not started yet. The commissioner starts it.', 'error');
    const m = document.getElementById('draftConfirmModal');
    if (m) m.style.display = 'none';
    //  Both, always. Leaving pendingPickNumber set would make the
    //  NEXT modal compare against a stale pick and refuse wrongly.
    pendingPickPlayerId = null; pendingPickNumber = null;
    return;
  }
  /*  ── Is this still the pick we opened the modal for? ──────
      currentPick() is recomputed here, so without this the confirm
      silently retargets whoever is on the clock now. The season
      module refuses an out-of-turn pick inside makePick for exactly
      this reason; this is the tournament equivalent. */
  if (pendingPickNumber != null && pick.pickNumber !== pendingPickNumber) {
    toast('That pick has already gone \u2014 it is ' + pick.manager + '\u2019s turn now.', 'error');
    const m2 = document.getElementById('draftConfirmModal');
    if (m2) m2.style.display = 'none';
    pendingPickPlayerId = null; pendingPickNumber = null;
    try { track('pick_refused_out_of_turn', {}); } catch (e) { }
    render();
    return;
  }

  const p = (state.players || []).find(x => x.id === pendingPickPlayerId);
  if (!p || state.drafted[pendingPickPlayerId]) {
    /*  This returned with the modal still open, leaving the manager
        staring at a Confirm button for a player who is already gone
        and no way forward but to close it by hand. */
    toast('Player already drafted', 'error');
    const m3 = document.getElementById('draftConfirmModal');
    if (m3) m3.style.display = 'none';
    pendingPickPlayerId = null; pendingPickNumber = null;
    render();
    return;
  }

  // Roster rule. Checked here as well as in the UI, because the UI can
  // be stale by a pick or two when several managers act at once.
  const rule = checkRosterRule(p, pick.manager);
  if (!rule.ok) {
    toast(rule.reason, 'error');
    document.getElementById('draftConfirmModal').style.display = 'none';
    pendingPickPlayerId = null; pendingPickNumber = null;
    return;
  }

  const btn = document.getElementById('confirmPickBtn');
  if (btn) { btn.classList.add('draft-go--charging'); btn.textContent = 'Confirming…'; }

  setTimeout(() => {
    state.drafted[pendingPickPlayerId] = {
      manager: pick.manager,
      round: pick.round,
      pick: pick.pick,
      pickNumber: pick.pickNumber,
      label: pick.label,
      ts: Date.now()
    };
    state.currentPickIndex++;
    pruneQueues(pendingPickPlayerId);
    addActivity(esc(pick.manager) + ' drafted ' + esc(p.name) + ' (' + pick.label + ')');
    track('pick_made', {
      round: pick.round,
      pick_number: pick.pickNumber,
      seed: p.seed,
      position: p.position,
      seconds_used: state.pickTimerStartedAt
        ? Math.round((Date.now() - state.pickTimerStartedAt) / 1000) : null,
    });
    saveState();

    if (btn) { btn.classList.remove('draft-go--charging'); btn.textContent = 'Confirm Pick ›'; }
    document.getElementById('draftConfirmModal').style.display = 'none';
    pendingPickPlayerId = null; pendingPickNumber = null;

    // Flash row
    const row = document.querySelector('.pool-row[data-pid="' + p.id + '"]');
    if (row) row.classList.add('pool-row--flash');

    // Show announcement
    showPickAnnounce(p, pick.manager);

    // Reset timer
    if (state.timerRunning) {
      state.pickTimerStartedAt = Date.now();
    }

    render();

    if (isDraftComplete()) {
      toast('Draft complete!', 'success');
      setTimeout(launchConfetti, 200);
      track('draft_completed', {
        managers: (state.managers || []).length,
        rounds: state.rounds || 8,
        total_picks: Object.keys(state.drafted || {}).length,
        tournament: state.selectedTournament ? state.selectedTournament.id : null,
      });
    }
  }, 450);
}

function showPickAnnounce(p, manager) {
  const overlay = document.getElementById('pickAnnounce');
  const logoEl = document.getElementById('paLogo');
  const playerEl = document.getElementById('paPlayer');
  const collegeEl = document.getElementById('paCollege');
  const posEl = document.getElementById('paPos');
  const byEl = document.getElementById('paBy');
  if (!overlay) return;
  if (logoEl) logoEl.innerHTML = getSchoolLogoHTML(p.college, 72);
  if (playerEl) playerEl.textContent = p.name;
  if (collegeEl) collegeEl.textContent = p.college;
  if (posEl) posEl.innerHTML = '<span class="pos-badge">' + p.position + '</span>';
  if (byEl) byEl.textContent = 'Drafted by ' + manager;
  overlay.style.display = 'flex';
  // reset animation
  const card = document.getElementById('paCard');
  if (card) { card.style.animation = 'none'; card.offsetHeight; card.style.animation = ''; }

  /*  ── One timer, not one per announcement ──────────────────
      This was a bare setTimeout. Two picks landing inside 1.6s —
      routine during an autopick run, and now that any device can
      cover an expired clock it happens more — left the FIRST
      announcement's timer still armed. It fired mid-way through the
      second card and yanked it off screen after a few hundred
      milliseconds, so a cascade of picks flashed past unreadably.

      Cancel the outgoing timer before arming a new one.        */
  if (showPickAnnounce._t) clearTimeout(showPickAnnounce._t);
  showPickAnnounce._t = setTimeout(function () {
    overlay.style.display = 'none';
    showPickAnnounce._t = null;
  }, 1600);
}

// ── PLAYER POOL ───────────────────────────────────────────
function getSortedPlayers(search, pos) {
  let players = (state.players || window.MM_PLAYERS || []).slice();
  if (search) players = players.filter(p => p.name.toLowerCase().includes(search) || p.college.toLowerCase().includes(search));
  if (pos) players = players.filter(p => p.position === pos);
  players.sort((a, b) => {
    let va, vb;
    if (poolSortCol === 'fpts') { va = seasonFPTS(a); vb = seasonFPTS(b); }
    else { va = a.stats[poolSortCol] || 0; vb = b.stats[poolSortCol] || 0; }
    return poolSortDir === 'desc' ? vb - va : va - vb;
  });
  return players;
}

function renderPlayerPool() {
  const grid = document.getElementById('playerPoolGrid');
  if (!grid) return;
  const search = (document.getElementById('poolSearch') ? document.getElementById('poolSearch').value : '').toLowerCase();
  const seed = document.getElementById('poolSeedFilter') ? document.getElementById('poolSeedFilter').value : '';
  const sort = document.getElementById('poolSortSelect') ? document.getElementById('poolSortSelect').value : 'fpts';

  let players = (state.players || window.MM_PLAYERS || []).slice();
  if (search) players = players.filter(p => p.name.toLowerCase().includes(search) || p.college.toLowerCase().includes(search));
  if (seed) {
    if (seed.includes('-')) { const [lo, hi] = seed.split('-').map(Number); players = players.filter(p => p.seed >= lo && p.seed <= hi); }
    else players = players.filter(p => p.seed === parseInt(seed));
  }

  // Column header click sort takes priority over dropdown
  const effectiveCol = playerPoolSortCol || sort;
  const effectiveDir = playerPoolSortDir || 'desc';
  players.sort((a, b) => {
    let va, vb;
    if (effectiveCol === 'fpts') { va = seasonFPTS(a); vb = seasonFPTS(b); }
    else { va = a.stats[effectiveCol] || 0; vb = b.stats[effectiveCol] || 0; }
    return effectiveDir === 'desc' ? vb - va : va - vb;
  });

  const availCount = document.getElementById('poolAvailCount');
  const avail = players.filter(p => !state.drafted[p.id]);
  if (availCount) availCount.textContent = avail.length + ' available';

  grid.innerHTML = players.map((p, i) => {
    const isDrafted = !!state.drafted[p.id];
    const fpts = seasonFPTS(p);   // draft aid, not a score
    const dInfo = state.drafted[p.id];
    const seedCls = p.seed <= 4 ? ' seed-' + p.seed : '';
    let actionHTML = isDrafted
      ? '<span class="status-taken">Taken</span>'
      : '<span class="status-available">Available</span>';
    return '<div class="pool-row' + (isDrafted ? ' drafted' : '') + '" data-pid="' + p.id + '">' +
      '<span class="pool-rank">' + (i + 1) + '</span>' +
      '<div class="pool-player-cell">' + getSchoolLogoHTML(p.college, 26) +
      '<div class="pool-player-info"><div class="pool-player-name">' + esc(p.name) + '</div><div class="pool-player-college">' + esc(p.college) + '</div></div></div>' +
      '<span class="pool-seed-cell">' + (p.seed ? '<span class="seed-badge' + seedCls + '">' + p.seed + '</span>' : '') + '</span>' +
      '<span class="pool-stat">' + p.stats.points + '</span>' +
      '<span class="pool-stat">' + p.stats.rebounds + '</span>' +
      '<span class="pool-stat">' + p.stats.assists + '</span>' +
      '<span class="pool-stat">' + p.stats.steals + '</span>' +
      '<span class="pool-stat">' + p.stats.blocks + '</span>' +
      '<span class="pool-fpts">' + fpts + '</span>' +
      '<span class="pool-action">' + actionHTML + '</span>' +
      '</div>';
  }).join('');

  grid.querySelectorAll('.pool-row').forEach(row => {
    row.addEventListener('click', () => {
      showPlayerDetail(row.dataset.pid, row);
    });
  });
}

// ── PLAYER DETAIL CARD ────────────────────────────────────
function showPlayerDetail(playerId, rowEl) {
  const p = (state.players || []).find(x => x.id === playerId);
  if (!p) return;
  if (rowEl) { rowEl.classList.add('pool-row--flash'); setTimeout(() => rowEl.classList.remove('pool-row--flash'), 700); }

  const overlay = document.getElementById('pdcOverlay');
  const nameEl = document.getElementById('pdcName');
  const logoEl = document.getElementById('pdcLogo');
  const posEl = document.getElementById('pdcPos');
  const seedEl = document.getElementById('pdcSeed');
  const regEl = document.getElementById('pdcRegion');
  const colEl = document.getElementById('pdcCollege');
  const statsEl = document.getElementById('pdcStats');
  const statusEl = document.getElementById('pdcDraftStatus');
  if (!overlay) return;

  if (logoEl) logoEl.innerHTML = getSchoolLogoHTML(p.college, 60);
  if (nameEl) nameEl.textContent = p.name;
  if (posEl) posEl.innerHTML = '<span class="pos-badge">' + p.position + '</span>';
  if (seedEl) seedEl.innerHTML = p.seed ? '<span class="seed-badge">Seed ' + p.seed + '</span>' : '';
  if (regEl) regEl.innerHTML = '<span class="region-badge">' + p.region + '</span>';
  if (colEl) colEl.textContent = p.college;
  if (statsEl) {
    /*  Season rate, not tournament-earned. `p.stats` is now zero for
        everybody until games are played, so a draft dialog reading it
        would show a wall of noughts next to every name on the board
        and give a manager nothing to choose on. seasonAvg is the
        scouting line, which is what this dialog is for.          */
    const avg = p.seasonAvg || {};
    const fpts = seasonFPTS(p);
    statsEl.innerHTML = [
      { val: avg.points, label: 'PTS' },
      { val: avg.rebounds, label: 'REB' },
      { val: avg.assists, label: 'AST' },
      { val: avg.steals, label: 'STL' },
      { val: avg.blocks, label: 'BLK' },
      { val: fpts, label: 'FPTS' }
    ].map(s => '<div class="pdc-stat"><div class="pdc-stat-val">' + s.val + '</div><div class="pdc-stat-label">' + s.label + '</div></div>').join('');
  }
  const dInfo = state.drafted[p.id];
  if (statusEl) {
    if (dInfo) {
      statusEl.className = 'pdc-draft-status taken';
      statusEl.textContent = 'Drafted by ' + dInfo.manager + ': ' + dInfo.label;
    } else {
      statusEl.className = 'pdc-draft-status available';
      statusEl.textContent = '✓ Available';
    }
  }
  // reset animation
  const card = document.getElementById('pdcCard');
  if (card) { card.style.animation = 'none'; card.offsetHeight; card.style.animation = ''; }
  overlay.style.display = 'flex';
}

function closePDC() {
  const overlay = document.getElementById('pdcOverlay');
  if (overlay) overlay.style.display = 'none';
}

// ── TEAMS ─────────────────────────────────────────────────
function renderTeams() {
  const grid = document.getElementById('teamsGrid');
  if (!grid) return;
  if (state.managers.length === 0) { grid.innerHTML = '<p style="color:var(--muted);">No managers yet.</p>'; return; }
  const session = getSession();
  const currentUser = session ? session.name : null;
  const pick = currentPick();
  // Expand button delegation
  const prevGrid = document.getElementById('teamsGrid');
  if (prevGrid && !prevGrid.dataset.expandBound) {
    prevGrid.addEventListener('click', e => {
      const btn = e.target.closest('.tc-expand-btn');
      if (!btn) return;
      const mgr = btn.dataset.manager;
      if (expandedTeams.has(mgr)) expandedTeams.delete(mgr);
      else expandedTeams.add(mgr);
      renderTeams();
    });
    prevGrid.dataset.expandBound = '1';
  }

  const rankedManagers = state.managers.slice().sort((a, b) => managerFPTS(b) - managerFPTS(a));
  grid.innerHTML = rankedManagers.map(m => {
    const roster = managerRoster(m);
    const fpts = managerFPTS(m);
    const isMe = m === currentUser;
    const isOTC = pick && pick.manager === m;
    const rank = rankedManagers.indexOf(m) + 1;
    const rankMedal = rank === 1 ? ' rank-gold' : rank === 2 ? ' rank-silver' : rank === 3 ? ' rank-bronze' : '';
    const rankCardCls = rank === 1 ? ' rank-1-card' : rank === 2 ? ' rank-2-card' : rank === 3 ? ' rank-3-card' : '';
    return '<div class="team-card' + (isMe ? ' current-user' : '') + rankCardCls + '">' +
      '<div class="team-card-header">' +
      makeAvatarHTML(m, 38) +
      '<div class="tc-header-info"><span class="tc-name">' + esc(m) + '</span>' +
      '<span class="tc-badges">' +
      (m === state.commissioner ? '<span class="tc-commissioner">Commissioner</span>' : '') +
      (isOTC ? '<span class="tc-onclock">On Clock</span>' : '') +
      (isMe ? '<span class="tc-you">You</span>' : '') +
      '</span></div>' +
      '<span class="tc-rank-badge' + rankMedal + '">' + rank + '</span>' +
      '</div>' +
      '<div class="tc-fpts">' + fpts + '</div>' +
      '<div class="tc-fpts-label">Fantasy Points</div>' +
      '<div class="tc-players">' +
      (roster.length === 0 ? '<span style="color:var(--muted);font-size:13px;">No players drafted yet</span>' : '') +
      (expandedTeams.has(m) ? roster : roster.slice(0, 12)).map(p => {
        const pfpts = calcFPTS(p);
        return '<div class="tc-player-row">' +
          getSchoolLogoHTML(p.college, 22) +
          '<span class="tc-player-name">' + esc(p.name) + '</span>' +
          '<span class="pos-badge" style="font-size:10px;">' + p.position + '</span>' +
          (p._sc ? '<span class="sc-pick-badge">SC</span>' : '') +
          '<span class="tc-player-fpts">' + pfpts + '</span>' +
          '</div>';
      }).join('') +
      (roster.length > 12
        ? '<button class="tc-expand-btn" data-manager="' + esc(m) + '">' +
        (expandedTeams.has(m) ? '▲ Show less' : '▼ +' + (roster.length - 12) + ' more') +
        '</button>'
        : '') +
      '</div></div>';
  }).join('');
}

// ── STANDINGS ─────────────────────────────────────────────
function renderStandings() {
  const list = document.getElementById('standingsList');
  if (!list) return;

  // Gate: no tournament selected
  if (!state.selectedTournament) {
    list.innerHTML = getLockHtml('standings');
    const btn = list.querySelector('#plSelectTournBtn');
    if (btn) btn.addEventListener('click', openTournamentSelector);
    return;
  }

  const session = getSession();
  const currentUser = session ? session.name : null;
  if (state.managers.length === 0) { list.innerHTML = '<p style="color:var(--muted);padding:16px;">No managers yet.</p>'; return; }
  const ranked = state.managers.map(m => ({
    name: m,
    fpts: managerFPTS(m),
    cats: {
      pts: calcManagerCat(m, 'points'),
      reb: calcManagerCat(m, 'rebounds'),
      ast: calcManagerCat(m, 'assists'),
      stl: calcManagerCat(m, 'steals'),
      blk: calcManagerCat(m, 'blocks')
    }
  })).sort((a, b) => b.fpts - a.fpts);

  // Update column headers based on whether real stats are in
  const fptsHeader = document.querySelector('.sh-pts');
  if (fptsHeader) fptsHeader.textContent = hasRealStats() ? 'Actual' : 'Proj.';
  const projHeader = document.querySelector('.sh-proj');
  if (projHeader) projHeader.textContent = hasRealStats() ? 'Proj.' : 'Upside';

  const rankMedalClass = ['rank-gold', 'rank-silver', 'rank-bronze'];
  list.innerHTML = ranked.map((m, i) => {
    const rank = i + 1;
    const prevRankList = (state.prevRankings && state.prevRankings.length) ? state.prevRankings : simPrevRankings;
    const prevRank = prevRankList.indexOf(m.name) + 1;
    let delta = '', deltaCls = 'delta-same';
    if (prevRank > 0 && prevRank !== rank) {
      if (prevRank > rank) { delta = '▲' + (prevRank - rank); deltaCls = 'delta-up'; }
      else { delta = '▼' + (rank - prevRank); deltaCls = 'delta-down'; }
    } else if (prevRank > 0) { delta = '-'; }

    const rankBadge = i < 3
      ? '<span class="rank-medal ' + rankMedalClass[i] + '">' + rank + '</span>'
      : '<span class="rank-num">' + rank + '</span>';

    // When real stats exist: show projected baseline in the proj column
    // When no real stats: show calcProjectedFPTS upside
    let projBadge;
    if (hasRealStats()) {
      const projFpts = managerProjectedFPTS(m.name);
      projBadge = '<span class="sr-proj" title="Pre-game projection">' + projFpts + '</span>';
    } else {
      const { projected } = calcProjectedFPTS(m.name);
      projBadge = projected > 0
        ? '<span class="sr-proj">+' + projected + '</span>'
        : '<span class="sr-proj sr-proj-none">-</span>';
    }

    return '<div class="standings-row' + (m.name === currentUser ? ' current-user' : '') + '">' +
      '<span class="sr-rank">' + rankBadge + '</span>' +
      '<span class="sr-name">' + esc(m.name) + '</span>' +
      '<span class="sr-fpts">' + m.fpts + '</span>' +
      projBadge +
      '<span class="sr-cat">' + m.cats.pts + '</span>' +
      '<span class="sr-cat">' + m.cats.reb + '</span>' +
      '<span class="sr-cat">' + m.cats.ast + '</span>' +
      '<span class="sr-cat">' + m.cats.stl + '</span>' +
      '<span class="sr-cat">' + m.cats.blk + '</span>' +
      '<span class="sr-delta ' + deltaCls + '">' + delta + '</span>' +
      '</div>';
  }).join('');

  // Hide the Simulate tool once the live feed is producing real stats

  // Render projection breakdown panel below
  try { renderProjectionPanel(); } catch (e) { console.warn('renderProjectionPanel', e); }
}

function calcManagerCat(manager, cat) {
  let total = 0;
  Object.entries(state.drafted).forEach(([pid, d]) => {
    if (d.manager === manager) {
      const p = (state.players || []).find(x => x.id === pid);
      if (p) total += p.stats[cat] || 0;
    }
  });
  return Math.round(total * 10) / 10;
}
function undoLastPick() {
  if (!isCommissioner()) return;
  if (state.currentPickIndex <= 0) { toast('No picks to undo.', 'info'); return; }
  const order = buildDraftOrder();
  const lastOrder = order[state.currentPickIndex - 1];
  if (!lastOrder) return;
  // Find the player drafted at this slot
  /*  Match on pickNumber, which is a stable integer recorded on the
      entry, rather than on the label — a display string like
      "Round 3, Pick 2". Label matching worked only while the order
      never changed; the frozen order makes that true now, but
      keying off the number means a reworded label can never
      silently break undo. Label stays as a fallback for entries
      written before pickNumber was recorded. */
  const entry = Object.entries(state.drafted).find(([, d]) =>
    (typeof d.pickNumber === 'number' && d.pickNumber === lastOrder.pickNumber) ||
    (d.pickNumber == null && d.label === lastOrder.label && d.manager === lastOrder.manager));
  if (!entry) { toast('Could not find last pick entry.', 'error'); return; }
  const pid = entry[0];
  const p = (state.players || []).find(x => x.id === pid);
  delete state.drafted[pid];
  state.currentPickIndex--;
  // Reset timer so the reinstated manager gets a full clock
  if (state.timerRunning) state.pickTimerStartedAt = Date.now();
  addActivity('↩ Undo: removed pick by ' + esc(lastOrder.manager) + (p ? ' (' + esc(p.name) + ')' : ''));
  saveState();
  render();
  toast('Last pick undone.', 'success');
}
// ── CHAT ──────────────────────────────────────────────────
function getChatMessages() {
  if (!state.leagueId) return [];
  try { return JSON.parse(localStorage.getItem('mmfantasy-chat-' + state.leagueId) || '[]'); }
  catch (e) { return []; }
}
function saveChatMessages(msgs) {
  if (!state.leagueId) return;
  localStorage.setItem('mmfantasy-chat-' + state.leagueId, JSON.stringify(msgs));
}
// ── Chat moderation ───────────────────────────────────────
//  Section 9 of the Terms promises a Report control and the right to
//  delete your own messages. A term we cannot perform is worse than no
//  term at all, so these are the mechanism behind that promise.
//
//  Chat is currently device-local, so there is no third party to harm
//  yet. These controls exist so that the day chat does sync, the
//  reporting path, the audit trail and the hide behaviour already
//  exist rather than being bolted on after the first complaint.
function getHiddenChatIds() {
  try { return JSON.parse(localStorage.getItem('mmfantasy-chat-hidden-' + (state.leagueId || '')) || '[]'); }
  catch (e) { return []; }
}
function hideChatId(id) {
  const ids = getHiddenChatIds();
  if (ids.indexOf(id) === -1) ids.push(id);
  try { localStorage.setItem('mmfantasy-chat-hidden-' + (state.leagueId || ''), JSON.stringify(ids)); } catch (e) { }
}

function deleteChatMessage(id) {
  const msgs = getChatMessages();
  const session = getSession();
  const me = session ? session.name : '';
  const msg = msgs.filter(m => m && m.id === id)[0];
  if (!msg) return;
  //  Your own messages only. A commissioner removing someone else's
  //  message is a moderation power, not a delete, and it needs the
  //  report trail below rather than a silent erase.
  if (msg.sender !== me) { toast('You can only delete your own messages.', 'error'); return; }
  saveChatMessages(msgs.filter(m => m && m.id !== id));
  renderChat();
  try { renderRpChat(); } catch (e) { }
  updateChatBadge();
  toast('Message deleted.', 'success');
}

function reportChatMessage(id) {
  const msgs = getChatMessages();
  const msg = msgs.filter(m => m && m.id === id)[0];
  if (!msg) return;
  const session = getSession();
  if (!confirm('Report this message for review?\n\nIt will be hidden for you right away and sent to us to look at.')) return;

  // Hide it for the reporter immediately, whatever the write does.
  hideChatId(id);
  renderChat();
  try { renderRpChat(); } catch (e) { }

  //  Write-only collection: clients can file a report and can never
  //  read, edit or delete one. Without a durable record "we will act
  //  on reports we receive" is not a claim we could ever evidence.
  const reporterUid = (window._fbUser && window._fbUser.uid) || (session && session.uid) || null;
  if (window._db && reporterUid) {
    window._db.collection('contentReports').add({
      kind: 'chat',
      leagueCode: state.leagueCode || null,
      messageId: id,
      messageText: String(msg.text || '').slice(0, 1000),
      authorName: String(msg.sender || '').slice(0, 80),
      messageAt: msg.timestamp || null,
      reporterUid: reporterUid,
      reportedAt: Date.now(),
      status: 'open'
    }).then(function () {
      toast('Reported. Thanks, we will take a look.', 'success');
    }).catch(function (e) {
      console.warn('[Moderation] report write failed:', e && e.code, e && e.message);
      //  Do not pretend it was filed. Give them the mailbox the Terms
      //  name, so a real complaint still has somewhere to go.
      toast('Hidden for you, but the report did not send. Email privacy@tipofffantasy.com.', 'error');
    });
  } else {
    toast('Hidden for you. To report it, email privacy@tipofffantasy.com.', 'info');
  }
}

function getChatReadTime() {
  return parseInt(localStorage.getItem('mmfantasy-chat-read-' + (state.leagueId || '')) || '0');
}
function markChatRead() {
  localStorage.setItem('mmfantasy-chat-read-' + (state.leagueId || ''), Date.now().toString());
  updateChatBadge();
}
function updateChatBadge() {
  const badge = document.querySelector('.chat-badge');
  if (!badge) return;
  const session = getSession();
  const me = session ? session.name : '';
  const lastRead = getChatReadTime();
  const unread = getChatMessages().filter(m => m.sender !== me && m.timestamp > lastRead).length;
  badge.textContent = unread > 9 ? '9+' : unread || '';
  badge.style.display = unread > 0 ? 'flex' : 'none';
}
/* ══════════════════════════════════════════════════════════
   CHAT MODERATION  —  block and filter
   ══════════════════════════════════════════════════════════
   App Store Review Guideline 1.2 requires three things of any app
   with user-generated content, and the app had exactly one of them:

     report objectionable content          — built
     BLOCK abusive users                   — missing
     filter objectionable material         — missing

   Missing either of the last two is one of the most common UGC
   rejections there is, and the fix is not a nicety: a league is eight
   people who know each other, right up until it isn't.

   Blocks are stored per ACCOUNT, not per league. Someone you have
   blocked stays blocked when you join their next league, which is the
   behaviour a person expects and the opposite of what per-league
   storage would give them.
══════════════════════════════════════════════════════════ */
const BLOCK_KEY = 'mmfantasy-blocked';

function getBlockedSenders() {
  try {
    const raw = localStorage.getItem(BLOCK_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter(Boolean) : [];
  } catch (e) { return []; }
}

function _normSender(n) { return String(n || '').trim().toLowerCase(); }

function isBlocked(name) {
  const n = _normSender(name);
  return !!n && getBlockedSenders().some(function (b) { return _normSender(b) === n; });
}

function blockSender(name) {
  const clean = String(name || '').trim();
  if (!clean) return;
  //  Blocking yourself would hide your own messages with no obvious
  //  way back, so it is refused rather than quietly allowed.
  const me = (getSession() || {}).name;
  if (_normSender(clean) === _normSender(me)) { toast('You cannot block yourself.', 'error'); return; }
  if (isBlocked(clean)) return;

  const list = getBlockedSenders();
  list.push(clean);
  try { localStorage.setItem(BLOCK_KEY, JSON.stringify(list)); } catch (e) { }
  try { track('user_blocked', {}); } catch (e) { }
  toast(clean + ' blocked. You will not see their messages.', 'success');
  try { renderChat(); } catch (e) { }
  try { renderRpChat(); } catch (e) { }
  try { renderBlockedList(); } catch (e) { }
}

function unblockSender(name) {
  const list = getBlockedSenders().filter(function (b) { return _normSender(b) !== _normSender(name); });
  try { localStorage.setItem(BLOCK_KEY, JSON.stringify(list)); } catch (e) { }
  toast(String(name) + ' unblocked.', 'info');
  try { renderChat(); } catch (e) { }
  try { renderBlockedList(); } catch (e) { }
  try { renderRpChat(); } catch (e) { }
}

/*  ── The filter ──────────────────────────────────────────
    A deliberately small list of slurs and hard profanity, matched on
    word boundaries so it cannot mangle innocent words — the classic
    failure here is a filter that cannot say "Scunthorpe" or "class".

    This is not content moderation and does not pretend to be. It is
    the filtering mechanism the guideline asks for, applied to the
    worst of it, with reporting and blocking carrying the rest. A
    masked word still reads as having been said, which matters: the
    message is not silently rewritten into something the sender did
    not write, it is visibly censored.                               */
const FILTER_WORDS = [
  'fuck', 'shit', 'bitch', 'cunt', 'asshole', 'bastard', 'dick',
  'nigger', 'nigga', 'faggot', 'fag', 'retard', 'retarded', 'spic',
  'chink', 'kike', 'wetback', 'tranny', 'whore', 'slut', 'rape'
];
const _FILTER_RE = new RegExp('\\b(' + FILTER_WORDS.join('|') + ')(s|es|ed|ing|er)?\\b', 'gi');

function filterText(text) {
  return String(text == null ? '' : text).replace(_FILTER_RE, function (m) {
    return m[0] + '*'.repeat(Math.max(1, m.length - 1));
  });
}

//  Settings: the blocked list has to be reviewable and reversible.
//  A block with no way to undo it is its own support ticket.
function renderBlockedList() {
  const el = document.getElementById('blockedList');
  if (!el) return;
  const list = getBlockedSenders();
  const row = document.getElementById('blockedRow');
  if (row) row.style.display = list.length ? '' : 'none';
  if (!list.length) { el.innerHTML = ''; return; }
  el.innerHTML = list.map(function (n) {
    return '<div class="blk-row"><span class="blk-name">' + esc(n) + '</span>' +
      '<button type="button" class="set-row-btn" data-unblock="' + esc(n) + '">Unblock</button></div>';
  }).join('');
  if (!el._wired) {
    el._wired = true;
    el.addEventListener('click', function (e) {
      const b = e.target.closest && e.target.closest('[data-unblock]');
      if (b) { e.preventDefault(); unblockSender(b.getAttribute('data-unblock')); }
    });
  }
}

function renderChat() {
  const container = document.getElementById('chatMessages');
  if (!container) return;
  const session = getSession();
  const me = session ? session.name : '';
  const hidden = getHiddenChatIds();
  //  Blocked senders disappear entirely rather than showing a
  //  "message hidden" stub. A stub is a reminder, and someone who
  //  blocked a person asked not to be reminded of them.
  const messages = getChatMessages()
    .filter(m => m && hidden.indexOf(m.id) === -1)
    .filter(m => !isBlocked(m.sender));

  if (!messages.length) {
    container.innerHTML = '<div class="chat-empty">No messages yet. Say something to the league.</div>';
    return;
  }

  container.innerHTML = messages.map(msg => {
    const isMe = msg.sender === me;
    const d = new Date(msg.timestamp);
    const time = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const date = d.toLocaleDateString([], { month: 'short', day: 'numeric' });
    //  Your own message gets Delete; everyone else's gets Report.
    //  44px targets, because these are the controls someone reaches
    //  for on a phone when they are already upset.
    const act = isMe
      ? '<button type="button" class="chat-act" data-chat-del="' + esc(msg.id) + '" aria-label="Delete your message">Delete</button>'
      : '<button type="button" class="chat-act" data-chat-report="' + esc(msg.id) + '" aria-label="Report this message">Report</button>' +
        '<button type="button" class="chat-act" data-chat-block="' + esc(msg.sender) + '" aria-label="Block this person">Block</button>';
    return '<div class="chat-msg ' + (isMe ? 'chat-msg-mine' : 'chat-msg-theirs') + '">' +
      (!isMe ? '<div class="chat-sender">' + esc(msg.sender) + '</div>' : '') +
      //  Filtered on the way IN as well as on the way out. Messages
      //  written before the filter existed are still stored raw, and
      //  this is the only thing standing between them and the screen.
      '<div class="chat-bubble ' + (isMe ? 'mine' : 'theirs') + '">' + esc(filterText(msg.text)) + '</div>' +
      '<div class="chat-time">' + date + ' · ' + time + ' ' + act + '</div>' +
      '</div>';
  }).join('');

  // Always scroll to latest
  container.scrollTop = container.scrollHeight;

  //  Delegated once per container, not per message, so re-rendering
  //  the list cannot stack duplicate listeners.
  if (!container._modWired) {
    container._modWired = true;
    container.addEventListener('click', function (e) {
      const del = e.target.closest && e.target.closest('[data-chat-del]');
      if (del) { e.preventDefault(); deleteChatMessage(del.getAttribute('data-chat-del')); return; }
      const rep = e.target.closest && e.target.closest('[data-chat-report]');
      if (rep) { e.preventDefault(); reportChatMessage(rep.getAttribute('data-chat-report')); return; }
      const blk = e.target.closest && e.target.closest('[data-chat-block]');
      if (blk) {
        e.preventDefault();
        const who = blk.getAttribute('data-chat-block');
        if (confirm('Block ' + who + '?\n\nYou will stop seeing their messages in every league. You can undo this in Settings.')) {
          blockSender(who);
        }
      }
    });
  }
}
function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const text = (input ? input.value : '').trim();
  if (!text || !state.leagueId) return;
  const session = getSession();
  const msgs = getChatMessages();
  //  Stored already filtered, so the message is the same for
  //  everyone and a later client with no filter cannot un-censor it.
  msgs.push({ id: Date.now().toString(), sender: session ? session.name : 'Anonymous', text: filterText(text), timestamp: Date.now() });
  saveChatMessages(msgs);
  if (input) input.value = '';
  renderChat();
  try { renderRpChat(); } catch (e) { }
  updateChatBadge();
}

// ── BRACKET ───────────────────────────────────────────────
function getBracketState() {
  if (!state.leagueId) return null;
  try {
    const raw = localStorage.getItem('mmfantasy-bracket-' + state.leagueId);
    if (raw) return JSON.parse(raw);
    const numRounds = (window.MM_BRACKET_DATA || {}).numRounds || 4;
    const init = { regions: {}, finalFour: [null, null], championship: null };
    (window.MM_BRACKET_DATA || { regions: [] }).regions.forEach(reg => {
      init.regions[reg.name] = Array(numRounds).fill(null).map(() => []);
    });
    return init;
  } catch (e) { return null; }
}

function saveBracketState(data) {
  if (!state.leagueId) return;
  localStorage.setItem('mmfantasy-bracket-' + state.leagueId, JSON.stringify(data));
}

// ── PLAYER POOL SELECTION ──────────────────────────────────
// players.js holds a SEPARATE entry per player per event, tagged by `region`
// ('East'/'South'/'Midwest'/'West' for the NCAA field, 'Maui', 'Atlantis'...).
//
// Filtering on college alone is not enough: Clemson is in both Maui and the
// NCAA field, so a college-only filter returns PJ Hall twice and two managers
// can draft the same player. Always constrain by region as well.
const NCAA_REGIONS = ['East', 'South', 'Midwest', 'West'];

// ── Real vs projected ─────────────────────────────────────
//  Used to be "has the Simulate button been pressed". Now it means
//  what it says: has the live feed actually recorded a game yet. Until
//  the first box score lands, every number on the standings page is a
//  projection and the UI should say so.
function hasRealStats() {
  return (state.players || []).some(function (p) {
    return (p._gamesPlayed > 0) || p._liveUpdated;
  });
}

/**
 * What this manager's roster is worth per game, from SEASON averages.
 * Deliberately not derived from p.stats: once the feed is running those
 * are cumulative tournament totals, and summing them here would just
 * restate the actual score under a "projected" heading.
 */
function managerProjectedFPTS(managerName) {
  const w = state.scoring.weights;
  const active = state.scoring.active || [];
  let total = 0;

  Object.keys(state.drafted || {}).forEach(function (pid) {
    if (state.drafted[pid].manager !== managerName) return;
    const p = (state.players || []).find(function (x) { return x.id === pid; });
    if (!p) return;
    const rate = p.seasonAvg || p.stats || {};
    active.forEach(function (cat) {
      total += (rate[cat] || 0) * (w[cat] || 1);
    });
  });

  return Math.round(total * 10) / 10;
}

// Every tournament in every section, flattened. Used to deactivate
// stale entries and to validate pools.
function ALL_TOURNAMENTS() {
  const out = [];
  Object.keys(TOURNAMENTS || {}).forEach(function (section) {
    (TOURNAMENTS[section] || []).forEach(function (t) { if (t && t.id) out.push(t); });
  });
  return out;
}

function playersForTournament(tournament) {
  const all = (window.MM_PLAYERS || []);
  if (!tournament) return dedupePlayers(all.slice());

  // ── The pool is ALWAYS driven by the team list ───────────
  //  This used to special-case ncaa64 and filter on region names
  //  'East' / 'South' / 'Midwest' / 'West'. Those regions no longer
  //  exist in data/players.js — it is now tagged Maui / Atlantis /
  //  Showcase — so the NCAA tournament silently returned an EMPTY
  //  pool. A team list is the honest source either way: if the field
  //  has not been announced there are no teams, and an empty pool is
  //  the correct answer rather than an accident.
  const teamNames = (tournament.seededTeams && tournament.seededTeams.length)
    ? tournament.seededTeams.map(function (t) { return t.name; })
    : (tournament.teams || []);
  if (!teamNames.length) return [];

  const region = tournament.playerRegion || null;

  let pool = all.filter(function (p) {
    if (teamNames.indexOf(p.college) === -1) return false;
    if (region && p.region !== region) return false;
    return true;
  });

  // If an event has no region-tagged entries yet, fall back to college-only
  // rather than handing back an empty draft pool.
  if (pool.length === 0 && region) {
    pool = all.filter(function (p) { return teamNames.indexOf(p.college) !== -1; });
  }

  return dedupePlayers(pool);
}

// Safety net: one entry per name+college, whatever the data says.
function dedupePlayers(list) {
  const seen = {};
  const out = [];
  for (const p of list) {
    const key = (p.name || '').toLowerCase().trim() + '|' + (p.college || '').toLowerCase().trim();
    if (seen[key]) continue;
    seen[key] = true;
    out.push(p);
  }
  return out;
}

// ── TOURNAMENT DATA ────────────────────────────────────────
// bracketFormat: 'single8' | 'single16' | 'ncaa64'
// seededTeams: [{seed, name}] - source of truth for bracket generation
// canSelect: false = teams not yet announced (show Teams TBD)
// roundNames: display labels for each round in single-bracket formats
const TOURNAMENTS = {
  inSeason: [
    {
      id: 'maui-2026',
      name: 'Maui Invitational',
      subtitle: 'Southwest Maui Invitational',
      location: 'Lahaina Civic Center, Maui, HI',
      dates: 'Nov 23–25, 2026',
      startMs: new Date('2026-11-23').getTime(),
      bracketFormat: 'single8',
      //  An 8-team field over three days gives First Round / Semifinals /
      //  Championship. It read "Quarterfinals" for the opening round,
      //  which is the label an 8-team bracket gets when it is the back
      //  half of a 16-team draw. RealGM and the Maui bracket release both
      //  call Monday the first round.
      roundNames: ['First Round', 'Semifinals', 'Championship'],
      canSelect: true,
      // Must match the `region` field on this event's entries in players.js.
      // Without it, teams that also appear in the NCAA field (e.g. Clemson)
      // would pull BOTH roster entries into the pool - the same player twice.
      playerRegion: 'Maui',
      //  The Maui Invitational does NOT seed its field. It publishes a
      //  bracket. The seeds that used to be here were 1-8 in exact
      //  alphabetical order, which is the signature of a list that was
      //  invented rather than looked up, and they produced four
      //  first-round games that do not exist.
      seeded: false,
      teams: ['Arizona', 'BYU', 'Clemson', 'Colorado State', 'Ole Miss', 'Providence', 'VCU', 'Washington'],
      seededTeams: [],
      //  Official bracket, released 29 Jul 2026. Order matters: games
      //  0 and 1 are one half of the draw, 2 and 3 the other, so the
      //  semifinal pairings come out right. VCU's own release confirms
      //  the halves: they play the Arizona/Colorado State winner in the
      //  semi, and meet someone from {Ole Miss, Clemson, Washington,
      //  BYU} on the final day.
      matchups: [
        ['VCU', 'Providence'],
        ['Arizona', 'Colorado State'],
        ['Clemson', 'Ole Miss'],
        ['BYU', 'Washington']
      ],
      //  ── The half of Maui a knockout bracket cannot draw ──────
      //  Maui is not single-elimination. Losing on Monday does not end
      //  your tournament: the four first-round losers play again Tuesday
      //  and everybody plays a placement game Wednesday. All eight teams
      //  play three games, twelve games in total, not the seven a
      //  knockout bracket implies.
      //
      //  This matters to a manager, not to the scoreboard. Fantasy points
      //  come from tournamentStats/{id}/games, which the sync fills from
      //  ESPN for EVERY game played at the event — so consolation games
      //  always scored. What was wrong was the picture: the bracket said
      //  four rosters were finished after Monday when they had two games
      //  left each. Drawing them as "eliminated" told managers to stop
      //  watching players who were still scoring.
      placement: {
        label: 'Placement games',
        note: 'Every team plays all three days. First-round losers continue in the placement bracket, and those games score exactly like the championship side.',
        days: [
          { day: 'Tuesday, Nov 24', games: [
            { home: 'First-round loser', away: 'First-round loser', time: 'Placement semifinal' },
            { home: 'First-round loser', away: 'First-round loser', time: 'Placement semifinal' }
          ] },
          { day: 'Wednesday, Nov 25', games: [
            { home: 'Semifinal loser', away: 'Semifinal loser', time: 'Third place' },
            { home: 'Placement winner', away: 'Placement winner', time: 'Fifth place' },
            { home: 'Placement loser', away: 'Placement loser', time: 'Seventh place' }
          ] }
        ]
      },
      //  First-round tip times from the bracket release, converted from
      //  HST. The last of them cross-checks exactly against ESPN's own
      //  start time for Colorado State vs Arizona (2026-11-24T04:30Z).
      scheduleNote: 'Mon Nov 23 (ET): Clemson–Ole Miss 2:30p, BYU–Washington 5:00p, VCU–Providence 9:00p, Arizona–Colorado State 11:30p. Tue Nov 24 semifinals and placement games; Wed Nov 25 championship plus third, fifth and seventh place.'
    },
    {
      //  SOURCE: Xavier Athletics bracket release (31 Aug 2026),
      //  Virginia Athletics schedule, Last Word on Sports (24 Jun 2026),
      //  and the official Atlantis Signature Series schedule page.
      //  All re-checked 4 Nov 2026.
      //
      //  FORMAT: two pods of four. Every team plays exactly TWO games
      //  against pod-mates. No knockout rounds, nobody is eliminated,
      //  and per the reporting there is no overall champion.
      //
      //  This was listed as an 8-team single-elimination bracket with
      //  Quarterfinals / Semifinals / Championship. None of those rounds
      //  exist. The earlier comment here even said "the group winners
      //  only meet in the final" — a final that was inferred, not
      //  sourced. RealGM still shows a championship game; it is stale
      //  and contradicts the schools' own releases.
      id: 'b4a-2026',
      name: 'Battle 4 Atlantis',
      subtitle: 'Two groups of four · every team plays twice',
      location: 'Imperial Arena, Paradise Island, Bahamas',
      //  ESPN files games from this event under TWO headlines:
      //  "Battle 4 Atlantis - Signature Series" and "Battle 4 Atlantis -
      //  Championship Bracket". Those are the event's own names for the
      //  two groups, so they replace the invented "Pod 1 / Pod 2".
      //
      //  Dates read "Nov 25 & 27", which skipped a day the event
      //  actually plays. ESPN has Wake Forest vs Mississippi State on
      //  Nov 26 (confirmed on Mississippi State's schedule, headline
      //  "Battle 4 Atlantis - Championship Bracket"), so the window is
      //  Nov 25-27.
      dates: 'Nov 25–27, 2026',
      startMs: new Date('2026-11-25').getTime(),
      bracketFormat: 'pod',
      roundNames: [],
      canSelect: true,
      playerRegion: 'Atlantis',
      seeded: false,
      //  Stated explicitly because the two groups do NOT work the same
      //  way, so no single derived sentence is true of both.
      formatLabel: 'Two groups of four, every team playing twice. The Signature Series crowns no champion; in the Championship Bracket the second game depends on the first result.',
      teams: ['Marquette', 'Texas A&M', 'Virginia', 'Xavier',
              'Memphis', 'Mississippi State', 'Penn State', 'Wake Forest'],
      seededTeams: [],
      pods: [
        { name: 'Signature Series', teams: ['Virginia', 'Marquette', 'Texas A&M', 'Xavier'] },
        { name: 'Championship Bracket', teams: ['Memphis', 'Penn State', 'Wake Forest', 'Mississippi State'] }
      ],
      //  Signature Series times and networks are published (Xavier's
      //  bracket release). The Championship Bracket's two opening games
      //  are on different days per ESPN and their tip times are not
      //  published, so they are left blank rather than invented.
      fixtures: [
        { day: 'Wednesday, Nov 25', games: [
          { home: 'Virginia', away: 'Marquette', time: '12:00 PM ET', tv: 'ESPN' },
          { home: 'Xavier', away: 'Texas A&M', time: '2:30 PM ET', tv: 'ESPN2' },
          { home: 'Memphis', away: 'Penn State' }
        ] },
        { day: 'Thursday, Nov 26', games: [
          { home: 'Wake Forest', away: 'Mississippi State' }
        ] },
        { day: 'Friday, Nov 27', games: [
          { home: 'Xavier', away: 'Virginia', time: '11:00 AM ET', tv: 'ESPN2' },
          { home: 'Texas A&M', away: 'Marquette', time: '5:00 PM ET', tv: 'SEC Network' }
        ] }
      ],
      //  The Championship Bracket's second games are not published, and
      //  unlike the Signature Series they are not a fixed crossover —
      //  the group's name implies the second game depends on the first
      //  one's result. Inferring the pairing is exactly the reasoning
      //  that produced every wrong fixture this file has ever had, so it
      //  is left out until the event posts it.
      scheduleNote: 'Signature Series: Virginia, Marquette, Texas A&M and Xavier each play twice, Nov 25 and Nov 27, and no champion is crowned. Championship Bracket: Memphis–Penn State opens Nov 25 and Wake Forest–Mississippi State Nov 26; each team plays a second game, which is not posted yet.',
      matchups: [
        ['Virginia', 'Marquette'],
        ['Xavier', 'Texas A&M'],
        ['Memphis', 'Penn State'],
        ['Wake Forest', 'Mississippi State']
      ]
    },
    {
      //  SOURCE: ESPN Events field release (6 Aug 2026); Boston
      //  College, Yale and UCF athletics releases; St. Bonaventure
      //  schedule announcement (28 Sep 2026). Re-checked 4 Nov 2026.
      //
      //  This was ONE 6-team entry, which silently dropped half the
      //  event — the half containing every power-conference team. The
      //  real event is two groups on different dates with different
      //  game counts, so it is two entries.
      //
      //  FORMAT: group play. Nobody is eliminated, there is no bracket.
      id: 'etsc-adventure-2026',
      name: 'ESPN Events Invitational',
      //  ESPN's own headline for these games is "Adventure Bracket",
      //  not "Adventure Group".
      subtitle: 'Adventure Bracket · six teams, three games each',
      location: 'State Farm Field House, Kissimmee, FL',
      dates: 'Nov 23–25, 2026',
      startMs: new Date('2026-11-23').getTime(),
      bracketFormat: 'pod',
      roundNames: [],
      seeded: false,
      canSelect: true,
      playerRegion: 'Adventure',
      formatLabel: 'Group play: every team plays three games across the three days and nobody is eliminated.',
      teams: ['Akron', 'App State', 'Belmont', 'St. Bonaventure', 'Wright State', 'Yale'],
      seededTeams: [],
      //  All three of St. Bonaventure's games are now on ESPN under the
      //  headline "ESPN Events Invitational - Adventure Bracket", which
      //  is what confirms the three-games-each format from inside the
      //  feed rather than from a preview article. The other teams'
      //  remaining pairings are not posted, so only the games with a
      //  source are listed — the renderer's own guard then declines to
      //  claim a per-team game count, which is correct while the
      //  schedule is partial.
      fixtures: [
        { day: 'Monday, Nov 23', games: [
          { home: 'St. Bonaventure', away: 'App State', time: '11:00 AM ET' }
        ] },
        { day: 'Tuesday, Nov 24', games: [
          { home: 'Wright State', away: 'St. Bonaventure', time: '10:00 AM ET' }
        ] },
        { day: 'Wednesday, Nov 25', games: [
          { home: 'St. Bonaventure', away: 'Belmont', time: '10:00 AM ET' }
        ] }
      ],
      scheduleNote: 'Each team plays three games across Nov 23-25. Only St. Bonaventure has a full published schedule; the other pairings are not announced yet.'
    },
    {
      //  SOURCE: as above. The half of the event with power-conference
      //  teams — and the only half whose schools already exist in this
      //  app's player data.
      //
      //  FORMAT: four teams, two games each. Two games on Thanksgiving,
      //  then the same four switch opponents the next day.
      id: 'etsc-magic-2026',
      name: 'ESPN Events Invitational',
      subtitle: 'Magic Bracket · four teams, two games each',
      location: 'State Farm Field House, Kissimmee, FL',
      dates: 'Nov 26–27, 2026',
      startMs: new Date('2026-11-26').getTime(),
      bracketFormat: 'pod',
      roundNames: [],
      seeded: false,
      canSelect: true,
      playerRegion: 'Magic',
      formatLabel: 'Group play: all four teams play twice and nobody is eliminated.',
      teams: ['Boston College', 'UCF', 'Cincinnati', 'Georgia'],
      seededTeams: [],
      //  Two of the four games are now published on ESPN under the
      //  headline "ESPN Events Invitational - Magic Bracket", both found
      //  on Cincinnati's schedule: Nov 26 at 16:00Z and Nov 27 at
      //  21:30Z. UCF's two games are not posted, so they are not listed.
      //  Nothing here is inferred from the Signature Series crossover.
      fixtures: [
        { day: 'Thursday, Nov 26', games: [
          { home: 'Georgia', away: 'Cincinnati', time: '11:00 AM ET' }
        ] },
        { day: 'Friday, Nov 27', games: [
          { home: 'Cincinnati', away: 'Boston College', time: '4:30 PM ET' }
        ] }
      ],
      scheduleNote: 'Two games on Thu Nov 26 and two on Fri Nov 27, every team playing twice. Cincinnati’s pair is published; the UCF games are not announced yet.'
    },
    {
      //  SOURCE: ESPN Events, Jimmy V Classic page (checked 4 Nov 2026).
      //  FORMAT: a four-team DOUBLEHEADER. Two standalone games on one
      //  night, no bracket, no second round, no champion. It was listed
      //  here as an 8-team single-elimination bracket, which would have
      //  invented a semifinal and a final that do not exist.
      id: 'jimmyv-2026',
      name: 'Jimmy V Classic',
      subtitle: 'Doubleheader · two games, one night',
      location: 'Madison Square Garden, New York',
      dates: 'Dec 8, 2026',
      startMs: new Date('2026-12-08').getTime(),
      bracketFormat: 'doubleheader',
      roundNames: [],
      seeded: false,
      canSelect: false, comingSoon: true,
      formatLabel: 'Two standalone games on one night. There is no second round and no champion.',
      teams: ['Houston', 'Alabama', 'Georgia', 'Duke'],
      matchups: [['Houston', 'Alabama'], ['Georgia', 'Duke']],
      seededTeams: []
    },
    {
      //  SOURCE: emeraldcoastclassic.com (checked 4 Nov 2026).
      //  Dates were Nov 27-28 here and the town was Niceville; the 2026
      //  event is Nov 23-24 in DESTIN. The men's field is not published
      //  yet, so teams stay empty rather than guessed.
      id: 'emerald-2026',
      name: 'Emerald Coast Classic',
      subtitle: 'Field not announced',
      location: 'Destin, FL',
      dates: 'Nov 23–24, 2026',
      startMs: new Date('2026-11-23').getTime(),
      //  This declared single8 with two round names, which contradicts
      //  itself: eight teams over Semifinals + Championship is four
      //  teams' worth of rounds. The Emerald Coast Classic's Division I
      //  bracket is four teams — two semifinals, then a final and a
      //  third-place game — so the format string now matches the rounds.
      //  renderRegionSimple is generic on roundNames.length, so a
      //  two-round bracket draws correctly once the field is published.
      //
      //  NOTE: this event did not appear in ESPN's Nov 23-27 feed at
      //  all. It stays comingSoon with an empty field, which is the
      //  honest state, and it should be re-checked (or removed, the way
      //  Las Vegas Classic was) before it is ever made selectable.
      bracketFormat: 'single4',
      roundNames: ['Semifinals', 'Championship'],
      canSelect: false, comingSoon: true,
      teams: [], seededTeams: [], matchups: []
    }
    //  REMOVED: "Las Vegas Classic".
    //
    //  The only real Nov 2026 event by that name is the Resorts World
    //  Las Vegas Classic, 25-28 November at Valley High School — not
    //  27-28 at Resorts World as listed here. More to the point its
    //  Division I field is UC Davis, Omaha, Pacific and Jacksonville
    //  State, with six Division II sides alongside them. Not one of
    //  those schools is in this app's 79-school pool, so a league could
    //  never draft a single player from it.
    //
    //  Advertising an event nobody can play is worse than not listing
    //  it. If it ever draws power-conference teams it can come back,
    //  with a source note like the others.
  ],
  conference: [
    { id: 'big12-2027', name: 'Big 12 Tournament', subtitle: '16-team field', location: 'T-Mobile Center, Kansas City, MO', dates: 'Mar 9–14, 2027', startMs: new Date('2027-03-09').getTime(), bracketFormat: 'single16', roundNames: ['Round of 16', 'Quarterfinals', 'Semifinals', 'Championship'], canSelect: false, comingSoon: true, teams: [], seededTeams: [] },
    { id: 'acc-2027', name: 'ACC Tournament', subtitle: '16-team field', location: 'Gainbridge Fieldhouse, Indianapolis, IN', dates: 'Mar 10–14, 2027', startMs: new Date('2027-03-10').getTime(), bracketFormat: 'single16', roundNames: ['Round of 16', 'Quarterfinals', 'Semifinals', 'Championship'], canSelect: false, comingSoon: true, teams: [], seededTeams: [] },
    { id: 'big10-2027', name: 'Big Ten Tournament', subtitle: '18-team field', location: 'Gainbridge Fieldhouse, Indianapolis, IN', dates: 'Mar 10–14, 2027', startMs: new Date('2027-03-10').getTime(), /* 18 teams: needs byes, not a flat 16-slot bracket */ bracketFormat: 'single18', roundNames: ['Round of 16', 'Quarterfinals', 'Semifinals', 'Championship'], canSelect: false, comingSoon: true, teams: [], seededTeams: [] },
    { id: 'sec-2027', name: 'SEC Tournament', subtitle: '16-team field', location: 'Bridgestone Arena, Nashville, TN', dates: 'Mar 10–14, 2027', startMs: new Date('2027-03-10').getTime(), bracketFormat: 'single16', roundNames: ['Round of 16', 'Quarterfinals', 'Semifinals', 'Championship'], canSelect: false, comingSoon: true, teams: [], seededTeams: [] },
    { id: 'bigeast-2027', name: 'Big East Tournament', subtitle: '11-team field', location: 'Madison Square Garden, New York', dates: 'Mar 10–13, 2027', startMs: new Date('2027-03-10').getTime(), /* 11 teams: five get byes */ bracketFormat: 'single11', roundNames: ['Round of 16', 'Quarterfinals', 'Semifinals', 'Championship'], canSelect: false, comingSoon: true, teams: [], seededTeams: [] },
    { id: 'american-2027', name: 'American Tournament', subtitle: '', location: 'Dickies Arena, Fort Worth, TX', dates: 'Mar 2027', startMs: new Date('2027-03-06').getTime(), bracketFormat: 'single16', roundNames: ['Round of 16', 'Quarterfinals', 'Semifinals', 'Championship'], canSelect: false, comingSoon: true, teams: [], seededTeams: [] },
    { id: 'a10-2027', name: 'Atlantic 10 Tournament', subtitle: '', location: 'Barclays Center, Brooklyn, NY', dates: 'Mar 2027', startMs: new Date('2027-03-06').getTime(), bracketFormat: 'single16', roundNames: ['Round of 16', 'Quarterfinals', 'Semifinals', 'Championship'], canSelect: false, comingSoon: true, teams: [], seededTeams: [] },
    { id: 'mwc-2027', name: 'Mountain West Tournament', subtitle: '', location: 'Thomas & Mack Center, Las Vegas', dates: 'Mar 2027', startMs: new Date('2027-03-06').getTime(), bracketFormat: 'single16', roundNames: ['Round of 16', 'Quarterfinals', 'Semifinals', 'Championship'], canSelect: false, comingSoon: true, teams: [], seededTeams: [] }
  ],
  postseason: [
    {
      id: 'ncaa-2027',
      // canSelect stays false until the field is announced on Selection
      // Sunday (Mar 2027). It was true with teams:[] — selecting it gave
      // a commissioner an empty draft board and no explanation.
      //  "NCAA", "Sweet 16", "Elite 8", "Final Four" and "Selection
      //  Sunday" are registered NCAA trademarks and the NCAA enforces
      //  them hard against unaffiliated apps. Round numbers are
      //  factual and unownable, so we describe the bracket instead of
      //  branding it. Round-of-16 and Quarterfinals mean exactly the
      //  same thing to a user and cost nothing to say.
      name: 'National Tournament',
      subtitle: '64-team field · 4 regions',
      location: 'Championship: Ford Field, Detroit, MI',
      dates: 'Mar 16 – Apr 5, 2027',
      startMs: new Date('2027-03-16').getTime(),
      bracketFormat: 'ncaa64',
      roundNames: ['Round of 64', 'Round of 32', 'Round of 16', 'Quarterfinals'],
      canSelect: false,
      comingSoon: true,
      highlight: true,
      note: 'Bracket reveal: Mar 14',
      teams: [], seededTeams: []
    },
    {
      id: 'nit-2027',
      name: 'NIT',
      subtitle: '32-team field',
      location: 'Various sites (Final: MSG, New York)',
      dates: 'Mar 2027',
      startMs: new Date('2027-03-16').getTime(),
      //  A 32-team field was declared as 'single16'. The round names
      //  below already describe five rounds, which is 32 teams — so the
      //  format string and the rounds contradicted each other, and the
      //  generator only knows how to build 8, 16 and 64.
      bracketFormat: 'single32',
      roundNames: ['Round of 32', 'Round of 16', 'Quarterfinals', 'Semifinals', 'Championship'],
      canSelect: false, comingSoon: true,
      teams: [], seededTeams: []
    },
    {
      id: 'crown-2027',
      name: 'College Basketball Crown',
      subtitle: 'Third-tier postseason',
      location: 'Various sites',
      dates: 'Mar 2027',
      startMs: new Date('2027-03-16').getTime(),
      bracketFormat: 'single16',
      roundNames: ['Round of 16', 'Quarterfinals', 'Semifinals', 'Championship'],
      canSelect: false, comingSoon: true,
      teams: [], seededTeams: []
    }
  ]
};

/* ══════════════════════════════════════════════════════════
   FEAST WEEK — one draft across the Thanksgiving events
   ──────────────────────────────────────────────────────────
   Maui runs Nov 23-25 and Atlantis Nov 25-27, so a league drafted
   into either one is over in three days and half the field never
   overlaps. Drafted together they are a five-day event that peaks
   on Thanksgiving, and the pool doubles from 96 players to 192 —
   which matters, because 12 managers x 8 rounds is 96 picks, and
   a single-event draft was picking the field clean.

   SCOPE. Maui and Atlantis only. The two ESPN Events brackets are
   deliberately out: the Magic bracket's four schools have no
   players in data/players.js at all, and the Adventure bracket is
   there as region 'Showcase' but is missing St. Bonaventure and
   Yale and has only one team's schedule published.

   Verified against the data rather than assumed: 192 players across
   the 16 schools, 158 of them carrying a prior-season line (77 of
   96 at Maui, 81 of 96 at Atlantis). The other 34 are freshmen and
   transfers who project at zero until they play — which is honest,
   not broken, and is exactly why the pool needed to be this deep.
   A 12-manager, 8-round draft is 96 picks; against a single event's
   96 players it was taking the field down to walk-ons.

   DERIVED, NOT COPIED. teams, matchups and seeds are read off the
   sub-events below at load time. Re-typing sixteen school names
   here would be a second copy to keep in sync, and the first time
   a pairing was corrected in one place and not the other the
   bracket and the player pool would disagree silently.
══════════════════════════════════════════════════════════ */
/*  ── The rest of Thanksgiving week ──────────────────────────
    Fields verified against each event's own announcement in Nov
    2026. Where a full schedule is published it is listed; where it
    is not, `fixtures` is omitted and the renderer says the schedule
    is not announced rather than inventing pairings. That rule is
    why Maui and Atlantis were wrong once before.              */
TOURNAMENTS.inSeason.push(
  {
    //  SOURCE: ESPN and CBS Sports, 2026 expansion to 24 teams in
    //  two tournaments. This is the SIXTEEN, Thanksgiving week. The
    //  separate "Players Era Eight" runs the week of Nov 16 and is
    //  not part of Feast Week.
    //
    //  Sources disagree on the start date (Nov 23 vs Nov 24), so the
    //  range is given as published and no per-game times are claimed.
    id: 'players-era-2026',
    name: 'Players Era',
    subtitle: 'Sixteen-team field, Las Vegas',
    location: 'Las Vegas, NV',
    dates: 'Nov 24–28, 2026',
    startMs: new Date('2026-11-24').getTime(),
    bracketFormat: 'group6',
    roundNames: [],
    seeded: false,
    canSelect: true,
    playerRegion: 'PlayersEra',
    formatLabel: 'Sixteen teams in Las Vegas across Thanksgiving week.',
    scheduleNote: 'Bracket and tip times not yet published. Scores appear here automatically as games go final.',
    teams: ['Michigan', 'Alabama', 'Gonzaga', "St. John's", 'Louisville', 'Tennessee',
            'Iowa State', 'Miami', 'Texas Tech', 'Baylor', 'Maryland', 'TCU',
            'Oregon', 'Creighton', 'San Diego State', 'Kansas State'],
    seededTeams: []
  },
  {
    //  SOURCE: fortmyerstipoff.com Palms Division announcement,
    //  19 Aug 2026. Full six-game schedule published, so it is here.
    id: 'fmt-palms-2026',
    name: 'Fort Myers Tip-Off',
    subtitle: 'Palms Division · six teams',
    location: 'Suncoast Credit Union Arena, Fort Myers, FL',
    dates: 'Nov 23 & 25, 2026',
    startMs: new Date('2026-11-23').getTime(),
    bracketFormat: 'group6',
    roundNames: [],
    seeded: false,
    canSelect: true,
    playerRegion: 'FortMyersPalms',
    formatLabel: 'Group play: six teams, two games each, nobody eliminated.',
    teams: ['Charlotte', 'Davidson', 'Florida Gulf Coast', 'Georgia State', 'Northern Iowa', 'Tulane'],
    seededTeams: [],
    fixtures: [
      { day: 'Monday, Nov 23', games: [
        { home: 'Northern Iowa', away: 'Davidson', time: '11:00 AM ET' },
        { home: 'Charlotte', away: 'Florida Gulf Coast', time: '1:30 PM ET' },
        { home: 'Tulane', away: 'Georgia State', time: '4:00 PM ET' }
      ] },
      { day: 'Wednesday, Nov 25', games: [
        { home: 'Northern Iowa', away: 'Charlotte', time: '11:00 AM ET' },
        { home: 'Tulane', away: 'Davidson', time: '1:30 PM ET' },
        { home: 'Florida Gulf Coast', away: 'Georgia State', time: '4:00 PM ET' }
      ] }
    ]
  },
  {
    //  SOURCE: fortmyerstipoff.com announcement 21 May 2026 and the
    //  event FAQ. Only Oklahoma's two games are published; the other
    //  pairings are not, so only what is sourced is listed.
    id: 'fmt-beach-2026',
    name: 'Fort Myers Tip-Off',
    subtitle: 'Beach Division · four teams',
    location: 'Suncoast Credit Union Arena, Fort Myers, FL',
    dates: 'Nov 24 & 26, 2026',
    startMs: new Date('2026-11-24').getTime(),
    bracketFormat: 'group6',
    roundNames: [],
    seeded: false,
    canSelect: true,
    playerRegion: 'FortMyersBeach',
    formatLabel: 'Four teams, two games each.',
    scheduleNote: 'Only Oklahoma\u2019s two games are published so far. The rest appear here as they are announced.',
    teams: ['Purdue', 'Oklahoma', 'DePaul', 'Pittsburgh'],
    seededTeams: [],
    fixtures: [
      { day: 'Tuesday, Nov 24', games: [{ home: 'Oklahoma', away: 'Pittsburgh', time: '' }] },
      { day: 'Thursday, Nov 26', games: [{ home: 'Oklahoma', away: 'Purdue', time: '' }] }
    ]
  },
  {
    //  SOURCE: radychildrensinvitational.com field announcement and
    //  UCLA athletics. Four teams, semifinals Nov 26 then a final and
    //  a third-place game Nov 27 — a real four-team bracket.
    id: 'rady-2026',
    name: "Rady Children's Invitational",
    subtitle: 'Four teams, San Diego',
    location: 'Jenny Craig Pavilion, San Diego, CA',
    dates: 'Nov 26–27, 2026',
    startMs: new Date('2026-11-26').getTime(),
    bracketFormat: 'single4',
    roundNames: ['Semifinals', 'Championship'],
    seeded: false,
    canSelect: true,
    playerRegion: 'Rady',
    formatLabel: 'Semifinals Nov 26, then the final and a third-place game Nov 27.',
    teams: ['UCLA', 'Georgetown', 'Texas', "Saint Mary's"],
    seededTeams: [],
    matchups: [['Georgetown', 'Texas'], ['UCLA', "Saint Mary's"]],
    placement: {
      label: 'Third-place game',
      note: 'The two semifinal losers meet on Nov 27.',
      days: [{ day: 'Friday, Nov 27', games: [{ home: 'Semifinal loser', away: 'Semifinal loser', time: '' }] }]
    }
  }
);

const FEAST_SUB_EVENTS = ['maui-2026', 'players-era-2026', 'b4a-2026',
  'fmt-palms-2026', 'fmt-beach-2026', 'rady-2026',
  'etsc-adventure-2026', 'etsc-magic-2026'];

TOURNAMENTS.inSeason.unshift({
  id: 'feast-2026',
  name: 'Feast Week',
  subtitle: 'Every Thanksgiving event · one draft',
  location: 'Maui, Las Vegas, Atlantis, Fort Myers, San Diego and Orlando',
  dates: 'Nov 23–28, 2026',
  startMs: new Date('2026-11-23').getTime(),
  bracketFormat: 'combined',
  subEvents: FEAST_SUB_EVENTS,
  roundNames: [],
  seeded: false,
  canSelect: true,
  //  No playerRegion: the pool spans both 'Maui' and 'Atlantis', and
  //  playersForTournament filters on the team list anyway.
  playerRegion: null,
  /*  featured + blurb drive the highlighted treatment in the setup
      wizard and the tournament picker. Deliberately data on the
      event rather than an `id === 'feast-2026'` check in two
      renderers, so next year's flagship is a one-line change.    */
  featured: true,
  featuredTag: 'New',
  blurb: 'Draft one roster across every Thanksgiving tournament. Six days of basketball, 56 teams, and a game that stays alive right through the holiday.',
  formatLabel: 'Every Thanksgiving tournament, one roster. Games run Nov 23 through Nov 28, so your team scores on all six days.',
  /*  THE MECHANIC. Without a cap a manager drafts eight Maui players,
      banks a lead through Wednesday and then watches Thanksgiving as
      a spectator with nothing left to play for. The cap forces every
      roster to have something running on both halves of the week,
      which is the whole reason to combine them.                    */
  /*  Cap is 3 now that there are eight sub-events, not two. At the
      old 5 a manager could still take five from Players Era and
      three from anywhere and never feel the rule. At 3 an eight-round
      roster has to span at least three different tournaments.

      maxPerEvent is a FLOOR, not a fixed number — see eventCapFor().
      A commissioner can set any number of rounds, and a flat cap
      that rounds outgrow deadlocks the draft with the clock running. */
  eventCap: { maxPerEvent: 3, note: 'At most 3 of your picks may come from any one tournament.' },
  scheduleNote: 'Maui Nov 23-25 · Fort Myers Nov 23-26 · Players Era Nov 24-28 · Atlantis Nov 25-27 · Rady Children\u2019s and ESPN Events Nov 26-27.',
  teams: [],
  seededTeams: []
});

/*  Fill the combined event from its parts. Runs once at load.      */
(function buildFeastWeek() {
  const feast = TOURNAMENTS.inSeason.find(function (t) { return t.id === 'feast-2026'; });
  if (!feast) return;
  const seen = {};
  FEAST_SUB_EVENTS.forEach(function (id) {
    let sub = null;
    Object.values(TOURNAMENTS).forEach(function (g) {
      g.forEach(function (t) { if (t.id === id) sub = t; });
    });
    if (!sub) { console.error('[Feast] missing sub-event ' + id); return; }
    (sub.teams || []).forEach(function (name) {
      if (seen[name]) return;
      seen[name] = id;
      feast.teams.push(name);
    });
  });
  //  Which half of the week a school plays in. The draft board and the
  //  roster cap both need this, and deriving it here means it can
  //  never disagree with the team lists above.
  feast.eventOf = seen;
})();

// ── TOURNAMENT SELECTION ENGINE ────────────────────────────

function findTournamentById(id) {
  const all = [
    ...TOURNAMENTS.inSeason,
    ...TOURNAMENTS.conference,
    ...TOURNAMENTS.postseason
  ];
  return all.find(t => t.id === id) || null;
}

// Builds window.MM_BRACKET_DATA from a tournament object.
// For ncaa64 the static bracket.js file is used as-is.
// For single8/single16 we generate dynamically from seededTeams.
//  Builds the published-pairings region for ONE event. Pulled out of
//  generateBracketData so the combined event can call it per
//  sub-event instead of duplicating the logic.
function _regionFromMatchups(t) {
  const byName = {};
  (t.seededTeams || []).forEach(function (s) { byName[s.name] = s.seed; });
  return {
    name: t.name,
    matchups: (t.matchups || []).map(function (pair) {
      return {
        top: { name: pair[0], seed: t.seeded ? byName[pair[0]] : undefined },
        bot: { name: pair[1], seed: t.seeded ? byName[pair[1]] : undefined }
      };
    })
  };
}

function generateBracketData(tournament) {
  if (!tournament) return;

  /*  A combined event is two independent draws that happen to share
      a roster. Emitting one region per sub-event keeps each one's
      winners tracked under its own name — getBracketState() already
      keys by region name — so Maui's results never leak into
      Atlantis's.                                                   */
  if (tournament.bracketFormat === 'combined') {
    const regions = [];
    let maxRounds = 0;
    (tournament.subEvents || []).forEach(function (id) {
      const sub = findTournamentById(id);
      if (!sub) { console.error('[Bracket] Feast Week: missing sub-event ' + id); return; }
      regions.push(_regionFromMatchups(sub));
      maxRounds = Math.max(maxRounds, (sub.roundNames || []).length);
    });
    window.MM_BRACKET_DATA = {
      format: 'combined',
      numRounds: maxRounds,
      roundNames: [],
      regions: regions,
      finalFour: null,
      championship: null
    };
    return;
  }

  if (tournament.bracketFormat === 'ncaa64') {
    // bracket.js already loaded as window.MM_BRACKET_DATA - keep it,
    // but tag it with format metadata for the renderer.
    if (window.MM_BRACKET_DATA) {
      window.MM_BRACKET_DATA.format = 'ncaa64';
      window.MM_BRACKET_DATA.numRounds = 4;
    }
    return;
  }

  const sorted = (tournament.seededTeams || []).slice().sort((a, b) => a.seed - b.seed);
  const n = sorted.length;
  const numRounds = (tournament.roundNames || []).length;

  // ── Published pairings beat derived ones ─────────────────
  //  Most early-season events do not seed: they announce a bracket.
  //  Deriving 1v8/4v5/2v7/3v6 from a seed list is only correct when
  //  the seeds are real. When they are not, this function will
  //  confidently generate four games that were never scheduled —
  //  which is exactly what it had been doing for Maui and Atlantis.
  //  An explicit `matchups` array is the published truth, so it wins.
  //
  //  Order is significant: entries 0 and 1 form one half of the draw
  //  and 2 and 3 the other, matching the 1v8 / 4v5 / 2v7 / 3v6 layout
  //  below, so the renderer's adjacent-pair semifinals stay correct.
  if (Array.isArray(tournament.matchups) && tournament.matchups.length) {
    const byName = {};
    (tournament.seededTeams || []).forEach(t => { byName[t.name] = t.seed; });
    const unknown = [];
    const built = tournament.matchups.map(pair => {
      (pair || []).forEach(nm => {
        if ((tournament.teams || []).indexOf(nm) === -1) unknown.push(nm);
      });
      return {
        //  seed stays undefined for an unseeded event, so the bracket
        //  renders a team name with no invented number beside it.
        top: { name: pair[0], seed: tournament.seeded ? byName[pair[0]] : undefined },
        bot: { name: pair[1], seed: tournament.seeded ? byName[pair[1]] : undefined }
      };
    });
    //  A name typed into `matchups` that is not in `teams` means the
    //  bracket and the player pool disagree, and the team would show
    //  in the bracket with nobody draftable. Shout rather than ship it.
    if (unknown.length) {
      console.error('[Bracket] ' + tournament.name + ': matchup teams missing from the team list: ' + unknown.join(', '));
    }
    window.MM_BRACKET_DATA = {
      format: tournament.bracketFormat,
      numRounds: numRounds,
      roundNames: tournament.roundNames || [],
      regions: [{ name: tournament.name, matchups: built }],
      finalFour: null,
      championship: null
    };
    return;
  }

  let matchups = [];
  if (n === 8) {
    // Standard 8-seed bracket: 1v8, 4v5, 2v7, 3v6
    matchups = [
      { top: sorted[0], bot: sorted[7] },
      { top: sorted[3], bot: sorted[4] },
      { top: sorted[1], bot: sorted[6] },
      { top: sorted[2], bot: sorted[5] }
    ];
  } else if (n >= 16) {
    // Standard 16-seed bracket
    matchups = [
      { top: sorted[0], bot: sorted[15] },
      { top: sorted[7], bot: sorted[8] },
      { top: sorted[4], bot: sorted[11] },
      { top: sorted[3], bot: sorted[12] },
      { top: sorted[5], bot: sorted[10] },
      { top: sorted[2], bot: sorted[13] },
      { top: sorted[6], bot: sorted[9] },
      { top: sorted[1], bot: sorted[14] }
    ];
  }

  //  An unrecognised field size fell through both branches and left
  //  matchups empty, and an empty bracket renders as a blank panel
  //  rather than an error — which is how a 4-team event sat in a
  //  single8 slot without anyone noticing. Say so.
  if (!matchups.length && (tournament.teams || []).length) {
    console.error('[Bracket] ' + tournament.name + ': ' + (tournament.teams || []).length +
      ' teams and ' + n + ' seeds produced no matchups. Needs an explicit `matchups` array ' +
      'or a bracket format that fits the field.');
  }

  window.MM_BRACKET_DATA = {
    format: tournament.bracketFormat,
    numRounds: numRounds,
    roundNames: tournament.roundNames || [],
    regions: [{ name: tournament.name, matchups: matchups }],
    finalFour: null,
    championship: null
  };
}

// Commissioner calls this to pick a tournament.
// Clears existing bracket state, rebuilds MM_BRACKET_DATA, saves + re-renders.
// ══════════════════════════════════════════════════════════
// 🏀 LIVE GAME SCORES + AUTOMATIC BRACKET ADVANCEMENT
//
//  The Cloud Function writes one doc per game to
//    tournamentStats/{tournId}/games/{eventId}
//  carrying score, period, clock, state (pre|in|post) and
//  winnerSchool. winnerSchool stays null until ESPN itself marks the
//  game final, so a 20-point lead at halftime cannot eliminate
//  somebody's roster early.
//
//  Advancement is automatic but NOT irreversible: a commissioner can
//  still click a different winner, and a manual pick is remembered so
//  the next poll does not silently overwrite it. The feed is treated
//  as a very reliable default, not as the final word.
// ══════════════════════════════════════════════════════════
let _gamesUnsub = null;
let _liveGames = {};          // eventId -> game doc

/*  ── The bracket is READ-ONLY ────────────────────────────
    A delegated click handler used to live here that let the
    commissioner set any winner by tapping a team, storing it in
    state.bracketOverrides so the next poll would not undo it.

    It is gone. A tournament result is a fact ESPN reports, not an
    opinion a league member holds, and a manual pick that the feed
    is forbidden to correct is a result that stays wrong forever —
    which is exactly what it did. Advancement now comes only from
    applyAutoAdvance() reading completed games.                   */

function listenToGameScores() {
  if (_gamesUnsub) { _gamesUnsub(); _gamesUnsub = null; }
  _liveGames = {};
  if (!window._db || !state.selectedTournament) return;

  const tournId = state.selectedTournament.id;

  _gamesUnsub = window._db
    .collection('tournamentStats').doc(tournId)
    .collection('games')
    .onSnapshot(function (snap) {
      snap.docChanges().forEach(function (chg) {
        if (chg.type === 'removed') { delete _liveGames[chg.doc.id]; return; }
        _liveGames[chg.doc.id] = chg.doc.data();
      });
      try { renderLiveScores(); } catch (e) { console.warn('renderLiveScores', e); }
      try { applyAutoAdvance(); } catch (e) { console.warn('applyAutoAdvance', e); }
      // The My Team card carries live scores and alive/out state, both
      // of which this snapshot just changed. applyAutoAdvance runs
      // first so elimination is current before the card reads it.
      try { renderMyTeamCard(); } catch (e) { console.warn('renderMyTeamCard', e); }
    }, function (e) { console.warn('[Games] snapshot error:', e.message); });
}

function liveGamesList() {
  return Object.keys(_liveGames).map(function (k) { return _liveGames[k]; })
    .sort(function (a, b) {
      // In progress first, then upcoming, then finals.
      const rank = function (g) { return g.state === 'in' ? 0 : (g.state === 'pre' ? 1 : 2); };
      return rank(a) - rank(b) || String(a.startsAt || '').localeCompare(String(b.startsAt || ''));
    });
}

// Banner above the bracket: tells the commissioner they can edit, and
// tells everyone when results have been set by hand rather than by the
// feed. Silence there would let a manual result pass as a real one.
/*  Was the "N results set manually / Revert to live data" banner.
    With overrides gone there is nothing to revert, so this now just
    states where the results come from — and quietly clears any
    override left in an existing league's state, because those were
    saved to the server and would otherwise keep pinning a wrong
    winner forever with no UI left to clear them.                  */
function renderBracketOverrideBar() {
  const host = document.getElementById('bracketOverrideBar');

  //  One-time cleanup for leagues drafted before this change.
  if (state && state.bracketOverrides && Object.keys(state.bracketOverrides).length) {
    state.bracketOverrides = {};
    try { saveState(); } catch (e) { }
    try { addActivity('Bracket results now come from live scores only.'); } catch (e) { }
    try { applyAutoAdvance(); } catch (e) { }
  }

  if (!host) return;
  host.className = 'bracket-edit-hint';
  host.style.display = '';
  host.innerHTML = 'Results update automatically from live scores as each game goes final.';
}

function renderLiveScores() {
  try { renderBracketOverrideBar(); } catch (e) { }
  const host = document.getElementById('liveScoreStrip');
  if (!host) return;

  const games = liveGamesList();
  if (!games.length) { host.innerHTML = ''; host.style.display = 'none'; return; }

  host.style.display = '';
  host.innerHTML = games.map(function (g) {
    const live = g.state === 'in';
    const done = g.completed;
    const status = live
      ? (g.clock ? esc(g.clock) + ' · ' + ordinalHalf(g.period) : 'LIVE')
      : (done ? 'Final' : esc(g.statusDetail || 'Upcoming'));

    const row = function (side) {
      const t = g[side] || {};
      const won = done && g.winnerSchool && g.winnerSchool === t.school;
      const lost = done && g.winnerSchool && g.winnerSchool !== t.school;
      return '<div class="ls-team' + (won ? ' ls-team--won' : '') + (lost ? ' ls-team--lost' : '') + '">' +
        '<span class="ls-name">' + esc(t.school || 'TBD') + '</span>' +
        '<span class="ls-score">' + (g.state === 'pre' ? '' : (t.score != null ? t.score : 0)) + '</span>' +
        '</div>';
    };

    return '<div class="ls-card' + (live ? ' ls-card--live' : '') + '">' +
      '<div class="ls-status">' + (live ? '<span class="ls-dot"></span>' : '') + status + '</div>' +
      row('away') + row('home') +
      '</div>';
  }).join('');
}

function ordinalHalf(period) {
  if (!period) return '';
  if (period === 1) return '1st';
  if (period === 2) return '2nd';
  return 'OT' + (period - 2 > 1 ? (period - 2) : '');
}

// ── Bracket recompute: driven entirely by the live feed ───
//  The bracket is rebuilt from scratch on every change rather than
//  mutated in place. Two inputs, in priority order:
//
//  One input: the ESPN game feed. Whatever ESPN called final.
//
//  Rebuilding beats patching: a result in round 1 changes who is even
//  playing in round 2, so the whole downstream has to be redrawn.
function bracketSlotKey(region, rnd, match) {
  return region + '|' + rnd + '|' + match;
}

function applyAutoAdvance() {
  if (!state.selectedTournament || !state.leagueId) return;
  const data = window.MM_BRACKET_DATA;
  if (!data || !data.regions || !data.regions.length) return;

  const bs = getBracketState();
  if (!bs) return;

  const finals = liveGamesList().filter(function (g) { return g.completed && g.winnerSchool; });

  const newlyFinal = [];

  data.regions.forEach(function (reg) {
    const before = (bs.regions[reg.name] || []).map(function (r) { return (r || []).slice(); });
    const rounds = [];

    let pairs = (reg.matchups || []).map(function (mu) {
      return [mu.top && mu.top.name, mu.bot && mu.bot.name];
    });

    for (let rnd = 0; rnd < (data.numRounds || 0); rnd++) {
      const winners = [];

      pairs.forEach(function (pair, m) {
        const a = pair[0], b = pair[1];
        if (!a || !b) { winners[m] = null; return; }

        //  The feed is the only input, and only once ESPN calls the
        //  game final. A game in progress advances nobody.
        const game = finals.find(function (g) {
          const s = [g.home && g.home.school, g.away && g.away.school];
          return s.indexOf(a) !== -1 && s.indexOf(b) !== -1;
        });
        if (game) {
          winners[m] = game.winnerSchool;
          const prev = (before[rnd] || [])[m];
          if (prev !== game.winnerSchool) newlyFinal.push({ game: game, winner: game.winnerSchool });
          return;
        }

        winners[m] = null;
      });

      rounds[rnd] = winners;

      const next = [];
      for (let i = 0; i < winners.length; i += 2) next.push([winners[i], winners[i + 1]]);
      pairs = next;
    }

    bs.regions[reg.name] = rounds;
  });

  saveBracketState(bs);

  if (newlyFinal.length) {
    newlyFinal.forEach(function (n) {
      addActivity(esc(n.winner) + ' advances (' +
        esc(n.game.away.school) + ' ' + n.game.away.score + ', ' +
        esc(n.game.home.school) + ' ' + n.game.home.score + ')');
    });
    toast(newlyFinal.length + ' game' + (newlyFinal.length === 1 ? '' : 's') + ' final. Bracket updated.', 'success');
  }

  try { renderBracket(); } catch (e) { }
  try { renderStandings(); } catch (e) { }
}

/*  setBracketOverride / isOverriddenSlot / clearAllBracketOverrides
    lived here and are gone with the click handler above. Nothing may
    write a winner that the feed cannot correct.                    */

// ── LIVE STATS LISTENER (ESPN → Firestore → app) ──────────────
let _liveStatsUnsub = null;

function listenToLiveStats() {
  // Tear down any existing listener
  if (_liveStatsUnsub) { _liveStatsUnsub(); _liveStatsUnsub = null; }
  if (!window._db || !state.selectedTournament) return;

  // Must match TOURNAMENT_ID in functions/index.js
  const tournId = state.selectedTournament.id || 'ncaa-2026';

  console.log('[LiveStats] Listening to tournamentStats/' + tournId);

  _liveStatsUnsub = window._db
    .collection('tournamentStats')
    .doc(tournId)
    .collection('players')
    .onSnapshot(snapshot => {
      // Any player doc means the live feed is producing real stats for this
      // tournament. Once that's true the Simulate tool must disappear so it
      // can't overwrite real numbers.

      snapshot.docChanges().forEach(change => {
        /*  A removed document means the stats behind this player were
            withdrawn — a purge of wrongly-attributed games, most
            likely. Returning early left the old numbers on screen
            until somebody happened to reload, so the correction was
            invisible to exactly the people who had seen the wrong
            figure. Zero him instead.                              */
        if (change.type === 'removed') {
          const gone = (change.doc.data() || {}).espnId || change.doc.id;
          const pl = (state.players || []).find(p => p.espnId === String(gone));
          if (pl) {
            pl.stats = { points: 0, rebounds: 0, assists: 0, steals: 0, blocks: 0 };
            pl._gamesPlayed = 0;
            pl._liveUpdated = false;
          }
          return;
        }
        const data = change.doc.data();

        // ── Match by ESPN id, not by name ────────────────────
        //  Name matching was a silent failure waiting to happen:
        //  "Augusto Cassiá", "Corey Floyd Jr.", "Ja'Borri McGhee" and
        //  every hyphenated or accented name is one formatting change
        //  away from never matching, and the symptom is simply a
        //  player who scores zero all tournament. Both sides now carry
        //  the ESPN athlete id, so this is an exact join. Name is kept
        //  only as a fallback for any doc written before this change.
        let player = null;
        if (data.espnId) {
          player = state.players.find(p => p.espnId === String(data.espnId));
        }
        if (!player && data.name) {
          const n = data.name.toLowerCase().trim();
          player = state.players.find(p => p.name.toLowerCase().trim() === n);
        }
        if (!player) return;

        // Finished games are stored per game id so a re-run of the sync
        // cannot double count. Sum them, then add the in-progress game.
        const games = data.games || {};
        const live = data.live || {};
        const sum = { pts: 0, reb: 0, ast: 0, stl: 0, blk: 0 };
        Object.keys(games).forEach(function (gid) {
          const g = games[gid] || {};
          sum.pts += g.pts || 0; sum.reb += g.reb || 0; sum.ast += g.ast || 0;
          sum.stl += g.stl || 0; sum.blk += g.blk || 0;
        });

        player.stats.points   = sum.pts + (live.pts || 0);
        player.stats.rebounds = sum.reb + (live.reb || 0);
        player.stats.assists  = sum.ast + (live.ast || 0);
        player.stats.steals   = sum.stl + (live.stl || 0);
        player.stats.blocks   = sum.blk + (live.blk || 0);
        player._gamesPlayed   = Object.keys(games).length;
        player._liveUpdated   = !!(live.gameId); // flag for UI indicators
      });

      // Refresh standings and projections with new data
      render();
    }, err => {
      console.warn('[LiveStats] Firestore listener error:', err.message);
    });
}

function setSelectedTournament(tournament) {
  /*  ── The guard belongs HERE, not only in the four callers ──
      Every button that reaches this is already commissioner-only:
      getLockHtml() renders "Choose Tournament" for commissioners and
      a "Waiting on Commissioner" notice for everyone else, and the
      banner's Change button is behind `isCom ?`. So in the shipped UI
      this check never fires.

      It is here because of what this function does when it is wrong.
      Switching clears every pick in the league AND writes a season
      history record from whichever client called it — so a
      non-commissioner reaching it by any route voids the draft for
      eight people and freezes the archive against their own view of
      the stats. That is not a bug you notice and undo; the source
      data is gone.

      Four separate callers each remembering to check is exactly the
      arrangement that produced three ordering bugs in the feedback
      dialog this week. One guard, at the thing being guarded.     */
  if (!isCommissioner()) {
    toast('Only the commissioner can change the tournament.', 'error');
    return;
  }
  if (!tournament || !tournament.id) return;

  const previous = state.selectedTournament;
  const changing = previous && previous.id !== tournament.id;
  const picksMade = Object.keys(state.drafted || {}).length;

  // ── Switching tournaments voids the draft ────────────────
  //  Changing events swaps the entire player pool. Picks made in the
  //  old one point at players who are not in the new pool: they vanish
  //  from the draft board but stay on rosters, invisible and unable to
  //  ever score. Better to reset the draft loudly than to leave a
  //  league quietly broken.
  if (changing && picksMade > 0) {
    const ok = confirm(
      'Switching from ' + previous.name + ' to ' + tournament.name + ' replaces the entire player pool.\n\n' +
      'All ' + picksMade + ' pick' + (picksMade === 1 ? '' : 's') + ' will be cleared and the draft reset.\n\n' +
      'Final standings and rosters are saved to Season History first, so ' +
      previous.name + ' still counts toward the season.\n\n' +
      'Switch anyway?'
    );
    if (!ok) return;
  }

  // ── Archive BEFORE anything is cleared ───────────────────
  //  The reset below is what makes switching safe: picks pointing at
  //  players outside the new pool would be invisible and unscoreable.
  //  But it also means the outgoing tournament leaves no trace, which
  //  is exactly what a season-long record cannot afford. Freeze the
  //  result first, then wipe. Order matters: archiveTournamentResult
  //  reads state.drafted and state.players.
  if (changing && picksMade > 0) {
    try { archiveTournamentResult(previous); }
    catch (e) { console.warn('[season] archive failed:', e && e.message); }
  }

  state.selectedTournament = tournament;

  if (changing && picksMade > 0) {
    state.drafted = {};
    state.currentPickIndex = 0;
    state.timerRunning = false;
    state.pickTimerStartedAt = null;
    try { clearInterval(timerInterval); } catch (e) { }
    addActivity('Tournament changed to ' + tournament.name + '. Draft reset (' + picksMade + ' pick' + (picksMade === 1 ? '' : 's') + ' cleared).');
  }

  if (changing) {
    // Overrides are keyed "Region|round|match". Region names come from
    // the tournament, so a correction made in Maui would land on an
    // unrelated Atlantis matchup after a switch. Queues self-heal
    // (getQueue filters against the live pool) but these do not.
    state.bracketOverrides = {};
    state.queues = {};
  }

  // Wipe old bracket picks: new tournament = fresh bracket
  if (state.leagueId) {
    localStorage.removeItem('mmfantasy-bracket-' + state.leagueId);
  }

  generateBracketData(tournament);

  // Filter player pool to this tournament's teams AND region (see
  // playersForTournament - college alone double-counts shared teams)
  //  Cloned, not referenced. playersForTournament hands back the very
  //  objects in window.MM_PLAYERS, so live stat writes would mutate
  //  data/players.js in memory and leak into every later league in
  //  this browser session. poolForCurrentTournament already guarded
  //  this; direct callers must too.
  state.players = poolForCurrentTournament();

  if (!state.players.length) {
    toast('No player pool for ' + tournament.name + ' yet. The field has not been announced.', 'error');
  }

  saveState();
  addActivity('Tournament selected: ' + tournament.name);

  // ── Tell the Cloud Function what to poll ─────────────────
  //  This used to only ever set active:true with merge, so every
  //  tournament a league had ever selected stayed active forever and
  //  the function kept polling all of them. Deactivate the others.
  if (window._db) {
    const payload = {};
    ALL_TOURNAMENTS().forEach(function (t) {
      if (t.id !== tournament.id) payload[t.id] = { active: false };
    });
    if (tournament.teams && tournament.teams.length > 0) {
      payload[tournament.id] = {
        name: tournament.name,
        teams: tournament.teams,
        active: true,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      };
    }
    window._db.collection('meta').doc('activeTournaments')
      .set(payload, { merge: true })
      .catch(function (e) {
        console.warn('[Meta] Could not write active tournament:', e.message);
      });
  }

  updateDraftTabLock();

  // Close selector if open
  const modal = document.getElementById('tournamentSelectModal');
  if (modal) modal.style.display = 'none';

  // Refresh UI
  updateBracketTabs();
  renderTournamentBanner();
  try { renderHome(); } catch (e) { }
  try { renderBracket(); } catch (e) { }
  try { renderDraft(); } catch (e) { }
  try { renderStandings(); } catch (e) { }

  // Start live stat sync for this tournament
  listenToLiveStats();
  listenToGameScores();
}

// Rebuild bracket region tabs to match the selected tournament format.
function updateBracketTabs() {
  const container = document.querySelector('.bracket-tabs');
  if (!container) return;

  const fmt = state.selectedTournament ? state.selectedTournament.bracketFormat : 'ncaa64';

  if (fmt === 'ncaa64') {
    container.innerHTML =
      '<button class="bracket-tab active" data-region="East">East</button>' +
      '<button class="bracket-tab" data-region="South">South</button>' +
      '<button class="bracket-tab" data-region="Midwest">Midwest</button>' +
      '<button class="bracket-tab" data-region="West">West</button>' +
      '<button class="bracket-tab bracket-tab-ff" data-region="FinalFour">Semifinals</button>';
    container.style.display = '';
  } else {
    // Single bracket: no region tabs needed
    container.innerHTML = '';
    container.style.display = 'none';
  }

  // Re-wire tab click events
  container.querySelectorAll('.bracket-tab').forEach(tab => {
    tab.addEventListener('click', function () {
      container.querySelectorAll('.bracket-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderBracket();
    });
  });
}

// Lock screen shown on Draft / Bracket / Standings when no tournament is selected.
function getLockHtml(page) {
  const isCom = isCommissioner();
  const lockSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="40" height="40"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
  const trophySvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="40" height="40"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>';
  if (isCom) {
    return '<div class="page-lock">' +
      '<div class="pl-icon">' + trophySvg + '</div>' +
      '<div class="pl-title">No Tournament Selected</div>' +
      '<div class="pl-sub">Choose a tournament before accessing ' + page + '.<br>Once set, your bracket and draft will be configured automatically.</div>' +
      '<button class="btn-primary pl-btn" id="plSelectTournBtn">Choose Tournament</button>' +
      '</div>';
  }
  return '<div class="page-lock">' +
    '<div class="pl-icon">' + lockSvg + '</div>' +
    '<div class="pl-title">Waiting on Commissioner</div>' +
    '<div class="pl-sub">Your commissioner hasn\'t selected a tournament yet.<br>' + page + ' will unlock once they do.</div>' +
    '</div>';
}

function openTournamentSelector() {
  //  Same reasoning as setSelectedTournament. Opening a picker a
  //  manager cannot act on is worse than not opening it: every
  //  option looks live, and the refusal only arrives after they have
  //  chosen one.
  if (!isCommissioner()) {
    toast('Only the commissioner can choose the tournament.', 'error');
    return;
  }
  const modal = document.getElementById('tournamentSelectModal');
  if (!modal) return;
  const body = document.getElementById('tsmBody');
  if (!body) return;

  function sectionHtml(label, items) {
    let html = '<div class="tsm-section"><div class="tsm-section-label">' + label + '</div>';
    items.forEach(function (t) {
      const selected = state.selectedTournament && state.selectedTournament.id === t.id;
      const selectable = t.canSelect !== false;
      html += '<div class="tsm-item' +
        (selected ? ' tsm-item--selected' : '') +
        (t.featured ? ' tsm-item--featured' : '') +
        (!selectable ? ' tsm-item--disabled' : '') + '">';
      html += '<div class="tsm-item-main">';
      html += '<div class="tsm-item-name">' + esc(t.name) +
        (t.featured && t.featuredTag ? '<span class="tsm-star">' + esc(t.featuredTag) + '</span>' : '') + '</div>';
      html += '<div class="tsm-item-meta">' + esc(t.dates) + (t.subtitle ? ' · ' + esc(t.subtitle) : '') + '</div>';
      if (t.blurb) html += '<div class="tsm-item-blurb">' + esc(t.blurb) + '</div>';
      html += '</div>';
      if (selected) {
        html += '<span class="tsm-check">&#10003; Selected</span>';
      } else if (t.comingSoon) {
        html += '<span class="tsm-coming-soon">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' +
          ' Soon</span>';
      } else if (selectable) {
        html += '<button class="tsm-select-btn btn-sm btn-primary" data-tid="' + esc(t.id) + '">Select</button>';
      } else {
        html += '<span class="tsm-tbd">Teams TBD</span>';
      }
      html += '</div>';
    });
    html += '</div>';
    return html;
  }

  body.innerHTML =
    sectionHtml('In-Season Tournaments', TOURNAMENTS.inSeason) +
    sectionHtml('Conference Tournaments', TOURNAMENTS.conference) +
    sectionHtml('Postseason', TOURNAMENTS.postseason);

  body.querySelectorAll('.tsm-select-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const t = findTournamentById(btn.dataset.tid);
      if (t) setSelectedTournament(t);
    });
  });

  modal.style.display = 'flex';
}

/* ══════════════════════════════════════════════════════════
   IS THE TOURNAMENT OVER?
   ══════════════════════════════════════════════════════════
   The banner read "Underway" from the moment an event started and
   never stopped. Feast Week finished on 28 November and was still
   calling itself live in December, because the only date any
   tournament carried was startMs — there was no endMs anywhere in
   the file, so "has it started" was the only question the app could
   answer.

   Two sources are used, and they check each other:

     the SCHEDULE  — when the event was always going to end
     the GAMES     — whether every game we know about has finished

   Neither alone is enough. The schedule alone would declare an event
   over while a final was still being played after a weather delay.
   The games alone would declare it over at 2am on the second night,
   when everything played so far is complete and tomorrow's fixtures
   have not been written yet. Requiring both is what makes this safe
   to show without a human confirming it.                           */

//  End date, derived from the display string when it is parseable.
//  `dates` is authored for humans ("Nov 23–28, 2026"), but it is the
//  only place the end of an event is recorded, so it is parsed here
//  rather than duplicated into a second field that can drift.
//  Returns null when the string is vague ("Mar 2027") — and a null
//  end means this never claims an event is finished, which is the
//  right way to be wrong.
function tournamentEndMs(t) {
  if (!t) return null;
  if (t.endMs) return t.endMs;
  const str = String(t.dates || '');

  //  "Nov 23–25, 2026" / "Nov 23-25, 2026"  → the 25th
  //  "Mar 16 – Apr 5, 2027"                 → 5 April
  //  "Dec 8, 2026"                          → a single day
  const MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  const year = (str.match(/\b(20\d\d)\b/) || [])[1];
  if (!year) return null;

  //  Cross-month range first, because the single-month pattern would
  //  otherwise match its opening half and return the wrong day.
  let m = str.match(/([A-Za-z]{3})[a-z]*\s+\d{1,2}\s*[–-]\s*([A-Za-z]{3})[a-z]*\s+(\d{1,2})/);
  if (m && MON[m[2].toLowerCase()] != null) {
    return new Date(+year, MON[m[2].toLowerCase()], +m[3], 23, 59, 59).getTime();
  }
  m = str.match(/([A-Za-z]{3})[a-z]*\s+(\d{1,2})\s*[–-]\s*(\d{1,2})/);
  if (m && MON[m[1].toLowerCase()] != null) {
    return new Date(+year, MON[m[1].toLowerCase()], +m[3], 23, 59, 59).getTime();
  }
  m = str.match(/([A-Za-z]{3})[a-z]*\s+(\d{1,2})\s*,/);
  if (m && MON[m[1].toLowerCase()] != null) {
    return new Date(+year, MON[m[1].toLowerCase()], +m[2], 23, 59, 59).getTime();
  }
  return null;
}

/*  Grace after the scheduled end before anything is called final.
    A late tip on the last night finishes after midnight, and an
    event that declared itself over while the championship was still
    being played would be worse than one that took a few hours to
    notice.                                                        */
const TOURN_END_GRACE_MS = 8 * 60 * 60 * 1000;

//  { state, label } where state is upcoming | underway | finishing |
//  final | unknown. Pure: no writes, safe to call from any renderer.
function tournamentStatus(t) {
  if (!t) return { state: 'unknown', label: '' };
  const now = Date.now();

  if (t.startMs && now < t.startMs) {
    const away = _tournDaysAway(t.startMs);
    return { state: 'upcoming', label: away || 'Upcoming' };
  }

  const endMs = tournamentEndMs(t);
  const pastEnd = endMs != null && now > endMs + TOURN_END_GRACE_MS;

  //  What the feed knows. An event with no game documents at all
  //  tells us nothing, so it cannot contribute to a final call.
  let known = 0, unfinished = 0;
  try {
    const live = (typeof _liveGames === 'object' && _liveGames) || {};
    Object.keys(live).forEach(function (k) {
      const g = live[k];
      if (!g) return;
      known++;
      if (g.completed !== true) unfinished++;
    });
  } catch (e) { }

  if (pastEnd && known > 0 && unfinished === 0) return { state: 'final', label: 'Final' };
  //  Past its date but the feed still shows a game running: say so
  //  rather than picking one of the two answers and being wrong.
  if (pastEnd && unfinished > 0) return { state: 'finishing', label: 'Finishing' };
  //  Past its date with no game data at all. The schedule is the only
  //  witness, and it says the event is done.
  if (pastEnd) return { state: 'final', label: 'Final' };

  return { state: 'underway', label: 'Underway' };
}

function renderTournamentBanner() {
  const banner = document.getElementById('tournamentBanner');
  if (!banner) return;
  const t = state.selectedTournament;
  const isCom = isCommissioner();
  const away = t ? _tournDaysAway(t.startMs) : null;

  if (!t) {
    banner.className = 'tourn-banner tourn-banner--empty';
    if (isCom) {
      banner.innerHTML =
        '<div class="tb-empty-text"><strong>No tournament selected.</strong> Your league can\'t draft until you choose one.</div>' +
        '<button class="tb-action-btn" id="tbSelectBtn">Choose Tournament</button>';
    } else {
      banner.innerHTML =
        '<div class="tb-empty-text">Waiting for the commissioner to select a tournament...</div>';
    }
  } else {
    banner.className = 'tourn-banner tourn-banner--active';
    banner.innerHTML =
      '<div class="tb-left">' +
      '<div class="tb-name">' + esc(t.name) + '</div>' +
      '<div class="tb-meta">' + esc(t.dates) + (t.location ? ' · ' + esc(t.location) : '') + '</div>' +
      '</div>' +
      '<div class="tb-right">' +
      //  Was: started, therefore "Underway", forever.
      (function () {
        const st = tournamentStatus(t);
        if (st.state === 'upcoming') return '<span class="tb-countdown">' + esc(st.label) + '</span>';
        if (st.state === 'final') return '<span class="tb-countdown tb-final">Final</span>';
        if (st.state === 'finishing') return '<span class="tb-countdown tb-live">Finishing</span>';
        return '<span class="tb-countdown tb-live">Underway</span>';
      })() +
      /*  A finished event that was never closed out leaves no season
          record at all — the trophy case stays empty and the result
          is lost when the next tournament is chosen. Offering it here,
          at the moment the banner says Final, is the only prompt a
          commissioner gets. */
      ((isCom && tournamentStatus(t).state === 'final' &&
        !(state.seasonHistory && state.seasonHistory[t.id]) &&
        Object.keys(state.drafted || {}).length)
          ? '<button class="tb-action-btn tb-closeout" id="tbCloseOutBtn">Close out</button>' : '') +
      (isCom ? '<button class="tb-action-btn tb-change" id="tbSelectBtn">Change</button>' : '') +
      '</div>';
  }

  const btn = banner.querySelector('#tbSelectBtn');
  if (btn) btn.addEventListener('click', openTournamentSelector);
  const co = banner.querySelector('#tbCloseOutBtn');
  if (co) co.addEventListener('click', closeOutTournament);
}

function _tournDaysAway(ms) {
  const now = Date.now();
  const diff = ms - now;
  if (diff <= 0) return null;
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days < 30) return days + 'd away';
  const months = Math.round(days / 30.4);
  return months + 'mo away';
}

function renderTournaments() {
  const el = document.getElementById('tournamentsContent');
  if (!el) return;

  const lockSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';

  function sectionHtml(label, items, showTeams, accentClass) {
    let html = '<div class="tourn-section">';
    html += '<h3 class="tourn-section-label">' + label + '</h3>';
    items.forEach(function (t) {
      const away = _tournDaysAway(t.startMs);
      var classes = 'tourn-card ' + accentClass;
      if (t.highlight) classes += ' tourn-card--featured';
      if (t.comingSoon) classes += ' tourn-card--locked';
      html += '<div class="' + classes + '"' + (t.comingSoon ? ' data-coming-soon="1"' : '') + '>';
      html += '<div class="tourn-card-top">';
      html += '<div class="tourn-card-info">';
      html += '<div class="tourn-card-name">' + esc(t.name) + '</div>';
      if (t.subtitle) html += '<div class="tourn-card-sub">' + esc(t.subtitle) + '</div>';
      html += '</div>';
      html += '<div class="tourn-card-right">';
      if (away) html += '<span class="tourn-badge tourn-badge--soon">' + away + '</span>';
      html += '<div class="tourn-card-dates">' + esc(t.dates) + '</div>';
      html += '</div>';
      html += '</div>';
      html += '<div class="tourn-card-meta">';
      html += '<svg class="tourn-meta-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/><path d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6c0 3.5 4.5 8.5 4.5 8.5S12.5 9.5 12.5 6c0-2.485-2.015-4.5-4.5-4.5z"/></svg>';
      html += '<span>' + esc(t.location || '') + '</span>';
      html += '</div>';
      if (t.note) html += '<div class="tourn-card-note">' + esc(t.note) + '</div>';
      if (showTeams && t.teams && t.teams.length) {
        html += '<div class="tourn-card-actions">' +
          '<button class="tourn-bracket-btn" data-bracket-tid="' + esc(t.id) + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15">' +
          '<path d="M3 5h5v5"/><path d="M3 19h5v-5"/><path d="M8 7.5h4v9h4"/><path d="M16 12h5"/>' +
          '</svg>' +
          //  "View Bracket" on an event with no bracket is a promise
          //  the modal cannot keep. Label it by what it shows.
          (t.bracketFormat === 'combined' ||
           t.bracketFormat === 'pod' ||
           t.bracketFormat === 'doubleheader' ||
           t.bracketFormat === 'group6' ||
           !(t.matchups || []).length ? ' View Schedule' : ' View Bracket') +
          '</button>' +
          '<span class="tourn-team-count">' + t.teams.length + ' teams</span>' +
          '</div>';
      }
      // Lock overlay for coming-soon cards
      if (t.comingSoon) {
        html += '<div class="tourn-card-lock-overlay">' +
          lockSvg +
          '<span>Coming Soon</span>' +
          '</div>';
      }
      html += '</div>';
    });
    html += '</div>';
    return html;
  }

  el.innerHTML =
    sectionHtml('In-Season Tournaments', TOURNAMENTS.inSeason, true, 'tourn-card--blue') +
    sectionHtml('Conference Tournaments', TOURNAMENTS.conference, false, 'tourn-card--purple') +
    sectionHtml('Postseason', TOURNAMENTS.postseason, false, 'tourn-card--gold');

  // Wire click on locked cards
  el.querySelectorAll('.tourn-card--locked').forEach(function (card) {
    card.addEventListener('click', function () {
      toast('This tournament is coming soon. Check back as the season approaches!', 'info');
    });
  });

  // Wire "View Bracket" buttons
  el.querySelectorAll('.tourn-bracket-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      openBracketPreview(btn.dataset.bracketTid);
    });
  });
}

// ── Bracket preview modal ─────────────────────────────────
/*  ── The preview shows what the EVENT is, not a bracket ────
    This used to draw a knockout for anything with a team list.
    Two inventions, both on screen at once:

      1. Seeds. `(t.teams||[]).map((name,i) => ({name, seed:i+1}))`
         stamped 1..N on events that are explicitly `seeded: false`.
         Feast Week showed a 56 seed; Maui and Atlantis showed seeds
         their organisers never published.

      2. Rounds. ceil(log2(n)) rounds of empty TBD slots, so Feast
         Week — which is six separate tournaments and has no bracket
         at all — rendered a six-round knockout with a "Round 4".

    It now delegates to the same renderers the Bracket page uses, so
    the preview and the page can never disagree: a combined event
    gets the merged schedule, a group event gets its fixture list,
    and only an event with PUBLISHED matchups draws a bracket.    */
function openBracketPreview(tid) {
  const t = findTournamentById(tid);
  if (!t) return;

  const modal = document.getElementById('bracketPreviewModal');
  const titleEl = document.getElementById('bpmTitle');
  const subEl = document.getElementById('bpmSub');
  const bodyEl = document.getElementById('bpmBody');
  if (!modal || !bodyEl) return;

  if (titleEl) titleEl.textContent = t.name;
  if (subEl) subEl.textContent = t.dates + (t.location ? ' · ' + t.location : '');

  bodyEl.innerHTML = '';
  const fmt = t.bracketFormat;

  if (fmt === 'combined') {
    renderCombinedEvents(bodyEl, t, getBracketState() || { regions: {} });
    modal.style.display = 'flex';
    return;
  }

  if (fmt === 'pod' || fmt === 'doubleheader' || fmt === 'group6') {
    renderFixtureList(bodyEl, t);
    modal.style.display = 'flex';
    return;
  }

  //  A real bracket, but only when the pairings are published. No
  //  matchups means the draw is not out, and an empty bracket of
  //  invented seeds is worse than saying so.
  if ((t.matchups || []).length) {
    const regData = _regionFromMatchups(t);
    const bs = getBracketState() || { regions: {} };
    renderRegionSimple(bodyEl, regData, bs, regData.name, t.roundNames || null);
    try { renderPlacementGames(bodyEl, t); } catch (e) { }
    modal.style.display = 'flex';
    return;
  }

  bodyEl.innerHTML = '<div class="bpm-empty">' +
    (t.teams && t.teams.length
      ? esc(t.teams.length) + ' teams confirmed. The draw has not been published yet — it appears here as soon as it is.'
      : 'Field not announced yet.') +
    '</div>';
  modal.style.display = 'flex';
}

function closeBracketPreview() {
  const modal = document.getElementById('bracketPreviewModal');
  if (modal) modal.style.display = 'none';
}

function renderBracket() {
  try { renderBracketOverrideBar(); } catch (e) { }
  const content = document.getElementById('bracketContent');
  if (!content) return;

  // Gate: no tournament selected
  if (!state.selectedTournament) {
    content.innerHTML = getLockHtml('the bracket');
    const btn = content.querySelector('#plSelectTournBtn');
    if (btn) btn.addEventListener('click', openTournamentSelector);
    return;
  }

  updateBracketTabs();
  const fmt = state.selectedTournament.bracketFormat;
  const bracketData = getBracketState() || { regions: {}, finalFour: [null, null], championship: null };

  //  ── Events that are not brackets ─────────────────────────
  //  Battle 4 Atlantis is two pods of four, every team playing two
  //  games, nobody eliminated and no champion. The Jimmy V Classic is
  //  two standalone games on one night. The ESPN Events Invitational
  //  is six-team group play.
  //
  //  Drawing a knockout bracket for any of them invents rounds that do
  //  not exist. Draw the actual schedule instead.
  if (fmt === 'pod' || fmt === 'doubleheader' || fmt === 'group6') {
    renderFixtureList(content, state.selectedTournament);
    return;
  }

  //  Feast Week is two independent draws under one roster. Draw each
  //  with its own renderer rather than forcing two different formats
  //  (a knockout and a pod) into a single bracket shape.
  if (fmt === 'combined') {
    renderCombinedEvents(content, state.selectedTournament, bracketData);
    return;
  }

  if (fmt === 'ncaa64') {
    const activeTab = document.querySelector('.bracket-tab.active');
    const region = activeTab ? activeTab.dataset.region : 'East';
    if (region === 'FinalFour') { renderFinalFour(content, bracketData); return; }
    const regData = (window.MM_BRACKET_DATA || { regions: [] }).regions.find(r => r.name === region);
    if (!regData) { content.innerHTML = '<p style="color:var(--muted);padding:20px">No bracket data.</p>'; return; }
    renderRegionSimple(content, regData, bracketData, region, null);
  } else {
    // Single bracket format
    const regData = (window.MM_BRACKET_DATA || { regions: [] }).regions[0];
    if (!regData) { content.innerHTML = '<p style="color:var(--muted);padding:20px">No bracket data.</p>'; return; }
    const customRoundNames = state.selectedTournament.roundNames || null;
    renderRegionSimple(content, regData, bracketData, regData.name, customRoundNames);
    //  Events like Maui are a knockout bracket PLUS a placement bracket:
    //  losing on day one does not end your tournament. The bracket above
    //  can only draw the championship side, so the placement path is
    //  appended rather than left implied. Without it the page tells a
    //  manager four of their players are done when those players have
    //  two more scoring games each.
    try { renderPlacementGames(content, state.selectedTournament); } catch (e) { console.warn('renderPlacementGames', e); }
  }
}

/*  ── Feast Week is a SCHEDULE, not a bracket ───────────────
    This used to stack each sub-event's own bracket or fixture list
    under a heading. With two events that was defensible; with eight
    it is six scrolls of mixed furniture, and it answers the wrong
    question. Nobody opens Feast Week to study a bracket — there
    isn't one. They open it to see what is on today.

    So: every game from every sub-event, merged and grouped by day,
    each tagged with the event it belongs to, with live scores.

    Three tiers of certainty, kept visibly apart rather than
    flattened:
      1. a published day and time        -> listed under that day
      2. a known pairing, no time yet    -> listed under its day,
                                            marked TBD
      3. no pairings published at all    -> named at the bottom as
                                            not yet announced
    Inventing a tip time for tier 2, or a matchup for tier 3, is
    exactly the class of mistake that put wrong games on the Maui
    and Atlantis pages once already.                             */

//  Fixture days read "Monday, Nov 23". Pull a sortable key out of
//  one, falling back to the event's own start so an unparseable
//  label still lands in roughly the right place instead of first.
const _MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
/*  startMs values are authored as new Date('2026-11-23') — UTC
    midnight. Reading them back with local getters in any negative
    offset returns the PREVIOUS day: Maui rendered under "Sunday,
    Nov 22" and Rady under a second, duplicate "Nov 25". Read the
    UTC components and rebuild a LOCAL midnight from them, so the
    key matches the one _dayKey() builds from a fixture label and
    the two merge into one heading.                              */
function _dayFromMs(ms) {
  const d = new Date(ms || Date.now());
  const local = new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  return {
    key: local.getTime(),
    label: local.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })
  };
}

function _dayKey(label, fallbackMs) {
  const m = String(label || '').match(/([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2})/);
  if (m && _MONTHS[m[1].toLowerCase()] !== undefined) {
    const yr = new Date(fallbackMs || Date.now()).getUTCFullYear();
    return new Date(yr, _MONTHS[m[1].toLowerCase()], parseInt(m[2], 10)).getTime();
  }
  return fallbackMs || 0;
}

//  Short label for the chip beside each game.
function _eventChip(t) {
  const n = t.name || '';
  if (/Fort Myers/i.test(n)) return (t.subtitle || '').split('·')[0].trim() || 'Fort Myers';
  if (/ESPN Events/i.test(n)) return (t.subtitle || '').split('·')[0].trim() || 'ESPN Events';
  if (/Rady/i.test(n)) return "Rady Children's";
  return n;
}

function renderCombinedEvents(content, t, bracketData) {
  content.innerHTML = '';

  const live = (window._liveGames && typeof _liveGames === 'object') ? _liveGames : {};
  function scoreFor(home, away) {
    const hit = Object.values(live).find(function (g) {
      return g && ((_sameSchool(g.home && g.home.school, home) && _sameSchool(g.away && g.away.school, away)) ||
                   (_sameSchool(g.home && g.home.school, away) && _sameSchool(g.away && g.away.school, home)));
    });
    if (!hit) return '';
    const hs = hit.home && hit.home.score, as = hit.away && hit.away.score;
    if (hs == null || as == null) return '';
    const flip = !_sameSchool(hit.home && hit.home.school, home);
    return '<span class="fx-score">' + (flip ? as : hs) + '\u2013' + (flip ? hs : as) + '</span>' +
      (hit.completed ? '<span class="fx-final">Final</span>' : '<span class="fx-live">Live</span>');
  }

  const days = {};          // key -> { label, games[] }
  const unscheduled = [];   // events with nothing published
  let gameCount = 0;

  function push(key, label, game) {
    if (!days[key]) days[key] = { label: label, games: [] };
    days[key].games.push(game);
    gameCount++;
  }

  (t.subEvents || []).forEach(function (id) {
    const sub = findTournamentById(id);
    if (!sub) return;
    const chip = _eventChip(sub);

    const fx = sub.fixtures || [];
    const fxCount = fx.reduce(function (n, d) { return n + ((d.games || []).length); }, 0);

    if (fxCount) {
      fx.forEach(function (d) {
        const key = _dayKey(d.day, sub.startMs);
        (d.games || []).forEach(function (g) {
          push(key, d.day, { chip: chip, home: g.home, away: g.away, when: [g.time, g.tv].filter(Boolean).join(' \u00b7 ') });
        });
      });
      return;
    }

    //  Pairings known, no times. The day comes from the event's own
    //  start date, which is sourced; the time is not invented.
    if ((sub.matchups || []).length) {
      const day = _dayFromMs(sub.startMs);
      sub.matchups.forEach(function (pair) {
        push(day.key, day.label, { chip: chip, home: pair[0], away: pair[1], when: '', tbd: true });
      });
      return;
    }

    unscheduled.push(sub);
  });

  const ordered = Object.keys(days).sort(function (a, b) { return a - b; });

  let html =
    '<div class="cmb-head">' +
      '<p class="cmb-intro">' + esc(t.formatLabel || '') + '</p>' +
      (t.eventCap ? '<p class="cmb-cap"><b>Roster rule:</b> ' + esc(t.eventCap.note || '') + '</p>' : '') +
      '<p class="cmb-count">' + (t.teams || []).length + ' teams \u00b7 ' +
        (t.subEvents || []).length + ' tournaments \u00b7 ' +
        gameCount + ' game' + (gameCount === 1 ? '' : 's') + ' scheduled</p>' +
    '</div>';

  if (!ordered.length && !unscheduled.length) {
    content.innerHTML = html + '<p style="color:var(--muted);padding:20px">No schedule published yet.</p>';
    return;
  }

  html += '<div class="fixture-wrap">' + ordered.map(function (k) {
    const d = days[k];
    return '<div class="fx-day"><h4 class="fx-day-h">' + esc(d.label) + '</h4>' +
      d.games.map(function (g) {
        return '<div class="fx-game">' +
          '<span class="cmb-chip">' + esc(g.chip) + '</span>' +
          '<span class="fx-team">' + getSchoolLogoHTML(g.home, 22) + esc(g.home) + '</span>' +
          '<span class="fx-vs">vs</span>' +
          '<span class="fx-team">' + getSchoolLogoHTML(g.away, 22) + esc(g.away) + '</span>' +
          '<span class="fx-meta">' +
            (scoreFor(g.home, g.away) || esc(g.when) || (g.tbd ? '<em class="fx-tbd">Time TBD</em>' : '')) +
          '</span>' +
        '</div>';
      }).join('') + '</div>';
  }).join('');

  if (unscheduled.length) {
    html += '<div class="fx-day cmb-pending"><h4 class="fx-day-h">Not announced yet</h4>' +
      unscheduled.map(function (sub) {
        return '<div class="cmb-pending-row"><b>' + esc(sub.name) + '</b>' +
          '<span>' + (sub.teams || []).length + ' teams \u00b7 ' + esc(sub.dates) + '</span></div>';
      }).join('') +
      '<p class="fixture-tba">Games appear here automatically once the pairings are published.</p></div>';
  }

  html += '</div>';
  content.innerHTML = html;
}

//  Appends the placement/consolation schedule under a knockout bracket.
//  Deliberately generic: any event with a `placement` block gets it.
//  Slot names here are descriptive ("First-round loser"), not team
//  names, because who plays these games is not known until the bracket
//  resolves — and inventing names is how this file got wrong before.
function renderPlacementGames(content, t) {
  const p = t && t.placement;
  if (!content || !p || !Array.isArray(p.days) || !p.days.length) return;

  const html =
    '<div class="br-placement">' +
      '<h4 class="br-placement-h">' + esc(p.label || 'Placement games') + '</h4>' +
      (p.note ? '<p class="br-placement-note">' + esc(p.note) + '</p>' : '') +
      p.days.map(function (d) {
        return '<div class="fx-day"><h5 class="fx-day-h">' + esc(d.day || '') + '</h5>' +
          (d.games || []).map(function (g) {
            return '<div class="fx-game br-placement-game">' +
              '<span class="fx-team">' + esc(g.home) + '</span>' +
              '<span class="fx-vs">vs</span>' +
              '<span class="fx-team">' + esc(g.away) + '</span>' +
              '<span class="fx-meta">' + esc(g.time || '') + '</span>' +
            '</div>';
          }).join('') +
        '</div>';
      }).join('') +
    '</div>';

  content.insertAdjacentHTML('beforeend', html);
}

//  ── Schedule view for non-elimination events ──────────────
//  Renders the fixtures as they are actually played, grouped by day,
//  with live scores from the same feed the bracket uses. No winners
//  advance anywhere, because in these formats they do not.
//
//  t.fixtures: [{ day: 'Wed Nov 25', games: [{ home, away, time, tv }] }]
//  Falls back to t.matchups when no day grouping is supplied.
function renderFixtureList(content, t) {
  const days = Array.isArray(t.fixtures) && t.fixtures.length
    ? t.fixtures
    : [{ day: t.dates || '', games: (t.matchups || []).map(m => ({ home: m[0], away: m[1] })) }];

  const totalGames = days.reduce((n, d) => n + (d.games || []).length, 0);
  if (!totalGames) {
    content.innerHTML = '<p style="color:var(--muted);padding:20px">Schedule not announced yet.</p>';
    return;
  }

  //  Per-team game count, so a manager can see at a glance that every
  //  player gets the same number of games — the thing that makes this
  //  format different from a bracket.
  const counts = {};
  days.forEach(d => (d.games || []).forEach(g => {
    counts[g.home] = (counts[g.home] || 0) + 1;
    counts[g.away] = (counts[g.away] || 0) + 1;
  }));
  const per = [...new Set(Object.values(counts))];
  //  Only state a game count when every team genuinely has the same
  //  number listed. A partial schedule must not read as a fact.
  //
  //  "Nobody is eliminated" was asserted unconditionally, which is now
  //  wrong for Battle 4 Atlantis: ESPN labels one of its two groups the
  //  Championship Bracket, so a team there may well be playing to
  //  advance. An event can override the claim with `formatLabel`, and
  //  the fallback no longer promises anything it cannot know.
  const perLabel = t.formatLabel || (per.length === 1
    ? 'Every team plays ' + per[0] + ' game' + (per[0] === 1 ? '' : 's') + '.'
    : 'Games are grouped by day below.');

  const live = (window._liveGames && typeof _liveGames === 'object') ? _liveGames : {};
  function scoreFor(home, away) {
    const hit = Object.values(live).find(g =>
      g && ((_sameSchool(g.home && g.home.school, home) && _sameSchool(g.away && g.away.school, away)) ||
            (_sameSchool(g.home && g.home.school, away) && _sameSchool(g.away && g.away.school, home))));
    if (!hit) return '';
    const hs = (hit.home && hit.home.score), as = (hit.away && hit.away.score);
    if (hs == null || as == null) return '';
    const flip = !_sameSchool(hit.home && hit.home.school, home);
    return '<span class="fx-score">' + (flip ? as : hs) + '–' + (flip ? hs : as) + '</span>' +
      (hit.completed ? '<span class="fx-final">Final</span>' : '<span class="fx-live">Live</span>');
  }

  content.innerHTML =
    '<div class="fixture-wrap">' +
      '<p class="fixture-note">' + esc(perLabel) + '</p>' +
      (t.scheduleNote ? '<p class="fixture-tba">' + esc(t.scheduleNote) + '</p>' : '') +
      days.map(d =>
        '<div class="fx-day"><h4 class="fx-day-h">' + esc(d.day || '') + '</h4>' +
        (d.games || []).map(g =>
          '<div class="fx-game">' +
            '<span class="fx-team">' + getSchoolLogoHTML(g.home, 22) + esc(g.home) + '</span>' +
            '<span class="fx-vs">vs</span>' +
            '<span class="fx-team">' + getSchoolLogoHTML(g.away, 22) + esc(g.away) + '</span>' +
            '<span class="fx-meta">' + (scoreFor(g.home, g.away) || esc([g.time, g.tv].filter(Boolean).join(' · '))) + '</span>' +
          '</div>').join('') +
        '</div>').join('') +
    '</div>';
}

//  Loose school-name match, same normalisation the stats sync uses.
function _sameSchool(a, b) {
  if (!a || !b) return false;
  const n = s => String(s).toLowerCase().replace(/[.']/g, '').replace(/\s+/g, ' ').trim();
  return n(a) === n(b);
}

function renderRegionSimple(content, regData, bracketData, region, customRoundNames) {
  const defaultRoundNames = ['Round of 64', 'Round of 32', 'Round of 16', 'Quarterfinals'];
  const roundNames = customRoundNames || defaultRoundNames;
  const numRounds = roundNames.length;
  const roundWinners = bracketData.regions[region] || Array(numRounds).fill(null).map(() => []);
  //  Display only. Winners come from the live feed and nowhere else.
  const canEdit = false;

  const seedMap = {};
  (regData.matchups || []).forEach(mu => {
    if (mu.top && mu.top.name) seedMap[mu.top.name] = mu.top.seed;
    if (mu.bot && mu.bot.name) seedMap[mu.bot.name] = mu.bot.seed;
  });

  const makeTeamRow = (team, won, lost, rnd, m) => {
    if (!team) return '<div class="br-team br-tbd"><span class="br-seed">-</span><span class="br-name">TBD</span></div>';
    const matchWinner = (roundWinners[rnd] || [])[m] || null;
    let cls = 'br-team';
    if (won) cls += ' br-winner';
    if (lost) cls += ' br-loser';
    const editAttr = '';
    const owner = getOwnerInitials(team.name);
    return '<div class="' + cls + '"' + editAttr + '>' +
      '<span class="br-seed">' + (team.seed || '') + '</span>' +
      getSchoolLogoHTML(team.name, 18) +
      '<span class="br-name">' + esc(team.name) + '</span>' +
      (owner ? '<span class="br-owner">' + owner + '</span>' : '') +
      (won ? '<span class="br-check">&#10003;</span>' : '') +
      '</div>';
  };

  let html = '<div class="br-region">';
  for (let rnd = 0; rnd < numRounds; rnd++) {
    const matchCount = Math.pow(2, numRounds - 1 - rnd);
    const prev = rnd === 0 ? null : (roundWinners[rnd - 1] || []);
    const unlocked = rnd === 0 || (prev && prev.filter(Boolean).length >= matchCount * 2);

    html += '<div class="br-round' + (!unlocked ? ' br-locked' : '') + '">';
    html += '<div class="br-round-label">' + roundNames[rnd] + '</div>';

    if (!unlocked) {
      html += '<div class="br-round-pending">Waiting on ' + roundNames[rnd - 1] + ' results</div>';
    } else {
      for (let m = 0; m < matchCount; m++) {
        let topTeam, botTeam;
        if (rnd === 0) {
          topTeam = regData.matchups[m] ? regData.matchups[m].top : null;
          botTeam = regData.matchups[m] ? regData.matchups[m].bot : null;
        } else {
          const tName = prev[m * 2], bName = prev[m * 2 + 1];
          topTeam = tName ? { name: tName, seed: seedMap[tName] || '' } : null;
          botTeam = bName ? { name: bName, seed: seedMap[bName] || '' } : null;
        }
        const winner = (roundWinners[rnd] || [])[m] || null;
        const topWon = !!(winner && topTeam && winner === topTeam.name);
        const botWon = !!(winner && botTeam && winner === botTeam.name);
        const topN = topTeam ? topTeam.name : '';
        const botN = botTeam ? botTeam.name : '';
        const statsBtn = '<button class="br-stats-btn" data-top="' + esc(topN) + '" data-bot="' + esc(botN) + '" data-round="' + esc(roundNames[rnd]) + '" title="View game stats">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><rect x="2" y="14" width="4" height="8" rx="1"/><rect x="9" y="9" width="4" height="13" rx="1"/><rect x="16" y="4" width="4" height="18" rx="1"/></svg>' +
          '</button>';
        html += '<div class="br-matchup">' +
          makeTeamRow(topTeam, topWon, !topWon && !!winner, rnd, m) +
          '<div class="br-vs-row"><span class="br-vs">vs</span>' + statsBtn + '</div>' +
          makeTeamRow(botTeam, botWon, !botWon && !!winner, rnd, m) +
          '</div>';
      }
    }
    html += '</div>';
  }
  html += '</div>';
  content.innerHTML = html;

  content.querySelectorAll('.br-stats-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      openGameModal(btn.dataset.top, btn.dataset.bot, btn.dataset.round);
    });
  });
}


function getOwnerInitials(teamName) {
  // Find if any drafted player from this school
  for (const [pid, d] of Object.entries(state.drafted)) {
    const p = (state.players || []).find(x => x.id === pid);
    if (p && normalizeName(p.college) === normalizeName(teamName)) {
      return d.manager.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    }
  }
  return null;
}

function renderFinalFour(content, bracketData, readOnly) {
  const ff = window.MM_BRACKET_DATA ? window.MM_BRACKET_DATA.finalFour : [];
  const canEdit = false; // Bracket is read-only; winners are set by live data feed
  content.innerHTML = '<div class="final-four-view"><div class="ff-section-label">Semifinals</div></div>';
  const view = content.querySelector('.final-four-view');

  ff.forEach((semifinal, i) => {
    const topRegionWinners = bracketData.regions[semifinal.topRegion] || [[], [], [], []];
    const botRegionWinners = bracketData.regions[semifinal.botRegion] || [[], [], [], []];
    const topName = topRegionWinners[3] ? topRegionWinners[3][0] : null;
    const botName = botRegionWinners[3] ? botRegionWinners[3][0] : null;
    const ffWinner = bracketData.finalFour[i] || null;

    const mu = document.createElement('div');
    mu.className = 'bracket-matchup';
    const ffStatsBtn = '<button class="br-stats-btn" data-top="' + esc(topName || '') + '" data-bot="' + esc(botName || '') + '" data-round="Semifinal" title="View game stats">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><rect x="2" y="14" width="4" height="8" rx="1"/><rect x="9" y="9" width="4" height="13" rx="1"/><rect x="16" y="4" width="4" height="18" rx="1"/></svg>' +
      '</button>';
    mu.innerHTML =
      makeFinalFourTeam(topName, semifinal.topRegion, ffWinner === topName, ffWinner && ffWinner !== topName, 'ff', i, 'top', canEdit) +
      '<div class="br-vs-row"><span class="bracket-vs">vs</span>' + ffStatsBtn + '</div>' +
      makeFinalFourTeam(botName, semifinal.botRegion, ffWinner === botName, ffWinner && ffWinner !== botName, 'ff', i, 'bot', canEdit);
    mu.querySelectorAll('.br-stats-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) { e.stopPropagation(); openGameModal(btn.dataset.top, btn.dataset.bot, btn.dataset.round); });
    });
    view.appendChild(mu);
  });

  // Championship
  const champLabel = document.createElement('div');
  champLabel.className = 'ff-section-label';
  champLabel.style.marginTop = '24px';
  champLabel.textContent = 'Championship';
  view.appendChild(champLabel);
  const champMu = document.createElement('div');
  champMu.className = 'bracket-matchup';
  const c1 = bracketData.finalFour[0] || null;
  const c2 = bracketData.finalFour[1] || null;
  const champ = bracketData.championship || null;
  const champStatsBtn = '<button class="br-stats-btn" data-top="' + esc(c1 || '') + '" data-bot="' + esc(c2 || '') + '" data-round="Championship" title="View game stats">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><rect x="2" y="14" width="4" height="8" rx="1"/><rect x="9" y="9" width="4" height="13" rx="1"/><rect x="16" y="4" width="4" height="18" rx="1"/></svg>' +
    '</button>';
  champMu.innerHTML =
    makeFinalFourTeam(c1, 'East/West', champ === c1, champ && champ !== c1, 'champ', 0, 'top', canEdit) +
    '<div class="br-vs-row"><span class="bracket-vs">vs</span>' + champStatsBtn + '</div>' +
    makeFinalFourTeam(c2, 'South/Midwest', champ === c2, champ && champ !== c2, 'champ', 1, 'bot', canEdit);
  champMu.querySelectorAll('.br-stats-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) { e.stopPropagation(); openGameModal(btn.dataset.top, btn.dataset.bot, btn.dataset.round); });
  });
  view.appendChild(champMu);

}

function makeFinalFourTeam(name, region, isWinner, isElim, fftype, idx, side, canEdit) {
  if (!name) return '<div class="bracket-team"><span class="bt-seed">-</span><span class="bt-name">TBD (' + region + ')</span></div>';
  const oi = getOwnerInitials(name);
  let cls = 'bracket-team';
  if (isWinner) cls += ' winner';
  if (isElim) cls += ' eliminated';
  const editAttr = canEdit ? ' data-team="' + esc(name) + '" data-fftype="' + fftype + '" data-idx="' + idx + '"' : '';
  return '<div class="' + cls + '"' + editAttr + '>' +
    getSchoolLogoHTML(name, 18) +
    '<span class="bt-name">' + esc(name) + '</span>' +
    (oi ? '<span class="bt-owner">' + oi + '</span>' : '') +
    '</div>';
}

// ── GAME STATS MODAL ──────────────────────────────────────
function openGameModal(topName, botName, roundLabel) {
  const modal = document.getElementById('gameModal');
  if (!modal) return;

  // Scoreboard header
  const topLogo = document.getElementById('gmTopLogo');
  const botLogo = document.getElementById('gmBotLogo');
  const topNameEl = document.getElementById('gmTopName');
  const botNameEl = document.getElementById('gmBotName');
  const roundEl = document.getElementById('gmRoundLabel');

  if (topLogo) topLogo.innerHTML = topName ? getSchoolLogoHTML(topName, 36) : '';
  if (botLogo) botLogo.innerHTML = botName ? getSchoolLogoHTML(botName, 36) : '';
  if (topNameEl) topNameEl.textContent = topName || 'TBD';
  if (botNameEl) botNameEl.textContent = botName || 'TBD';
  if (roundEl) roundEl.textContent = roundLabel || '';

  // Score + status: empty until live data arrives
  const topScore = document.getElementById('gmTopScore');
  const botScore = document.getElementById('gmBotScore');
  const period = document.getElementById('gmPeriod');
  if (topScore) topScore.textContent = '-';
  if (botScore) botScore.textContent = '-';
  if (period) period.textContent = '';

  // Stats labels
  const topLabel = document.getElementById('gmTopStatsLabel');
  const botLabel = document.getElementById('gmBotStatsLabel');
  if (topLabel) topLabel.textContent = topName || 'TBD';
  if (botLabel) botLabel.textContent = botName || 'TBD';

  // Build player rows (empty live stats — ready for data feed)
  function buildRows(college, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const players = (state.players || window.MM_PLAYERS || []).filter(function (p) {
      return p.college && p.college.toLowerCase() === (college || '').toLowerCase();
    });
    if (!players.length) {
      container.innerHTML = '<div class="gm-no-players">No player data yet</div>';
      return;
    }
    container.innerHTML = players.map(function (p) {
      return '<div class="gm-stats-row">' +
        '<span class="gst-player">' + esc(p.name) + ' <span class="gst-pos">' + esc(p.position) + '</span></span>' +
        '<span class="gst-stat gst-live">-</span>' +
        '<span class="gst-stat gst-live">-</span>' +
        '<span class="gst-stat gst-live">-</span>' +
        '<span class="gst-stat gst-live">-</span>' +
        '<span class="gst-stat gst-live">-</span>' +
        '<span class="gst-stat gst-fpts gst-live">-</span>' +
        '</div>';
    }).join('');
  }

  buildRows(topName, 'gmTopRows');
  buildRows(botName, 'gmBotRows');

  // Always reopen on the top team rather than whichever was last
  // viewed — a modal that remembers a selection from a different game
  // shows the wrong roster the moment you open a second matchup.
  setGameModalTeam('top');

  modal.style.display = 'flex';
}

// ── Which team's box score is showing ────────────────────
function setGameModalTeam(which) {
  const want = which === 'bot' ? 'bot' : 'top';

  document.querySelectorAll('.gm-scoreboard [data-gm-tab]').forEach(function (tab) {
    const on = tab.dataset.gmTab === want;
    tab.classList.toggle('is-active', on);
    tab.setAttribute('aria-selected', on ? 'true' : 'false');
  });

  const top = document.getElementById('gmTopStats');
  const bot = document.getElementById('gmBotStats');
  if (top) top.classList.toggle('is-active', want === 'top');
  if (bot) bot.classList.toggle('is-active', want === 'bot');
}

function closeGameModal() {
  const modal = document.getElementById('gameModal');
  if (modal) modal.style.display = 'none';
}

// ── SCORING SETTINGS ──────────────────────────────────────
function renderScoringSettings() {
  const cats = ['points', 'rebounds', 'assists', 'steals', 'blocks'];
  cats.forEach(cat => {
    const tog = document.getElementById(cat + 'Toggle');
    const wt = document.getElementById(cat + 'Weight');
    if (tog) tog.checked = (state.scoring.active || []).includes(cat);
    if (wt) wt.value = state.scoring.weights[cat] || 1;
  });
  const tmMin = document.getElementById('timerMinutes');
  const tmSec = document.getElementById('timerSeconds');
  if (tmMin || tmSec) {
    const total = state.pickTimerSeconds || 90;
    const m = Math.floor(total / 60);
    const s = total % 60;
    if (tmMin) tmMin.value = m;
    if (tmSec) tmSec.value = s;
  }
}

// ── TIMER ─────────────────────────────────────────────────
//  Milliseconds this device is BEHIND the one that last wrote the
//  league. Measured on every snapshot; see _subscribeLeague.
let _clockSkew = 0;
function _nowSynced() { return Date.now() + _clockSkew; }

function getRemainingSeconds() {
  if (!state.pickTimerStartedAt) return state.pickTimerSeconds;
  //  Synced clock: pickTimerStartedAt came from another device.
  const elapsed = Math.floor((_nowSynced() - state.pickTimerStartedAt) / 1000);
  //  Clamped at the top as well as the bottom. Without the upper
  //  bound a device whose clock is behind shows a countdown LONGER
  //  than the pick timer, which is how a 90-second clock once read
  //  three and a half minutes.
  return Math.max(0, Math.min(state.pickTimerSeconds, state.pickTimerSeconds - elapsed));
}

function formatTimer(secs) {
  const s = Math.max(0, Math.floor(secs));
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return m + ':' + String(sec).padStart(2, '0');
}

function updateTimerBtnState() {
  const running = state.timerRunning;
  document.querySelectorAll('#startTimerBtnHome, #startTimerBtnDraft').forEach(btn => {
    btn.classList.toggle('running', running);
    btn.disabled = running;
    btn.textContent = running ? 'Running' : 'Start';
  });
}

function startTimer() {
  if (state.timerRunning) return;

  // Don't let a draft begin with half the league missing.
  // ESPN pushes the start back in 5-minute blocks until the league is
  // full; we can't hold the room open like that, so we warn hard and
  // make the commissioner say yes on purpose. The failure this prevents
  // is a Nov 23 draft starting with three of eight managers present,
  // which cannot be undone once picks are in.
  const joined = (state.managers || []).length;
  const max    = state.maxManagers || 8;
  const firstPick = state.currentPickIndex === 0;

  if (firstPick && joined < max) {
    const missing = max - joined;
    const ok = confirm(
      'Only ' + joined + ' of ' + max + ' managers have joined.\n\n' +
      missing + ' spot' + (missing === 1 ? '' : 's') + ' still open. ' +
      'Starting now drafts without them, and picks cannot be undone once the draft is running.\n\n' +
      'Start anyway?'
    );
    if (!ok) return;
    addActivity('Draft started with ' + joined + ' of ' + max + ' managers.');
  }

  /*  Lock the draft order in. From here the snake is fixed, so a
      manager arriving late cannot re-point everyone else's picks.
      Only on the FIRST start: pausing and resuming must not
      re-freeze against a list that has changed in between.     */
  if (firstPick && !(state.draftOrderManagers || []).length) {
    state.draftOrderManagers = (state.managers || []).slice();
    addActivity('Draft order locked with ' + state.draftOrderManagers.length + ' managers.');
  }

  state.pickTimerStartedAt = Date.now();
  state.timerRunning = true;
  saveState();
  updateTimerBtnState();
  timerInterval = setInterval(tickTimer, 500);

  if (firstPick) {
    track('draft_started', {
      managers: joined,
      max_managers: max,
      league_full: joined >= max,
      rounds: state.rounds || 8,
      timer_seconds: state.pickTimerSeconds,
      tournament: state.selectedTournament ? state.selectedTournament.id : null,
    });
  }
}

function pauseTimer() {
  if (!state.timerRunning) return;
  const rem = getRemainingSeconds();
  clearInterval(timerInterval);
  state.timerRunning = false;
  state.pickTimerSeconds = rem;
  state.pickTimerStartedAt = null;
  saveState();
  updateTimerBtnState();
}

function resetTimer() {
  clearInterval(timerInterval);
  state.timerRunning = false;
  state.pickTimerStartedAt = null;
  const tmMin = document.getElementById('timerMinutes');
  const tmSec = document.getElementById('timerSeconds');
  const m = tmMin ? parseInt(tmMin.value) : 1;
  const s = tmSec ? parseInt(tmSec.value) : 30;
  state.pickTimerSeconds = m * 60 + s;
  saveState();
  updateTimerBtnState();
  updateTimerDisplay();
}

/*  ── Somebody must always be able to autopick ──────────────
    This used to be, in full:

        if (rem <= 0) { clearInterval(...); ...
          if (isCommissioner()) autoPickForCurrent(); }

    So the autopick lived on exactly ONE device. If the commissioner
    closed the app, locked their phone, or just backgrounded the tab
    — browsers throttle setInterval to a crawl in a hidden tab and
    stop it outright on a locked phone — nobody autopicked and the
    draft froze on 0:00 for everyone, permanently, with no way out
    but the commissioner coming back.

    That is a single point of failure on the one person most likely
    to be doing something else. The season module hit this and solved
    it with a staggered takeover; this is the same shape.

    The commissioner still goes first, immediately. Everyone else
    waits a grace period plus a stagger by their position in the
    manager list, so two devices cannot fire together — the gap is
    far wider than a Firestore round trip, and the pick that lands
    advances currentPickIndex, which every other device sees.     */
const AUTOPICK_TAKEOVER_MS = 10000;   // before anyone but the commissioner acts
const AUTOPICK_STAGGER_MS = 4000;     // between managers, by list order
let _timerExpiredAt = 0;

//  How long THIS device waits before covering an expired clock.
function _autopickDelayMs() {
  if (isCommissioner()) return 0;
  const s = getSession();
  const me = s ? s.name : null;
  const idx = Math.max(0, (state.managers || []).indexOf(me));
  return AUTOPICK_TAKEOVER_MS + idx * AUTOPICK_STAGGER_MS;
}

function tickTimer() {
  const rem = getRemainingSeconds();
  updateTimerDisplay();
  if (rem > 0) { _timerExpiredAt = 0; return; }

  //  Expired. Note when, so the takeover is measured from the
  //  expiry rather than from whenever this device noticed.
  if (!_timerExpiredAt) {
    _timerExpiredAt = Date.now();
    toast("Time's up! " + (currentPick() ? currentPick().manager + ' auto-picks.' : ''), 'info');
  }
  if (Date.now() - _timerExpiredAt < _autopickDelayMs()) return;   // keep ticking

  /*  ── The clock must survive its own expiry ───────────────
      This used to read:

          clearInterval(timerInterval);
          state.timerRunning = false;
          _timerExpiredAt = 0;
          updateTimerBtnState();
          autoPickForCurrent();

      and autoPickForCurrent ends with:

          } else if (state.timerRunning) {
              state.pickTimerStartedAt = Date.now();
          }

      which could never be true, because the three lines above had
      just set it false. So every auto-pick stopped the draft dead:
      the clock showed 0:00 or a frozen 1:00, the next manager could
      not be put on the clock, and the commissioner had to press
      Start by hand to begin each round. Reported from the first live
      tournament draft as "needs to continuously run after each
      round" and "sometimes 1:00, sometimes 0:00 and drafts auto" —
      one bug, two faces.

      The clock now stays armed across the pick. autoPickForCurrent
      re-stamps pickTimerStartedAt for whoever is next, and the only
      thing that stops the interval is the draft actually ending, or
      the safety net below.                                        */
  const idxBefore = state.currentPickIndex;
  _timerExpiredAt = 0;
  autoPickForCurrent();

  /*  Safety net. If the auto-pick could not advance the draft — no
      eligible player, a bad roster state — leaving the clock armed
      would call it again on every tick, four times a second, which
      is the 20-second lock-up this app has already shipped once.
      Expiry with no progress stops the clock and says so.        */
  if (state.currentPickIndex === idxBefore) {
    clearInterval(timerInterval);
    state.timerRunning = false;
    state.pickTimerStartedAt = null;
    toast('Auto-pick could not complete. Commissioner: restart the clock.', 'error');
  } else if (isDraftComplete()) {
    clearInterval(timerInterval);
    state.timerRunning = false;
    state.pickTimerStartedAt = null;
  }
  updateTimerBtnState();
}

function updateTimerDisplay() {
  const rem = getRemainingSeconds();
  const fmt = formatTimer(rem);
  const homeTimer = document.getElementById('homeTimer');
  const dcbTimer = document.getElementById('dcbTimer');
  const mcbTimer = document.getElementById('mcbTimer');
  if (homeTimer) {
    homeTimer.textContent = fmt;
    homeTimer.classList.toggle('urgency', rem > 0 && rem <= 10);
  }
  if (dcbTimer) dcbTimer.textContent = fmt;
  if (mcbTimer) {
    mcbTimer.textContent = state.timerRunning ? fmt : '';
    mcbTimer.style.display = state.timerRunning ? '' : 'none';
  }
  try { updateMobileClockBar(); } catch (e) { }
  // Circular ring
  try { updateRingProgress(); } catch (e) { }
  // Right panel live timer
  const rpTimer = document.querySelector('#rpUpNext .rp-un-timer');
  if (rpTimer) rpTimer.textContent = fmt;
}

function updateRingProgress() {
  const ring = document.getElementById('heroRingProgress');
  if (!ring) return;
  const total = state.pickTimerSeconds || 90;
  const rem = getRemainingSeconds();
  const active = state.timerRunning || !!state.pickTimerStartedAt;
  const pct = active ? Math.max(0, Math.min(1, rem / total)) : 1;
  const circumference = 2 * Math.PI * 70; // r = 70
  ring.style.strokeDasharray = circumference;
  ring.style.strokeDashoffset = circumference * (1 - pct);
  ring.classList.toggle('urgency', state.timerRunning && rem > 0 && rem <= 10);
}

// ══════════════════════════════════════════════════════════
// ⭐ PLAYER QUEUE
//
//  A per-manager ranked shortlist. When the timer expires, autopick
//  takes the highest player in YOUR queue instead of whoever the
//  algorithm rates best. This is the single thing that makes a short
//  pick timer survivable on a phone, and it is what every mature
//  fantasy platform does.
//
//  Queues live in league state, not localStorage. That is deliberate:
//  when your timer runs out it may well be another manager's device
//  that executes the autopick, so your queue has to be readable by
//  their client. The tradeoff is that a queue is not a secret — it is
//  in the league document like everything else. For a friends league
//  that is acceptable; if it ever matters, it moves to a subcollection
//  with per-user rules.
// ══════════════════════════════════════════════════════════
function getQueue(manager) {
  if (!manager) return [];
  const all = state.queues || {};
  return (all[manager] || []).filter(function (pid) {
    // Drop anyone already drafted or no longer in the pool, so a stale
    // queue entry can never be auto-picked.
    return !state.drafted[pid] && (state.players || []).some(function (p) { return p.id === pid; });
  });
}

function myQueue() {
  const s = getSession();
  return getQueue(s ? s.name : null);
}

function setQueue(manager, ids) {
  if (!manager) return;
  state.queues = state.queues || {};
  state.queues[manager] = ids;
  saveState();
}

function toggleQueue(playerId) {
  const s = getSession();
  if (!s) return;
  const q = getQueue(s.name);
  const i = q.indexOf(playerId);
  const p = (state.players || []).find(function (x) { return x.id === playerId; });

  if (i === -1) {
    q.push(playerId);
    toast((p ? p.name : 'Player') + ' queued (#' + q.length + ')', 'success');
  } else {
    q.splice(i, 1);
    toast((p ? p.name : 'Player') + ' removed from queue', 'info');
  }
  setQueue(s.name, q);
  try { renderQueue(); } catch (e) { }
  try { renderDraftGrid(); } catch (e) { }
}

function moveInQueue(playerId, dir) {
  const s = getSession();
  if (!s) return;
  const q = getQueue(s.name);
  const i = q.indexOf(playerId);
  const j = i + dir;
  if (i === -1 || j < 0 || j >= q.length) return;
  const tmp = q[i]; q[i] = q[j]; q[j] = tmp;
  setQueue(s.name, q);
  renderQueue();
}

function clearQueue() {
  const s = getSession();
  if (!s) return;
  if (!getQueue(s.name).length) return;
  if (!confirm('Clear your whole queue?')) return;
  setQueue(s.name, []);
  renderQueue();
  try { renderDraftGrid(); } catch (e) { }
}

function isQueued(playerId) {
  const s = getSession();
  return s ? getQueue(s.name).indexOf(playerId) !== -1 : false;
}

function queuePosition(playerId) {
  const s = getSession();
  if (!s) return 0;
  return getQueue(s.name).indexOf(playerId) + 1;   // 0 when absent
}

// Remove a drafted player from EVERY queue, not just the drafter's.
// Otherwise seven other managers keep a dead name in their shortlist.
function pruneQueues(playerId) {
  if (!state.queues) return;
  let touched = false;
  Object.keys(state.queues).forEach(function (m) {
    const before = state.queues[m].length;
    state.queues[m] = state.queues[m].filter(function (pid) { return pid !== playerId; });
    if (state.queues[m].length !== before) touched = true;
  });
  return touched;
}

function renderQueue() {
  const host = document.getElementById('queueList');
  const countEl = document.getElementById('queueCount');
  if (!host) return;

  const s = getSession();
  const q = s ? getQueue(s.name) : [];
  if (countEl) countEl.textContent = q.length ? q.length : '';

  if (!q.length) {
    host.innerHTML = '<p class="queue-empty">Star players to build a shortlist. If your timer runs out, the top of your queue is picked instead of whoever the app thinks is best.</p>';
    return;
  }

  host.innerHTML = q.map(function (pid, i) {
    const p = (state.players || []).find(function (x) { return x.id === pid; });
    if (!p) return '';
    const eligible = playerIsEligible(p, s.name);
    return '<div class="q-row' + (eligible ? '' : ' q-row--locked') + '" data-pid="' + esc(p.id) + '">' +
      '<span class="q-rank">' + (i + 1) + '</span>' +
      '<div class="q-info">' +
        '<span class="q-name">' + esc(p.name) + '</span>' +
        '<span class="q-meta">' + esc(p.position) + ' · ' + esc(p.college) + '</span>' +
      '</div>' +
      '<div class="q-actions">' +
        '<button class="q-btn" data-qmove="-1" aria-label="Move up"' + (i === 0 ? ' disabled' : '') + '>&#9650;</button>' +
        '<button class="q-btn" data-qmove="1" aria-label="Move down"' + (i === q.length - 1 ? ' disabled' : '') + '>&#9660;</button>' +
        '<button class="q-btn q-btn--x" data-qremove="1" aria-label="Remove from queue">&times;</button>' +
      '</div>' +
      '</div>';
  }).join('');
}

function wireQueueStars() {
  const grid = document.getElementById('draftPlayerGrid');
  if (!grid || grid.dataset.qWired === '1') return;
  grid.dataset.qWired = '1';
  grid.addEventListener('click', function (e) {
    const btn = e.target.closest ? e.target.closest('[data-queue]') : null;
    if (!btn) return;
    e.stopPropagation();          // do not open the draft-confirm modal
    toggleQueue(btn.getAttribute('data-queue'));
  });
}

function wireQueue() {
  const panel = document.getElementById('queuePanel');
  if (!panel || panel.dataset.wired === '1') return;
  panel.dataset.wired = '1';

  panel.addEventListener('click', function (e) {
    const row = e.target.closest ? e.target.closest('.q-row') : null;
    if (!row) {
      if (e.target.id === 'queueClearBtn') clearQueue();
      return;
    }
    const pid = row.getAttribute('data-pid');
    if (e.target.hasAttribute('data-qmove')) {
      moveInQueue(pid, parseInt(e.target.getAttribute('data-qmove'), 10));
    } else if (e.target.hasAttribute('data-qremove')) {
      toggleQueue(pid);
    }
  });
}

function autoPickForCurrent() {
  const pick = currentPick();
  if (!pick) return;
  //  Also reachable from the commissioner's Autopick button, which
  //  works before the draft is started. The timer path only fires
  //  once the clock is running, so this never blocks a real autopick.
  if (!draftHasStarted()) { toast('Start the draft first.', 'error'); return; }
  let players = getSortedPlayers('', '').filter(p => !state.drafted[p.id]);
  if (players.length === 0) return;

  /*  ── Legality, and what to relax when nothing is legal ────
      This was:

          const legal = players.filter(...);
          if (legal.length) players = legal;

      with no else. When nothing was legal it fell straight through
      and took players[0] — so an autopick could break the Feast
      Week event cap that a human confirming the same player would
      have been refused for. Running your clock out was a loophole
      around the rule that makes a combined draft worth drafting.

      The bare fallback existed for a good reason: the draft must
      never hang. But it relaxed BOTH rules at once, when they are
      not equally negotiable. Position coverage is what stops a
      roster being unfillable, so it is the one worth protecting;
      the event cap is a competitive rule, and one extra player
      from a tournament is a far smaller wrong than a deadlock.

      So: legal first, then cap-only violations, then anything —
      and say so out loud rather than silently bending the rule.

      Simulated over 4,000 random 8-round Feast Week drafts, the
      legal set never emptied, so in practice this should never
      fire. It fires in a small custom league with few events.   */
  let players_relaxed = '';
  const legal = players.filter(p => playerIsEligible(p, pick.manager));
  if (legal.length) {
    players = legal;
  } else {
    //  Keep the roster fillable; let the event cap go.
    /*  `forced` is what separates the two refusals: a position
        failure lists the positions still needed, a cap failure
        returns an empty array. So !ok with no forced positions is
        uniquely a cap violation — no need to match the reason
        string, which would stop working the moment it is reworded. */
    const positionsOk = players.filter(function (p) {
      const r = checkRosterRule(p, pick.manager);
      return !r.ok && Array.isArray(r.forced) && r.forced.length === 0;
    });
    if (positionsOk.length) { players = positionsOk; players_relaxed = 'event cap'; }
    else { players_relaxed = 'all roster rules'; }
  }

  // ── Queue first ────────────────────────────────────────
  //  Walk this manager's shortlist in their order and take the first
  //  entry that is still available AND keeps their roster legal. Only
  //  fall through to best-available if the queue is empty or exhausted.
  let best = null;
  let fromQueue = false;
  const queued = getQueue(pick.manager);
  for (let i = 0; i < queued.length; i++) {
    const cand = players.find(function (p) { return p.id === queued[i]; });
    if (cand) { best = cand; fromQueue = true; break; }
  }
  if (!best) best = players[0];
  state.drafted[best.id] = { manager: pick.manager, round: pick.round, pick: pick.pick, pickNumber: pick.pickNumber, label: pick.label, ts: Date.now() };
  state.currentPickIndex++;
  pruneQueues(best.id);
  addActivity('Auto-pick: ' + esc(pick.manager) + ' was assigned ' + esc(best.name) +
    (fromQueue ? ' (from queue)' : '') +
    //  Never bend a roster rule quietly. If the league ends up with
    //  somebody over the event cap, the log says why.
    (players_relaxed ? ' \u2014 no legal player remained, ' + players_relaxed + ' relaxed' : ''));
  // from_queue is the number that matters: if autopicks are mostly NOT
  // from a queue, people are not using it and the timer is still the
  // problem the queue was meant to solve.
  track('pick_autodrafted', {
    round: pick.round, pick_number: pick.pickNumber,
    seed: best.seed, position: best.position,
    from_queue: fromQueue,
    //  If this is ever non-empty in the wild, a league shape exists
    //  that the cap arithmetic cannot satisfy.
    relaxed: players_relaxed || null,
  });
  if (isDraftComplete()) {
    clearInterval(timerInterval);
    state.timerRunning = false;
    state.pickTimerStartedAt = null;
  } else if (state.timerRunning) {
    state.pickTimerStartedAt = Date.now();
  }
  saveState();
  render();
  toast(pick.manager + ' auto-picked ' + best.name + (fromQueue ? ' from their queue' : ''), 'info');
}

// ── ACTIVITY FEED RENDER ──────────────────────────────────
function renderActivityFeed() {
  const el = document.getElementById('activityFeed');
  if (!el) return;
  const feed = state.activityFeed || [];
  if (feed.length === 0) {
    el.innerHTML = '<p class="feed-empty">No activity yet. The feed updates live as your draft unfolds.</p>';
    return;
  }
  function feedMeta(msg) {
    if (msg.includes('drafted') || msg.includes('Auto-pick')) return { icon: '🏀', cls: 'feed-draft' };
    if (msg.includes('advances') || msg.includes('champion')) return { icon: '🏆', cls: 'feed-bracket' };
    if (msg.includes('simulated')) return { icon: '📊', cls: 'feed-sim' };
    if (msg.includes('↩') || msg.includes('Undo')) return { icon: '↩', cls: 'feed-undo' };
    if (msg.includes('skipped')) return { icon: '⏭', cls: 'feed-skip' };
    if (msg.includes('reset') || msg.includes('Reset') || msg.includes('restarted')) return { icon: '↺', cls: 'feed-reset' };
    if (msg.includes('created') || msg.includes('renamed')) return { icon: '⚙️', cls: 'feed-sys' };
    return { icon: '•', cls: '' };
  }
  el.innerHTML = feed.slice(0, 20).map(item => {
    const meta = feedMeta(item.msg);
    return '<div class="feed-item ' + meta.cls + '">' +
      '<span class="feed-icon-badge">' + meta.icon + '</span>' +
      '<div class="feed-body"><span class="feed-msg">' + esc(item.msg) + '</span>' +
      '<span class="feed-time">' + timeAgo(item.ts) + '</span></div>' +
      '</div>';
  }).join('');
}

// ── RIGHT PANEL ───────────────────────────────────────────
function renderRightPanel() {
  renderRpUpNext();
  renderRpStandings();
  renderRpChat();
}

function renderRpUpNext() {
  const el = document.getElementById('rpUpNext');
  if (!el) return;
  const order = buildDraftOrder();
  const nextPick = order[state.currentPickIndex];
  if (!nextPick) {
    el.innerHTML = '<div class="rp-empty">' + (isDraftComplete() ? 'Draft complete! 🎉' : 'Draft not started') + '</div>';
    return;
  }
  const rem = state.timerRunning ? getRemainingSeconds() : state.pickTimerSeconds;
  el.innerHTML =
    '<div class="rp-up-next-card">' +
    makeAvatarHTML(nextPick.manager, 38) +
    '<div class="rp-un-info">' +
    '<div class="rp-un-pre">' + esc(nextPick.label) + '</div>' +
    '<div class="rp-un-name">' + esc(nextPick.manager) + '</div>' +
    '</div>' +
    '<div class="rp-un-timer">' + formatTimer(rem) + '</div>' +
    '</div>';
}

function renderRpStandings() {
  const el = document.getElementById('rpStandings');
  if (!el) return;
  if (!state.managers.length) {
    el.innerHTML = '<div class="rp-empty">No managers yet</div>';
    return;
  }
  const session = getSession();
  const me = session ? session.name : null;
  const ranked = state.managers.slice().sort((a, b) => managerFPTS(b) - managerFPTS(a));
  el.innerHTML = ranked.slice(0, 4).map((mgr, i) => {
    const fpts = managerFPTS(mgr);
    const isMe = mgr === me;
    return '<div class="rp-standing-row">' +
      '<span class="rp-sr-rank">' + (i + 1) + '</span>' +
      makeAvatarHTML(mgr, 26) +
      '<span class="rp-sr-name">' + esc(mgr.split(' ')[0]) + (isMe ? '<span class="rp-you-badge">You</span>' : '') + '</span>' +
      '<span class="rp-sr-score">' + fpts + '</span>' +
      '</div>';
  }).join('');
}

function renderRpChat() {
  const el = document.getElementById('rpChatMessages');
  if (!el) return;
  //  The side panel must respect the same hidden list, or a message
  //  someone reported goes on showing up three feet to the right.
  const rpHidden = getHiddenChatIds();
  const msgs = getChatMessages().filter(m => m && rpHidden.indexOf(m.id) === -1);
  if (!msgs.length) {
    el.innerHTML = '<div class="rp-empty">No messages yet. Say something!</div>';
    return;
  }
  el.innerHTML = msgs.slice(-4).map(m => {
    return '<div class="rp-chat-msg">' +
      makeAvatarHTML(m.sender, 28) +
      '<div class="rp-chat-body">' +
      '<div class="rp-chat-header"><span class="rp-chat-name">' + esc(m.sender) + '</span><span class="rp-chat-time">' + timeAgo(m.timestamp) + '</span></div>' +
      '<div class="rp-chat-text">' + esc(m.text) + '</div>' +
      '</div>' +
      '</div>';
  }).join('');
  el.scrollTop = el.scrollHeight;
}

function sendRpChatMessage() {
  const input = document.getElementById('rpChatInput');
  const text = (input ? input.value : '').trim();
  if (!text || !state.leagueId) return;
  const session = getSession();
  const msgs = getChatMessages();
  msgs.push({ id: Date.now().toString(), sender: session ? session.name : 'Anonymous', text, timestamp: Date.now() });
  saveChatMessages(msgs);
  if (input) input.value = '';
  renderRpChat();
  renderChat();
  updateChatBadge();
}

// ── TUTORIAL ──────────────────────────────────────────────
const TUT_STEPS = [
  //  checklist / scoreGrid / summary exist because these three
  //  steps used to be a title and one sentence inside a card with
  //  a 520px floor, which left a third of the screen empty navy.
  { type: 'welcome', title: 'Welcome, Commissioner', body: "Nine quick questions and your league is live. About a minute.", checklist: true },
  { type: 'name', title: 'League Name', body: 'What do you want to call your league?', input: [{ id: 'tut-league-name', label: 'League Name', placeholder: 'e.g. The Office League', default: 'My League', key: 'leagueName' }] },
  { type: 'tournament', title: 'Choose Tournament', body: "Which tournament is this league drafting for? This sets your player pool and bracket format." },
  { type: 'size', title: 'League Size', body: 'How many managers will join? Once the league is full, no one else can join with the code.', size: true },
  { type: 'rounds', title: 'Draft Rounds', body: 'How many rounds in the snake draft? Each round, every manager picks one player.', input: [{ id: 'tut-rounds', label: 'Number of Rounds', placeholder: '8', default: 8, type: 'number', key: 'rounds' }] },
  { type: 'timer', title: 'Pick Timer', body: 'How long does each manager have to make their selection before auto-pick kicks in?', input: [{ id: 'tut-timer-min', label: 'Minutes', placeholder: '1', default: 1, type: 'number', key: 'timerMin' }, { id: 'tut-timer-sec', label: 'Seconds', placeholder: '30', default: 30, type: 'number', key: 'timerSec' }] },
  { type: 'code', title: 'Your League Code', body: 'Share this code with your managers. They join from the home screen. No account needed..', code: true },
  { type: 'scoring', title: 'How Scoring Works', body: 'Your players earn points from their real box scores, multiplied by these weights.', scoreGrid: true },
  { type: 'ready', title: "You're All Set", body: 'Here is your league. Share the code, and start the draft once your managers are in.', summary: true }
];

/*  How many teams are in this event.

    The picker used to read:
      t.seededTeams ? t.seededTeams.length : t.teams ? t.teams.length : 8
    Every event in TOURNAMENTS carries `seededTeams: []` — seeds are
    filled in later, once they are announced — and an empty array is
    truthy, so the first branch always won and every card read
    "0 teams". The 8-team fallback was unreachable.

    Order matters: seeds first when they exist, then pods (which are
    the authority for group-stage events), then the flat team list.
    Returns 0 when nothing is known, and the caller omits the count
    rather than printing a number it cannot stand behind.          */
function tournamentTeamCount(t) {
  if (!t) return 0;
  if (t.seededTeams && t.seededTeams.length) return t.seededTeams.length;
  if (t.pods && t.pods.length) {
    const seen = {};
    t.pods.forEach(function (p) {
      (p.teams || []).forEach(function (name) { seen[name] = true; });
    });
    const n = Object.keys(seen).length;
    if (n) return n;
  }
  if (t.teams && t.teams.length) return t.teams.length;
  return 0;
}

let tutData = {};

function showTutorial() {
  tutStep = 0;
  tutData = {};
  document.getElementById('tutorialOverlay').style.display = 'flex';
  renderTutStep();
}

function hideTutorial() {
  document.getElementById('tutorialOverlay').style.display = 'none';
}

function tutNext() {
  // Collect data from current step
  const step = TUT_STEPS[tutStep];
  if (step.input) {
    step.input.forEach(inp => {
      const el = document.getElementById(inp.id);
      if (el) tutData[inp.key] = el.value;
    });
  }
  if (tutStep < TUT_STEPS.length - 1) {
    tutStep++;
    renderTutStep();
  } else {
    // Apply tutorial data
    applyTutData();
    hideTutorial();
    saveState();
    render();
    navigateTo('home');
    toast('League created! Time to draft.', 'success');
  }
}

function tutBack() {
  if (tutStep > 0) { tutStep--; renderTutStep(); }
}

function applyTutData() {
  if (tutData.leagueName) state.leagueName = tutData.leagueName.trim() || 'My League';
  if (tutData.maxManagers) state.maxManagers = parseInt(tutData.maxManagers) || 8;
  if (tutData.rounds) state.rounds = parseInt(tutData.rounds) || 8;
  if (tutData.timerMin !== undefined || tutData.timerSec !== undefined) {
    const m = isNaN(parseInt(tutData.timerMin)) ? 1 : parseInt(tutData.timerMin);
    const s = isNaN(parseInt(tutData.timerSec)) ? 30 : parseInt(tutData.timerSec);
    state.pickTimerSeconds = Math.max(10, m * 60 + s);
  }
  if (tutData.tournamentId) {
    const allT = [];
    Object.values(TOURNAMENTS).forEach(function (g) { g.forEach(function (t) { allT.push(t); }); });
    const chosen = allT.find(function (t) { return t.id === tutData.tournamentId; });
    if (chosen) {
      state.selectedTournament = chosen;
      generateBracketData(chosen);
      state.players = playersForTournament(chosen);
      addActivity('Tournament selected: ' + chosen.name);
    }
  }
}

function renderTutStep() {
  const step = TUT_STEPS[tutStep];
  const bodyEl = document.getElementById('tutBody');
  const fillEl = document.getElementById('tutBarFill');
  const backBtn = document.getElementById('tutBackBtn');
  const nextBtn = document.getElementById('tutNextBtn');
  const stepNumEl = document.getElementById('tutStepNum');
  const stepTotalEl = document.getElementById('tutStepTotal');
  if (!bodyEl) return;

  const total = TUT_STEPS.length;
  const pct = Math.round(((tutStep + 1) / total) * 100);
  if (fillEl) fillEl.style.width = pct + '%';
  if (stepNumEl) stepNumEl.textContent = tutStep + 1;
  if (stepTotalEl) stepTotalEl.textContent = total;

  let html = '<h2 class="tut-title">' + step.title + '</h2>';
  html += '<p class="tut-body-text">' + step.body + '</p>';

  //  What the next minute actually involves, so the first screen
  //  sets an expectation instead of standing empty.
  if (step.checklist) {
    const items = [
      ['Your league', 'Name, size and draft rules'],
      ['Your tournament', 'Sets the player pool and the bracket'],
      ['Your invite code', 'Share it and your managers join']
    ];
    html += '<div class="tut-list">' + items.map(function (it, i) {
      return '<div class="tut-list-row"><span class="tut-list-n">' + (i + 1) + '</span>' +
        '<span class="tut-list-t">' + it[0] + '<small>' + it[1] + '</small></span></div>';
    }).join('') + '</div>';
  }

  if (step.scoreGrid) {
    const w = [['PTS', '1×'], ['REB', '1.2×'], ['AST', '1.5×'], ['STL', '2×'], ['BLK', '2×']];
    html += '<div class="tut-score-grid">' + w.map(function (s) {
      return '<div class="tut-score-cell"><b>' + s[1] + '</b><span>' + s[0] + '</span></div>';
    }).join('') + '</div>';
    html += '<p class="tut-note">Defensive stats are weighted up because they are scarcer. You can change any of these in Settings before the draft.</p>';
  }

  //  The last step now reports back the choices just made, which
  //  is both a confirmation and the content the step was missing.
  if (step.summary) {
    const secs = (function () {
      const m = isNaN(parseInt(tutData.timerMin)) ? 1 : parseInt(tutData.timerMin);
      const s = isNaN(parseInt(tutData.timerSec)) ? 30 : parseInt(tutData.timerSec);
      const t = Math.max(10, m * 60 + s);
      return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
    })();
    let tName = '—';
    if (tutData.tournamentId) {
      Object.values(TOURNAMENTS).forEach(function (g) {
        g.forEach(function (t) { if (t.id === tutData.tournamentId) tName = t.name; });
      });
    }
    const rows = [
      ['League', (tutData.leagueName || 'My League').trim()],
      ['Tournament', tName],
      ['Managers', String(parseInt(tutData.maxManagers) || state.maxManagers || 8)],
      ['Draft rounds', String(parseInt(tutData.rounds) || 8)],
      ['Pick timer', secs],
      ['Join code', state.leagueCode || '--']
    ];
    html += '<div class="tut-list">' + rows.map(function (r) {
      return '<div class="tut-list-row"><span class="tut-list-n">✓</span>' +
        '<span class="tut-list-t">' + r[0] + '</span>' +
        '<span class="tut-list-v">' + esc(String(r[1])) + '</span></div>';
    }).join('') + '</div>';
  }

  if (step.input) {
    const isTimer = step.type === 'timer';
    html += '<div class="tut-inputs' + (isTimer ? ' tut-inputs--row' : '') + '">';
    step.input.forEach(function (inp) {
      const val = tutData[inp.key] !== undefined ? tutData[inp.key] : inp.default;
      html += '<div class="tut-input-group">' +
        '<label class="tut-label">' + inp.label + '</label>' +
        '<input class="tut-input" type="' + (inp.type || 'text') + '" id="' + inp.id + '" value="' + esc(String(val)) + '" placeholder="' + esc(inp.placeholder || '') + '" /></div>';
    });
    html += '</div>';
  }

  if (step.size) {
    const cur = parseInt(tutData.maxManagers) || state.maxManagers || 8;
    html += '<div class="tut-size-grid">';
    [4, 6, 8, 10, 12].forEach(function (n) {
      html += '<button class="tut-size-pill' + (cur === n ? ' tut-size-pill--active' : '') + '" data-size="' + n + '">' +
        '<span class="tut-size-num">' + n + '</span>' +
        '<span class="tut-size-label">players</span>' +
        '</button>';
    });
    html += '</div>';
  }

  if (step.type === 'tournament') {
    const available = [];
    Object.values(TOURNAMENTS).forEach(function (group) {
      group.forEach(function (t) { if (!t.comingSoon && t.canSelect !== false) available.push(t); });
    });
    const selId = tutData.tournamentId;
    html += '<div class="tut-tourn-list">';
    available.forEach(function (t) {
      const active = selId === t.id ? ' tut-tourn-card--active' : '';
      const n = tournamentTeamCount(t);
      //  Two of these events are both called "ESPN Events
      //  Invitational" — they are the Adventure and Magic brackets
      //  of the same tournament, and the picker showed the name
      //  twice with only the dates to tell them apart. The tag is
      //  shown ONLY for a duplicated name; on a unique name it is
      //  noise (Maui's subtitle starts "Southwest Maui
      //  Invitational", which says nothing the title did not).
      const dupe = available.filter(function (o) { return o.name === t.name; }).length > 1;
      const tag = dupe && t.subtitle ? String(t.subtitle).split('·')[0].trim() : '';
      html += '<button class="tut-tourn-card' + active + (t.featured ? ' tut-tourn-card--featured' : '') +
        '" data-tid="' + esc(t.id) + '">' +
        '<div class="ttc-name">' + esc(t.name) +
          (t.featured && t.featuredTag ? '<span class="ttc-star">' + esc(t.featuredTag) + '</span>' : '') +
          (tag ? '<span class="ttc-tag">' + esc(tag) + '</span>' : '') + '</div>' +
        '<div class="ttc-meta">' + esc(t.dates) + (n ? ' · ' + n + ' teams' : '') + '</div>' +
        (t.blurb ? '<div class="ttc-blurb">' + esc(t.blurb) + '</div>' : '') +
        '</button>';
    });
    html += '</div>';
  }

  if (step.code) {
    html += '<div class="tut-code-block">';
    html += '<div class="tut-code-display">' + (state.leagueCode || '--') + '</div>';
    html += '<button class="tut-copy-btn" id="tutCopyBtn">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' +
      ' Copy Code</button>';
    html += '</div>';
    html += '<p class="tut-code-hint">Managers join from the home screen using this code.</p>';
  }

  bodyEl.innerHTML = html;

  // Wire tournament cards
  bodyEl.querySelectorAll('.tut-tourn-card').forEach(function (card) {
    card.addEventListener('click', function () {
      tutData.tournamentId = card.dataset.tid;
      bodyEl.querySelectorAll('.tut-tourn-card').forEach(function (c) { c.classList.remove('tut-tourn-card--active'); });
      card.classList.add('tut-tourn-card--active');
    });
  });

  // Wire size pills
  bodyEl.querySelectorAll('.tut-size-pill').forEach(function (pill) {
    pill.addEventListener('click', function () {
      tutData.maxManagers = pill.dataset.size;
      bodyEl.querySelectorAll('.tut-size-pill').forEach(function (p) { p.classList.remove('tut-size-pill--active'); });
      pill.classList.add('tut-size-pill--active');
    });
  });

  // Wire copy button
  const copyBtn = document.getElementById('tutCopyBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      const code = state.leagueCode || '';
      if (navigator.clipboard) {
        navigator.clipboard.writeText(code).then(function () { copyBtn.textContent = 'Copied!'; setTimeout(function () { copyBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy Code'; }, 2000); });
      }
    });
  }

  //  display, not visibility: the footer is a flex row and a hidden
  //  Back still reserved its box, so step 1 showed a short Continue
  //  floating beside an empty gap.
  if (backBtn) backBtn.style.display = tutStep === 0 ? 'none' : '';
  if (nextBtn) nextBtn.textContent = tutStep === TUT_STEPS.length - 1 ? "Let's Go!" : 'Continue';
}

// ── HELPERS ───────────────────────────────────────────────
/* ══════════════════════════════════════════════════════════
   MY TEAM CARD
   Once the draft is complete the On the Clock hero has nothing left
   to say: it showed "Draft Complete" beside a stopped clock reading
   "-", plus commissioner buttons that no longer do anything, for the
   entire length of the tournament. This takes that slot instead.
══════════════════════════════════════════════════════════ */

// How many roster rows the card shows before collapsing to a count.
// Eight fits a desktop column; on a phone it would double the card's
// height and push the stat tiles off screen.
const MT_ROWS_DESKTOP = 8;
const MT_ROWS_MOBILE = 5;

// A player's live game, if one of their school's games is in progress.
function liveGameForSchool(school) {
  if (!school) return null;
  const norm = normalizeName(school);
  return liveGamesList().find(function (g) {
    if (g.state !== 'in') return false;
    const names = [g.home && g.home.school, g.away && g.away.school];
    return names.some(function (n) {
      return n && (n === school || normalizeName(n) === norm);
    });
  }) || null;
}

function renderMyTeamCard() {
  const card = document.getElementById('myTeamCard');
  const hero = document.querySelector('.home-hero-card');
  if (!card) return;

  const session = getSession();
  const me = session ? session.name : null;
  const show = isDraftComplete() && me && managerRoster(me).length > 0;

  // Only one of the two occupies the slot, never both and never neither.
  card.style.display = show ? '' : 'none';
  if (hero) hero.style.display = show ? 'none' : '';
  if (!show) return;

  const alive = getAliveTeamsInfo() || {};
  const isAlive = function (college) {
    return !!(alive[college] || alive[normalizeName(college)]);
  };

  const roster = managerRoster(me).map(function (p) {
    const game = liveGameForSchool(p.college);
    return {
      name: p.name,
      college: p.college,
      position: p.position,
      fpts: calcFPTS(p),
      alive: isAlive(p.college),
      game: game
    };
  });

  // Live first, then alive, then eliminated; points break ties inside
  // each band. Someone checking mid-game wants the guys on the floor.
  const band = function (r) { return r.game ? 0 : (r.alive ? 1 : 2); };
  roster.sort(function (a, b) { return band(a) - band(b) || b.fpts - a.fpts; });

  // Identity
  const nameEl = document.getElementById('mtName');
  if (nameEl) nameEl.textContent = me;

  const ranked = state.managers.slice().sort(function (a, b) { return managerFPTS(b) - managerFPTS(a); });
  const myRank = ranked.indexOf(me) + 1;
  const rankEl = document.getElementById('mtRank');
  if (rankEl) {
    rankEl.innerHTML = myRank > 0
      ? myRank + '<span class="mt-fig-ord">' + ordinalSuffix(myRank) + '</span>'
      : '-';
  }
  const fptsEl = document.getElementById('mtFpts');
  if (fptsEl) fptsEl.textContent = managerFPTS(me);

  // Live strip: only when something of yours is actually on the floor.
  const liveEl = document.getElementById('mtLive');
  const playing = roster.filter(function (r) { return r.game; });
  if (liveEl) {
    if (!playing.length) {
      liveEl.style.display = 'none';
      liveEl.innerHTML = '';
    } else {
      const g = playing[0].game;
      const clock = g.clock ? esc(g.clock) + ' · ' + ordinalHalf(g.period) : 'LIVE';
      const score = esc((g.away && g.away.school) || 'TBD') + ' ' + ((g.away && g.away.score) != null ? g.away.score : 0) +
        ' – ' + esc((g.home && g.home.school) || 'TBD') + ' ' + ((g.home && g.home.score) != null ? g.home.score : 0);
      liveEl.style.display = '';
      liveEl.innerHTML =
        '<span class="mt-live-dot" aria-hidden="true"></span>' +
        '<span class="mt-live-text">' + playing.length + ' playing now</span>' +
        '<span class="mt-live-game">' + score + ' · ' + clock + '</span>';
    }
  }

  // Roster rows
  const limit = window.innerWidth <= 768 ? MT_ROWS_MOBILE : MT_ROWS_DESKTOP;
  const shown = roster.slice(0, limit);
  const rosterEl = document.getElementById('mtRoster');
  if (rosterEl) {
    rosterEl.innerHTML = shown.map(function (r) {
      const status = r.game
        ? '<span class="mt-status mt-status--live">LIVE</span>'
        : (r.alive
          ? '<span class="mt-status mt-status--alive">ALIVE</span>'
          : '<span class="mt-status mt-status--out">OUT</span>');
      return '<div class="mt-row' + (r.alive ? '' : ' mt-row--out') + '">' +
        '<div class="mt-player">' +
        '<div class="mt-player-name">' + esc(r.name) + '</div>' +
        '<div class="mt-player-meta">' + esc(r.college || '') +
        (r.position ? ' · ' + esc(r.position) : '') + '</div>' +
        '</div>' +
        status +
        '<div class="mt-pts">' + r.fpts + '</div>' +
        '</div>';
    }).join('');
  }

  // Footer
  const aliveCount = roster.filter(function (r) { return r.alive; }).length;
  const hidden = roster.length - shown.length;
  const countEl = document.getElementById('mtFootCount');
  if (countEl) {
    countEl.textContent = (hidden > 0 ? hidden + ' more · ' : '') +
      aliveCount + ' of ' + roster.length + ' alive';
  }
}

function ordinalSuffix(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return s[(v - 20) % 10] || s[v] || s[0];
}

/* ══════════════════════════════════════════════════════════
   MOBILE NAV SHEET
   Nine destinations will not fit across the bottom of a phone at a
   readable size — the bar had ended up at 9px type with clipped
   labels. One trigger button opens the whole menu as a vertical
   sheet instead.

   The tradeoff, stated plainly: every navigation on mobile is now
   two taps instead of one, and the destinations are no longer
   visible at a glance. The trigger carries the current page name so
   people still know where they are.
══════════════════════════════════════════════════════════ */

const NAV_LABELS = {
  home: 'Home', players: 'Draft', teams: 'Teams', standings: 'Standings',
  bracket: 'Bracket', season: 'Season', chat: 'Chat', news: 'News',
  settings: 'Settings', profile: 'Profile'
};

let _navSheetOpen = false;

// ── Build the sheet from the sidebar ─────────────────────
//  Cloning rather than duplicating the markup means adding a page to
//  the sidebar adds it here too. The Season tab was a live reminder
//  of how easily two hand-written nav lists drift apart.
function buildNavSheet() {
  const host = document.getElementById('navSheetItems');
  if (!host) return;

  const src = document.querySelectorAll('.sidebar-nav .nav-btn[data-page]');
  host.innerHTML = '';

  src.forEach(function (btn) {
    const page = btn.dataset.page;
    const svg = btn.querySelector('svg');
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'ns-item';
    item.dataset.page = page;
    item.innerHTML =
      '<span class="ns-icon">' + (svg ? svg.outerHTML : '') + '</span>' +
      '<span class="ns-label">' + esc(NAV_LABELS[page] || page) + '</span>' +
      '<svg class="ns-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<polyline points="9 18 15 12 9 6" /></svg>';
    item.addEventListener('click', function () {
      closeNavSheet();
      navigateTo(page);
    });
    host.appendChild(item);
  });

  // Profile and Sign Out live in the sidebar footer, not the nav list,
  // but on mobile the sheet is the only way to reach them.
  const footer = document.createElement('div');
  footer.className = 'ns-footer';

  const prof = document.createElement('button');
  prof.type = 'button';
  prof.className = 'ns-item ns-item-sub';
  prof.innerHTML = '<span class="ns-label">View Profile</span>';
  prof.addEventListener('click', function () { closeNavSheet(); navigateTo('profile'); });

  const out = document.createElement('button');
  out.type = 'button';
  out.className = 'ns-item ns-item-sub ns-item-danger';
  out.innerHTML = '<span class="ns-label">Sign Out</span>';
  out.addEventListener('click', function () {
    closeNavSheet();
    const real = document.getElementById('navSignOutBtn');
    if (real) real.click();
  });

  const leagues = document.createElement('button');
  leagues.type = 'button';
  leagues.className = 'ns-item ns-item-sub';
  leagues.innerHTML = '<span class="ns-label">All Leagues</span>';
  leagues.addEventListener('click', function () {
    closeNavSheet();
    const real = document.getElementById('navBackLeaguesBtn');
    if (real) real.click();
  });

  footer.appendChild(prof);
  footer.appendChild(leagues);
  footer.appendChild(out);
  host.appendChild(footer);
}

function markNavSheetActive(page) {
  document.querySelectorAll('#navSheetItems .ns-item[data-page]').forEach(function (el) {
    el.classList.toggle('active', el.dataset.page === page);
  });
  const label = document.getElementById('mobileNavLabel');
  if (label) label.textContent = NAV_LABELS[page] || page;
}

function openNavSheet() {
  const sheet = document.getElementById('navSheet');
  const back = document.getElementById('navSheetBackdrop');
  const btn = document.getElementById('mobileNavBtn');
  if (!sheet || !back || !btn) return;

  sheet.hidden = false;
  back.hidden = false;
  // Next frame so the transition has a start state to animate from.
  requestAnimationFrame(function () {
    sheet.classList.add('open');
    back.classList.add('open');
  });
  btn.setAttribute('aria-expanded', 'true');
  btn.classList.add('open');
  document.body.classList.add('nav-sheet-open');
  _navSheetOpen = true;
}

function closeNavSheet() {
  const sheet = document.getElementById('navSheet');
  const back = document.getElementById('navSheetBackdrop');
  const btn = document.getElementById('mobileNavBtn');
  if (!sheet || !back || !btn) return;

  sheet.classList.remove('open');
  back.classList.remove('open');
  btn.setAttribute('aria-expanded', 'false');
  btn.classList.remove('open');
  document.body.classList.remove('nav-sheet-open');
  _navSheetOpen = false;

  // Wait out the slide before hiding, or it snaps shut.
  setTimeout(function () {
    if (!_navSheetOpen) { sheet.hidden = true; back.hidden = true; }
  }, 300);
}

function wireNavSheet() {
  buildNavSheet();

  const btn = document.getElementById('mobileNavBtn');
  const back = document.getElementById('navSheetBackdrop');
  if (btn) btn.addEventListener('click', function () {
    if (_navSheetOpen) closeNavSheet(); else openNavSheet();
  });
  if (back) back.addEventListener('click', closeNavSheet);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && _navSheetOpen) { closeNavSheet(); if (btn) btn.focus(); }
  });

  // Rotating to landscape can cross the breakpoint and leave a sheet
  // open over a sidebar that is visible again.
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768 && _navSheetOpen) closeNavSheet();
  });

  const active = document.querySelector('.sidebar-nav .nav-btn.active');
  markNavSheetActive(active ? active.dataset.page : 'home');
}

/* ══════════════════════════════════════════════════════════
   SEASON HISTORY
   A league keeps one code and one roster of managers all season,
   re-drafting for each tournament. Everything below turns that
   sequence of one-off drafts into a season-long record.

   Season champion = most tournament titles, cumulative fantasy
   points as the tiebreak.
══════════════════════════════════════════════════════════ */

// ── Which school actually won the tournament ─────────────
//  Best effort only. Returns a school name when the bracket has a
//  single region whose final round produced exactly one winner; null
//  for multi-region formats (NCAA) or an unfinished bracket. Never
//  throws, because it runs inside the archive path.
function tournamentWinningSchool() {
  try {
    const bs = getBracketState();
    if (!bs || !bs.regions) return null;
    const names = Object.keys(bs.regions);
    if (names.length !== 1) return null;          // multi-region: no single final here
    const rounds = bs.regions[names[0]] || [];
    const last = rounds[rounds.length - 1];
    if (!last || last.length !== 1) return null;
    return last[0] || null;
  } catch (e) { return null; }
}

// ── Freeze the current tournament into the season record ──
//  Called when a tournament is closed out, or when the commissioner
//  switches away from one that had picks. Keyed by tournament id, so
//  re-archiving the same event replaces its entry rather than
//  creating a duplicate — that makes it safe to call more than once.
//
//  Rosters are stored by value, not by player id. Player ids are
//  stable but data/players.js gets regenerated between events, and a
//  season record that silently loses a player when the file changes
//  is worse than no record at all.
function archiveTournamentResult(tournament) {
  const t = tournament || state.selectedTournament;
  if (!t || !t.id) return null;

  const managers = (state.managers || []).filter(Boolean);
  if (!managers.length) return null;

  const picks = Object.keys(state.drafted || {}).length;
  if (!picks) return null;                        // nothing happened; nothing to record

  const results = managers.map(function (m) {
    return {
      manager: m,
      fpts: managerFPTS(m),
      cats: {
        pts: calcManagerCat(m, 'points'),
        reb: calcManagerCat(m, 'rebounds'),
        ast: calcManagerCat(m, 'assists'),
        stl: calcManagerCat(m, 'steals'),
        blk: calcManagerCat(m, 'blocks')
      },
      roster: managerRoster(m).map(function (p) {
        return {
          id: p.id, name: p.name, college: p.college,
          position: p.position, fpts: calcFPTS(p)
        };
      })
    };
  }).sort(function (a, b) { return b.fpts - a.fpts; });

  results.forEach(function (r, i) { r.rank = i + 1; });

  const record = {
    tournamentId: t.id,
    tournamentName: t.name || t.id,
    dates: t.dates || '',
    location: t.location || '',
    completedAt: Date.now(),
    champion: results[0] ? results[0].manager : null,
    championFpts: results[0] ? results[0].fpts : 0,
    winningSchool: tournamentWinningSchool(),
    picksMade: picks,
    results: results
  };

  if (!state.seasonHistory || typeof state.seasonHistory !== 'object' ||
      Array.isArray(state.seasonHistory)) {
    state.seasonHistory = {};                     // repair old/corrupt shapes
  }
  state.seasonHistory[t.id] = record;

  addActivity(record.champion
    ? esc(record.champion) + ' wins ' + esc(record.tournamentName) + ' (' + record.championFpts + ' FPTS)'
    : esc(record.tournamentName) + ' closed out');

  try {
    track('tournament_completed', {
      tournament: t.id,
      managers: managers.length,
      picks: picks
    });
  } catch (e) { }

  return record;
}

// ── Completed tournaments, newest first ──────────────────
function seasonRecords() {
  const h = state.seasonHistory;
  if (!h || typeof h !== 'object' || Array.isArray(h)) return [];
  return Object.keys(h)
    .map(function (k) { return h[k]; })
    .filter(function (r) { return r && r.tournamentId; })
    .sort(function (a, b) { return (b.completedAt || 0) - (a.completedAt || 0); });
}

// ── Season standings ─────────────────────────────────────
//  Titles first, cumulative points as the tiebreak.
//
//  Built from everyone who appears in ANY archived tournament, unioned
//  with the current roster. A manager who played the November events
//  and then left the league still keeps their titles; someone who
//  joined in December shows up with zero rather than being absent.
function seasonStandings() {
  const recs = seasonRecords();
  const agg = {};

  function slot(name) {
    if (!agg[name]) {
      agg[name] = {
        manager: name, titles: 0, podiums: 0, events: 0,
        fpts: 0, best: null, finishes: []
      };
    }
    return agg[name];
  }

  (state.managers || []).filter(Boolean).forEach(slot);

  recs.forEach(function (r) {
    (r.results || []).forEach(function (row) {
      const a = slot(row.manager);
      a.events += 1;
      a.fpts += row.fpts || 0;
      a.finishes.push(row.rank);
      if (row.rank === 1) a.titles += 1;
      if (row.rank <= 3) a.podiums += 1;
      if (a.best === null || row.rank < a.best) a.best = row.rank;
    });
  });

  return Object.keys(agg).map(function (k) {
    const a = agg[k];
    a.fpts = Math.round(a.fpts * 10) / 10;
    a.avgFinish = a.finishes.length
      ? Math.round((a.finishes.reduce(function (s, n) { return s + n; }, 0) / a.finishes.length) * 10) / 10
      : null;
    return a;
  }).sort(function (a, b) {
    if (b.titles !== a.titles) return b.titles - a.titles;
    return b.fpts - a.fpts;
  });
}

// ── Commissioner: close out the current tournament ───────
//  The explicit path. Switching tournaments archives automatically,
//  but a league that plays one event and stops would otherwise never
//  record it.
function closeOutTournament() {
  if (!isCommissioner()) { toast('Only the commissioner can close out a tournament.', 'error'); return; }
  const t = state.selectedTournament;
  if (!t) { toast('No tournament selected.', 'error'); return; }
  if (!Object.keys(state.drafted || {}).length) { toast('No picks have been made yet.', 'error'); return; }

  const already = state.seasonHistory && state.seasonHistory[t.id];
  const ok = confirm(
    (already ? 'Re-record ' : 'Close out ') + t.name + '?\n\n' +
    'Final standings and every roster are saved to Season History' +
    (already ? ', replacing the result already on file.' : '.') + '\n\n' +
    'The draft stays exactly as it is. Nothing is deleted.'
  );
  if (!ok) return;

  const rec = archiveTournamentResult(t);
  if (!rec) { toast('Nothing to record yet.', 'error'); return; }

  saveState();
  render();
  toast(rec.champion
    ? rec.champion + ' wins ' + rec.tournamentName + '.'
    : rec.tournamentName + ' recorded.', 'success');
  navigateTo('season');
}

// ── Season page ──────────────────────────────────────────
function renderSeason() {
  const wrap = document.getElementById('seasonPage');
  if (!wrap) return;

  const standingsEl = wrap.querySelector('#seasonStandingsList');
  const caseEl = wrap.querySelector('#seasonTrophyCase');
  const metaEl = wrap.querySelector('#seasonMeta');
  const recs = seasonRecords();
  const session = getSession();
  const me = session ? session.name : null;

  if (metaEl) {
    metaEl.textContent = recs.length
      ? recs.length + ' tournament' + (recs.length === 1 ? '' : 's') + ' completed'
      : 'No tournaments completed yet';
  }

  // ── Hide furniture that has nothing to describe ─────────
  //  Column headers above an empty table, and a "Trophy Case"
  //  heading over blank space, both read as something failing to
  //  load. An empty page should look deliberate.
  const empty = !recs.length;
  const hdr = wrap.querySelector('.season-standings-header');
  if (hdr) hdr.style.display = empty ? 'none' : '';
  const caseTitle = wrap.querySelector('.season-section-title');
  if (caseTitle) caseTitle.style.display = empty ? 'none' : '';
  const table = wrap.querySelector('.season-table');
  if (table) table.classList.toggle('is-empty', empty);

  // ── Season standings ───────────────────────────────────
  if (standingsEl) {
    if (!recs.length) {
      standingsEl.innerHTML =
        '<div class="season-empty">' +
        '<div class="season-empty-icon">&#127942;</div>' +
        '<h4>Your season starts with the first tournament</h4>' +
        '<p>Finish a draft, then have the commissioner close out the tournament. ' +
        'The champion and every roster get saved here for the rest of the season.</p>' +
        '</div>';
    } else {
      const rows = seasonStandings();
      const medal = ['rank-gold', 'rank-silver', 'rank-bronze'];
      standingsEl.innerHTML = rows.map(function (r, i) {
        const badge = i < 3
          ? '<span class="rank-medal ' + medal[i] + '">' + (i + 1) + '</span>'
          : '<span class="rank-num">' + (i + 1) + '</span>';
        const trophies = r.titles > 0
          ? '<span class="season-trophies" title="' + r.titles + ' title' + (r.titles === 1 ? '' : 's') + '">' +
            new Array(Math.min(r.titles, 5) + 1).join('&#127942;') +
            (r.titles > 5 ? ' x' + r.titles : '') + '</span>'
          : '<span class="season-trophies season-trophies-none">-</span>';
        return '<div class="season-row' + (r.manager === me ? ' current-user' : '') + '">' +
          '<span class="sr-rank">' + badge + '</span>' +
          '<span class="sr-name">' + esc(r.manager) + '</span>' +
          '<span class="ss-trophies ss-hide-sm">' + trophies + '</span>' +
          '<span class="ss-num">' + r.titles + '</span>' +
          '<span class="ss-num ss-hide-sm">' + r.podiums + '</span>' +
          '<span class="ss-num">' + r.events + '</span>' +
          '<span class="ss-num ss-pts">' + r.fpts + '</span>' +
          '<span class="ss-num ss-hide-sm">' + (r.avgFinish === null ? '-' : r.avgFinish) + '</span>' +
          '</div>';
      }).join('');
    }
  }

  // ── Trophy case ────────────────────────────────────────
  if (caseEl) {
    caseEl.innerHTML = recs.map(function (r) {
      const podium = (r.results || []).slice(0, 3).map(function (row, i) {
        return '<div class="tc-podium-row tc-p' + (i + 1) + '">' +
          '<span class="tc-pos">' + (i + 1) + '</span>' +
          '<span class="tc-mgr">' + esc(row.manager) + '</span>' +
          '<span class="tc-fpts">' + row.fpts + '</span>' +
          '</div>';
      }).join('');

      const full = (r.results || []).map(function (row) {
        const roster = (row.roster || []).map(function (p) {
          return '<li><span class="tc-pl-name">' + esc(p.name) + '</span>' +
            '<span class="tc-pl-team">' + esc(p.college || '') + '</span>' +
            '<span class="tc-pl-fpts">' + p.fpts + '</span></li>';
        }).join('');
        return '<div class="tc-full-row">' +
          '<div class="tc-full-head"><span class="tc-full-rank">' + row.rank + '</span>' +
          '<span class="tc-full-mgr">' + esc(row.manager) + '</span>' +
          '<span class="tc-full-fpts">' + row.fpts + ' FPTS</span></div>' +
          (roster ? '<ul class="tc-roster">' + roster + '</ul>' : '') +
          '</div>';
      }).join('');

      return '<article class="trophy-card" data-tid="' + esc(r.tournamentId) + '">' +
        '<header class="tc-head">' +
        '<div class="tc-title"><h4>' + esc(r.tournamentName) + '</h4>' +
        '<span class="tc-dates">' + esc(r.dates || '') + '</span></div>' +
        (r.winningSchool ? '<span class="tc-school" title="Tournament winner">' + esc(r.winningSchool) + '</span>' : '') +
        '</header>' +
        '<div class="tc-champ">' +
        '<span class="tc-champ-icon">&#127942;</span>' +
        '<div><span class="tc-champ-label">Champion</span>' +
        '<span class="tc-champ-name">' + esc(r.champion || '--') + '</span></div>' +
        '<span class="tc-champ-fpts">' + r.championFpts + '<small>FPTS</small></span>' +
        '</div>' +
        '<div class="tc-podium">' + podium + '</div>' +
        '<button class="tc-toggle" type="button">Full results &amp; rosters</button>' +
        '<div class="tc-full" hidden>' + full + '</div>' +
        '</article>';
    }).join('');

    caseEl.querySelectorAll('.tc-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const panel = btn.parentElement.querySelector('.tc-full');
        if (!panel) return;
        const open = !panel.hidden;
        panel.hidden = open;
        btn.textContent = open ? 'Full results & rosters' : 'Hide results';
        btn.classList.toggle('open', !open);
      });
    });
  }

  // ── Close-out button, commissioner only ────────────────
  const closeBtn = wrap.querySelector('#closeOutBtn');
  if (closeBtn) {
    const t = state.selectedTournament;
    const picks = Object.keys(state.drafted || {}).length;
    const show = isCommissioner() && t && picks > 0;
    closeBtn.style.display = show ? '' : 'none';
    if (show) {
      const done = state.seasonHistory && state.seasonHistory[t.id];
      closeBtn.textContent = done ? 'Re-record ' + t.name : 'Close out ' + t.name;
    }
  }
}

function esc(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ── SCHEDULED DRAFT ───────────────────────────────────────
function formatScheduledTime(ms) {
  const d = new Date(ms);
  return d.toLocaleString(undefined, {
    weekday: 'short', month: 'short', day: 'numeric',
    hour: 'numeric', minute: '2-digit'
  });
}

function countdownText(ms) {
  let diff = ms - Date.now();
  if (diff <= 0) return 'Starting now';
  const d = Math.floor(diff / 86400000); diff -= d * 86400000;
  const h = Math.floor(diff / 3600000); diff -= h * 3600000;
  const m = Math.floor(diff / 60000); diff -= m * 60000;
  const s = Math.floor(diff / 1000);
  if (d > 0) return d + 'd ' + h + 'h ' + m + 'm';
  if (h > 0) return h + 'h ' + m + 'm ' + s + 's';
  if (m > 0) return m + 'm ' + s + 's';
  return s + 's';
}

function renderDraftSchedule() {
  const cur = document.getElementById('sdCurrent');
  const timeEl = document.getElementById('sdCurrentTime');
  const cdEl = document.getElementById('sdCountdown');
  const saveBtn = document.getElementById('sdSaveBtn');
  if (!cur) return;

  const at = state.draftScheduledAt;
  if (at) {
    cur.style.display = 'flex';
    if (timeEl) timeEl.textContent = formatScheduledTime(at);
    if (cdEl) cdEl.textContent = countdownText(at);
    if (saveBtn) saveBtn.textContent = 'Update Schedule';

    // Prefill the inputs with the current schedule (only when untouched)
    const dIn = document.getElementById('sdDateInput');
    const tIn = document.getElementById('sdTimeInput');
    const d = new Date(at);
    const pad = function (n) { return String(n).padStart(2, '0'); };
    if (dIn && !dIn.value) dIn.value = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    if (tIn && !tIn.value) tIn.value = pad(d.getHours()) + ':' + pad(d.getMinutes());
  } else {
    cur.style.display = 'none';
    if (saveBtn) saveBtn.textContent = 'Schedule Draft';
  }

  // Home banner countdown
  const banner = document.getElementById('draftCountdownBanner');
  if (banner) {
    if (at && !state.timerRunning && !isDraftComplete()) {
      banner.style.display = 'flex';
      const bt = document.getElementById('dcbTime');
      const bc = document.getElementById('dcbCountdown');
      if (bt) bt.textContent = formatScheduledTime(at);
      if (bc) bc.textContent = countdownText(at);
      banner.classList.toggle('dcb-live', Date.now() >= at);
    } else {
      banner.style.display = 'none';
    }
  }
}

function saveDraftSchedule() {
  track('draft_scheduled', { managers: (state.managers || []).length });
  const dateEl = document.getElementById('sdDateInput');
  const timeEl = document.getElementById('sdTimeInput');
  if (!dateEl || !timeEl) return;
  if (!dateEl.value || !timeEl.value) {
    toast('Pick both a date and a time.', 'error');
    return;
  }
  const ms = new Date(dateEl.value + 'T' + timeEl.value).getTime();
  if (isNaN(ms)) { toast('That date/time looks invalid.', 'error'); return; }
  if (ms <= Date.now()) { toast('Pick a time in the future.', 'error'); return; }

  state.draftScheduledAt = ms;
  saveState();
  renderDraftSchedule();
  addActivity('Draft scheduled for ' + formatScheduledTime(ms));
  toast('Draft scheduled for ' + formatScheduledTime(ms), 'success');
}

function clearDraftSchedule() {
  state.draftScheduledAt = null;
  saveState();
  renderDraftSchedule();
  toast('Draft schedule cleared.', 'info');
}

// Tick the countdowns once per second
let _scheduleTick = null;
function startScheduleTicker() {
  if (_scheduleTick) return;
  _scheduleTick = setInterval(function () {
    if (state.draftScheduledAt) renderDraftSchedule();
  }, 1000);
}

// ── NEWS ──────────────────────────────────────────────────
const NEWS_API = 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/news?limit=50';

function relativeTime(dateStr) {
  if (!dateStr) return '';
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'Just now';
  if (m < 60) return m + 'm ago';
  const h = Math.floor(m / 60);
  if (h < 24) return h + 'h ago';
  const d = Math.floor(h / 24);
  return d + 'd ago';
}

function getActiveTeamNames() {
  const t = state.selectedTournament;
  if (!t || !t.teams || t.teams.length === 0) return null;
  return t.teams.map(function (name) { return name.toLowerCase(); });
}

//  ── School aliases ───────────────────────────────────────────
//  ESPN does not always call a school what this app calls it, and a
//  plain name search therefore misses the article entirely. "Ole Miss"
//  is tagged "Mississippi Rebels"; UCF is "Central Florida". Each alias
//  maps an ESPN-side name to our canonical pool name.
//
//  I first assumed "Mississippi" overlapping "Mississippi State" was
//  handled for free by longest-first matching. It was not, and a unit
//  test caught it: longest-first can only protect names the index
//  KNOWS, and Mississippi State is absent from SCHOOL_COLORS, so in a
//  Maui league "Mississippi State Bulldogs" was credited to Ole Miss.
//  The index is therefore built from EVERY event's team list plus the
//  shadow names below, not just the selected event's.
const NEWS_SCHOOL_ALIASES = {
  'mississippi': 'Ole Miss',
  'central florida': 'UCF',
  'appalachian state': 'App State',
  'virginia commonwealth': 'VCU',
  'brigham young': 'BYU'
};

//  Schools that exist in the index ONLY to absorb a collision. None of
//  them is draftable here; each one is a longer name that would
//  otherwise be swallowed by a shorter school we do carry. Dropping any
//  line reintroduces a false positive, so each says what it protects.
const NEWS_SHADOW_SCHOOLS = [
  'Washington State',     // vs Washington
  'George Washington',    // vs Washington
  'Miami (OH)',           // vs Miami
  'Georgia Tech',         // vs Georgia
  'Georgia State',        // vs Georgia
  'Georgia Southern',     // vs Georgia
  'Kansas State',         // vs Kansas
  'Oklahoma State',       // vs Oklahoma
  'Arkansas State',       // vs Arkansas
  'Indiana State',        // vs Indiana
  'Illinois State',       // vs Illinois
  'Oregon State',         // vs Oregon
  'Virginia Tech',        // vs Virginia
  'Texas State',          // vs Texas
  'Texas Tech',           // vs Texas
  'Ohio State'            // vs Ohio
  //  'Boston University' and 'Cincinnati Bearcats' were here and are
  //  gone: neither protected anything ("Boston" alone is not a school
  //  this app carries), and the Cincinnati entry made the matcher
  //  report the same school twice.
];

//  Every name the matcher will look for, longest first.
//
//  Built from the colour table, the aliases, the shadow list, AND the
//  team list of EVERY tournament — not just the selected one. Several
//  pool schools (Ole Miss, Providence, Mississippi State, App State,
//  St. Bonaventure, Wright State, Boston College, UCF) are not keys in
//  SCHOOL_COLORS, so without the union they could neither be matched
//  nor absorb a collision. Knowing MORE school names only ever makes
//  this more precise: the result is intersected with the selected
//  event's teams afterwards.
var _newsNameIndex = null;
function newsSchoolNames() {
  if (_newsNameIndex) return _newsNameIndex;

  const map = {};   // lowercase search term -> canonical school name
  const add = function (n) { if (n) map[String(n).toLowerCase()] = n; };

  Object.keys(SCHOOL_COLORS).forEach(add);
  NEWS_SHADOW_SCHOOLS.forEach(add);
  ['inSeason', 'conference', 'postseason'].forEach(function (grp) {
    (TOURNAMENTS[grp] || []).forEach(function (ev) {
      (ev.teams || []).forEach(add);
      (ev.pods || []).forEach(function (p) { (p.teams || []).forEach(add); });
    });
  });
  //  Aliases last so they win the key if a term collides.
  Object.keys(NEWS_SCHOOL_ALIASES).forEach(function (a) { map[a] = NEWS_SCHOOL_ALIASES[a]; });

  _newsNameIndex = Object.keys(map)
    .sort(function (a, b) { return b.length - a.length; })
    .map(function (term) { return { term: term, school: map[term] }; });
  return _newsNameIndex;
}

//  Which schools does this article actually name?
//
//  This replaced a naive `haystack.includes(teamName)`, which was wrong
//  in both directions at once. Too loose: a Maui league matched any
//  article about ARIZONA STATE or COLORADO STATE, because "Arizona" and
//  "Colorado" are substrings of them — and both collisions are live in
//  the current Maui field. There are ten such prefix pairs in the
//  school table (Michigan/Michigan State, Iowa/Iowa State,
//  Texas/Texas A&M and so on).
//
//  Longest match wins and claimed spans are blanked out, so
//  "Arizona State Sun Devils" resolves to Arizona State and Arizona is
//  never credited for it. Word boundaries on both sides stop "Utah"
//  matching inside a longer word.
const _NEWS_WORD_CH = /[a-z0-9&'.]/;
function articleSchools(article) {
  const parts = [article.headline || '', article.description || ''];
  (article.categories || []).forEach(function (c) {
    if (c && c.description) parts.push(c.description);
  });
  //  Pipes between parts so a school name cannot straddle two fields.
  let hay = ' ' + parts.join(' | ').toLowerCase() + ' ';
  const found = [];

  newsSchoolNames().forEach(function (entry) {
    const n = entry.term;
    let at = hay.indexOf(n);
    let hit = false;
    while (at !== -1) {
      const before = hay.charAt(at - 1);
      const after = hay.charAt(at + n.length);
      if (!_NEWS_WORD_CH.test(before) && !_NEWS_WORD_CH.test(after)) {
        hit = true;
        //  Blank the span so a shorter, overlapping name cannot claim it.
        hay = hay.slice(0, at) + new Array(n.length + 1).join('\u0001') + hay.slice(at + n.length);
      }
      at = hay.indexOf(n, at + 1);
    }
    if (hit && found.indexOf(entry.school) === -1) found.push(entry.school);
  });

  return found;
}

function articleMatchesTournament(article, teamNames) {
  if (!teamNames) return true;
  const schools = articleSchools(article).map(function (s) { return s.toLowerCase(); });
  return schools.some(function (s) { return teamNames.indexOf(s) !== -1; });
}

function articleTeamTag(article) {
  // Pick the first "team" category if available, else first category, else "CBB"
  var cats = article.categories || [];
  var teamCat = cats.find(function (c) { return c.type === 'team'; });
  if (teamCat && teamCat.shortName) return teamCat.shortName;
  if (teamCat && teamCat.description) return teamCat.description.split(' ').slice(-1)[0]; // last word = school name
  var leagueCat = cats.find(function (c) { return c.type === 'league'; });
  if (leagueCat && leagueCat.shortName) return leagueCat.shortName;
  return 'CBB';
}

/*  ── Pick the image, and report its shape ──────────────────
    ESPN's images[] is NOT a list of equivalent crops. Measured
    against the live feed on 13 Nov 2026, the `header` image is
    usually a SQUARE portrait — 600x600, filenames ending `_1-1` —
    sometimes 3:2, and an article may also carry a 16:9 `Media`
    still further down the array.

    Taking images[0] and cover-cropping it into a 16:9 frame throws
    away 44% of a square photo's height and lands dead centre on
    somebody's nose. That is the "too zoomed in" everyone saw, and
    on the Senate article the proper 16:9 image was sitting right
    there at images[1] while images[0] was a Ted Cruz headshot.

    So: prefer the widest image available, and hand its real
    dimensions back so the FRAME can be sized to the picture
    instead of the picture cropped to the frame.               */
function newsImagePick(article) {
  const imgs = (article && article.images) || [];
  let best = null;
  for (let i = 0; i < imgs.length; i++) {
    const im = imgs[i];
    const u = im && (im.url || im.href);
    if (!u || !/^https?:\/\//i.test(u)) continue;
    const w = Number(im.width) || 0, h = Number(im.height) || 0;
    const ratio = (w && h) ? w / h : 0;
    //  Widest wins. An unmeasured image is a last resort, because
    //  with no dimensions the frame cannot be fitted to it.
    if (!best || ratio > best.ratio) best = { url: u, w: w, h: h, ratio: ratio };
  }
  return best;
}

//  Kept for callers that only want the URL.
function newsImageUrl(article) {
  const pick = newsImagePick(article);
  return pick ? pick.url : '';
}

/*  The aspect ratio to render a given source at.

    Clamped between 16:9 and 4:3. A true 16:9 photo renders at 16:9
    and is not cropped at all. A 600x600 headshot renders at 4:3,
    which trims a little off the top and bottom instead of gutting
    it — and 4:3 is as tall as the hero can get before it pushes the
    headline off a phone screen.                                 */
function newsFrameRatio(pick) {
  const WIDEST = 16 / 9, TALLEST = 4 / 3;
  if (!pick || !pick.ratio) return WIDEST;
  return Math.max(TALLEST, Math.min(WIDEST, pick.ratio));
}

function wireNewsImages(feed) {
  if (!feed) return;
  feed.querySelectorAll('img.news-featured-img, img.news-card-img').forEach(function (img) {
    img.addEventListener('error', function () {
      var wrap = img.closest('.news-featured-img-wrap');
      if (wrap) { wrap.remove(); return; }
      img.classList.add('news-card-img--placeholder');
      img.removeAttribute('src');
    }, { once: true });
  });
}

function renderFeaturedCard(article) {
  const title = esc(article.headline || 'Untitled');
  const desc = article.description || '';
  const body = esc(desc.slice(0, 220)) + (desc.length > 220 ? '…' : '');
  const tag = esc(articleTeamTag(article));
  const time = relativeTime(article.lastModified || article.published);
  const url = (article.links && article.links.web && article.links.web.href) || '#';

  /*  Hotlinked from a.espncdn.com, by decision. Worth knowing what
      that buys and costs: ESPN serves the bytes on every page load,
      the photos are generally AP or Getty licensed to them, and they
      can hotlink-protect whenever they like. wireNewsImages() turns
      that last one into a graceful fallback rather than a broken
      hero image.                                                   */
  const pick = newsImagePick(article);
  const img = pick ? pick.url : '';
  //  The frame is sized to the photo, so a square headshot is not
  //  cropped into a 16:9 letterbox of someone's nose.
  const ratio = newsFrameRatio(pick);
  const imgHtml = img
    ? '<div class="news-featured-img-wrap" style="aspect-ratio:' + ratio.toFixed(4) + '">' +
        '<img class="news-featured-img" src="' + esc(img) + '" alt="" loading="lazy" ' +
        'referrerpolicy="no-referrer" decoding="async" />' +
      '</div>'
    : '';

  return '<a class="news-featured' + (img ? '' : ' news-featured--bare') + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
    imgHtml +
    '<span class="news-featured-badge' + (img ? '' : ' news-featured-badge--bare') + '">Top Story</span>' +
    '<div class="news-featured-content">' +
    '<div class="news-card-meta">' +
    '<span class="news-card-tag">' + tag + '</span>' +
    '<span class="news-card-time">' + time + '</span>' +
    '</div>' +
    '<div class="news-featured-title">' + title + '</div>' +
    '<div class="news-featured-body">' + body + '</div>' +
    '</div>' +
    '</a>';
}

function renderNewsCard(article) {
  const title = esc(article.headline || 'Untitled');
  const tag = esc(articleTeamTag(article));
  const time = relativeTime(article.lastModified || article.published);
  const url = (article.links && article.links.web && article.links.web.href) || '#';

  const img = newsImageUrl(article);
  return '<a class="news-card" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
    (img
      ? '<img class="news-card-img" src="' + esc(img) + '" alt="" loading="lazy" ' +
        'referrerpolicy="no-referrer" decoding="async" />'
      : '<div class="news-card-img news-card-img--placeholder"></div>') +
    '<div class="news-card-content">' +
    '<div class="news-card-meta">' +
    '<span class="news-card-tag">' + tag + '</span>' +
    '<span class="news-card-time">' + time + '</span>' +
    '</div>' +
    '<div class="news-card-title">' + title + '</div>' +
    '</div>' +
    '</a>';
}

var _newsCache = null;
var _newsFetching = false;

/*  The feed and the "your schools" list are parameters now.

    The season module shows the same news, and the honest way to do
    that is one renderer with two mounts rather than a copy of this
    function in season.js. A copy would mean two school-alias
    indexes, two span-blanking matchers and two tier rules, and the
    first fix to either would land in only one of them.

    What legitimately DIFFERS between the modes is which schools
    count as "yours": the tournament field here, the colleges on your
    roster over there. So that is the argument.                    */
function renderNews(forceRefresh, opts) {
  opts = opts || {};
  var feed = opts.feed || document.getElementById('newsFeed');
  /*  THREE states, not two. Flattening undefined to null here is
      what broke the tournament feed: it stopped asking
      getActiveTeamNames() and rendered one untiered list on every
      load, refresh or not.

        undefined -> work it out from the selected tournament
        an array  -> use exactly these schools (season roster)
        null      -> there are no schools; render one flat feed

      Pass it straight through and let displayNewsArticles decide. */
  var teams = opts.teams;
  var refreshBtn = opts.refreshBtn !== undefined
    ? opts.refreshBtn : document.getElementById('newsRefreshBtn');

  if (!feed) return;

  // Wire refresh button (idempotent)
  if (refreshBtn && !refreshBtn._newsWired) {
    refreshBtn._newsWired = true;
    refreshBtn.addEventListener('click', function () { renderNews(true, opts); });
  }

  // No subtitle. The feed is league-wide college basketball, so
  // labelling it with the league's selected tournament promised a
  // filter that was never applied — a Maui league saw Maui in the
  // header and DePaul coaching news underneath.

  // Use cache unless forced
  //  One cache for both mounts: opening News in a season league
  //  after reading it in a tournament league must not refetch.
  if (_newsCache && !forceRefresh) {
    displayNewsArticles(_newsCache, feed, teams);
    return;
  }

  if (_newsFetching) return;
  _newsFetching = true;

  // Show loading
  feed.innerHTML = '<div class="news-loading"><div class="news-spinner"></div><span>Loading news…</span></div>';

  fetch(NEWS_API)
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      _newsFetching = false;
      var articles = data.articles || [];
      _newsCache = articles;
      displayNewsArticles(articles, feed, teams);
    })
    .catch(function (err) {
      _newsFetching = false;
      feed.innerHTML = '<div class="news-empty"><p>Could not load news.</p><p style="font-size:0.8em;opacity:0.6;">' + esc(err.message) + '</p></div>';
    });
}

//  ── Two tiers, because one tier left the page almost empty ───
//  ESPN's men's college basketball news endpoint returns about EIGHT
//  articles, not the fifty the URL asks for — the `limit` parameter is
//  ignored. Filtering those eight down to the schools in one
//  eight-team November event left, measured on 10 Nov 2026, exactly
//  two: one became the Top Story and one became the entire list below
//  it. The page looked broken when nothing was broken.
//
//  So: tournament-relevant articles first, then the rest of the
//  national feed under its own heading. Nothing is hidden and nothing
//  is mislabelled — a reader can always see which articles are about
//  their teams and which are not.
function displayNewsArticles(articles, feed, teamsOverride) {
  //  Only undefined means "not specified". null is a real answer —
  //  "no school list" — and renders a single untiered feed, which is
  //  correct for a season league before the draft.
  var teamNames = teamsOverride === undefined ? getActiveTeamNames() : teamsOverride;

  var byDate = function (a, b) {
    return new Date(b.lastModified || b.published || 0) - new Date(a.lastModified || a.published || 0);
  };
  var all = (articles || []).slice().sort(byDate);

  if (!all.length) {
    feed.innerHTML = '<div class="news-empty"><p>No college basketball news available right now.</p></div>';
    return;
  }

  //  No tournament selected: the whole feed is the feed, untiered.
  if (!teamNames) {
    //  wireNewsImages runs after each paint; see the function for why
    //  a hotlinked image needs an error path.
    feed.innerHTML = renderFeaturedCard(all[0]) +
      (all.length > 1 ? '<div class="news-list">' + all.slice(1).map(renderNewsCard).join('') + '</div>' : '');
    wireNewsImages(feed);
    return;
  }

  var mine = [], rest = [];
  all.forEach(function (a) {
    (articleMatchesTournament(a, teamNames) ? mine : rest).push(a);
  });

  var html = '';
  var eventName = (state.selectedTournament && state.selectedTournament.name) || 'your tournament';

  if (mine.length) {
    html += renderFeaturedCard(mine[0]);
    if (mine.length > 1) {
      html += '<div class="news-list">' + mine.slice(1).map(renderNewsCard).join('') + '</div>';
    }
  } else {
    //  Honest, not alarming. There is no error here: ESPN simply has
    //  not written about these schools lately, which in November is the
    //  normal case for anything outside the top fifteen.
    html += '<div class="news-empty news-empty--inline"><p>Nothing written about the ' +
      esc(eventName) + ' field in the last few days.</p></div>';
  }

  if (rest.length) {
    html += '<h4 class="news-section-h">Around college basketball</h4>' +
      '<div class="news-list">' + rest.map(renderNewsCard).join('') + '</div>';
  }

  feed.innerHTML = html;

  wireNewsImages(feed);
}

// ── INIT ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Init state players
  if (!state.players || state.players.length === 0) {
    state.players = poolForCurrentTournament();
  }

  // Auth
  const loginSubmitBtn = document.getElementById('loginSubmitBtn');
  if (loginSubmitBtn) loginSubmitBtn.addEventListener('click', handleLogin);
  document.getElementById('loginPassword')?.addEventListener('keydown', e => { if (e.key === 'Enter') handleLogin(); });
  document.getElementById('loginEmail')?.addEventListener('keydown', e => { if (e.key === 'Enter') handleLogin(); });
  document.getElementById('showSignupLink')?.addEventListener('click', e => { e.preventDefault(); showSignup(); });

  // ── Forgot password ──────────────────────────────────────
  //  auth.html sends people here with ?reset=1 when their link has
  //  expired or was already used. Opening the dialog for them means
  //  "request a new one" is one tap, not a hunt for the link on a
  //  sign-in screen they are already frustrated by.
  try {
    const _p = new URLSearchParams(location.search);
    if (_p.get('reset') === '1') {
      _p.delete('reset');
      history.replaceState(null, '', location.pathname +
        (_p.toString() ? '?' + _p : '') + location.hash);
      setTimeout(() => openResetModal(''), 400);   // after the splash paints
    }
  } catch (e) { /* ignore */ }

  document.getElementById('forgotPwLink')?.addEventListener('click', e => {
    e.preventDefault();
    const typed = (document.getElementById('loginEmail') || {}).value || '';
    openResetModal(typed);
  });
  document.getElementById('resetSendBtn')?.addEventListener('click', handlePasswordReset);
  document.getElementById('resetClose')?.addEventListener('click', closeResetModal);
  document.getElementById('resetBackBtn')?.addEventListener('click', closeResetModal);
  document.getElementById('resetModal')?.addEventListener('click', e => {
    if (e.target.id === 'resetModal') closeResetModal();
  });
  document.getElementById('resetEmail')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') handlePasswordReset();
  });
  //  Escape closes it, like every other dialog in the app. Click,
  //  backdrop and Enter were all wired; this was the one gap.
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const m = document.getElementById('resetModal');
    if (m && m.style.display === 'flex') closeResetModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const m = document.getElementById('resetModal');
    if (m && m.style.display === 'flex') closeResetModal();
  });
  document.getElementById('showLoginLink')?.addEventListener('click', e => { e.preventDefault(); showLogin(); });
  document.getElementById('signupSubmitBtn')?.addEventListener('click', handleSignup);

  // ── PASSWORD SHOW/HIDE TOGGLES ────────────────────────────
  document.querySelectorAll('.pw-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.target);
      if (!input) return;
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      btn.querySelector('.eye-open').style.display = showing ? 'block' : 'none';
      btn.querySelector('.eye-closed').style.display = showing ? 'none' : 'block';
      btn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
    });
  });

  // ── TERMS OF SERVICE ──────────────────────────────────────
  const tosCheckbox = document.getElementById('tosCheckbox');
  const tosSubmitBtn = document.getElementById('signupSubmitBtn');
  const tosModal = document.getElementById('tosModal');
  if (tosCheckbox && tosSubmitBtn) {
    tosCheckbox.addEventListener('change', function () {
      tosSubmitBtn.disabled = !this.checked;
    });
  }
  document.getElementById('openTosBtn')?.addEventListener('click', function (e) {
    e.preventDefault();
    if (tosModal) tosModal.style.display = 'flex';
  });
  document.getElementById('closeTosBtn')?.addEventListener('click', function () {
    if (tosModal) tosModal.style.display = 'none';
  });
  document.getElementById('tosDeclineBtn')?.addEventListener('click', function () {
    if (tosCheckbox) tosCheckbox.checked = false;
    if (tosSubmitBtn) tosSubmitBtn.disabled = true;
    if (tosModal) tosModal.style.display = 'none';
  });
  document.getElementById('tosAcceptBtn')?.addEventListener('click', function () {
    if (tosCheckbox) { tosCheckbox.checked = true; tosSubmitBtn.disabled = false; }
    if (tosModal) tosModal.style.display = 'none';
  });
  // Close on backdrop click
  tosModal?.addEventListener('click', function (e) {
    if (e.target === tosModal) tosModal.style.display = 'none';
  });
  function doSignOut() {
    if (_leagueUnsubscribe) { _leagueUnsubscribe(); _leagueUnsubscribe = null; }
    //  Before signOut, while we still have a uid to delete under.
    //  A subscription left behind on a shared phone would keep
    //  buzzing the previous account's draft picks to whoever has the
    //  device next — their name, their league, on someone else's
    //  lock screen. Fire-and-forget: sign-out must not wait on it.
    try { window.TipoffPush && window.TipoffPush.disable(); } catch (e) { }
    if (window._auth && window._auth.currentUser) {
      window._auth.signOut().catch(e => console.warn('[Auth] signOut error:', e));
    }
    clearSession();
    try { window.TipoffSeason && window.TipoffSeason.onAuthChanged(null); } catch (e) { }
    try { unsubscribeAccountLeagues(); } catch (e) { }
    state = freshState();
    state.players = poolForCurrentTournament();
    showLanding();
  }
  document.getElementById('signOutBtn')?.addEventListener('click', doSignOut);
  document.getElementById('navSignOutBtn')?.addEventListener('click', doSignOut);
  //  splashBackBtn was removed from the markup on purpose (Sign out
  //  at the bottom of the same screen already does the only thing it
  //  did). Its listener outlived it; optional chaining meant it
  //  never errored, which is exactly why it went unnoticed.
  //  The splash back arrow is gone: Sign out at the bottom of the
  //  same screen already does the only thing it did, and two ways out
  //  of one screen is one too many.

  // All Leagues: leave the league view (it stays saved) and go back to
  // the splash list, where you can open another league or create/join one.
  function backToLeagues() {
    try { saveState(); } catch (e) { console.warn('backToLeagues save', e); }
    if (_leagueUnsubscribe) { _leagueUnsubscribe(); _leagueUnsubscribe = null; }
    if (_gamesUnsub) { _gamesUnsub(); _gamesUnsub = null; }
    if (_liveStatsUnsub) { _liveStatsUnsub(); _liveStatsUnsub = null; }
    clearInterval(timerInterval); timerInterval = null;
    state = freshState();
    state.players = poolForCurrentTournament();
    showSplash();
  }
  document.getElementById('navBackLeaguesBtn')?.addEventListener('click', backToLeagues);

  // Splash
  document.getElementById('createLeagueSplashBtn')?.addEventListener('click', () => {
    createLeague();
    enterLeague();
    // Show tutorial after LEO
    setTimeout(() => { try { showTutorial(); } catch (e) { console.error(e); } }, 1250);
  });
  document.getElementById('joinLeagueSplashBtn')?.addEventListener('click', () => {
    document.getElementById('joinModal').style.display = 'flex';
  });
  document.getElementById('joinCancelBtn')?.addEventListener('click', () => {
    document.getElementById('joinModal').style.display = 'none';
  });
  document.getElementById('joinConfirmBtn')?.addEventListener('click', handleJoin);

  // Nav
  document.querySelectorAll('.nav-btn[data-page]').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.page));
  });

  // Season: commissioner close-out. Bound once here rather than in
  // renderSeason, which reruns on every navigation and would stack
  // duplicate listeners (and fire the confirm dialog N times).
  const _closeOut = document.getElementById('closeOutBtn');
  if (_closeOut) _closeOut.addEventListener('click', closeOutTournament);

  try { wireNavSheet(); } catch (e) { console.warn('wireNavSheet', e); }

  const _mtLink = document.getElementById('mtFootLink');
  if (_mtLink) _mtLink.addEventListener('click', function () { navigateTo('teams'); });

  // The card shows 8 rows on a desktop and 5 on a phone, so crossing
  // the breakpoint has to re-render or the count stays wrong.
  let _mtWide = window.innerWidth > 768;
  window.addEventListener('resize', function () {
    const wide = window.innerWidth > 768;
    if (wide === _mtWide) return;
    _mtWide = wide;
    try { renderMyTeamCard(); } catch (e) { }
  });

  // Home grid cards
  document.querySelectorAll('.home-card[data-page]').forEach(card => {
    card.addEventListener('click', () => navigateTo(card.dataset.page));
  });

  // Timer buttons
  document.getElementById('startTimerBtnHome')?.addEventListener('click', startTimer);
  document.getElementById('pauseBtnHome')?.addEventListener('click', pauseTimer);
  document.getElementById('resetTimerBtn')?.addEventListener('click', resetTimer);
  document.getElementById('startTimerBtnDraft')?.addEventListener('click', startTimer);
  document.getElementById('pauseBtnDraft')?.addEventListener('click', pauseTimer);
  document.getElementById('resetTimerBtnDraft')?.addEventListener('click', resetTimer);

  // Init draft setup panel interactions
  initDraftSetup();

  // Draft setup (Settings panel)
  document.getElementById('setupSaveBtn')?.addEventListener('click', () => {
    const name = document.getElementById('setupLeagueName')?.value.trim();
    const mgrs = (window._dsManagers || []).filter(Boolean);
    const rounds = parseInt(document.getElementById('setupRounds')?.value) || 8;

    if (mgrs.length && !mgrs.includes(state.commissioner)) mgrs.unshift(state.commissioner);

    // ── Only clear picks when the draft is genuinely invalidated ──
    //  This used to wipe state.drafted unconditionally, so renaming
    //  the league from this panel destroyed the whole draft. Picks
    //  are tied to a manager and a slot, so only a changed order,
    //  a changed roster, or fewer rounds can actually break them.
    const orderChanged = mgrs.length > 0 &&
      mgrs.join('\u0000') !== (state.managers || []).join('\u0000');
    const fewerRounds = rounds < (state.rounds || 8);
    const picksExist = Object.keys(state.drafted || {}).length > 0;
    const willClear = picksExist && (orderChanged || fewerRounds);

    if (willClear) {
      const why = orderChanged ? 'Changing the draft order' : 'Reducing the number of rounds';
      if (!confirm(why + ' clears all ' + Object.keys(state.drafted).length +
                   ' picks and resets the draft. Continue?')) return;
    }

    if (name) state.leagueName = name;
    if (mgrs.length) state.managers = mgrs;
    state.rounds = rounds;

    if (willClear) {
      state.currentPickIndex = 0;
      state.drafted = {};
    }

    addActivity('Draft setup saved: ' + state.managers.length + ' managers, ' + rounds + ' rounds' +
      (willClear ? ' (draft reset)' : ''));
    saveState();
    render();
    toast('Draft setup saved!', 'success');
  });

  // Setup inputs - mark dirty on change so render won't overwrite
  ['setupLeagueName'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', e => { e.target.dataset.dirty = '1'; });
  });
  ['settingsEditLeagueName'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', e => { e.target.dataset.dirty = '1'; });
  });

  // Draft toolbar
  document.getElementById('draftSearch')?.addEventListener('input', renderDraftGrid);
  document.getElementById('draftPosFilter')?.addEventListener('change', renderDraftGrid);

  // Draft room pool header sorting
  document.getElementById('draftRoomPoolHeader')?.querySelectorAll('.sortable').forEach(th => {
    th.addEventListener('click', () => {
      const col = th.dataset.col;
      if (poolSortCol === col) poolSortDir = poolSortDir === 'desc' ? 'asc' : 'desc';
      else { poolSortCol = col; poolSortDir = 'desc'; }
      document.querySelectorAll('#draftRoomPoolHeader .ph-stat').forEach(el => el.classList.remove('sort-active'));
      th.classList.add('sort-active');
      renderDraftGrid();
    });
  });

  // Player pool tab sorting (independent sort state)
  document.getElementById('playerPoolHeader')?.querySelectorAll('.sortable').forEach(th => {
    th.addEventListener('click', () => {
      const col = th.dataset.col;
      if (playerPoolSortCol === col) playerPoolSortDir = playerPoolSortDir === 'desc' ? 'asc' : 'desc';
      else { playerPoolSortCol = col; playerPoolSortDir = 'desc'; }
      document.querySelectorAll('#playerPoolHeader .ph-stat').forEach(el => el.classList.remove('sort-active'));
      th.classList.add('sort-active');
      renderPlayerPool();
    });
  });

  // Draft confirm modal
  document.getElementById('confirmPickBtn')?.addEventListener('click', confirmDraftPick);
  document.getElementById('confirmCancelBtn')?.addEventListener('click', () => {
    document.getElementById('draftConfirmModal').style.display = 'none';
    pendingPickPlayerId = null;
  });

  // Commissioner draft controls
  document.getElementById('autopickBtn')?.addEventListener('click', () => {
    autoPickForCurrent();
    toast('Autopick triggered', 'info');
  });
  document.getElementById('skipPickBtn')?.addEventListener('click', () => {
    const pick = currentPick();
    if (!pick) return;
    if (!draftHasStarted()) { toast('Start the draft first.', 'error'); return; }
    addActivity(esc(pick.manager) + ' skipped ' + esc(pick.label));
    state.currentPickIndex++;
    if (isDraftComplete()) {
      clearInterval(timerInterval);
      state.timerRunning = false;
      state.pickTimerStartedAt = null;
    } else if (state.timerRunning) {
      state.pickTimerStartedAt = Date.now();
    }
    saveState();
    render();
    toast(pick.manager + "'s pick skipped", 'info');
  });
  document.getElementById('resetDraftBtn')?.addEventListener('click', () => {
    if (!confirm('Reset the draft? All picks will be cleared.')) return;
    state.drafted = {};
    state.currentPickIndex = 0;
    state.timerRunning = false;
    state.pickTimerStartedAt = null;
    clearInterval(timerInterval);
    addActivity('↺ Commissioner reset the draft');
    saveState();
    render();
    toast('Draft reset', 'info');
  });

  // Player pool: re-render whichever view is active
  function refreshPlayerPool() {
    const cardGrid = document.getElementById('playerCardGrid');
    if (cardGrid && cardGrid.classList.contains('active')) {
      renderPlayerCardGrid();
    } else {
      renderPlayerPool();
    }
  }
  document.getElementById('poolSearch')?.addEventListener('input', refreshPlayerPool);
  document.getElementById('poolSeedFilter')?.addEventListener('change', refreshPlayerPool);
  document.getElementById('poolSortSelect')?.addEventListener('change', refreshPlayerPool);

  // PDC close
  document.getElementById('pdcClose')?.addEventListener('click', closePDC);
  document.getElementById('gmClose')?.addEventListener('click', closeGameModal);
  document.getElementById('gameModal')?.addEventListener('click', function (e) { if (e.target.id === 'gameModal') closeGameModal(); });

  // Team selector. Delegated off the scoreboard so it survives the
  // modal being rebuilt, and keyboard-navigable like a real tablist.
  document.querySelector('.gm-scoreboard')?.addEventListener('click', function (e) {
    const tab = e.target.closest('[data-gm-tab]');
    if (tab) setGameModalTeam(tab.dataset.gmTab);
  });
  document.querySelector('.gm-scoreboard')?.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const next = e.key === 'ArrowRight' ? 'bot' : 'top';
    setGameModalTeam(next);
    document.getElementById(next === 'bot' ? 'gmBotTab' : 'gmTopTab')?.focus();
  });
  document.getElementById('pdcOverlay')?.addEventListener('click', e => { if (e.target.id === 'pdcOverlay') closePDC(); });
  // Standings simulate + reset
  // Show/hide simulate + reset based on whether live stats are flowing

  // Draft undo
  document.getElementById('undoPickBtn')?.addEventListener('click', undoLastPick);

  // Bracket view toggle
  const bvtYour = document.getElementById('bvtYourBracket');
  const bvtTourn = document.getElementById('bvtTournaments');
  const yourBracketView = document.getElementById('yourBracketView');
  const tournamentsView = document.getElementById('tournamentsView');
  if (bvtYour && bvtTourn) {
    bvtYour.addEventListener('click', function () {
      bvtYour.classList.add('active');
      bvtTourn.classList.remove('active');
      yourBracketView.style.display = '';
      tournamentsView.style.display = 'none';
    });
    bvtTourn.addEventListener('click', function () {
      bvtTourn.classList.add('active');
      bvtYour.classList.remove('active');
      tournamentsView.style.display = '';
      yourBracketView.style.display = 'none';
      renderTournaments();
    });
  }

  // Bracket tabs (static fallback, updateBracketTabs() rewires dynamically)
  document.querySelectorAll('.bracket-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.bracket-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderBracket();
    });
  });

  // Tournament selector modal
  document.getElementById('tsmClose')?.addEventListener('click', function () {
    const modal = document.getElementById('tournamentSelectModal');
    if (modal) modal.style.display = 'none';
  });
  document.getElementById('tournamentSelectModal')?.addEventListener('click', function (e) {
    if (e.target === this) this.style.display = 'none';
  });

  // Bracket preview modal
  document.getElementById('bpmClose')?.addEventListener('click', closeBracketPreview);
  document.getElementById('bracketPreviewModal')?.addEventListener('click', function (e) {
    if (e.target === this) closeBracketPreview();
  });

  // Settings
  document.getElementById('saveScoringBtn')?.addEventListener('click', () => {
    // League rules belong to the commissioner. Previously any manager
    // could reweight scoring mid-draft, which silently rewrote every
    // score in the league.
    if (!isCommissioner()) { toast('Only the commissioner can change scoring.', 'error'); return; }
    const draftStarted = state.currentPickIndex > 0;
    if (draftStarted && !confirm('Changing scoring mid-draft will recalculate all FPTS values retroactively. Continue?')) return;
    const cats = ['points', 'rebounds', 'assists', 'steals', 'blocks'];
    state.scoring.active = cats.filter(c => document.getElementById(c + 'Toggle')?.checked);
    cats.forEach(c => {
      const wt = parseFloat(document.getElementById(c + 'Weight')?.value);
      if (!isNaN(wt)) state.scoring.weights[c] = wt;
    });
    // Settings changes go in the activity feed. Without a record, a
    // commissioner can quietly double the weight on blocks after
    // drafting two centers and nobody ever sees it.
    addActivity('Commissioner updated scoring: ' +
      state.scoring.active.map(c => c.toUpperCase().slice(0, 3) + ' ×' + state.scoring.weights[c]).join(', '));
    saveState();
    render();
    toast('Scoring saved!', 'success');
  });
  document.getElementById('saveTimerBtn')?.addEventListener('click', () => {
    if (!isCommissioner()) { toast('Only the commissioner can change the pick timer.', 'error'); return; }
    const m = parseInt(document.getElementById('timerMinutes')?.value) || 0;
    const s = parseInt(document.getElementById('timerSeconds')?.value) || 0;
    state.pickTimerSeconds = m * 60 + s;
    state.timerRunning = false;
    state.pickTimerStartedAt = null;
    clearInterval(timerInterval);
    saveState();
    toast('Timer set to ' + formatTimer(state.pickTimerSeconds), 'success');
  });
  document.getElementById('copyCodeBtn')?.addEventListener('click', () => {
    if (navigator.clipboard && state.leagueCode) {
      navigator.clipboard.writeText(state.leagueCode).then(() => toast('Code copied!', 'success'));
    }
  });
  document.getElementById('shareInviteBtn')?.addEventListener('click', shareInviteLink);
  document.getElementById('saveLeagueNameBtn')?.addEventListener('click', () => {
    const newName = document.getElementById('settingsEditLeagueName')?.value.trim();
    if (newName) {
      state.leagueName = newName;
      document.getElementById('settingsEditLeagueName').dataset.dirty = '';
      addActivity('League renamed to ' + newName);
      saveState();
      render();
      toast('League name updated!', 'success');
    }
  });
  // Restart league
  document.getElementById('restartLeagueBtn')?.addEventListener('click', () => {
    document.getElementById('restartModal').style.display = 'flex';
  });
  document.getElementById('restartCancelBtn')?.addEventListener('click', () => {
    document.getElementById('restartModal').style.display = 'none';
  });
  document.getElementById('restartConfirmBtn')?.addEventListener('click', () => {
    document.getElementById('restartModal').style.display = 'none';
    // Reset only draft state; keep managers, settings, league identity
    state.drafted = {};
    state.currentPickIndex = 0;
    state.timerRunning = false;
    state.pickTimerStartedAt = null;
    state.prevRankings = [];
    state.activityFeed = [];
    // Reset player stats back to data file defaults
    state.players = poolForCurrentTournament();
    clearInterval(timerInterval);
    addActivity('League restarted: draft reset by commissioner');
    saveState();
    render();
    navigateTo('home');
    toast('League restarted! Ready to draft again.', 'success');
  });

  document.getElementById('dissolveLeagueBtn')?.addEventListener('click', () => {
    document.getElementById('dissolveModal').style.display = 'flex';
  });
  document.getElementById('dissolveCancelBtn')?.addEventListener('click', () => {
    document.getElementById('dissolveModal').style.display = 'none';
  });
  // ── Delete league ────────────────────────────────────────
  //  This used to clear localStorage and nothing else, which made the
  //  button's promise ("permanently delete the league and all draft
  //  data") false in three separate ways:
  //    1. The users/{uid}.leagues entry survived, so the deleted
  //       league kept appearing in My Leagues forever.
  //    2. The leagues/{code} document survived, so every other
  //       manager still had the league intact and anyone with the
  //       code could rejoin and resurrect it.
  //    3. The Firestore snapshot listener kept running against a
  //       league this client had supposedly left.
  document.getElementById('dissolveConfirmBtn')?.addEventListener('click', async () => {
    const code = state.leagueCode;
    const leagueId = state.leagueId;

    if (!isCommissioner()) {
      toast('Only the commissioner can delete the league.', 'error');
      document.getElementById('dissolveModal').style.display = 'none';
      return;
    }

    // Stop listening before the document disappears.
    if (_leagueUnsubscribe) { _leagueUnsubscribe(); _leagueUnsubscribe = null; }

    // Remote first: if this fails the user should know the league is
    // still out there rather than silently losing only their own copy.
    if (code) {
      try { await forgetLeagueMembership(code); }
      catch (e) { console.warn('[Delete] membership removal failed:', e.message); }

      if (window._db) {
        try {
          await window._db.collection('leagues').doc(code).delete();
        } catch (e) {
          console.warn('[Delete] league doc delete failed:', e.message);
          toast('Removed locally, but the league could not be deleted from the server.', 'error');
        }
      }
    }

    if (leagueId) {
      localStorage.removeItem('mmfantasy-state');
      localStorage.removeItem('mmfantasy-league-' + leagueId);
      localStorage.removeItem('mmfantasy-bracket-' + leagueId);
    }
    if (code) localStorage.removeItem('mmfantasy-code-' + code);
    try {
      const raw = localStorage.getItem('mmfantasy-leagues');
      if (raw) {
        const leagues = JSON.parse(raw).filter(l => l.leagueId !== leagueId && l.leagueCode !== code);
        localStorage.setItem('mmfantasy-leagues', JSON.stringify(leagues));
      }
    } catch (e) { }

    clearInterval(timerInterval);
    state = freshState();
    state.players = poolForCurrentTournament();
    document.getElementById('dissolveModal').style.display = 'none';
    showSplash();
    toast('League deleted', 'info');
  });

  // Tutorial buttons
  document.getElementById('tutNextBtn')?.addEventListener('click', tutNext);
  document.getElementById('tutBackBtn')?.addEventListener('click', tutBack);

  // Capture any ?join= param before we redirect away (survives login via sessionStorage)
  (function captureInvite() {
    const params = new URLSearchParams(window.location.search);
    const urlCode = (params.get('join') || '').trim().toUpperCase();
    if (urlCode) {
      try { sessionStorage.setItem('mmfantasy-pending-join', urlCode); } catch (e) { }
      history.replaceState(null, '', window.location.pathname + (window.location.hash || ''));
    }
  })();

  /* ── BOOT ──────────────────────────────────────────────────
     onAuthStateChanged does NOT fire once. Firebase can report
     null first and then deliver the restored user a moment later,
     once it has read its own IndexedDB persistence. That window is
     short on a warm desktop and long on a cold start — which is
     exactly what a freshly installed Home Screen web app is.

     This handler used to latch on the very first fire:

         if (_authBootFired) { window._fbUser = user; return; }

     So when the first fire was null, the second one — carrying the
     real, signed-in user — set window._fbUser and returned. It never
     reached subscribeAccountLeagues(), TipoffSeason.onAuthChanged()
     or the push refresh. The account listener was therefore never
     attached, ACCOUNT_LEAGUES stayed null, and the screen showed no
     leagues at all.

     Signing out and back in went through handleLogin(), which calls
     subscribeAccountLeagues() itself — which is precisely why
     sign-out-then-in "fixed" it, and why it looked like a data
     problem rather than a wiring one.

     The fix separates the two jobs that were tangled together:
       · per-account WIRING runs on every uid transition
       · NAVIGATION still happens once, so a late fire cannot yank
         somebody out of the page they are already looking at    */
  let _authBootFired = false;
  //  undefined = never wired. Distinct from null, which is a real
  //  signed-out state we may legitimately need to wire for.
  let _authWiredUid = undefined;
  let _authNavUid = undefined;

  function _wireAuthedUser(uid) {
    if (_authWiredUid === uid) return;          // idempotent per account
    _authWiredUid = uid;
    try { window.TipoffSeason && window.TipoffSeason.onAuthChanged(uid || null); } catch (e) { }
    if (uid) {
      try { subscribeAccountLeagues(); } catch (e) { }
      //  Push endpoints rotate and stored copies get lost, so a
      //  subscription enabled weeks ago can be silently dead. Re-
      //  assert it now that we have a uid to file it under. No-ops
      //  unless the user already opted in.
      try { window.TipoffPush && window.TipoffPush.refresh(); } catch (e) { }
    } else {
      try { unsubscribeAccountLeagues(); } catch (e) { }
    }
  }

  //  Did we give up and show the "sign in or create an account"
  //  screen? If a real user turns up afterwards, that screen is now
  //  wrong and we must move off it.
  function _landingIsShowing() {
    const el = document.getElementById('landingScreen');
    if (!el) return false;
    return el.style.display !== 'none' && getComputedStyle(el).display !== 'none';
  }

  if (window._auth) {
    window._auth.onAuthStateChanged(function (user) {
      window._fbUser = user;
      const uid = user ? user.uid : null;

      if (user) {
        const sess = getSession();
        //  Same breadcrumb fallback as the sign-in path: after a
        //  sign-out there is no session to compare against, so
        //  without this a returning different account inherits the
        //  previous one's leagues, brackets, chats and season league.
        let prevUid = (sess && sess.uid) || null;
        if (!prevUid) { try { prevUid = localStorage.getItem('mmfantasy-last-uid') || null; } catch (e) { } }
        const differentUser = !!(prevUid && prevUid !== uid);
        if (differentUser) {
          // A different user logged in on this device — wipe the previous user's local data
          clearUserScopedStorage();
          state = freshState();
          state.players = poolForCurrentTournament();
        }
        try { localStorage.setItem('mmfantasy-last-uid', uid); } catch (e) { }
        if (!sess || differentUser) {
          const name = (user.displayName) || user.email.split('@')[0];
          setSession(name, user.email, uid);
        }
        _wireAuthedUser(uid);

        /*  Navigate on the boot pass, and also when a late-arriving
            user rescues a Landing screen we only showed because
            Firebase had said "nobody" a moment earlier. Guarded on
            the uid so a repeat fire for the same account cannot
            re-navigate somebody mid-draft.                        */
        const rescue = _landingIsShowing() && _authNavUid !== uid;
        if (!_authBootFired || rescue) {
          _authBootFired = true;
          _authNavUid = uid;
          if (!differentUser && loadState() && state.leagueId && !cameFromExternalLink() && !lastViewWantsSeason()) { _subscribeLeague(state.leagueCode); enterLeague(); }
          else { showSplash(true); }
        }
      } else {
        // Firebase says no user — check localStorage session (offline/testing fallback)
        _wireAuthedUser(null);
        /*  Only the boot pass may navigate here. A spurious null
            mid-session must not throw a signed-in user back to the
            landing screen; if the sign-out is real, doSignOut() has
            already navigated.                                     */
        if (!_authBootFired) {
          _authBootFired = true;
          _authNavUid = null;
          const session = getSession();
          if (session) {
            if (loadState() && state.leagueId && !cameFromExternalLink() && !lastViewWantsSeason()) { enterLeague(); }
            else { showSplash(true); }
          } else { showLanding(); }
        }
      }
    });
  } else {
    const session = getSession();
    if (session) {
      if (loadState() && state.leagueId && !cameFromExternalLink() && !lastViewWantsSeason()) { enterLeague(); }
      else { showSplash(true); }
    } else { showLanding(); }
  }

  // Landing screen buttons
  document.getElementById('landingCreateBtn')?.addEventListener('click', showSignup);
  document.getElementById('landingSignInBtn')?.addEventListener('click', showLogin);

  // Chat
  document.getElementById('chatSendBtn')?.addEventListener('click', sendChatMessage);
  document.getElementById('chatInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') sendChatMessage(); });
  // Right panel chat
  document.getElementById('rpChatSendBtn')?.addEventListener('click', sendRpChatMessage);
  document.getElementById('rpChatInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') sendRpChatMessage(); });
  // Home top bar user chip -> profile
  document.getElementById('homeUserChip')?.addEventListener('click', () => navigateTo('profile'));
  document.getElementById('homeNotifBtn')?.addEventListener('click', () => navigateTo('settings'));

  // Dark theme only: clear any previously saved light-mode preference
  try {
    document.documentElement.removeAttribute('data-theme');
    localStorage.removeItem('mm_theme');
  } catch (e) { }

  // Init unread badge on load
  updateChatBadge();

  // Profile edit / save / cancel
  document.getElementById('profileEditBtn')?.addEventListener('click', () => {
    const session = getSession();
    const input = document.getElementById('profileNameInput');
    if (input && session) input.value = session.name;
    document.getElementById('profileEditRow').style.display = 'flex';
    document.getElementById('profileEditBtn').style.display = 'none';
    document.getElementById('profileNameDisplay').style.display = 'none';
    input?.focus();
  });
  document.getElementById('profileSaveBtn')?.addEventListener('click', () => {
    const input = document.getElementById('profileNameInput');
    const newName = input?.value.trim();
    if (!newName) return;
    if (containsBlockedTerm(newName)) { toast('That name is not allowed.', 'error'); return; }
    const session = getSession();
    if (session) {
      const oldName = session.name;
      setSession(newName, session.email);
      // Update this manager's name in league state
      const idx = state.managers.indexOf(oldName);
      if (idx !== -1) state.managers[idx] = newName;
      if (state.commissioner === oldName) state.commissioner = newName;
      // Update all drafted records that reference the old name
      Object.values(state.drafted).forEach(d => {
        if (d.manager === oldName) d.manager = newName;
      });
      // Update prevRankings so standings delta stays accurate
      if (state.prevRankings) {
        state.prevRankings = state.prevRankings.map(n => n === oldName ? newName : n);
      }
      saveState();
    }
    document.getElementById('profileEditRow').style.display = 'none';
    document.getElementById('profileEditBtn').style.display = '';
    document.getElementById('profileNameDisplay').style.display = '';
    renderProfile();
    renderSidebarUser();
    toast('Name updated!', 'success');
  });
  document.getElementById('profileCancelBtn')?.addEventListener('click', () => {
    document.getElementById('profileEditRow').style.display = 'none';
    document.getElementById('profileEditBtn').style.display = '';
    document.getElementById('profileNameDisplay').style.display = '';
  });

  // Sidebar profile button → profile page
  document.getElementById('sidebarUser')?.addEventListener('click', () => navigateTo('profile'));

  // Mobile clock bar profile avatar → profile page
  document.getElementById('mcbProfileBtn')?.addEventListener('click', () => navigateTo('profile'));
  document.getElementById('settingsProfileBtn')?.addEventListener('click', () => navigateTo('profile'));

  // Schedule draft
  document.getElementById('sdSaveBtn')?.addEventListener('click', saveDraftSchedule);
  document.getElementById('sdClearBtn')?.addEventListener('click', clearDraftSchedule);
  renderDraftSchedule();
  startScheduleTicker();

  // On the clock banner → jump to draft
  document.getElementById('otcDraftBtn')?.addEventListener('click', () => navigateTo('players'));

  // Profile share / invite
  document.getElementById('profileShareBtn')?.addEventListener('click', shareInviteLink);

  // Profile quick actions
  document.getElementById('profileGoSettings')?.addEventListener('click', () => navigateTo('settings'));
  document.getElementById('profileGoDraft')?.addEventListener('click', () => navigateTo('players'));
  document.getElementById('profileGoStandings')?.addEventListener('click', () => navigateTo('standings'));

  // Notifications settings
  document.getElementById('notifToggle')?.addEventListener('change', async e => {
    if (e.target.checked) {
      const granted = await requestNotifPermission();
      if (!granted) { e.target.checked = false; syncNotifUI(); return; }
      //  Permission alone only buys local notifications, which cannot
      //  fire on a locked phone. The subscription is what makes the
      //  toggle mean what its label says.
      await _turnOnPush();
    } else {
      setNotifPref(false);
      await window.TipoffPush.disable();
    }
    syncNotifUI();
  });
  document.getElementById('notifEnableBtn')?.addEventListener('click', async () => {
    const granted = await requestNotifPermission();
    if (granted) await _turnOnPush();
    syncNotifUI();
  });
  syncNotifUI();

  //  Subscribe, and say something useful when it does not work. A
  //  toggle that silently flicks back off is the single most common
  //  way this feature fails for users.
  async function _turnOnPush() {
    const r = await window.TipoffPush.enable();
    if (r === 'ok') return true;
    const msgs = {
      'needs-install': 'Add Tipoff to your Home Screen first — iPhone only allows alerts for installed apps.',
      'denied': 'Notifications are blocked for this site. Allow them in your browser settings, then try again.',
      'no-key': 'Push is not configured on this build yet.',
      'no-store': 'Could not save this device. Alerts will only work while the app is open.',
      'unsupported': 'This browser cannot deliver background alerts.',
      'error': 'Could not set up background alerts. They will still work while the app is open.'
    };
    toast(msgs[r] || msgs.error, r === 'needs-install' ? 'info' : 'error');
    return false;
  }

  // ── NEW FEATURE HOOKS ─────────────────────────────────────
  initDraftInnerTabs();
  initCardViewToggle();
  initSwipeDismiss();
  initFABDraft();

  // Profile photo upload
  const avatarUploadBtn = document.getElementById('avatarUploadBtn');
  const avatarFileInput = document.getElementById('avatarFileInput');
  if (avatarUploadBtn && avatarFileInput) {
    avatarUploadBtn.addEventListener('click', () => avatarFileInput.click());
    avatarFileInput.addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (file) compressAndSaveAvatar(file);
      avatarFileInput.value = '';
    });
  }
});

// ══════════════════════════════════════════════════════════
// 🎊 CONFETTI: basketball confetti on draft complete
// ══════════════════════════════════════════════════════════
function launchConfetti() {
  const container = document.getElementById('confettiContainer');
  if (!container) return;
  container.innerHTML = '';

  const COLORS = ['#4f8ff7', '#9b7fff', '#ff6b35', '#f6c54e', '#34d399', '#ffffff'];
  const SHAPES = ['circle', 'rect', 'ribbon'];
  const COUNT = 90;

  for (let i = 0; i < COUNT; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    const size = 8 + Math.random() * 10;
    const left = Math.random() * 100;
    const delay = Math.random() * 1.2;
    const dur = 2.4 + Math.random() * 1.6;

    el.style.cssText = [
      'left:' + left + 'vw',
      'width:' + (shape === 'ribbon' ? (size * 0.35) + 'px' : size + 'px'),
      'height:' + (shape === 'ribbon' ? (size * 3) + 'px' : size + 'px'),
      'background:' + color,
      'border-radius:' + (shape === 'circle' ? '50%' : shape === 'ribbon' ? '2px' : '2px'),
      'animation-duration:' + dur + 's',
      'animation-delay:' + delay + 's',
      'opacity:1'
    ].join(';');

    container.appendChild(el);
  }

  // Add basketball emoji pieces
  for (let i = 0; i < 12; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.textContent = '●';
    el.style.cssText = [
      'left:' + (Math.random() * 90 + 5) + 'vw',
      'font-size:' + (18 + Math.random() * 14) + 'px',
      'background:none',
      'animation-duration:' + (2.8 + Math.random() * 1.4) + 's',
      'animation-delay:' + (Math.random() * 0.8) + 's'
    ].join(';');
    container.appendChild(el);
  }

  // Clear after animation
  setTimeout(() => { if (container) container.innerHTML = ''; }, 5500);
}

// ══════════════════════════════════════════════════════════
// 📱 MOBILE CLOCK BAR: sticky on-clock info strip
// ══════════════════════════════════════════════════════════
function updateMobileClockBar() {
  const bar = document.getElementById('mobileClockBar');
  if (!bar) return;
  const pick = currentPick();
  const mgr = document.getElementById('mcbManager');

  // Only show while a draft is actually live and someone is on the clock
  const draftLive = state.timerRunning || !!state.pickTimerStartedAt;
  if (pick && draftLive && !isDraftComplete()) {
    if (mgr) mgr.textContent = pick.manager;
    bar.classList.remove('mcb-idle');
    bar.style.display = 'flex';
  } else {
    bar.style.display = 'none';
  }

  updateOTCBanner(pick);
}

// ══════════════════════════════════════════════════════════
// 🔔 PUSH NOTIFICATIONS: OTC alerts via Service Worker
// ══════════════════════════════════════════════════════════
function notifSupported() {
  return 'Notification' in window && 'serviceWorker' in navigator;
}
function getNotifPref() {
  try { return localStorage.getItem('mmfantasy-notif') === '1'; } catch (e) { return false; }
}
function setNotifPref(v) {
  try { localStorage.setItem('mmfantasy-notif', v ? '1' : '0'); } catch (e) { }
}

async function requestNotifPermission() {
  if (!notifSupported()) return false;
  if (Notification.permission === 'granted') { setNotifPref(true); return true; }
  if (Notification.permission === 'denied') { setNotifPref(false); return false; }
  const result = await Notification.requestPermission();
  const granted = result === 'granted';
  setNotifPref(granted);
  // Gates most of the retention mechanism, so it is a leading
  // indicator worth watching on its own.
  track(granted ? 'notification_permission_granted' : 'notification_permission_denied', {});
  return granted;
}

async function showOTCNotification(pick) {
  if (!notifSupported()) return;
  if (Notification.permission !== 'granted' || !getNotifPref()) return;
  const body = 'Pick #' + pick.pickNumber + ' · ' + (state.leagueName || 'Tipoff Fantasy') + '. Tap to draft now.';
  try {
    const reg = await navigator.serviceWorker.ready;
    await reg.showNotification("⏰ You're on the clock!", {
      body,
      icon: './icons/icon-192.png',
      badge: './icons/icon-192.png',
      tag: 'otc-pick',       // replaces any prior OTC notification instead of stacking
      renotify: true,        // vibrate + sound even if tag already exists
      data: { url: window.location.href }
    });
  } catch (e) {
    // Fallback for browsers without SW notification support
    try { new Notification("⏰ You're on the clock!", { body, icon: './icons/icon-192.png' }); } catch (_) { }
  }
}

/* ══════════════════════════════════════════════════════════
   🔔 WEB PUSH  —  reaching a phone that is not looking at us
   ══════════════════════════════════════════════════════════
   showOTCNotification above is a LOCAL notification: it only fires
   while this page is running. That is the opposite of what an
   on-the-clock alert is for. The draft clock is a setInterval, and
   both iOS and Android throttle or stop timers on a locked phone,
   so the alert arrived only for people already staring at the draft
   room.

   Real push needs three parts, and this is the first: a
   subscription, handed to the browser's push service and stored
   server-side so a Cloud Function can send to it later. The second
   is the `push` handler in sw.js. The third is the sender in
   functions/index.js.

   ── THE iOS RULE, which decides whether any of this works ──
   Safari on iPhone cannot subscribe to push from a normal tab. The
   site must be installed to the Home Screen first; until it is,
   pushManager.subscribe rejects and Notification.requestPermission
   does not even prompt. That has been true since iOS 16.4 and is
   still true — Declarative Web Push (iOS 18.4+) simplified the
   plumbing but did not lift the requirement.

   So on iPhone the honest order is: install, then ask. Asking first
   burns the one permission prompt we get and teaches the user the
   feature is broken. iosNeedsInstall() below is what the settings
   panel uses to show an install card instead of a dead toggle.    */

//  Set in firebase-config.js. Public half of the VAPID pair — safe to
//  ship, it is meant to be in the client. The private half lives in a
//  Cloud Functions secret and must never appear here.
function vapidPublicKey() {
  return (window.TIPOFF_VAPID_PUBLIC_KEY || '').trim();
}

function pushSupported() {
  return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}

//  Standalone = launched from the Home Screen rather than a tab.
//  navigator.standalone is the iOS-only signal; the media query is
//  the standard one every other browser answers.
function isStandalone() {
  try {
    if (window.navigator.standalone === true) return true;
    return window.matchMedia('(display-mode: standalone)').matches;
  } catch (e) { return false; }
}

function isIOS() {
  try {
    const ua = navigator.userAgent || '';
    //  iPadOS 13+ reports itself as a Mac, so the touch-point count
    //  is the only way to tell an iPad from a desktop Safari.
    const iPadOS = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
    return /iPad|iPhone|iPod/.test(ua) || iPadOS;
  } catch (e) { return false; }
}

//  True when this device CAN have push but only after being installed.
function iosNeedsInstall() {
  return isIOS() && !isStandalone();
}

//  VAPID keys travel as base64url; subscribe() wants a Uint8Array.
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

//  A stable, filename-safe document id per endpoint, so re-subscribing
//  on the same device overwrites its own row instead of adding a new
//  one every time the app loads. Endpoints are URLs and far too long
//  for a Firestore id (1500-byte ceiling), hence the hash.
function endpointId(endpoint) {
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < endpoint.length; i++) {
    const c = endpoint.charCodeAt(i);
    h1 = (h1 ^ c) * 0x01000193 >>> 0;
    h2 = (h2 + c * (i + 1)) >>> 0;
  }
  return ('00000000' + h1.toString(16)).slice(-8) + ('00000000' + h2.toString(16)).slice(-8);
}

async function savePushSubscription(sub) {
  const uid = _uid();
  if (!uid || !window._db || !sub) return false;
  const json = sub.toJSON ? sub.toJSON() : sub;
  if (!json || !json.endpoint || !json.keys) return false;
  try {
    await window._db.collection('users').doc(uid)
      .collection('pushSubs').doc(endpointId(json.endpoint))
      .set({
        endpoint: json.endpoint,
        keys: { p256dh: json.keys.p256dh, auth: json.keys.auth },
        //  Kept so a stale device can be recognised later, and so the
        //  sender can tell an iPhone banner from a desktop one.
        standalone: isStandalone(),
        platform: isIOS() ? 'ios' : (/Android/.test(navigator.userAgent || '') ? 'android' : 'other'),
        updatedAt: Date.now()
      }, { merge: true });
    return true;
  } catch (e) {
    console.warn('[Push] could not store subscription:', e && e.code, e && e.message);
    return false;
  }
}

async function removePushSubscription(endpoint) {
  const uid = _uid();
  if (!uid || !window._db || !endpoint) return;
  try {
    await window._db.collection('users').doc(uid)
      .collection('pushSubs').doc(endpointId(endpoint)).delete();
  } catch (e) {
    console.warn('[Push] could not remove subscription:', e && e.message);
  }
}

/*  Subscribe this device. Returns a reason string rather than a bare
    false, because the settings panel needs to say WHY — "install to
    your Home Screen first" and "notifications are blocked" need very
    different copy, and a silent false produced a toggle that flicked
    back off with no explanation.                                   */
async function enablePush() {
  if (!pushSupported()) return 'unsupported';
  if (iosNeedsInstall()) return 'needs-install';
  if (!vapidPublicKey()) return 'no-key';

  if (Notification.permission === 'denied') return 'denied';
  if (Notification.permission !== 'granted') {
    const res = await Notification.requestPermission();
    if (res !== 'granted') return 'denied';
  }

  try {
    const reg = await navigator.serviceWorker.ready;
    //  An existing subscription is reused, EXCEPT when it was made
    //  with a different VAPID key — which happens the first time the
    //  key is rotated or set. Such a subscription looks valid here and
    //  fails to decrypt on the way out, so it has to be replaced.
    let sub = await reg.pushManager.getSubscription();
    if (sub) {
      const want = urlBase64ToUint8Array(vapidPublicKey());
      const have = new Uint8Array(sub.options && sub.options.applicationServerKey || []);
      const same = have.length === want.length && have.every((b, i) => b === want[i]);
      if (!same) { try { await sub.unsubscribe(); } catch (_) { } sub = null; }
    }
    if (!sub) {
      sub = await reg.pushManager.subscribe({
        //  Required on Chrome, and it is also the honest contract:
        //  every push we send shows a notification.
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey())
      });
    }
    const stored = await savePushSubscription(sub);
    if (!stored) return 'no-store';
    track('push_enabled', { platform: isIOS() ? 'ios' : 'other', standalone: isStandalone() });
    return 'ok';
  } catch (e) {
    console.warn('[Push] subscribe failed:', e && e.name, e && e.message);
    return 'error';
  }
}

async function disablePush() {
  if (!pushSupported()) return;
  try {
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (!sub) return;
    const endpoint = sub.endpoint;
    //  Remove the stored row FIRST. If unsubscribe succeeds and the
    //  delete then fails, the server keeps sending to a dead endpoint
    //  forever; the reverse just means one wasted send that prunes
    //  itself on the 410.
    await removePushSubscription(endpoint);
    try { await sub.unsubscribe(); } catch (_) { }
    track('push_disabled', {});
  } catch (e) {
    console.warn('[Push] unsubscribe failed:', e && e.message);
  }
}

/*  Re-register on every signed-in load.

    Push endpoints are not permanent: browsers rotate them, and a
    subscription survives in the browser while its stored copy can be
    lost (cleared site data, a different device, a failed write the
    first time). Without this, a user who enabled push months ago
    quietly stops receiving anything and has no reason to suspect it.

    Cheap and idempotent — one small write when the endpoint is
    already known, nothing at all when permission was never granted. */
async function refreshPushSubscription() {
  if (!pushSupported()) return;
  if (Notification.permission !== 'granted') return;
  if (!getNotifPref()) return;
  if (!vapidPublicKey()) return;
  if (!_uid()) return;
  try {
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (sub) await savePushSubscription(sub);
    else await enablePush();
  } catch (e) { /* nothing the user can act on */ }
}

window.TipoffPush = {
  enable: enablePush,
  disable: disablePush,
  refresh: refreshPushSubscription,
  supported: pushSupported,
  needsInstall: iosNeedsInstall,
  standalone: isStandalone,
  isIOS: isIOS
};

// Listen for SW telling us to jump to draft (notification tap when tab was open).
// Ignored during startup so a queued message can never override the Home landing page.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('message', e => {
    if (e.data && e.data.type === 'OTC_FOCUS_DRAFT') {
      if (!window._appReady) return;
      navigateTo('players');
    }
  });
}

function syncNotifUI() {
  if (!notifSupported()) {
    document.getElementById('notifToggle') && (document.getElementById('notifToggle').closest('.panel').style.display = 'none');
    return;
  }
  const perm = Notification.permission;
  const pref = getNotifPref();
  const toggle = document.getElementById('notifToggle');
  const pill = document.getElementById('notifStatusPill');
  const desc = document.getElementById('notifStatusDesc');
  const btn = document.getElementById('notifEnableBtn');

  const enabled = perm === 'granted' && pref;
  if (toggle) toggle.checked = enabled;
  if (pill) {
    pill.textContent = enabled ? 'On' : 'Off';
    pill.className = 'status-pill ' + (enabled ? 'status-active' : 'status-off');
  }
  /*  The iPhone case comes first because it overrides everything
      else: on a non-installed iOS Safari the toggle cannot work at
      all, so describing it as "allow notifications" sends the user
      into Settings to look for a switch that is not there. What they
      actually need is Share → Add to Home Screen.                 */
  const needsInstall = window.TipoffPush && window.TipoffPush.needsInstall();
  const card = document.getElementById('pushInstallCard');
  if (card) card.style.display = needsInstall ? '' : 'none';
  if (toggle) toggle.disabled = !!needsInstall;

  if (desc) {
    if (needsInstall) desc.textContent = 'iPhone only delivers alerts to apps saved on your Home Screen. Add Tipoff first and alerts will work even when the app is closed.';
    else if (perm === 'denied') desc.textContent = 'Notifications are blocked in your browser. Check your browser settings to enable them.';
    else if (enabled) desc.textContent = 'You\'ll get an alert when it\'s your pick, even with the app closed and your phone locked.';
    else desc.textContent = 'Get an alert when it\'s your pick, even with the app closed and your phone locked.';
  }
  if (btn) btn.style.display = (perm === 'default' && !needsInstall) ? '' : 'none';

  syncNotifPrefsUI(enabled);
}

// ══════════════════════════════════════════════════════════
// 🔔 GRANULAR NOTIFICATION PREFERENCES
//   The master toggle above controls whether we may notify at
//   all. These decide which events are worth interrupting for.
// ══════════════════════════════════════════════════════════
const NOTIF_PREF_DEFAULTS = {
  draftSoon: true, pickMade: false, playerScored: true,
  eliminated: true, rankChange: false, managerJoined: true,
};

function getNotifPrefs() {
  try {
    const raw = localStorage.getItem('mmfantasy-notif-prefs');
    return Object.assign({}, NOTIF_PREF_DEFAULTS, raw ? JSON.parse(raw) : {});
  } catch (e) { return Object.assign({}, NOTIF_PREF_DEFAULTS); }
}

function setNotifPrefs(prefs) {
  try { localStorage.setItem('mmfantasy-notif-prefs', JSON.stringify(prefs)); } catch (e) { }
}

// Single place to ask "should I fire this notification?"
function shouldNotify(kind) {
  if (!notifSupported()) return false;
  if (Notification.permission !== 'granted' || !getNotifPref()) return false;
  return !!getNotifPrefs()[kind];
}

function syncNotifPrefsUI(masterOn) {
  const group = document.getElementById('notifPrefsGroup');
  if (!group) return;
  // Greyed out and inert when the master switch is off, rather than
  // hidden, so it is obvious the controls exist.
  group.dataset.locked = masterOn ? '0' : '1';

  const prefs = getNotifPrefs();
  group.querySelectorAll('.np-switch').forEach(function (cb) {
    const key = cb.dataset.notif;
    if (key in prefs) cb.checked = !!prefs[key];
  });
}

function wireNotifPrefs() {
  const group = document.getElementById('notifPrefsGroup');
  if (!group || group.dataset.wired === '1') return;
  group.dataset.wired = '1';

  group.querySelectorAll('.np-switch').forEach(function (cb) {
    cb.addEventListener('change', function () {
      const prefs = getNotifPrefs();
      prefs[cb.dataset.notif] = cb.checked;
      setNotifPrefs(prefs);
    });
  });
}

// ══════════════════════════════════════════════════════════
// 👤 USER RECORD  (users/{uid})
//   Previously nothing tracked a person across leagues: the
//   single leagueCode in localStorage WAS the membership. This
//   doc is the groundwork for belonging to more than one.
//     { displayName, accent, leagues: [{code, name, joinedAt}] }
// ══════════════════════════════════════════════════════════
function _uid() {
  return (window._auth && window._auth.currentUser) ? window._auth.currentUser.uid : null;
}

// ── Analytics helper ──────────────────────────────────────
//  Thin passthrough so call sites never need a guard. analytics.js
//  scrubs PII at the boundary; never pass email, display name or chat
//  text, and note that it would be dropped anyway if you did.
function track(event, props) {
  try {
    if (window.Analytics) window.Analytics.track(event, props || {});
  } catch (e) {}
}

// ── Age ───────────────────────────────────────────────────
const MIN_AGE = 13;          // COPPA floor
const ADULT_AGE = 18;

// Whole years as of today. Returns null for an unparseable/empty date.
function ageFromDOB(value) {
  if (!value) return null;
  const parts = String(value).split('-');
  if (parts.length !== 3) return null;
  const y = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10);
  const d = parseInt(parts[2], 10);
  if (!y || !m || !d) return null;

  const now = new Date();
  let age = now.getFullYear() - y;
  // Subtract a year if the birthday has not happened yet this year.
  const monthDiff = (now.getMonth() + 1) - m;
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < d)) age--;
  return age;
}

function userDocRef() {
  const uid = _uid();
  if (!uid || !window._db) return null;
  return window._db.collection('users').doc(uid);
}

async function recordLeagueMembership(code, name) {
  const ref = userDocRef();
  if (!ref || !code) return;
  try {
    const snap = await ref.get();
    const data = snap.exists ? (snap.data() || {}) : {};
    const leagues = Array.isArray(data.leagues) ? data.leagues.slice() : [];

    const i = leagues.findIndex(l => l && l.code === code);
    if (i >= 0) {
      leagues[i] = Object.assign({}, leagues[i], { name: name || leagues[i].name, lastOpened: Date.now() });
    } else {
      leagues.push({ code: code, name: name || 'League', joinedAt: Date.now(), lastOpened: Date.now() });
    }
    await ref.set({ leagues: leagues }, { merge: true });
  } catch (e) {
    console.warn('[Leagues] membership write failed:', e.message);
  }
}

async function forgetLeagueMembership(code) {
  const ref = userDocRef();
  if (!ref || !code) return;
  try {
    const snap = await ref.get();
    const leagues = (snap.exists && Array.isArray(snap.data().leagues)) ? snap.data().leagues : [];
    await ref.set({ leagues: leagues.filter(l => l && l.code !== code) }, { merge: true });
  } catch (e) {
    console.warn('[Leagues] membership remove failed:', e.message);
  }
}

// ── My Leagues list ───────────────────────────────────────
async function renderMyLeagues() {
  const host = document.getElementById('myLeaguesList');
  if (!host) return;

  const ref = userDocRef();
  if (!ref) { host.innerHTML = ''; return; }

  let leagues = [];
  try {
    const snap = await ref.get();
    if (snap.exists && Array.isArray(snap.data().leagues)) leagues = snap.data().leagues;
  } catch (e) {
    console.warn('[Leagues] read failed:', e.message);
  }

  // ── Prune leagues that no longer exist ───────────────────
  //  Delete League used to leave its membership entry behind, so
  //  deleted leagues haunted this list forever. Fixing the delete
  //  path stops NEW ghosts; it does nothing about the ones already
  //  written. Checking each league still exists makes the list
  //  self-healing, and also covers a league deleted by a different
  //  commissioner or on another device, which the delete fix alone
  //  could never catch.
  if (window._db && leagues.length) {
    const checked = await Promise.all(leagues.map(async function (l) {
      if (!l || !l.code) return null;
      if (l.code === state.leagueCode) return l;      // we are in it; it exists
      //  ── Season leagues are NOT in leagues/{code} ──────────
      //  They live in seasonLeagues/{code}. This pruner looked every
      //  entry up in the tournament collection, so a season league came
      //  back as "does not exist", was treated as deleted, and the
      //  pruned array was written STRAIGHT BACK to Firestore — wiping
      //  every season league out of the account's own index.
      //
      //  The damage was invisible on the device that created the
      //  league, because that device still had its local copy. It only
      //  surfaced somewhere with no local copy — a second computer, or
      //  the same computer after switching accounts — where
      //  recoverLeagueFromAccount() asks this index and was told the
      //  user belongs to no season leagues at all. Verified: three
      //  leagues held this account's seat server-side while the index
      //  listed none of them.
      //
      //  Season entries are the season module's to manage
      //  (rememberSeasonLeague / forgetSeasonLeague, which check the
      //  right collection). This function must not judge them.
      if (l.kind === 'season') return l;
      try {
        const doc = await window._db.collection('leagues').doc(l.code).get();
        return doc.exists ? l : null;
      } catch (e) {
        // A read that failed for network or permission reasons is not
        // evidence the league is gone. Keep it rather than deleting
        // someone's league from their list over a dropped connection.
        return l;
      }
    }));

    const alive = checked.filter(Boolean);
    if (alive.length !== leagues.length) {
      leagues = alive;
      try { await ref.set({ leagues: alive }, { merge: true }); }
      catch (e) { console.warn('[Leagues] prune write failed:', e.message); }
    }
  }

  // Always show the league we are actually in, even if the user doc
  // has not caught up yet.
  if (state.leagueCode && !leagues.some(l => l && l.code === state.leagueCode)) {
    leagues.unshift({ code: state.leagueCode, name: state.leagueName || 'My League', lastOpened: Date.now() });
  }

  //  ── This list is the TOURNAMENT switcher ──────────────────
  //  Every row here routes to switchToLeague(), which loads
  //  leagues/{code}. A season league is not in that collection, so a
  //  row for one would look fine and do nothing when tapped.
  //
  //  Season entries previously never got this far: the pruner above
  //  deleted them first. Now that they correctly survive, they have to
  //  be filtered out at render instead — same rule reconcileSavedLeagues
  //  already applies. Season leagues are reached from their own card on
  //  the home screen.
  leagues = leagues.filter(l => l && l.kind !== 'season');

  if (!leagues.length) {
    host.innerHTML = '<div class="set-row"><div class="set-row-main">' +
      '<span class="set-row-sub">You are not in any leagues yet. Enter a code below to join one.</span>' +
      '</div></div>';
    return;
  }

  leagues.sort((a, b) => (b.lastOpened || 0) - (a.lastOpened || 0));

  host.innerHTML = leagues.map(function (l) {
    const active = l.code === state.leagueCode;
    const initials = (l.name || 'L').trim().slice(0, 2).toUpperCase();
    return '<div class="ml-row' + (active ? ' ml-row--active' : '') + '" data-code="' + esc(l.code) + '">' +
      '<div class="ml-badge">' + esc(initials) + '</div>' +
      '<div class="ml-info">' +
      '<span class="ml-name">' + esc(l.name || 'League') + '</span>' +
      '<span class="ml-meta">Code ' + esc(l.code) + '</span>' +
      '</div>' +
      (active
        ? '<span class="ml-current-pill">Current</span>'
        : '<button type="button" class="ml-remove" data-code="' + esc(l.code) +
          '" aria-label="Remove ' + esc(l.name || 'league') + '" title="Remove from this list">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" ' +
          'stroke-linecap="round" width="15" height="15">' +
          '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
          '</button>') +
      '</div>';
  }).join('');

  host.querySelectorAll('.ml-row').forEach(function (row) {
    if (row.classList.contains('ml-row--active')) return;
    row.addEventListener('click', function (e) {
      if (e.target.closest('.ml-remove')) return;   // the × is not a switch
      switchToLeague(row.dataset.code);
    });
  });

  host.querySelectorAll('.ml-remove').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      removeLeagueFromList(btn.dataset.code);
    });
  });
}

// ── Remove a league from My Leagues ──────────────────────
//  Needed because the old Delete League only cleared localStorage:
//  every league ever "deleted" still exists in Firestore and is still
//  a legitimate membership, so the existence check cannot prune it.
//  This is also the control a user needs anyway — leaving a league you
//  are not currently in was simply not possible before.
async function removeLeagueFromList(code) {
  if (!code) return;
  if (code === state.leagueCode) {
    toast('Switch to another league before removing this one.', 'error');
    return;
  }

  // Are we the commissioner of it? Decides whether this deletes the
  // league for everyone or just removes it from our own list.
  let amCommissioner = false;
  let leagueName = code;
  if (window._db) {
    try {
      const doc = await window._db.collection('leagues').doc(code).get();
      if (doc.exists) {
        const d = doc.data() || {};
        leagueName = d.leagueName || code;
        const myUid = (window._fbUser && window._fbUser.uid) || null;
        const session = getSession();
        amCommissioner = (myUid && d._commissionerUid === myUid) ||
          (!d._commissionerUid && session && d.commissioner === session.name);
      }
    } catch (e) { console.warn('[Leagues] lookup failed:', e.message); }
  }

  const msg = amCommissioner
    ? 'Delete "' + leagueName + '" (' + code + ')?\n\n' +
      'You are the commissioner, so this deletes the league for every ' +
      'manager in it. This cannot be undone.'
    : 'Remove "' + leagueName + '" (' + code + ') from your list?\n\n' +
      'The league keeps running for everyone else. You can rejoin with the code.';
  if (!confirm(msg)) return;

  try { await forgetLeagueMembership(code); }
  catch (e) { console.warn('[Leagues] membership removal failed:', e.message); }

  if (amCommissioner && window._db) {
    try { await window._db.collection('leagues').doc(code).delete(); }
    catch (e) {
      console.warn('[Leagues] delete failed:', e.message);
      toast('Removed from your list, but the league could not be deleted.', 'error');
    }
  }

  try { localStorage.removeItem('mmfantasy-code-' + code); } catch (e) { }
  toast(amCommissioner ? 'League deleted.' : 'Removed from your list.', 'success');
  renderMyLeagues();
}

function switchToLeague(code) {
  if (!code || code === state.leagueCode) return;
  if (String(code).length !== 6) { toast('League codes are 6 characters.', 'error'); return; }

  // handleJoin() is the single tested path for entering a league: it
  // does the Firestore lookup, the full-league check, _applyLeagueState,
  // _subscribeLeague and enterLeague. Reuse it rather than duplicating
  // that sequence and drifting out of sync with it.
  const input = document.getElementById('joinCodeInput');
  if (!input || typeof handleJoin !== 'function') {
    toast('Could not switch leagues.', 'error');
    return;
  }

  // Drop the current subscription first, or two league listeners race.
  if (_leagueUnsubscribe) { _leagueUnsubscribe(); _leagueUnsubscribe = null; }

  input.value = code;
  handleJoin();
}

// ══════════════════════════════════════════════════════════
// 🎨 ACCENT COLOR
// ══════════════════════════════════════════════════════════
const DEFAULT_ACCENT = '#f26b21';

function getAccent() {
  try { return localStorage.getItem('mmfantasy-accent') || DEFAULT_ACCENT; }
  catch (e) { return DEFAULT_ACCENT; }
}

function setAccent(color) {
  try { localStorage.setItem('mmfantasy-accent', color); } catch (e) { }
  applyAccent(color);
  const ref = userDocRef();
  if (ref) ref.set({ accent: color }, { merge: true }).catch(function () { });
}

function applyAccent(color) {
  document.documentElement.style.setProperty('--user-accent', color || DEFAULT_ACCENT);
  const ring = document.getElementById('profileAvatarRing');
  if (ring) ring.style.setProperty('--ring-accent', color || DEFAULT_ACCENT);
}

function syncAccentUI() {
  const cur = getAccent();
  applyAccent(cur);
  document.querySelectorAll('.look-swatch').forEach(function (sw) {
    sw.classList.toggle('look-swatch--active', sw.dataset.color === cur);
  });
}

function wireAccentSwatches() {
  const host = document.getElementById('lookSwatches');
  if (!host || host.dataset.wired === '1') return;
  host.dataset.wired = '1';
  host.querySelectorAll('.look-swatch').forEach(function (sw) {
    sw.addEventListener('click', function () {
      setAccent(sw.dataset.color);
      syncAccentUI();
      toast('Color updated', 'success');
    });
  });
}

// ══════════════════════════════════════════════════════════
// 🔐 ACCOUNT ACTIONS  (email / password / delete)
//   Every one of these is a Firebase "recent login required"
//   operation, so they all reauthenticate first. That is why
//   there is one shared modal rather than three flows.
// ══════════════════════════════════════════════════════════
let _acctMode = null;

function openAcctModal(mode) {
  const user = window._auth && window._auth.currentUser;
  if (!user) { toast('You are not signed in.', 'error'); return; }

  // Google/Apple accounts have no password to reauthenticate with.
  const isPassword = (user.providerData || []).some(p => p && p.providerId === 'password');
  if (!isPassword) {
    toast('This account signs in with a provider. Manage it there.', 'error');
    return;
  }

  _acctMode = mode;
  const modal = document.getElementById('acctModal');
  const title = document.getElementById('acctModalTitle');
  const sub = document.getElementById('acctModalSub');
  const newWrap = document.getElementById('acctFieldNewWrap');
  const newLbl = document.getElementById('acctFieldNewLabel');
  const newIn = document.getElementById('acctFieldNew');
  const pwIn = document.getElementById('acctFieldPw');
  const err = document.getElementById('acctModalErr');
  const confirm = document.getElementById('acctModalConfirm');
  if (!modal) return;

  err.style.display = 'none';
  pwIn.value = '';
  newIn.value = '';
  confirm.classList.remove('btn-red');

  if (mode === 'email') {
    title.textContent = 'Change Email';
    sub.textContent = 'We will send a verification link to the new address.';
    newWrap.style.display = '';
    newLbl.textContent = 'New email';
    newIn.type = 'email';
    newIn.placeholder = 'you@example.com';
    confirm.textContent = 'Update Email';
  } else if (mode === 'password') {
    title.textContent = 'Change Password';
    sub.textContent = 'Pick something at least 6 characters long.';
    newWrap.style.display = '';
    newLbl.textContent = 'New password';
    newIn.type = 'password';
    newIn.placeholder = 'New password';
    confirm.textContent = 'Update Password';
  } else if (mode === 'delete') {
    title.textContent = 'Delete Account';
    sub.textContent = 'This permanently erases your account and removes you from every league. It cannot be undone.';
    newWrap.style.display = 'none';
    confirm.textContent = 'Delete Forever';
    confirm.classList.add('btn-red');
  }

  modal.style.display = 'flex';
  setTimeout(function () { (mode === 'delete' ? pwIn : newIn).focus(); }, 60);
}

function closeAcctModal() {
  const modal = document.getElementById('acctModal');
  if (modal) modal.style.display = 'none';
  _acctMode = null;
}

function acctError(msg) {
  const err = document.getElementById('acctModalErr');
  if (!err) return;
  err.textContent = msg;
  err.style.display = '';
}

async function runAcctAction() {
  const user = window._auth && window._auth.currentUser;
  if (!user) return closeAcctModal();

  const newVal = (document.getElementById('acctFieldNew') || {}).value || '';
  const pw = (document.getElementById('acctFieldPw') || {}).value || '';
  const btn = document.getElementById('acctModalConfirm');

  if (!pw) return acctError('Enter your current password to confirm.');
  if (_acctMode === 'email' && !/^\S+@\S+\.\S+$/.test(newVal.trim())) {
    return acctError('That does not look like a valid email address.');
  }
  if (_acctMode === 'password' && newVal.length < 6) {
    return acctError('New password must be at least 6 characters.');
  }

  btn.disabled = true;
  const originalLabel = btn.textContent;
  btn.textContent = 'Working...';

  try {
    const cred = firebase.auth.EmailAuthProvider.credential(user.email, pw);
    await user.reauthenticateWithCredential(cred);

    if (_acctMode === 'email') {
      // Newer Firebase projects block updateEmail outright and require
      // the verify-first flow, so try that and fall back.
      if (typeof user.verifyBeforeUpdateEmail === 'function') {
        await user.verifyBeforeUpdateEmail(newVal.trim());
        toast('Check your new inbox to confirm the change.', 'success');
      } else {
        await user.updateEmail(newVal.trim());
        toast('Email updated.', 'success');
      }

    } else if (_acctMode === 'password') {
      await user.updatePassword(newVal);
      toast('Password updated.', 'success');

    } else if (_acctMode === 'delete') {
      const ref = userDocRef();
      if (ref) { try { await ref.delete(); } catch (e) { } }
      await user.delete();
      closeAcctModal();
      clearSession();
      showLanding();
      return;
    }

    closeAcctModal();
    syncAccountUI();

  } catch (e) {
    const code = e && e.code ? e.code : '';
    if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
      acctError('That password is not correct.');
    } else if (code === 'auth/email-already-in-use') {
      acctError('That email is already attached to another account.');
    } else if (code === 'auth/too-many-requests') {
      acctError('Too many attempts. Wait a few minutes and try again.');
    } else if (code === 'auth/operation-not-allowed') {
      acctError('Email changes are disabled for this project. Contact support.');
    } else {
      acctError(e && e.message ? e.message : 'Something went wrong.');
    }
  } finally {
    btn.disabled = false;
    btn.textContent = originalLabel;
  }
}

function syncAccountUI() {
  const user = window._auth && window._auth.currentUser;
  const emailEl = document.getElementById('acctEmail');
  if (emailEl) emailEl.textContent = (user && user.email) ? user.email : 'Not signed in';
}

async function leaveCurrentLeague() {
  if (!state.leagueCode) { toast('You are not in a league.', 'error'); return; }
  const name = state.leagueName || 'this league';
  if (!confirm('Leave "' + name + '"? You can rejoin later with the code ' + state.leagueCode + '.')) return;

  const code = state.leagueCode;
  await forgetLeagueMembership(code);
  try { localStorage.removeItem('mmfantasy-code-' + code); } catch (e) { }

  if (_leagueUnsubscribe) { _leagueUnsubscribe(); _leagueUnsubscribe = null; }
  state = freshState();
  state.players = poolForCurrentTournament();
  clearSession();
  showLanding();
  toast('You left ' + name + '.', 'success');
}

// ── Wiring ────────────────────────────────────────────────
function wireSettingsExtras() {
  const once = function (id, fn) {
    const el = document.getElementById(id);
    if (!el || el.dataset.wired === '1') return;
    el.dataset.wired = '1';
    el.addEventListener('click', fn);
  };

  once('acctChangeEmailBtn', function () { openAcctModal('email'); });
  once('acctChangePwBtn', function () { openAcctModal('password'); });
  once('deleteAccountBtn', function () { openAcctModal('delete'); });
  once('acctModalCancel', closeAcctModal);
  once('acctModalConfirm', runAcctAction);
  once('leaveLeagueBtn', leaveCurrentLeague);

  once('acctSignOutBtn', function () {
    document.getElementById('navSignOutBtn')?.click();
  });

  once('mlJoinBtn', function () {
    const input = document.getElementById('mlJoinInput');
    const code = (input && input.value || '').trim().toUpperCase();
    if (!code) { toast('Enter a league code.', 'error'); return; }
    if (code === state.leagueCode) { toast('You are already in that league.', 'error'); return; }
    if (input) input.value = '';
    switchToLeague(code);
  });

  const modal = document.getElementById('acctModal');
  if (modal && modal.dataset.wiredBackdrop !== '1') {
    modal.dataset.wiredBackdrop = '1';
    modal.addEventListener('click', function (e) { if (e.target === modal) closeAcctModal(); });
  }

  const joinInput = document.getElementById('mlJoinInput');
  if (joinInput && joinInput.dataset.wired !== '1') {
    joinInput.dataset.wired = '1';
    joinInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('mlJoinBtn')?.click();
    });
  }

  wireNotifPrefs();
  //  Wired once at boot, not on demand: the dialog has to be ready
  //  the moment somebody hits a wall, and that is exactly when they
  //  are least willing to go hunting for it.
  wireFeedback();
  wireAccentSwatches();
}

// Everything above is idempotent, so it is safe to call on every
// visit to Settings rather than only once at boot.
function refreshSettingsPage() {
  try { wireSettingsExtras(); } catch (e) { console.warn('wireSettingsExtras', e); }
  try { syncAccountUI(); } catch (e) { console.warn('syncAccountUI', e); }
  try { renderMyLeagues(); } catch (e) { console.warn('renderMyLeagues', e); }
  try { syncAccentUI(); } catch (e) { console.warn('syncAccentUI', e); }
  try { renderBlockedList(); } catch (e) { console.warn('renderBlockedList', e); }
}

function refreshProfilePage() {
  try { wireAccentSwatches(); } catch (e) { }
  try { syncAccentUI(); } catch (e) { }
}

// ══════════════════════════════════════════════════════════
// ⏰ ON THE CLOCK BANNER: "Your Pick!" alert for the user
// ══════════════════════════════════════════════════════════
let _otcWasYours = false; // track transitions to trigger vibrate only on change

function updateOTCBanner(pick) {
  const banner = document.getElementById('otcBanner');
  if (!banner) return;
  const session = getSession();
  const currentUser = session ? session.name : null;
  const isYours = !!(pick && currentUser && pick.manager === currentUser);

  // Only show when it's truly your pick AND the timer is actively running.
  // Requiring timerRunning prevents the banner from appearing during league
  // setup, before the commissioner presses Start, or from stale localStorage state.
  const shouldShow = isYours && state.timerRunning;

  if (shouldShow) {
    // Only trigger effects when the turn first becomes yours
    if (!_otcWasYours) {
      banner.style.display = 'block';
      const inner = banner.querySelector('.otc-inner');
      if (inner) { inner.style.animation = 'none'; void inner.offsetWidth; inner.style.animation = ''; }
      if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
      showOTCNotification(pick);
    }
    banner.style.display = 'block';
  } else {
    banner.style.display = 'none';
  }
  _otcWasYours = shouldShow;
}

// ══════════════════════════════════════════════════════════
// 🏀 DRAFT INNER TABS: Draft Room / Player Pool
// ══════════════════════════════════════════════════════════
function initDraftInnerTabs() {
  document.querySelectorAll('.dit-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll('.dit-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('draftRoomTab').style.display = tab === 'room' ? '' : 'none';
      document.getElementById('playerPoolTab').style.display = tab === 'pool' ? '' : 'none';
      const mt = document.getElementById('myTeamTab');
      if (mt) mt.style.display = tab === 'myteam' ? '' : 'none';
      if (tab === 'myteam') {
        try { renderMyTeam(); } catch (e) { console.error('renderMyTeam', e); }
      } else if (tab === 'pool') {
        try { renderPlayerPool(); } catch (e) { }
      } else {
        try { renderDraftGrid(); } catch (e) { }
        try { renderDraftFeed(); } catch (e) { }
        try { renderDraftOrderStrip(); } catch (e) { }
      }
    });
  });
}

// ══════════════════════════════════════════════════════════
// 🗃️ CARD VIEW TOGGLE: list vs card grid for player pool
// ══════════════════════════════════════════════════════════
function initCardViewToggle() {
  const listBtn = document.getElementById('poolListViewBtn');
  const cardBtn = document.getElementById('poolCardViewBtn');
  const tableWrap = document.querySelector('#playerPoolTab .pool-table-wrap');
  const cardGrid = document.getElementById('playerCardGrid');
  if (!listBtn || !cardBtn || !tableWrap || !cardGrid) return;

  listBtn.addEventListener('click', () => {
    listBtn.classList.add('active');
    cardBtn.classList.remove('active');
    tableWrap.classList.remove('card-hidden');
    cardGrid.classList.remove('active');
    renderPlayerPool();
  });

  cardBtn.addEventListener('click', () => {
    cardBtn.classList.add('active');
    listBtn.classList.remove('active');
    tableWrap.classList.add('card-hidden');
    cardGrid.classList.add('active');
    renderPlayerCardGrid();
  });

  // Cards are the default view, so render immediately
  cardBtn.classList.add('active');
  listBtn.classList.remove('active');
  tableWrap.classList.add('card-hidden');
  cardGrid.classList.add('active');
  renderPlayerCardGrid();
}

function renderPlayerCardGrid() {
  const cardGrid = document.getElementById('playerCardGrid');
  if (!cardGrid) return;

  const search = (document.getElementById('poolSearch')?.value || '').toLowerCase();
  const seed = document.getElementById('poolSeedFilter')?.value || '';
  const sort = document.getElementById('poolSortSelect')?.value || 'fpts';

  let players = getSortedPlayers(search, '');
  // apply seed filter manually (getSortedPlayers uses pos, not seed)
  if (seed) {
    if (seed.includes('-')) { const [lo, hi] = seed.split('-').map(Number); players = players.filter(p => p.seed >= lo && p.seed <= hi); }
    else players = players.filter(p => p.seed === parseInt(seed));
  }
  // apply sort
  const sortMap = { points: 'points', rebounds: 'rebounds', assists: 'assists' };
  const col = sortMap[sort];
  if (col) players.sort((a, b) => ((b.seasonAvg || {})[col] || 0) - ((a.seasonAvg || {})[col] || 0));
  else players.sort((a, b) => seasonFPTS(b) - seasonFPTS(a));

  cardGrid.innerHTML = players.map(p => {
    const drafted = !!state.drafted[p.id];
    const draftInfo = drafted ? state.drafted[p.id] : null;
    const fpts = seasonFPTS(p).toFixed(1);
    const logoHtml = getSchoolLogoHTML(p.college, 36);
    const schoolColor = SCHOOL_COLORS[normalizeName(p.college)] || SCHOOL_COLORS[p.college] || '#1e2235';

    return '<div class="player-card' + (drafted ? ' drafted' : '') + '" data-pid="' + p.id + '" style="--card-accent:' + schoolColor + '">' +
      '<div class="pc-top-row">' + logoHtml +
      (p.seed ? '<span class="pc-seed-badge">' + p.seed + '</span>' : '') +
      '</div>' +
      (p.position ? '<span class="pc-pos-badge">' + esc(p.position) + '</span>' : '') +
      '<div class="pc-name">' + esc(p.name) + '</div>' +
      '<div class="pc-college">' + esc(p.college) + '</div>' +
      '<div class="pc-fpts">' + fpts + '</div>' +
      '<div class="pc-fpts-label">FPTS</div>' +
      '<div class="pc-action">' +
      (drafted
        ? '<span class="drafted-badge">' + esc(draftInfo.manager) + '</span>'
        : '<button class="pick-btn view-btn-card" data-pid="' + p.id + '">View</button>'
      ) +
      '</div>' +
      '</div>';
  }).join('');

  cardGrid.querySelectorAll('.player-card').forEach(card => {
    card.addEventListener('click', () => showPlayerDetail(card.dataset.pid, card, false));
  });
}

// ══════════════════════════════════════════════════════════
// 👆 SWIPE-DISMISS: swipe down to close PDC overlay
// ══════════════════════════════════════════════════════════
function initSwipeDismiss() {
  const overlay = document.getElementById('pdcOverlay');
  if (!overlay) return;

  let startY = 0;
  let isDragging = false;
  const card = overlay.querySelector('.pdc-card');

  overlay.addEventListener('touchstart', e => {
    startY = e.touches[0].clientY;
    isDragging = true;
  }, { passive: true });

  overlay.addEventListener('touchmove', e => {
    if (!isDragging || !card) return;
    const dy = e.touches[0].clientY - startY;
    if (dy > 0) {
      card.style.transform = 'translateY(' + dy + 'px)';
      card.style.transition = 'none';
      card.style.opacity = String(Math.max(0, 1 - dy / 320));
    }
  }, { passive: true });

  overlay.addEventListener('touchend', e => {
    isDragging = false;
    if (!card) return;
    const dy = e.changedTouches[0].clientY - startY;
    if (dy > 90) {
      card.style.transition = 'transform 0.28s ease, opacity 0.28s ease';
      card.style.transform = 'translateY(100%)';
      card.style.opacity = '0';
      setTimeout(() => {
        overlay.style.display = 'none';
        card.style.transform = '';
        card.style.opacity = '';
        card.style.transition = '';
      }, 300);
    } else {
      card.style.transition = 'transform 0.3s cubic-bezier(0.34,1.4,0.64,1), opacity 0.2s ease';
      card.style.transform = '';
      card.style.opacity = '';
      setTimeout(() => { card.style.transition = ''; }, 350);
    }
  }, { passive: true });
}

// ══════════════════════════════════════════════════════════
// POINTS PROJECTION ENGINE
// Determines alive teams from bracket state and projects
// max remaining FPTS each manager can earn.
// ══════════════════════════════════════════════════════════

/**
 * Returns a map of { teamName → { gamesWon, gamesRemaining } }
 * for every team not yet eliminated in the bracket.
 * Total tournament games = 6 (R64→R32→S16→E8→FF→Champ).
 */
function getAliveTeamsInfo() {
  const bracketData = getBracketState();
  const regionsData = (window.MM_BRACKET_DATA || { regions: [] }).regions;
  const eliminated = new Set();
  const gamesWon = {};

  regionsData.forEach(reg => {
    const rw = ((bracketData || {}).regions || {})[reg.name] || [[], [], [], []];

    // Round 0: Round of 64 (8 matchups)
    reg.matchups.forEach((mu, i) => {
      const winner = rw[0] && rw[0][i];
      if (winner) {
        gamesWon[winner] = (gamesWon[winner] || 0) + 1;
        const loser = winner === mu.top.name ? mu.bot.name : mu.top.name;
        eliminated.add(loser);
      }
    });

    // Round 1: Round of 32 (4 matchups)
    for (let i = 0; i < 4; i++) {
      const winner = rw[1] && rw[1][i];
      if (winner) {
        gamesWon[winner] = (gamesWon[winner] || 0) + 1;
        const t0 = rw[0] && rw[0][i * 2];
        const t1 = rw[0] && rw[0][i * 2 + 1];
        const loser = winner === t0 ? t1 : t0;
        if (loser) eliminated.add(loser);
      }
    }

    // Round 2: round of 16 (2 matchups)
    for (let i = 0; i < 2; i++) {
      const winner = rw[2] && rw[2][i];
      if (winner) {
        gamesWon[winner] = (gamesWon[winner] || 0) + 1;
        const t0 = rw[1] && rw[1][i * 2];
        const t1 = rw[1] && rw[1][i * 2 + 1];
        const loser = winner === t0 ? t1 : t0;
        if (loser) eliminated.add(loser);
      }
    }

    // Round 3: Elite 8 (1 matchup)
    const winner3 = rw[3] && rw[3][0];
    if (winner3) {
      gamesWon[winner3] = (gamesWon[winner3] || 0) + 1;
      const t0 = rw[2] && rw[2][0];
      const t1 = rw[2] && rw[2][1];
      const loser = winner3 === t0 ? t1 : t0;
      if (loser) eliminated.add(loser);
    }
  });

  // Semifinals (2 games)
  const ff = (bracketData || {}).finalFour || [null, null];
  // Determine which teams played each FF matchup from Elite 8 winners
  const ffMatchups = (window.MM_BRACKET_DATA || { finalFour: [] }).finalFour || [];
  ffMatchups.forEach((slot, i) => {
    const winner = ff[i];
    if (!winner) return;
    gamesWon[winner] = (gamesWon[winner] || 0) + 1;
    // Find the two Elite 8 winners from the relevant regions
    const getE8Winner = (regionName) => {
      const rw = ((bracketData || {}).regions || {})[regionName] || [[], [], [], []];
      return rw[3] && rw[3][0];
    };
    const t0 = getE8Winner(slot.topRegion);
    const t1 = getE8Winner(slot.botRegion);
    const loser = winner === t0 ? t1 : t0;
    if (loser) eliminated.add(loser);
  });

  // Championship (1 game)
  const champ = (bracketData || {}).championship;
  if (champ) {
    gamesWon[champ] = (gamesWon[champ] || 0) + 1;
    const loser = ff[0] && ff[0] !== champ ? ff[0] : (ff[1] !== champ ? ff[1] : null);
    if (loser) eliminated.add(loser);
  }

  // Build result: all bracket teams minus eliminated ones.
  // Store under both the raw name AND the normalized name so player college
  // lookups work regardless of which variant is used (e.g. "Ole Miss" vs "Mississippi").
  const result = {};
  regionsData.forEach(reg => {
    reg.matchups.forEach(mu => {
      [mu.top, mu.bot].forEach(team => {
        if (!eliminated.has(team.name)) {
          const won = gamesWon[team.name] || 0;
          const entry = { gamesWon: won, gamesRemaining: 6 - won };
          result[team.name] = entry;
          const norm = normalizeName(team.name);
          if (norm !== team.name) result[norm] = entry;
        }
      });
    });
  });

  return result;
}

/**
 * For a manager, returns projected additional FPTS from alive players.
 * Uses per-game season stats × remaining games.
 */
function calcProjectedFPTS(managerName) {
  const aliveInfo = getAliveTeamsInfo();
  let totalProj = 0;
  const alivePlayers = [];

  Object.entries(state.drafted).forEach(([pid, d]) => {
    if (d.manager !== managerName) return;
    const p = (state.players || []).find(x => x.id === pid);
    if (!p) return;
    // Try exact match first, then normalized (handles Ole Miss → Mississippi etc.)
    const info = aliveInfo[p.college] || aliveInfo[normalizeName(p.college)];
    if (info && info.gamesRemaining > 0) {
      // Multiply the SEASON per-game rate, never p.stats — once the live
      // feed is running p.stats holds cumulative tournament totals, and
      // projecting off a running total inflates it by games played.
      const rate = p.seasonAvg || p.stats;
      const perGame = calcFPTS(Object.assign({}, p, { stats: rate }));
      const proj = Math.round(perGame * info.gamesRemaining * 10) / 10;
      totalProj += proj;
      alivePlayers.push({ player: p, gamesRemaining: info.gamesRemaining, proj });
    }
  });

  // Sort by proj desc
  alivePlayers.sort((a, b) => b.proj - a.proj);
  return { projected: Math.round(totalProj), alivePlayers };
}

function renderProjectionPanel() {
  const panel = document.getElementById('projPanel');
  const list = document.getElementById('projList');
  if (!panel || !list) return;

  if (state.managers.length === 0 || Object.keys(state.drafted).length === 0) {
    panel.style.display = 'none';
    return;
  }

  const aliveInfo = getAliveTeamsInfo();
  const hasAnyAlive = state.managers.some(m => {
    return Object.entries(state.drafted).some(([pid, d]) => {
      if (d.manager !== m) return false;
      const p = (state.players || []).find(x => x.id === pid);
      return p && aliveInfo[p.college] && aliveInfo[p.college].gamesRemaining > 0;
    });
  });

  if (!hasAnyAlive) {
    panel.style.display = 'block';
    list.innerHTML = '<p class="proj-empty-state">No alive teams in your rosters yet. Projections will appear once bracket games begin.</p>';
    return;
  }

  panel.style.display = 'block';

  const ranked = state.managers.map(m => {
    const { projected, alivePlayers } = calcProjectedFPTS(m);
    const current = managerFPTS(m);
    return { name: m, current, projected, alivePlayers, total: current + projected };
  }).sort((a, b) => b.total - a.total);

  list.innerHTML = ranked.map(m => {
    const playerTags = m.alivePlayers.slice(0, 4).map(ap =>
      '<span class="proj-player-chip">' +
      esc(ap.player.name.split(' ').pop()) +
      ' <span class="proj-chip-games">×' + ap.gamesRemaining + '</span>' +
      '</span>'
    ).join('');
    const extra = m.alivePlayers.length > 4
      ? '<span class="proj-player-more">+' + (m.alivePlayers.length - 4) + ' more</span>'
      : '';

    return '<div class="proj-row">' +
      '<div class="proj-row-main">' +
      '<span class="proj-manager">' + esc(m.name) + '</span>' +
      '<div class="proj-numbers">' +
      '<span class="proj-current">' + m.current + ' pts</span>' +
      '<span class="proj-arrow">+</span>' +
      '<span class="proj-projected">+' + m.projected + '</span>' +
      '<span class="proj-total-label">= ' + m.total + '</span>' +
      '</div>' +
      '</div>' +
      '<div class="proj-bar-wrap">' +
      '<div class="proj-bar-current" style="width:' + Math.min(100, (m.current / Math.max(...ranked.map(r => r.total)) * 100)) + '%"></div>' +
      '<div class="proj-bar-proj" style="width:' + Math.min(100, (m.projected / Math.max(...ranked.map(r => r.total)) * 100)) + '%"></div>' +
      '</div>' +
      (m.alivePlayers.length > 0 ? '<div class="proj-players">' + playerTags + extra + '</div>' : '') +
      '</div>';
  }).join('');
}

// ══════════════════════════════════════════════════════════
// DRAFT AUTOPICK: header button beside the Draft Room / Player Pool tabs
// ══════════════════════════════════════════════════════════
function initFABDraft() {
  const btn = document.getElementById('draftAutopickBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const src = document.getElementById('autopickBtn');
    if (src) src.click();
    else { autoPickForCurrent(); toast('Autopick triggered', 'info'); }
  });
}
