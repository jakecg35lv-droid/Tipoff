// ═══════════════════════════════════════════════════════════════
//  TIPOFF TRIVIA — Daily score distribution ("You beat X% of players")
//
//  POST /dailyStats  {sport:"cbb"|"hs", date:"YYYY-MM-DD", tiers:[7 ints -1..4]}
//     → records one finished Daily (score is recomputed here from tiers),
//       returns {n, below, above, pct}
//  GET  /dailyStats?sport=cbb&date=YYYY-MM-DD&score=N
//     → same numbers without recording (results screen revisited)
//
//  Firestore: dailyStats/{sport}_{date} = { n, s: { "<score>": count } }
//  Clients can't write that collection (rules); only this function does.
//  Anyone can post a fake score — acceptable for a fun stat; the site
//  sends once per Daily per device.
// ═══════════════════════════════════════════════════════════════
const { onRequest } = require('firebase-functions/v2/https');
const admin = require('firebase-admin');

const PTS = [10, 30, 60, 85, 100];
const SPORTS = new Set(['cbb', 'hs']);
const dayStr = d => d.toISOString().slice(0, 10);

function validDate(ds) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ds || '')) return false;
  const now = Date.now(), ok = new Set([-1, 0, 1].map(k => dayStr(new Date(now + k * 864e5))));
  return ok.has(ds);   // client dates are local; allow one day either side of UTC
}
function summarize(data, score) {
  const s = (data && data.s) || {}; let n = 0, below = 0, above = 0;
  for (const [k, c] of Object.entries(s)) { const v = +k; n += c; if (v < score) below += c; else if (v > score) above += c; }
  const others = Math.max(n - 1, 0);
  return { n, below, above, pct: others ? Math.round(below / others * 100) : null };
}

exports.dailyStats = onRequest(
  { cors: [/tipofffantasy\.com$/, /localhost(:\d+)?$/], maxInstances: 10 },
  async (req, res) => {
    try {
      const body = req.method === 'POST' ? (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {})) : req.query;
      const sport = String(body.sport || ''), date = String(body.date || '');
      if (!SPORTS.has(sport) || !validDate(date)) return res.status(400).json({ error: 'bad sport/date' });
      const ref = admin.firestore().collection('dailyStats').doc(`${sport}_${date}`);

      if (req.method === 'GET') {
        const score = parseInt(body.score, 10);
        if (!(score >= 0 && score <= 700)) return res.status(400).json({ error: 'bad score' });
        const snap = await ref.get();
        return res.json(summarize(snap.data(), score));
      }
      if (req.method !== 'POST') return res.status(405).json({ error: 'method' });

      const tiers = body.tiers;
      if (!Array.isArray(tiers) || tiers.length !== 7 || !tiers.every(t => Number.isInteger(t) && t >= -1 && t <= 4))
        return res.status(400).json({ error: 'bad tiers' });
      const score = tiers.reduce((a, t) => a + (t >= 0 ? PTS[t] : 0), 0);
      const inc = admin.firestore.FieldValue.increment(1);
      await ref.set({ n: inc, s: { [String(score)]: inc }, updatedAt: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });
      const snap = await ref.get();
      return res.json({ score, ...summarize(snap.data(), score) });
    } catch (e) {
      console.error('[dailyStats]', e);
      return res.status(500).json({ error: 'server' });
    }
  }
);
