/* What a habit costs: walks through every first hand and every dealer card and compares a player who has the habit with
   one who follows the chart. Computed for the school's rules. node tools/habits.js ['{"ls":false}'] */
"use strict";
const path = require("path"), B = require(path.join(__dirname, "..", "site", "js", "bj.js")), r = B.rules({ ls: true, ...JSON.parse(process.argv[2] || "{}") });
const card = v => (v === 1 ? "A" : v === 10 ? "T" : String(v)), T = [2, 3, 4, 5, 6, 7, 8, 9, 10, 1], stiff = x => !x.soft && x.t >= 12 && x.t <= 16;
// the chart for a hand of three or more cards, by total only
const later = new Map(), chartLater = (t, soft, up) => { const k = `${t}${soft}${up}`; if (!later.has(k)) { const c = soft ? t - 11 >= 2 ? ["As", "As", card(t - 12) + "h"] : ["As", "Ah"] : t <= 6 ? ["2s", "2h", card(t - 4) + "d"] : t <= 14 ? ["2s", "2h", card(t - 4) + "d"] : ["Ts", "2h", card(t - 12) + "d"]; later.set(k, B.best(c, up, r, { double: false, split: false, surrender: false }).act); } return later.get(k); };
const chart = x => x.n > 2 ? chartLater(x.t, x.soft, x.up) : B.best(x.cards, x.up, r, { double: true, split: x.pair > 0, surrender: r.ls }).act;
function value(pi, cards, up, p) {
  const V = B.values(cards, up, r, p), s = B.score(cards); if (s.bj) return V.stand; const d = B.dealer(up, p, r).d, memo = new Map();
  const stand = t => t > 21 ? -1 : (d.bust || 0) + [17, 18, 19, 20, 21].reduce((a, k) => a + (k < t ? d[k] || 0 : k > t ? -(d[k] || 0) : 0), 0);
  const play = (hard, ace) => { const soft = ace && hard + 10 <= 21, t = soft ? hard + 10 : hard; if (t > 21) return -1; if (t === 21) return stand(21); const k = hard * 2 + (ace ? 1 : 0); if (memo.has(k)) return memo.get(k); const v = pi({ t, soft, up, n: 3, pair: 0, cards: null }) === "hit" ? hit(hard, ace) : stand(t); memo.set(k, v); return v; };
  const hit = (hard, ace) => { let v = 0; for (let c = 1; c <= 10; c++) v += p[c] * play(hard + c, ace || c === 1); return v; };
  const a = pi({ t: s.t, soft: s.soft, up, n: 2, pair: B.isPair(cards) ? B.val(cards[0]) : 0, cards }); return a === "hit" ? hit(s.hard, cards.some(c => B.val(c) === 1)) : V[a];
}
function all(pi) {
  let ev = 0; const n0 = B.counts(6), tot = 312;
  for (const up of T) { const n1 = n0.slice(), pu = n1[up] / tot; n1[up]--; for (let a = 1; a <= 10; a++) { const pa = n1[a] / 311; n1[a]--; for (let b = 1; b <= 10; b++) { const pb = n1[b] / 310; n1[b]--; const cards = [card(a) + "s", card(b) + "h"], p = B.probs(n1), w = pu * pa * pb, x = up === 1 ? 10 : up === 10 ? 1 : 0, pbj = x ? p[x] : 0, nat = B.score(cards).bj; ev += w * (pbj * (nat ? 0 : -1) + (1 - pbj) * value(pi, cards, up, p)); n1[b]++; } n1[a]++; } }
  return ev;
}
const strong = u => u === 1 || u >= 7, weak = u => u >= 2 && u <= 6;
const HABITS = {
  "the six starter rules": x => { if (x.n === 2 && (x.pair === 1 || x.pair === 8)) return "split"; if (x.soft) return x.t <= 17 ? "hit" : "stand"; if (x.n === 2 && x.t === 11 && x.up !== 1) return "double"; if (x.n === 2 && x.t === 10 && x.up >= 2 && x.up <= 9) return "double"; if (x.t >= 17) return "stand"; if (x.t >= 12) return weak(x.up) ? "stand" : "hit"; return "hit"; },
  "never doubles": x => { const a = chart(x); return a === "double" ? x.soft && x.t >= 18 ? "stand" : "hit" : a; },
  "never doubles soft hands": x => { const a = chart(x); return a === "double" && x.soft ? x.t >= 18 ? "stand" : "hit" : a; },
  "never splits": x => { const a = chart(x); if (a !== "split") return a; if (x.pair === 1) return "hit"; return x.t >= 17 ? "stand" : x.t >= 12 ? weak(x.up) && !(x.t === 12 && x.up < 4) ? "stand" : "hit" : "hit"; },
  "never surrenders": x => { const a = chart(x); return a === "surrender" ? "hit" : a; },
  "stands on 12 to 16 against 7 to ace": x => { const a = chart(x); return stiff(x) && strong(x.up) && !(x.n === 2 && x.pair && a === "split") ? "stand" : a; },
  "stands on 16 against 7 to ace": x => { const a = chart(x); return !x.soft && x.t === 16 && strong(x.up) && a !== "split" ? "stand" : a; },
  "hits 12 to 16 against 2 to 6": x => { const a = chart(x); return stiff(x) && weak(x.up) && a === "stand" ? "hit" : a; },
  "always stands on soft 17": x => { const a = chart(x); return x.soft && x.t === 17 ? "stand" : a; },
  "always stands on soft 18": x => { const a = chart(x); return x.soft && x.t === 18 ? "stand" : a; },
  "splits tens against 2 to 6": x => x.n === 2 && x.pair === 10 && weak(x.up) ? "split" : chart(x),
  "always splits tens": x => x.n === 2 && x.pair === 10 ? "split" : chart(x),
  "splits every pair": x => x.n === 2 && x.pair ? "split" : chart(x),
  "plays 8, 8 as a 16 against 9 to ace": x => x.n === 2 && x.pair === 8 && (x.up === 1 || x.up >= 9) ? "surrender" : chart(x),
  "plays like the dealer": x => x.t < 17 ? "hit" : "stand",
  "never risks a bust": x => { const a = chart(x); return !x.soft && x.t >= 12 && a !== "split" && a !== "double" ? "stand" : a; }
};
if (require.main === module) {
  const base = all(chart); console.log("chart", (base * 100).toFixed(3) + "%"); for (const k in HABITS) { const e = all(HABITS[k]); console.log(k.padEnd(40), (e * 100).toFixed(2) + "%", "costs", ((base - e) * 100).toFixed(2) + "%"); }
  const n = B.counts(6), pa = n[1] / 312, ins = pa * .5 * -B.insurance(B.probs(B.counts(6, ["As"]))); console.log("always takes insurance".padEnd(40), "costs", (ins * 100).toFixed(2) + "%");
}
module.exports = { all, chart, HABITS };
