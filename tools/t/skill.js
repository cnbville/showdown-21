/* Luck or skill: is the split of a result into odds, mistakes and luck fair? Computer players play many rounds, the coach prices every move as at the table,
   and what is left over (luck) has to come out at nothing on average, and to swing as much as skill.js says.
   node tools/t/skill.js [thousand rounds, 150] [style: hunch, careful, copy, book, wild] */
"use strict";
const path = require("path"), js = path.join(__dirname, "..", "..", "site", "js"), B = require(path.join(js, "bj.js")), R = require(path.join(js, "round.js")), P = require(path.join(js, "players.js")), C = require(path.join(js, "coach.js"));
const N = (+process.argv[2] || 150) * 1000, only = process.argv[3]; let bad = 0; const mk = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
for (const style of ["hunch", "careful", "copy", "book", "wild"].filter(s => !only || s === only)) for (const rules of [{}, { ls: true }]) {
  const T = R.create({ rules, pen: .75, seats: [{ name: "x", you: true, style: style === "wild" ? "book" : style, chips: 1e12 }], seed: 77 }), rng = mk(5), memo = new Map(); let net = 0, odds = 0, cost = 0, bet = 0, sq = 0, L1 = 0, L2 = 0;
  // the price of a move. The same cards and choices are priced once
  const price = (h, L, a) => { const s = B.score(h.cards), k = [h.cards.length > 2 ? h.cards.map(B.val).sort().join("") : B.isPair(h.cards) ? "p" + B.val(h.cards[0]) : "2" + h.cards.map(B.val).sort().join("."), s.t, s.soft, R.up(T), L.double, L.split, L.surrender, L.afterSplit, a].join(); if (!memo.has(k)) memo.set(k, C.grade(h.cards.slice(), R.up(T), T.rules, L, a, null).cost); return memo.get(k); };
  for (let n = 0; n < N; n++) {
    if (R.cutOut(T)) R.reshuffle(T); const b = 1 + Math.floor(rng() * 3), ev = B.edge(T.rules) * b; let c = 0; R.deal(T, [b]);
    if (T.phase === "ins") { const s = T.seats[0], x = style === "wild" ? rng() < .5 ? b / 2 : 0 : P.insurance(T, 0, rng), m = C.gradeInsurance(x > 0, null, T.rules, B.score(s.hands[0].cards).bj); if (m.grade !== "best") c += m.cost * s.bet; R.insure(T, [x]); }
    while (T.phase === "play") { const h = R.hand(T), L = R.legal(T), can = ["hit", "stand", "double", "split", "surrender"].filter(a => L[a]); let a = style === "wild" && rng() < .3 ? can[Math.floor(rng() * can.length)] : P.decide(T, rng); if (!L[a]) a = a === "double" ? "hit" : "stand"; c += price(h, L, a) * h.bet; R.act(T, a); }
    while (T.phase === "dealer") R.dealerStep(T); const x = T.seats[0].net, luck = x - ev + c; net += x; odds += ev; cost += c; bet += b; sq += b * b; L1 += luck; L2 += luck * luck;
  }
  const mean = L1 / N, sd = Math.sqrt(L2 / N - mean * mean), se = sd / Math.sqrt(N), swing = Math.sqrt(L2 / sq), good = Math.abs(mean) < 3.5 * se + .0015 * bet / N; if (!good) bad++;
  console.log(`${good ? "ok  " : "BAD "} ${style}${rules.ls ? ", surrender" : ""}: for each unit bet: result ${(net / bet * 100).toFixed(2)}%, odds ${(odds / bet * 100).toFixed(2)}%, mistakes ${(-cost / bet * 100).toFixed(2)}%, left over ${(L1 / bet * 100).toFixed(2)}% (error ${(se * N / bet * 100).toFixed(2)}%), swing of a round ${swing.toFixed(3)}`);
}
console.log(bad ? `${bad} problems` : "all good"); process.exit(bad ? 1 : 0);
