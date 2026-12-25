/* The strategy chart against the engine. For every set of rules and every square of the chart: all two-card hands of that
   square, weighted by how often they come, must be worth the most when they are played the way the chart says.
   node tools/check-chart.js          (96 sets of rules, a few seconds) */
"use strict";
const path = require("path"), B = require(path.join(__dirname, "..", "engine", "bj.js"));
// with 8 decks the best play for A,2 against a 5 is a tie: hitting is better by less than a tenth of a percent. The chart keeps the play for 6 decks
const TIE = .001; let bad = 0, near = 0, sets = 0, squares = 0;
for (const dbl of ["any", "9-11", "10-11"]) for (const peek of [true, false]) for (const s17 of [true, false]) for (const das of [true, false]) for (const ls of [true, false]) for (const decks of [6, 8]) {
  const r = B.rules({ s17, das, ls, decks, peek, dbl }), rows = {}; sets++;
  for (let a = 1; a <= 10; a++) for (let b = a; b <= 10; b++) { const c = [B.upCard(a), B.upCard(b)]; if (B.score(c).bj) continue; const k = B.keyOf(c); (rows[k] = rows[k] || []).push([c, (a === b ? 1 : 2) * (a === 10 ? 4 : 1) * (b === 10 ? 4 : 1)]); }
  for (const k in rows) for (const u of B.UPS) {
    const sum = {}; let all = 0; for (const [c, w] of rows[k]) { const v = B.values(c, u, r); all += w; for (const x in v) sum[x] = (sum[x] || 0) + w * v[x]; } for (const x in sum) sum[x] /= all; squares++;
    const code = B.basic(rows[k][0][0], u, r).code; if (code[0] === "D" && !B.canDouble(rows[k][0][0], r)) { bad++; console.log("BAD letter", dbl, k, B.upLabel(u)); } const top = Object.keys(sum).sort((x, y) => sum[y] - sum[x])[0], act = B.basic(rows[k][0][0], u, r).act; if (top === act) continue; const cost = sum[top] - sum[act]; if (cost < TIE) { near++; continue; }
    bad++; console.log("BAD", JSON.stringify({ peek, s17, das, ls, decks, dbl }), k, "against", B.upLabel(u), "chart says", act, "engine says", top, "and saves", (cost * 100).toFixed(2) + "% of the bet");
  }
}
console.log(`${squares} squares in ${sets} sets of rules, ${near} ties within ${TIE * 100}% of the bet, ${bad ? bad + " PROBLEMS" : "all good"}`); process.exit(bad ? 1 : 0);
