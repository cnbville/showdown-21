/* content/_watch.js -> site/content/watch.js: rounds become records, and everything that can be checked is checked:
   every card is used, every move is possible, your moves are the coach's, a question about a move is answered by the move that follows, the counts are right.
   node tools/build-watch.js [-v]   (-v prints every step next to the table) */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), js = path.join(root, "site", "js"), B = require(path.join(js, "bj.js")), R = require(path.join(js, "round.js")), C = require(path.join(js, "coach.js")), signs = require("./signs.js"), src = require("../content/_watch.js"), v = process.argv.includes("-v");
let bad = 0; const no = (id, m) => { bad++; console.log("BAD " + id + ": " + m); }, cs = s => s.trim() ? s.trim().split(/\s+/) : [], show = l => l.map(B.label).join(" ");
const courses = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(root, "content", "_syllabus.json"))).courses.map(c => [c.id, JSON.parse(fs.readFileSync(path.join(root, "content", c.id + ".json")))]));

// the short form of a round -> a record for Round.told. The dealer's steps are added here
function make(id, h, before) {
  const seats = h.t.split(" | ").map(s => { const m = s.match(/^(\w+) (\d+)(?:\/(\d+))?:\s*(.*)$/); if (!m) throw new Error(id + ": seat " + s); return { name: m[1], bet: +m[2], chips: +(m[3] || 200), cards: cs(m[4]) }; }), inn = seats.filter(s => s.bet), d = cs(h.d), y = h.y || 0, rules = B.rules(h.rules);
  if (seats[y].name !== "You") no(id, "your seat is " + seats[y].name); [...inn.flatMap(s => s.cards), ...d, ...cs(h.w)].forEach(c => { if (!B.isCard(c)) no(id, "no card: " + c); }); if (inn.some(s => s.cards.length !== 2) || d.length !== (rules.peek ? 2 : 1)) no(id, "two cards each");
  const cards = [...inn.map(s => s.cards[0]), d[0], ...inn.map(s => s.cards[1]), ...d.slice(1), ...cs(h.w)], r = { rules: h.rules || {}, seats: seats.map(s => s.name), y, bets: seats.map(s => s.bet), chips: seats.map(s => s.chips), cards, a: cs(h.a) };
  if (h.on) { r.rc = before.rc + R.rc(R.told(before, 99)); r.left = before.left - before.cards.length / 52; } else if (h.rc != null) { r.rc = h.rc; r.left = h.left; }
  const players = r.a.length, size = R.told(r, -1).shoe.length; let T = R.told(r, 99); while (T.phase === "dealer" && r.a.length < 60) { r.a.push("deal"); T = R.told(r, 99); }
  if (inn.length > 1 || r.bets[y]) if (T.phase !== "over" && r.a.length) no(id, "the round is not finished: " + T.phase); if (T.phase === "over" && size - T.shoe.length !== cards.length) no(id, `${cards.length} cards given, ${size - T.shoe.length} used`);
  r.a.forEach((m, k) => { const t = R.told(r, k); // your own moves against the coach
    if (m.startsWith("ins")) { const g = C.gradeInsurance(+m.slice(4).split(",")[y] > 0, tcOf(r, t), rules); if (g.grade !== "best") no(id, "insurance: " + g.why); }
    else if (m !== "deal" && t.turn.s === y) { const g = C.grade(R.hand(t).cards, R.up(t), t.rules, R.legal(t), m, tcOf(r, t)); if (g.grade !== "best") no(id, `move ${k} ${m}: ${g.why}`); }
    else if (m !== "deal" && v) { const g = C.grade(R.hand(t).cards, R.up(t), t.rules, R.legal(t), m); if (g.grade !== "best") console.log(`  (${r.seats[t.turn.s]} plays ${m}, the coach would ${g.best})`); } });
  return { r, players };
}
const running = (r, t) => r.rc + R.rc(t), half = t => B.halfDecks(t.shoe.length + (t.dealer.hole ? 1 : 0)), tcOf = (r, t) => r.rc == null ? undefined : B.trueCount(running(r, t), half(t));
const NAME = { hit: "Hit", stand: "Stand", double: "Double", split: "Split", surrender: "Surrender" };

const out = src.map(x => {
  const l = (courses[x.course] || { lessons: [] }).lessons.find(l => l.id === x.lesson); if (!l) no(x.id, "no lesson " + x.lesson); const hands = []; x.hands.forEach((h, i) => hands.push(make(`${x.id} round ${i + 1}`, h, i && hands[i - 1].r)));
  let h = 0, was = -2; const steps = x.steps.map((s, j) => {
    if (s.h != null && s.h !== h) { h = s.h; was = -2; } const { r, players } = hands[h], n = r.a.length, at = s.at === "end" ? n : typeof s.at === "string" ? players + 1 + +s.at.slice(1) : s.at, w = `${x.id} step ${j + 1}`; if (at < was || at > n) no(w, `at ${at} after ${was}, the round has ${n} moves`); was = at;
    const t = R.told(r, at), text = s.say || s.ask, all = JSON.stringify(s); if (!text || text.length > 330) no(w, "text " + (text || "").length); if (/[\u2013\u2014]/.test(all)) no(w, "a long dash"); if (/\b(he|she|him|her|his|hers)\b/i.test(all)) no(w, "he or she"); if (/\bbreaks?\b/i.test(all.replace(/a break/g, ""))) no(w, "break");
    if (/\bnot (just|only|simply)\b/i.test(all)) no(w, "not only"); [text, s.why].filter(Boolean).forEach(q => q.split(/(?<=[.!?:])\s+/).forEach(z => { if (z.split(/\s+/).length > 28) no(w, "a long sentence: " + z); }));
    if (s.ask) {
      if (!s.opts || !s.opts[s.right] || !s.why || s.why.length > 330 || s.opts.some(o => o.length > 60)) no(w, "question"); const m = r.a[at];
      if (s.opts.some(o => /^(Hit|Stand|Double|Split|Surrender)$/.test(o)) && (t.phase !== "play" || t.turn.s !== r.y || s.opts[s.right] !== NAME[m])) no(w, `the answer "${s.opts[s.right]}" is not the move ${m}`);
      if (s.opts.some(o => /^(Hit|Stand|Double|Split|Surrender)$/.test(o))) { const L = R.legal(t); if (L) s.opts.forEach(o => { if (!L[o.toLowerCase()]) no(w, o + " is not possible"); }); }
      if (t.phase === "ins" && /insure|offer/.test(s.ask) && (+m.slice(4).split(",")[r.y] > 0) !== /^Yes/.test(s.opts[s.right])) no(w, "insurance answer"); if (/running count|the count (now|after)/.test(s.ask) && !/true count/.test(s.ask) && +s.opts[s.right] !== running(r, t)) no(w, `the count is ${running(r, t)}`); if (/What is the true count/.test(s.ask) && +s.opts[s.right] !== tcOf(r, t)) no(w, `the true count is ${tcOf(r, t)}`);
    }
    (s.count || []).forEach(([a, b]) => { const real = { "Running count": running(r, t), "Decks left": half(t), "True count": tcOf(r, t) }[b]; if (+a !== real) no(w, `${b} is ${real}, not ${a}`); });
    if (v) console.log(`\n${w} at ${at}/${n} | dealer ${show(t.dealer.cards.map((c, i) => i === 1 && t.dealer.hole ? "" : c).filter(Boolean)) || "-"} | ${t.seats.map((q, i) => `${q.name} ${q.hands.map(z => show(z.cards) + " (" + B.describe(z.cards) + ", " + z.bet + (z.res ? ", " + z.res : "") + ")").join(" + ") || "bet " + q.bet}${t.phase === "over" ? " net " + q.net : ""}`).join(" | ")}${r.rc == null ? "" : ` | rc ${running(r, t)} left ${half(t)} tc ${tcOf(r, t)}`}\n   ${text}${s.ask ? `\n   ${s.opts.map((o, i) => (i === s.right ? "[x] " : "[ ] ") + o).join("  ")}\n   ${s.why}` : ""}${s.fig ? "\n   " + s.fig.map(f => f.join(" ")).join(" | ") : ""}${t.phase === "play" && t.turn && t.turn.s === r.y ? "\n   coach: " + Object.entries(C.advise(R.hand(t).cards, R.up(t), t.rules, R.legal(t), tcOf(r, t)).v).map(([a, q]) => a + " " + (q * 100).toFixed(1)).join(", ") : ""}`);
    return { ...s, h, at };
  });
  const words = x.steps.reduce((a, s) => a + ((s.say || s.ask) + " " + (s.why || "")).split(/\s+/).length, 0), sec = words / 2.6 + x.steps.filter(s => s.ask).length * 6; if (x.keep.length !== 3) no(x.id, "keep"); if (x.title.length > 40 || x.line.length > 60) no(x.id, "title or line too long");
  return { id: x.id, course: x.course, lesson: x.lesson, title: x.title, line: x.line, art: x.art, min: Math.max(1, Math.round(sec / 60)), hands: hands.map(q => q.r), steps, keep: x.keep };
});
if (!bad) { const text = `/* The hands to watch. Built from content/_watch.js by tools/build-watch.js. */\nwindow.School.watch = ${JSON.stringify(signs(out)).replace(/</g, "\\u003c")};\n`; fs.writeFileSync(path.join(root, "site", "content", "watch.js"), text); console.log(`${out.length} hands to watch, ${out.reduce((a, x) => a + x.steps.length, 0)} steps, ${out.reduce((a, x) => a + x.steps.filter(s => s.ask).length, 0)} questions, minutes ${out.map(x => x.min).join(" ")}, ${text.length} bytes`); }
console.log(bad ? bad + " problems" : "all good"); if (require.main === module) process.exit(bad ? 1 : 0); else if (bad) process.exitCode = 1;
