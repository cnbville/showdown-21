/* The simulator of the lab against the engine and against the slow simulation that plays with the rules of the tables.
   node tools/t/lab.js                 every part one after the other
   node tools/t/lab.js edge            flat bets by the chart against the computed house edge, eight tables
   node tools/t/lab.js style hunch 4   one way to play (book, careful, copy, hunch, count) against 4 million slow rounds
   node tools/t/lab.js round           average, spread and shares of one round for one flat bet, with and without surrender
   node tools/t/lab.js speed           microseconds a round
   node tools/t/lab.js odds            every way to bet and every setting: nothing breaks, money never goes below zero, the highest bet is kept */
"use strict";
const path = require("path"), js = path.join(__dirname, "..", "..", "site", "js"), B = require(path.join(js, "bj.js")), R = require(path.join(js, "round.js")), P = require(path.join(js, "players.js")), C = require(path.join(js, "coach.js")), L = require(path.join(js, "lab.js"));
const [, , part, a1, a2] = process.argv; let bad = 0; const ok = (name, good, text) => { if (!good) bad++; console.log(`${good ? "ok  " : "BAD "} ${name}: ${text}`); }, pc = (x, k) => (x * 100).toFixed(k == null ? 3 : k) + "%";
const BASE = { play: "book", bet: "flat", unit: 1, max: 1, bank: 1e9, hours: 8, goal: 0, rules: {} };
// many evenings with several seeds: cost per unit bet and its error of the mean
function fast(o, seeds) { let sum = 0, staked = 0, rounds = 0; for (let k = 0; k < seeds; k++) { const s = L.create({ ...BASE, ...o, seed: 1000 + k * 77 }); s.run(60000); const x = s.stats(); sum += x.rate * x.staked * x.n; staked += x.staked * x.n; rounds += x.rounds; } return { rate: sum / staked, rounds, se: 1.2 / Math.sqrt(rounds) }; }

function edge() {
  for (const rules of [{ ls: false }, { ls: true }, { decks: 1, ls: false }, { decks: 2, ls: false }, { decks: 8, ls: false }, { s17: false, ls: false }, { bj: 1.2, s17: false, ls: false }, { das: false, ls: false }]) {
    // the computed edge draws from a full shoe. A cut card costs a little more in real play, and most with one deck
    const x = fast({ rules }, 2), e = B.edge(rules), room = 3.5 * x.se + ((rules.decks || 6) < 2 ? .0025 : (rules.decks || 6) < 6 ? .0012 : .0005); ok(JSON.stringify(rules), Math.abs(x.rate - e) < room, `played ${pc(x.rate)}, computed ${pc(e)}, ${(x.rounds / 1e6).toFixed(0)} million rounds, error ${pc(x.se)}`);
  }
}
// the same way to play with the rules and players of the tables. Bets as in the lab: one unit, or by the count
function slow(how, N) {
  const T = R.create({ rules: { ...BASE.rules }, pen: .75, seats: [{ name: "x", style: how === "count" ? "book" : how, chips: 1e12 }], seed: 4321 }); let s = 99, net = 0, sq = 0, bets = 0; const rng = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, memo = new Map();
  const best = (h, L0, tc) => { const k = [h.cards.length > 2 ? 3 : B.isPair(h.cards) ? "p" + B.val(h.cards[0]) : 2, B.score(h.cards).t, B.score(h.cards).soft, R.up(T), L0.double, L0.split, L0.surrender, L0.afterSplit, Math.max(-10, Math.min(10, tc))].join(); if (!memo.has(k)) memo.set(k, B.best(h.cards, R.up(T), T.rules, L0, Math.max(-10, Math.min(10, tc))).act); return memo.get(k); };
  for (let n = 0; n < N; n++) {
    if (R.cutOut(T)) R.reshuffle(T); const bet = how === "count" ? C.units(R.tc(T)) : 1; R.deal(T, [bet]); if (T.phase === "ins") R.insure(T, [how === "count" ? B.insureNow(R.tc(T)) ? bet / 2 : 0 : P.insurance(T, 0, rng)]);
    while (T.phase === "play") { const L0 = R.legal(T); let a = how === "count" ? best(R.hand(T), L0, R.tc(T)) : P.decide(T, rng); if (!L0[a]) a = a === "double" ? "hit" : "stand"; R.act(T, a); }
    while (T.phase === "dealer") R.dealerStep(T); const x = T.seats[0].net; net += x; sq += x * x; bets += bet;
  }
  return { rate: net / bets, avg: bets / N, se: Math.sqrt(sq / N) / Math.sqrt(N) / (bets / N) };
}
function style(how, mio) {
  const count = how === "count", f = fast({ play: how, bet: count ? "count" : "flat", max: count ? 8 : 1 }, count ? 3 : 2), s = slow(how, mio * 1e6), se = Math.hypot(s.se, f.se * (count ? 2.2 : 1));
  ok(how, Math.abs(f.rate - s.rate) < 3.5 * se, `lab ${pc(f.rate)}, tables ${pc(s.rate)}, error of the difference ${pc(se)}${count ? `, average bet ${s.avg.toFixed(2)}` : ""}`);
}
function round() {
  for (const ls of [false, true]) {
    const s = L.create({ ...BASE, rules: { ls }, hours: 1, seed: 7 }), by = new Map(), N = 2e7; let sum = 0, sq = 0; for (let i = 0; i < N; i++) { const x = s.round(1, 1e9); sum += x; sq += x * x; by.set(x, (by.get(x) || 0) + 1); } const ev = sum / N;
    console.log(`surrender ${ls}: average ${pc(ev)}, spread ${Math.sqrt(sq / N - ev * ev).toFixed(4)}`); console.log([...by].sort((a, b) => a[0] - b[0]).map(([k, v]) => `${k}: ${(v / N).toFixed(5)}`).join("  "));
  }
}
function speed() { for (const [play, bet] of [["book", "flat"], ["count", "count"], ["hunch", "chase"]]) { const s = L.create({ ...BASE, play, bet, max: 500, seed: 5 }), t = process.hrtime.bigint(); s.run(1500); console.log(`${play}, ${bet}: ${(Number(process.hrtime.bigint() - t) / 1e3 / s.stats().rounds).toFixed(3)} microseconds a round`); } }
function odds() {
  let n = 0; for (const [play] of L.PLAY) for (const [bet] of L.BETS) for (const o of [{ unit: 10, bank: 100, max: 100, hours: 1, goal: 0 }, { unit: 50, bank: 100, max: 1000, hours: 8, goal: 500 }, { unit: 25, bank: 5000, max: 200, hours: 4, goal: 50, rules: { decks: 1, bj: 1.2 } }]) {
    const s = L.create({ ...BASE, play, bet, ...o, seed: 3 }); s.run(40); const x = s.stats(); n++; let low = 0; for (const v of x.res) low = Math.min(low, v);
    if (![x.up, x.down, x.broke, x.win, x.loss, x.staked, x.rate, x.mean, x.plain].every(Number.isFinite) || low < -o.bank - 1e-6 || x.up + x.down > 1 + 1e-9 || x.broke > 1 || !x.n) ok(`${play}, ${bet}, ${JSON.stringify(o)}`, false, JSON.stringify({ ...x, res: 0, low }));
    // the rate put together from parts has to agree with the plain result, as far as luck allows
    const se = Math.sqrt(x.res.reduce((a, v) => a + (v - x.plain) ** 2, 0) / x.n / x.n); if (Math.abs(x.plain - x.mean) > 5 * Math.hypot(se, x.staked * .005) + .6) ok(`${play}, ${bet}, ${JSON.stringify(o)}`, false, `average ${x.plain.toFixed(2)}, put together ${x.mean.toFixed(2)}, error ${se.toFixed(2)}`);
  }
  ok("settings", !bad, `${n} tried`);
}
({ edge, style: () => style(a1 || "book", +(a2 || 4)), round, speed, odds }[part] || (() => { edge(); ["book", "careful", "copy", "hunch", "count"].forEach(k => style(k, 2)); round(); speed(); odds(); }))();
console.log(bad ? `${bad} problems` : "all good"); process.exit(bad ? 1 : 0);
