/* Student progress. Always kept in this browser; also synced to the student's own private
   place in the artifact's database when the page is opened signed in on claude.ai. */
(function () {
"use strict";
const KEY = "twenty-one-school";
const listeners = new Set();
const blank = () => ({ v: 2, epoch: 0, name: "", board: false, last: "", start: "", at: { name: 0, board: 0, last: 0, start: 0, casino: 0 }, days: {}, lessons: {}, exams: {}, certs: {}, miss: {}, drills: {}, spots: {}, daily: {}, today: { day: "", marks: [] }, play: { hands: 0, net: 0, best: 0, total: 0 },
  // the table: rounds, result in units, moves graded, points, moves by topic; tournaments. week: the challenge, by week. watch: hands watched
  // luck or skill, in units: rounds measured (k), their result, what perfect play would have brought, what mistakes cost, the bets and their squares. skill: [rounds, bet, cost of mistakes] by week
  table: { hands: 0, net: 0, n: 0, p: 0, topics: {}, sng: 0, won: 0, paid: 0, k: 0, res: 0, odds: 0, cost: 0, bet: 0, sq: 0 }, week: {}, watch: {}, skill: {},
  // the casino the student goes to: its name, and the rules of its table (r) once they are set
  casino: { name: "" },
  // squares of the strategy chart [asked, right, right in a row, day]; the 60-second sprint; cards of the deck with the time they were earned
  cells: {}, sprint: { best: 0, n: 0, at: 0 }, cards: {},
  // the table test, thirty hands without a coach: the best result in percent, how many tries, when the best one was
  test: { best: 0, n: 0, at: 0 },
  // counting: decks counted down, how many right, the fastest right one in seconds; counts asked at the table and how many were right
  count: { decks: 0, right: 0, fast: 0, asked: 0, hit: 0 },
  // the plan: sessions a week, minutes each, when that was chosen; the week it is made for, when, its tasks [kind, what, how many, counted from, session], and earlier weeks [week, done, of]
  plan: { days: 0, min: 0, at: 0, wk: "", made: 0, list: [], past: [] } });
const isDay = k => typeof k === "string" && /^\d{4}-\d\d-\d\d$/.test(k), isWeek = k => typeof k === "string" && /^\d{4}-\d\d$/.test(k);
const isObj = o => o && typeof o === "object" && !Array.isArray(o);
// the same text for the same progress, whatever order it was written in
const canon = x => Array.isArray(x) ? `[${x.map(canon)}]` : isObj(x) ? `{${Object.keys(x).filter(k => x[k] !== undefined).sort().map(k => JSON.stringify(k) + ":" + canon(x[k]))}}` : JSON.stringify(x);

// the rules of a table, checked one by one. Nothing comes back when there are none
const tableRules = r => isObj(r) ? { decks: [1, 2, 4, 6, 8].includes(r.decks) ? r.decks : 6, bj: r.bj === 1.2 ? 1.2 : 1.5, s17: r.s17 !== false, das: r.das !== false, ls: r.ls === true, dbl: ["9-11", "10-11"].includes(r.dbl) ? r.dbl : "any", peek: r.peek !== false } : undefined;
function clean(raw) {
  const s = blank(); if (!isObj(raw)) return s;
  s.epoch = Number.isFinite(raw.epoch) ? raw.epoch : 0;
  s.name = typeof raw.name === "string" ? raw.name.slice(0, 40) : "";
  s.board = raw.board === true; s.last = typeof raw.last === "string" ? raw.last : ""; s.start = typeof raw.start === "string" ? raw.start : "";
  const n = x => Number.isFinite(x) ? x : 0;
  if (isObj(raw.at)) for (const k in s.at) s.at[k] = n(raw.at[k]);
  if (isObj(raw.days)) for (const k in raw.days) if (isDay(k)) s.days[k] = Math.max(0, n(raw.days[k]));
  if (isObj(raw.exams)) for (const k in raw.exams) { const x = raw.exams[k]; if (isObj(x)) s.exams[k] = { best: n(x.best), tries: n(x.tries) }; }
  if (isObj(raw.miss)) for (const k in raw.miss) { const x = raw.miss[k]; if (isObj(x)) s.miss[k] = { b: n(x.b), due: isDay(x.due) ? x.due : "", at: n(x.at) }; }
  if (isObj(raw.lessons)) for (const k in raw.lessons) { const l = raw.lessons[k]; if (isObj(l)) s.lessons[k] = { best: n(l.best), done: n(l.done), tries: n(l.tries) }; }
  if (isObj(raw.drills)) for (const k in raw.drills) { const d = raw.drills[k]; if (isObj(d)) s.drills[k] = { n: n(d.n), right: n(d.right), streak: n(d.streak), best: n(d.best) }; }
  if (isObj(raw.spots)) for (const k in raw.spots) { const p = raw.spots[k]; if (isObj(p) && ["best", "ok", "mistake"].includes(p.g)) s.spots[k] = { g: p.g, at: n(p.at) }; }
  if (isObj(raw.daily)) for (const k in raw.daily) if (isDay(k)) s.daily[k] = n(raw.daily[k]);
  if (isObj(raw.today) && isDay(raw.today.day) && Array.isArray(raw.today.marks)) s.today = { day: raw.today.day, marks: raw.today.marks.slice(0, 5).map(n) };
  if (isObj(raw.play)) for (const k in s.play) s.play[k] = n(raw.play[k]);
  if (isObj(raw.certs)) for (const k in raw.certs) s.certs[k] = n(raw.certs[k]);
  if (isObj(raw.table)) { for (const k in s.table) if (k !== "topics") s.table[k] = n(raw.table[k]); if (isObj(raw.table.topics)) for (const k in raw.table.topics) { const t = raw.table.topics[k]; if (isObj(t)) s.table.topics[k] = { n: n(t.n), p: n(t.p) }; } }
  if (isObj(raw.week)) for (const k in raw.week) { const w = raw.week[k]; if (isWeek(k) && isObj(w)) s.week[k] = { score: n(w.score), net: n(w.net), at: n(w.at), ...(Array.isArray(w.h) ? { h: w.h.slice(0, 15).filter(Array.isArray).map(x => [n(x[0]), n(x[1])]) } : {}) }; }
  if (isObj(raw.count)) for (const k in s.count) s.count[k] = n(raw.count[k]);
  if (isObj(raw.cells)) for (const k in raw.cells) { const c = raw.cells[k]; if (/^(AA|TT|A[2-9]|\d\d?)-(10|[1-9])$/.test(k) && Array.isArray(c)) s.cells[k] = [n(c[0]), n(c[1]), n(c[2]), n(c[3])]; }
  if (isObj(raw.skill)) Object.keys(raw.skill).filter(isWeek).sort().slice(-40).forEach(k => { const w = raw.skill[k]; if (Array.isArray(w)) s.skill[k] = [n(w[0]), n(w[1]), n(w[2])]; });
  for (const x of ["sprint", "test"]) if (isObj(raw[x])) for (const k in s[x]) s[x][k] = n(raw[x][k]);
  if (isObj(raw.cards)) for (const k in raw.cards) if (/^[A2-9TJQK][shdc]$/.test(k) && n(raw.cards[k])) s.cards[k] = n(raw.cards[k]);
  if (isObj(raw.watch)) for (const k in raw.watch) s.watch[k] = n(raw.watch[k]);
  if (isObj(raw.casino)) { const r = tableRules(raw.casino.r); s.casino = { name: typeof raw.casino.name === "string" ? raw.casino.name.slice(0, 40) : "", ...(r ? { r } : {}) }; }
  if (isObj(raw.plan)) {
    const p = raw.plan, q = s.plan; for (const k of ["days", "min", "at", "made"]) q[k] = n(p[k]); if (isWeek(p.wk)) q.wk = p.wk;
    if (Array.isArray(p.list)) q.list = p.list.filter(t => Array.isArray(t) && typeof t[0] === "string").slice(0, 80).map(t => [t[0].slice(0, 12), typeof t[1] === "string" ? t[1].slice(0, 60) : "", n(t[2]), n(t[3]), n(t[4])]);
    if (Array.isArray(p.past)) q.past = p.past.filter(x => Array.isArray(x) && isWeek(x[0])).slice(0, 12).map(x => [x[0], n(x[1]), n(x[2])]);
  }
  return s;
}
// Two copies of one student's progress become one. A reset (higher epoch) wins outright.
function merge(a, b) {
  if (a.epoch !== b.epoch) return clean(a.epoch > b.epoch ? a : b);
  const m = clean(a);
  // single settings: the copy that changed last decides
  const newer = k => b.at[k] > a.at[k]; m.name = newer("name") ? b.name : a.name || b.name; m.board = newer("board") ? b.board : a.board; m.last = newer("last") ? b.last : a.last || b.last; m.start = newer("start") ? b.start : a.start || b.start; if (newer("casino")) m.casino = clean({ casino: b.casino }).casino;
  for (const k in m.at) m.at[k] = Math.max(a.at[k], b.at[k]);
  for (const k in b.exams) { const x = m.exams[k], y = b.exams[k]; m.exams[k] = x ? { best: Math.max(x.best, y.best), tries: Math.max(x.tries, y.tries) } : { ...y }; }
  for (const k in b.miss) { const x = m.miss[k], y = b.miss[k]; if (!x || y.at > x.at) m.miss[k] = { ...y }; }
  for (const k in b.days) m.days[k] = Math.max(m.days[k] || 0, b.days[k]);
  for (const k in b.daily) m.daily[k] = Math.max(m.daily[k] || 0, b.daily[k]);
  if (b.today.day > m.today.day || (b.today.day === m.today.day && b.today.marks.length > m.today.marks.length)) m.today = { day: b.today.day, marks: b.today.marks.slice() };
  for (const k in b.lessons) { const x = m.lessons[k], y = b.lessons[k]; m.lessons[k] = !x ? { ...y } : { best: Math.max(x.best, y.best), done: x.done && y.done ? Math.min(x.done, y.done) : x.done || y.done, tries: Math.max(x.tries, y.tries) }; }
  for (const k in b.drills) { const x = m.drills[k], y = b.drills[k]; if (!x || y.n > x.n) m.drills[k] = { ...y, best: Math.max(y.best, x ? x.best : 0) }; else x.best = Math.max(x.best, y.best); }
  for (const k in b.spots) { const x = m.spots[k], y = b.spots[k]; if (!x || y.at > x.at) m.spots[k] = { ...y }; }
  if (b.play.hands > m.play.hands) m.play = { ...b.play };
  for (const k in b.certs) m.certs[k] = m.certs[k] ? Math.min(m.certs[k], b.certs[k]) : b.certs[k];
  { const x = m.table, y = b.table, big = y.hands > x.hands ? y : x; m.table = { ...big, topics: { ...big.topics } }; for (const k of ["sng", "won", "paid"]) m.table[k] = Math.max(x[k], y[k]); }
  for (const k in b.week) { const x = m.week[k], y = b.week[k]; if (!x || y.at < x.at) m.week[k] = { ...y }; } // the first try is the one that counts
  { const x = m.count, y = b.count; m.count = { ...(y.decks + y.asked > x.decks + x.asked ? y : x), fast: x.fast && y.fast ? Math.min(x.fast, y.fast) : x.fast || y.fast }; }
  for (const k in b.watch) m.watch[k] = m.watch[k] ? Math.min(m.watch[k], b.watch[k]) : b.watch[k];
  for (const k in b.cells) { const x = m.cells[k], y = b.cells[k]; if (!x || (y[0] - x[0] || y[3] - x[3] || y[1] - x[1] || y[2] - x[2]) > 0) m.cells[k] = y.slice(); } // the copy with more answers
  for (const k in b.skill) if (!m.skill[k] || b.skill[k][0] > m.skill[k][0]) m.skill[k] = b.skill[k].slice();
  for (const k in m.sprint) m.sprint[k] = Math.max(a.sprint[k], b.sprint[k]);
  { const x = a.test, y = b.test, top = y.best > x.best || y.best === x.best && y.at < x.at ? y : x; m.test = { best: top.best, n: Math.max(x.n, y.n), at: top.at }; }
  for (const k in b.cards) m.cards[k] = m.cards[k] ? Math.min(m.cards[k], b.cards[k]) : b.cards[k];
  { // the plan chosen last counts; of the same plan the later week; and within a week the list that was made first, with any session added to it
    const x = m.plan, y = b.plan, past = {}, take = y.at !== x.at ? y.at > x.at : y.wk !== x.wk ? y.wk > x.wk : y.made !== x.made ? y.made > 0 && (!x.made || y.made < x.made) : y.list.length > x.list.length;
    [...x.past, ...y.past].forEach(r => { if (!past[r[0]] || r[1] > past[r[0]][1]) past[r[0]] = r; }); m.plan = { ...(take ? y : x), past: Object.values(past).sort((r, s) => r[0] < s[0] ? 1 : -1).slice(0, 12) }; }
  return m;
}

/* ---------- this browser ---------- */
const listed = (o, by) => Object.entries(o).map(([id, x]) => ({ id, ...x })).sort(by);
let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
let S = clean(saved);
let kept = true; // false when this browser refuses to store anything
const local = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); kept = true; } catch (e) { kept = false; } };
try { localStorage.setItem(KEY + "-try", "1"); localStorage.removeItem(KEY + "-try"); } catch (e) { kept = false; }

/* ---------- the notebook: hands worth keeping, and the log of casino visits ---------- */
const MOST = { hands: 40, nights: 300 };
function tidyBook(raw) {
  const b = { v: 1, hands: {}, nights: {}, gone: {} }, n = x => Number.isFinite(x) ? x : 0, t = (x, k) => typeof x === "string" ? x.slice(0, k) : ""; if (!isObj(raw)) return b;
  if (isObj(raw.gone)) Object.entries(raw.gone).filter(x => Number.isFinite(x[1])).sort((x, y) => y[1] - x[1]).slice(0, 400).forEach(([k, v]) => { b.gone[k] = v; });
  // the newest are kept; whatever was deleted later than it was changed stays away
  const take = (name, f) => { if (isObj(raw[name])) Object.entries(raw[name]).filter(([k, x]) => isObj(x) && /^[a-z0-9]{1,24}$/.test(k) && !(b.gone[k] >= n(x.at))).sort((x, y) => n(y[1].on || y[1].at) - n(x[1].on || x[1].at)).slice(0, MOST[name]).forEach(([k, x]) => { const y = f(x); if (y) b[name][k] = y; }); };
  take("hands", x => isObj(x.r) && JSON.stringify(x.r).length < 8000 ? { r: x.r, kind: t(x.kind, 12), title: t(x.title, 60), note: t(x.note, 500), net: n(x.net), g: ["best", "ok", "mistake"].includes(x.g) ? x.g : "", on: n(x.on), at: n(x.at) } : null);
  take("nights", x => isDay(x.d) ? { d: x.d, title: t(x.title, 60), buy: n(x.buy), out: n(x.out), hours: n(x.hours), bet: n(x.bet), stop: n(x.stop), kept: n(x.kept), note: t(x.note, 500), on: n(x.on), at: n(x.at) } : null);
  return b;
}
function joinBook(a, b) {
  const m = { hands: { ...a.hands }, nights: { ...a.nights }, gone: { ...a.gone } }; for (const k in b.gone) m.gone[k] = Math.max(m.gone[k] || 0, b.gone[k]);
  for (const name of ["hands", "nights"]) for (const k in b[name]) if (!m[name][k] || b[name][k].at > m[name][k].at) m[name][k] = b[name][k]; return tidyBook(m);
}
// one more document that lives in this browser and, signed in, in the student's own private place
function synced(key, tidy, join, what) {
  let V = tidy(null), doc = null, live = false, sending = false, more = false, sent = "", timer = 0; try { V = tidy(JSON.parse(localStorage.getItem(key))); } catch (e) {}
  const nothing = canon(tidy(null)), keep = () => { try { localStorage.setItem(key, JSON.stringify(V)); } catch (e) {} }, soon = ms => { clearTimeout(timer); timer = setTimeout(send, ms); };
  async function send() {
    if (!live || !doc) return; if (sending) { more = true; return; } const body = canon(V); if (body === sent || body === nothing && !sent) return; sending = true;
    try { await doc.set(JSON.parse(body)); sent = body; } catch (e) { const c = e && e.code; if (c === "invalid_argument" || GONE.test(c)) live = false; else soon(15000); }
    sending = false; if (more) { more = false; send(); }
  }
  window.addEventListener("storage", e => { if (e.key === key && e.newValue) { try { V = join(V, tidy(JSON.parse(e.newValue))); tell(what); } catch (x) {} } });
  return { get v() { return V; }, change(f) { f(V); V = tidy(V); keep(); soon(800); tell(what); }, take(raw) { V = join(V, tidy(raw)); keep(); soon(800); tell(what); },
    connect(d) { doc = d; d.onSnapshot(snap => {
      if (snap.metadata.hasPendingWrites || snap.metadata.fromCache && !snap.exists) return;
      if (snap.exists) { const before = canon(V), stored = tidy(snap.data()); V = join(V, stored); const now = canon(V); sent = canon(stored); if (now !== before) { keep(); tell(what); } }
      if (!snap.metadata.fromCache) { live = true; send(); }
    }, () => { live = false; }); } };
}

/* ---------- days, XP and levels ---------- */
const dayKey = d => { d = d || new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const shift = (key, n) => { const [y, m, d] = key.split("-").map(Number); return dayKey(new Date(y, m - 1, d + n)); };
// today as a number, to count the days between two answers
const dayNo = () => { const [y, m, d] = dayKey().split("-").map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 864e5); };
const xp = () => Object.values(S.days).reduce((a, b) => a + b, 0);
function streak() { let k = dayKey(), n = 0; if (!S.days[k]) k = shift(k, -1); while (S.days[k]) { n++; k = shift(k, -1); } return n; }
function weekXp() { let n = 0; const now = new Date(), back = (now.getDay() + 6) % 7; for (let i = 0; i <= back; i++) n += S.days[shift(dayKey(), -i)] || 0; return n; }
const LEVELS = [[0, "New to the table"], [150, "Rookie"], [500, "Regular"], [1100, "Chart player"], [2000, "Steady hand"], [3200, "Card counter"], [4800, "Shoe reader"], [7000, "Pit boss's worry"]];
function level() { const x = xp(); let i = 0; while (i + 1 < LEVELS.length && x >= LEVELS[i + 1][0]) i++; const lo = LEVELS[i][0], hi = LEVELS[i + 1] ? LEVELS[i + 1][0] : null; return { n: i + 1, name: LEVELS[i][1], xp: x, next: hi, nextName: hi ? LEVELS[i + 1][1] : "", frac: hi ? (x - lo) / (hi - lo) : 1 }; }

/* ---------- changes ---------- */
let pushTimer = 0;
function changed(quiet) { local(); clearTimeout(pushTimer); pushTimer = setTimeout(push, 1500); if (!quiet) listeners.forEach(f => f()); }
function addXp(n) { if (n > 0) { const k = dayKey(); S.days[k] = (S.days[k] || 0) + n; } }

const api = {
  get s() { return S; }, get kept() { return kept; }, dayKey, dayNo, shift, xp, streak, weekXp, level, LEVELS,
  on(f) { listeners.add(f); }, addXp(n) { addXp(n); changed(); },
  passed: id => !!(S.lessons[id] && S.lessons[id].done),
  lesson(id, score) {
    const l = S.lessons[id] || (S.lessons[id] = { best: 0, done: 0, tries: 0 }), first = !l.done, better = score > l.best;
    l.tries++; l.best = Math.max(l.best, score); let gain = 0;
    if (score >= 70 && first) { l.done = Date.now(); gain = 40 + (score === 100 ? 10 : 0); } else if (better) gain = 5;
    addXp(gain); changed(); return { gain, first: first && score >= 70 };
  },
  visit(id) { if (S.last !== id) { S.last = id; S.at.last = Date.now(); changed(true); } },
  // the course the placement test chose
  place(id) { S.start = id; S.at.start = Date.now(); changed(true); },
  // the final exam of a course: the first pass earns the certificate
  exam(id, score) {
    const x = S.exams[id] || (S.exams[id] = { best: 0, tries: 0 }), better = score > x.best, first = score >= 75 && !S.certs[id]; let gain = 0;
    x.tries++; x.best = Math.max(x.best, score); if (first) { S.certs[id] = Date.now(); gain = 100; } else if (better && score >= 75) gain = 10;
    addXp(gain); changed(); return { gain, first };
  },
  // missed questions come back the same day, then after 3 and 10 days, until they are right each time
  missed(key) { S.miss[key] = { b: 0, due: dayKey(), at: Date.now() }; changed(true); },
  reviewed(key, ok) { const m = S.miss[key]; if (!m) return; m.at = Date.now(); m.b = ok ? m.b + 1 : 0; m.due = !ok ? shift(dayKey(), 1) : m.b > 2 ? "" : shift(dayKey(), m.b === 1 ? 3 : 10); changed(true); },
  due() { const t = dayKey(); return Object.keys(S.miss).filter(k => S.miss[k].due && S.miss[k].due <= t && api.known(k)).sort((a, b) => S.miss[a].at - S.miss[b].at); },
  waiting: () => Object.keys(S.miss).filter(k => S.miss[k].due && api.known(k)).length,
  known: () => true, // drills.js: does this question still exist?
  answer(drill, good, xpGain) {
    const d = S.drills[drill] || (S.drills[drill] = { n: 0, right: 0, streak: 0, best: 0 });
    d.n++; if (good) { d.right++; d.streak++; d.best = Math.max(d.best, d.streak); } else d.streak = 0;
    addXp(xpGain == null ? (good ? 2 : 0) : xpGain); changed(); return d;
  },
  spot(id, g) { S.spots[id] = { g, at: Date.now() }; changed(); },
  // today's five can be left halfway: the answers so far are kept, so the first try is the one that counts
  begun: key => S.today.day === key ? S.today.marks.slice() : [],
  mark(key, points) { if (S.today.day !== key) S.today = { day: key, marks: [] }; S.today.marks.push(points); changed(true); },
  daily(key, score) { if (S.daily[key] == null) { S.daily[key] = score; addXp(10); changed(); return true; } return false; },
  play(r) { S.play.hands++; S.play.net = Math.round((S.play.net + r.net) * 10) / 10; S.play.best += r.agreed; S.play.total += r.n; addXp(3); changed(); },
  // one round at the table. net in units; moves: [{ t: topic, g: grade }] without the ones made with the coach's help. bet, odds and cost in units and the week, when luck and skill were measured
  table(r) {
    const t = S.table; t.hands++; t.net = Math.round((t.net + r.net) * 10) / 10; r.moves.forEach(m => { const p = m.g === "best" ? 1 : m.g === "ok" ? .5 : 0, x = t.topics[m.t] || (t.topics[m.t] = { n: 0, p: 0 }); t.n++; t.p += p; x.n++; x.p += p; });
    if (r.bet) { const cut = x => Math.round(x * 1000) / 1000, w = S.skill[r.week] || (S.skill[r.week] = [0, 0, 0]); t.k++; t.res = cut(t.res + r.net); t.odds = cut(t.odds + r.odds); t.cost = cut(t.cost + r.cost); t.bet = cut(t.bet + r.bet); t.sq = cut(t.sq + (r.sq || r.bet * r.bet)); w[0]++; w[1] = cut(w[1] + r.bet); w[2] = cut(w[2] + r.cost); }
    addXp(!r.moves.length ? 1 : r.moves.length > 1 && r.moves.every(m => m.g === "best") ? 4 : 2); changed();
  },
  tourney(place, paid) { const t = S.table; t.sng++; if (place === 1) t.won++; if (paid) t.paid++; addXp(place === 1 ? 40 : paid ? 20 : 10); changed(); },
  // a deck counted down: seconds, and whether the count was right
  counted(ok, secs) { const c = S.count; c.decks++; if (ok) { c.right++; if (!c.fast || secs < c.fast) c.fast = Math.round(secs); addXp(secs <= 40 ? 12 : 8); } else addXp(2); changed(); return c; },
  askedCount(ok) { const c = S.count; c.asked++; if (ok) { c.hit++; addXp(2); } changed(true); },
  // the challenge of a week counts once
  weekly(key, score, net, h) { if (S.week[key]) return false; S.week[key] = { score, net, at: Date.now(), h: h || [] }; addXp(50); changed(); return true; },
  watched(id) { if (S.watch[id]) return false; S.watch[id] = Date.now(); addXp(10); changed(); return true; },
  // an answer about one square of the strategy chart, such as "16-10"
  square(key, ok) { const c = S.cells[key] || (S.cells[key] = [0, 0, 0, 0]); c[0]++; if (ok) { c[1]++; c[2]++; } else c[2] = 0; c[3] = dayNo(); changed(true); },
  sprint(score) { const s = S.sprint; s.n++; if (score > s.best) { s.best = score; s.at = Date.now(); } addXp(score >= 10 ? 10 : 5); changed(); return s.best; },
  // the table test: a first pass is worth as much as an exam
  tested(score, pass) { const t = S.test, first = score >= pass && t.best < pass; t.n++; if (score > t.best) { t.best = score; t.at = Date.now(); } addXp(first ? 100 : 20); changed(); return first; },
  earn(ids) { ids.forEach(id => { if (!S.cards[id]) S.cards[id] = Date.now(); }); changed(true); },
  plan(p, quiet) { S.plan = { ...S.plan, ...p }; changed(quiet); },
  name(v) { S.name = v.trim().slice(0, 40); S.at.name = Date.now(); changed(true); },
  // the casino the student goes to: { name, r }. Without r the rules of the school count
  casino(x) { S.casino = clean({ casino: x }).casino; S.at.casino = Date.now(); changed(true); },
  reset() { const e = S.epoch + 1, { name, casino, at } = S; S = blank(); S.epoch = e; S.name = name; S.at.name = Date.now(); S.casino = casino; S.at.casino = at.casino; leaveBoard(); },
  // a progress code moves everything between the website and the Mac app
  exportCode() { const b = new TextEncoder().encode(JSON.stringify({ ...S, book: book.v })); let t = ""; b.forEach(x => t += String.fromCharCode(x)); return "TOS1." + btoa(t); },
  importCode(code) {
    code = String(code).replace(/\s+/g, ""); if (!code.startsWith("TOS1.")) throw new Error("not a progress code");
    const raw = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.slice(5)), c => c.charCodeAt(0))));
    if (!isObj(raw) || raw.v !== 2) throw new Error("not a progress code");
    const inc = clean(raw); inc.epoch = S.epoch; S = merge(S, inc); changed(); if (isObj(raw.book)) book.take(raw.book);
  },
  // "synced": saved to the account, "view": may look at the board but not save here, "local": this browser only
  cloud: { state: "local", me: null, owner: false, rows: [] },
  joinBoard, leaveBoard
};

const book = synced("twenty-one-notebook", tidyBook, joinBook, "book"), fresh = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
api.book = {
  hands: () => listed(book.v.hands, (a, b) => b.on - a.on), nights: () => listed(book.v.nights, (a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : b.on - a.on), hand: id => book.v.hands[id] ? { id, ...book.v.hands[id] } : null, night: id => book.v.nights[id] ? { id, ...book.v.nights[id] } : null,
  save(kind, item, id) { const now = Date.now(); id = id || fresh(); book.change(b => { const old = b[kind][id]; b[kind][id] = { ...old, ...item, on: old ? old.on : now, at: now }; }); return id; },
  drop(kind, id) { book.change(b => { delete b[kind][id]; b.gone[id] = Date.now(); }); }, full: () => Object.keys(book.v.hands).length >= MOST.hands
};
// what the class, the live table and the coach need to reach the shared data: null until somebody is signed in
api.link = () => db && uid ? { db, user, uid, write: ready } : null;

/* ---------- claude.ai: private sync and the friends board ---------- */
let db = null, user = null, uid = null, mine = null, ready = false, writing = false, again = false, boardDoc = null, lastSent = "";
const tell = what => listeners.forEach(f => f(what)); // "sync": progress came from elsewhere, "status": signed in or not, "board": the friends board changed
const status = s => { if (api.cloud.state !== s) { api.cloud.state = s; tell("status"); } };
const EMPTY = canon(blank()), GONE = /^(quota_exceeded|revoked|not_granted|capability_disabled|capability_removed|transform_error)$/;
async function connect() {
  if (!window.claude || !window.claude.use) return;
  [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
  if (!db || !user) return;
  const own = user.isOwner ? user.isOwner() : false; uid = await user.id(); if (!uid) return;
  api.cloud.me = uid; api.cloud.owner = await own === true; tell("link");
  db.collection("class").onSnapshot(snap => {
    api.cloud.rows = snap.docs.map(d => { const x = d.data() || {}, n = v => Number.isFinite(v) ? v : 0; return { id: d.id, name: typeof x.name === "string" ? x.name.slice(0, 40) : "", xp: n(x.xp), lessons: n(x.lessons), streak: n(x.streak), week: n(x.week), day: typeof x.day === "string" ? x.day : "", daily: Number.isFinite(x.daily) ? x.daily : null, test: n(x.test) }; });
    tell("board");
  }, () => {});
  if (user.can && await user.can("data.write") === false) return status("view");
  mine = db.doc("data/users/" + uid + "/progress"); boardDoc = db.doc("class/" + uid); book.connect(db.doc("data/users/" + uid + "/notebook"));
  // read what is stored before writing anything
  mine.onSnapshot(snap => {
    if (snap.metadata.fromCache && !snap.exists) return;
    if (snap.metadata.hasPendingWrites) return;
    if (snap.exists) { const before = canon(S), stored = clean(snap.data()); S = merge(S, stored); const now = canon(S); if (now === canon(stored)) lastSent = now; if (now !== before) { local(); tell("sync"); } }
    if (!snap.metadata.fromCache && !ready && api.cloud.state !== "view") { ready = true; status("synced"); push(); }
  }, () => { ready = false; status("local"); });
}
// friends see names from their Claude accounts; the name a student typed stands in where that is not shown
const boardRow = () => { const k = dayKey(); const r = { name: S.name, xp: xp(), lessons: Object.values(S.lessons).filter(l => l.done).length, streak: streak(), week: weekXp(), day: k }; if (S.daily[k] != null) r.daily = S.daily[k]; if (window.Test && window.Test.passed()) r.test = S.test.best; return r; };
async function push() {
  if (!ready || !mine) return;
  if (writing) { again = true; return; }
  const body = canon(S); if (body === lastSent || body === EMPTY) return;
  writing = true;
  try {
    await mine.set(JSON.parse(body)); if (S.board) await boardDoc.set(boardRow()); lastSent = body;
  } catch (e) {
    // a refused write means that this person may only look; other lasting errors leave the progress in this browser
    const c = e && e.code; if (c === "invalid_argument" || GONE.test(c)) { ready = false; status(c === "invalid_argument" ? "view" : "local"); } else { clearTimeout(pushTimer); pushTimer = setTimeout(push, 15000); }
  }
  writing = false; if (again) { again = false; push(); }
}
const onBoard = v => { S.board = v; S.at.board = Date.now(); changed(); };
// the page hears of the new row before set() returns, so the board is drawn once more when the answer is known
async function joinBoard() { if (!ready) return false; try { await boardDoc.set(boardRow()); onBoard(true); tell("board"); return true; } catch (e) { return false; } }
async function leaveBoard() { onBoard(false); if (boardDoc && ready) { try { await boardDoc.delete(); } catch (e) {} } }
api.names = async ids => { if (!user) return {}; try { return await user.profiles(ids); } catch (e) { return {}; } };

window.Store = api;
connect().catch(() => {});
// another tab of the same browser
window.addEventListener("storage", e => { if (e.key === KEY && e.newValue) { try { S = merge(S, clean(JSON.parse(e.newValue))); tell("sync"); } catch (x) {} } });
})();
