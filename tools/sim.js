/* Plays millions of rounds with the table rules (site/js/round.js) and the advice of the engine: checks the rules
   against the computed house edge, and measures counting. node tools/sim.js <million rounds> basic|count|styles */
"use strict";
const path = require("path"), js = path.join(__dirname, "..", "site", "js"), B = require(path.join(js, "bj.js")), R = require(path.join(js, "round.js"));
const N = (parseFloat(process.argv[2]) || 1) * 1e6, mode = process.argv[3] || "basic", rules = JSON.parse(process.argv[4] || "{}"), ramp = JSON.parse(process.argv[5] || "[1,1,2,4,6,8]"), pen = parseFloat(process.argv[6] || "0.75");
const memo = new Map();
function choose(T, tc) {
  const h = R.hand(T), L = R.legal(T), u = R.up(T), s = B.score(h.cards), key = [h.cards.length > 2 ? 3 : B.isPair(h.cards) ? "p" + B.val(h.cards[0]) : 2, s.t, s.soft, u, L.double, L.split, L.surrender, L.afterSplit, tc == null ? "" : Math.max(-4, Math.min(6, tc))].join();
  let a = memo.get(key); if (!a) { a = B.best(h.cards, u, T.rules, { double: L.double, split: L.split, surrender: L.surrender, afterSplit: L.afterSplit }, tc).act; memo.set(key, a); } return a;
}
const style = { basic: choose, count: choose,
  never: T => { const h = R.hand(T), s = B.score(h.cards); return !s.soft && s.t >= 12 ? "stand" : choose(T); },
  mimic: T => { const s = B.score(R.hand(T).cards); return s.t < 17 || (s.t === 17 && s.soft && !T.rules.s17) ? "hit" : "stand"; } };
const T = R.create({ rules, pen, seats: [{ name: "x", you: true, chips: 1e12 }], seed: 12345 }); let net = 0, sq = 0, bets = 0, action = 0, by = {}; const t0 = Date.now();
for (let n = 0; n < N; n++) {
  if (R.cutOut(T)) R.reshuffle(T); const tc = mode === "count" ? R.tc(T) : null, bet = tc == null ? 1 : ramp[Math.max(0, Math.min(ramp.length - 1, tc))];
  R.deal(T, [bet]); if (T.phase === "ins") R.insure(T, [mode === "count" && B.insureNow(R.tc(T)) ? bet / 2 : 0]);
  while (T.phase === "play") { const L = R.legal(T); let a = (style[mode] || choose)(T, mode === "count" ? R.tc(T) : undefined); if (!L[a]) a = a === "double" ? "hit" : "stand"; R.act(T, a); }
  while (T.phase === "dealer") R.dealerStep(T); const s = T.seats[0]; net += s.net; sq += s.net * s.net; bets += bet; action += R.spent(s);
  if (tc != null) { const k = Math.max(-5, Math.min(6, tc)), x = by[k] = by[k] || [0, 0, 0]; x[0]++; x[1] += s.net / bet; x[2] += (s.net / bet) ** 2; }
}
const ev = net / N, sd = Math.sqrt(sq / N - ev * ev); console.log(JSON.stringify({ mode, rules, rounds: N, perRound: +ev.toFixed(5), ofBet: +(net / bets * 100).toFixed(3) + "%", se: +(sd / Math.sqrt(N) / (bets / N) * 100).toFixed(3), sd: +sd.toFixed(3), avgBet: +(bets / N).toFixed(3), secs: (Date.now() - t0) / 1000 }));
if (mode === "count") Object.keys(by).sort((a, b) => a - b).forEach(k => console.log("tc", k, (by[k][0] / N * 100).toFixed(1) + "%", "edge", (by[k][1] / by[k][0] * 100).toFixed(2), "+-", (Math.sqrt(by[k][2] / by[k][0]) / Math.sqrt(by[k][0]) * 100).toFixed(2)));
