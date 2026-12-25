/* The computer players at the table. How they play changes nothing for you in the long run, which is one of the things they are here to show. */
(function (root) {
"use strict";
const B = typeof module !== "undefined" && module.exports ? require("./bj.js") : root.BJ;
const R = typeof module !== "undefined" && module.exports ? require("./round.js") : root.Round;
const C = typeof module !== "undefined" && module.exports ? require("./coach.js") : root.Coach;

const STYLES = {
  book: { name: "Plays by the chart", tip: "Uses basic strategy for every hand and always bets the same. The smallest loss you can have without counting." },
  careful: { name: "Never busts", tip: "Stands on every hard 12 or more, whatever the dealer shows. It feels safe and costs about ten times as much as basic strategy." },
  hunch: { name: "Plays hunches", tip: "Splits tens, hits when it feels right, takes insurance and doubles the bet after a win. Exciting, and the most expensive player here." },
  copy: { name: "Copies the dealer", tip: "Hits up to 16 and stands from 17, never doubles or splits. The dealer wins when both bust, so the copy loses." }
};
const NAMES = { book: ["Ines", "Tom", "Mara"], careful: ["Walt", "Dora", "Emil"], hunch: ["Rocco", "Lola", "Nick"], copy: ["Hugo", "Vera", "Kurt"] };
// four players for a table, every style once
function lineup(n, rng) { rng = rng || Math.random; const s = B.shuffle(Object.keys(STYLES), rng).slice(0, n); return s.map(k => ({ name: NAMES[k][Math.floor(rng() * 3)], style: k })); }

function bet(T, i, unit, rng) {
  const s = T.seats[i]; rng = rng || Math.random; let b = unit; if (s.style === "hunch") b = s.net > 0 && s.bet ? Math.min(s.bet * 2, unit * 8) : rng() < .2 ? unit * 3 : unit; if (s.style === "careful") b = unit * (rng() < .15 ? 2 : 1); return Math.min(b, s.chips);
}
const insurance = (T, i, rng) => { const s = T.seats[i]; if (s.style !== "hunch" || !s.hands.length) return 0; return B.score(s.hands[0].cards).t >= 19 || (rng || Math.random)() < .3 ? Math.min(s.bet / 2, s.chips - s.bet) : 0; };
function decide(T, rng) {
  rng = rng || Math.random; const i = T.turn.s, s = T.seats[i], h = R.hand(T), L = R.legal(T), t = B.score(h.cards), up = R.up(T), book = B.basic(h.cards, up, T.rules, L).act; let a = book;
  if (s.style === "careful") a = t.soft ? (book === "double" ? "hit" : book) : t.t >= 12 ? "stand" : book;
  else if (s.style === "copy") a = t.t < 17 || (t.t === 17 && t.soft && !T.rules.s17) ? "hit" : "stand";
  else if (s.style === "hunch") { if (B.keyOf(h.cards) === "TT" && L.split && up >= 4 && up <= 6) a = "split"; else if (t.t >= 12 && t.t <= 16 && rng() < .35) a = book === "stand" ? "hit" : "stand"; else if (t.t <= 11 && t.t >= 8 && L.double && rng() < .4) a = "double"; }
  return L[a] ? a : a === "split" || a === "double" ? (t.t < 17 ? "hit" : "stand") : "stand";
}

/* ---------- betting at a tournament table ---------- */
// round n of last, chips of everybody, limits: how much a sensible player bets
function tourneyBet(T, i, n, last, order, rng) {
  rng = rng || Math.random; const s = T.seats[i], max = Math.min(T.max, s.chips), min = Math.min(T.min, s.chips), step = T.min, fit = x => Math.max(min, Math.min(max, Math.ceil(x / step) * step)), top = Math.max(...T.seats.filter((x, k) => k !== i).map(x => x.chips)), left = last - n;
  if (max <= 0) return 0; if (left > 5) return fit(step * (rng() < .15 ? 3 : 1)); if (s.chips > top) return fit(left ? step * 2 : Math.max(step, s.chips - top)); const gap = top - s.chips + step; return fit(left > 2 ? gap / 2 : gap);
}
const Players = { STYLES, NAMES, lineup, bet, insurance, decide, tourneyBet };
if (typeof module !== "undefined" && module.exports) module.exports = Players; else root.Players = Players;
})(typeof self !== "undefined" ? self : this);
