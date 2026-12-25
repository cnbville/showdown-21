/* Blackjack school engine: cards, hand totals, the dealer, expected values, basic strategy, the Hi-Lo count.
   Plain script. In a browser it defines window.BJ; in Node it exports the same object. */
(function (root) {
"use strict";

const RANKS = "A23456789TJQK";
const SUITS = "shdc";
const SYM = { s: "\u2660\uFE0E", h: "\u2665\uFE0E", d: "\u2666\uFE0E", c: "\u2663\uFE0E" };
const SUITNAME = { s: "spades", h: "hearts", d: "diamonds", c: "clubs" };
const RNAME = { A: "Ace", 2: "Two", 3: "Three", 4: "Four", 5: "Five", 6: "Six", 7: "Seven", 8: "Eight", 9: "Nine", T: "Ten", J: "Jack", Q: "Queen", K: "King" };
const PLUR = { 1: "aces", 2: "twos", 3: "threes", 4: "fours", 5: "fives", 6: "sixes", 7: "sevens", 8: "eights", 9: "nines", 10: "tens" };
// the value of a card by its rank: 1 is an ace, 10 is a ten or a face card
const VAL = { A: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, T: 10, J: 10, Q: 10, K: 10 };
// the dealer's upcard as people say it
const UPNAME = { 1: "an ace", 2: "a 2", 3: "a 3", 4: "a 4", 5: "a 5", 6: "a 6", 7: "a 7", 8: "an 8", 9: "a 9", 10: "a 10" };
const UPS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 1];
const upLabel = v => v === 1 ? "A" : String(v);

const val = c => VAL[c[0]];
const isCard = c => typeof c === "string" && c.length === 2 && RANKS.includes(c[0]) && SUITS.includes(c[1]);
const label = c => (c[0] === "T" ? "10" : c[0]) + SYM[c[1]];
const cardName = c => `${RNAME[c[0]]} of ${SUITNAME[c[1]]}`;
const deck = () => { const d = []; for (const r of RANKS) for (const s of SUITS) d.push(r + s); return d; };
function shuffle(a, rng) { rng = rng || Math.random; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
// a shuffled shoe; the last card of the array is dealt first
const newShoe = (decks, rng) => shuffle(Array.from({ length: decks }, deck).flat(), rng);
function seeded(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const hash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

/* ---------- hands ---------- */
// t: the best total, soft: an ace counts as 11 in it, bj: two cards making 21, bust: over 21
function score(cards) {
  let h = 0, ace = false; for (const c of cards) { const v = val(c); h += v; if (v === 1) ace = true; }
  const soft = ace && h + 10 <= 21, t = soft ? h + 10 : h;
  return { t, soft, bj: cards.length === 2 && t === 21, bust: t > 21, hard: h };
}
const isPair = cards => cards.length === 2 && val(cards[0]) === val(cards[1]);
// "soft 18", "hard 16", "a pair of eights", "blackjack", "bust with 24". split: the hand comes from a pair, and there an ace with a ten is a plain 21
function describe(cards, split) {
  const s = score(cards); if (s.bj) return split ? "21" : "blackjack"; if (s.bust) return `bust with ${s.t}`;
  if (isPair(cards)) return `a pair of ${PLUR[val(cards[0])]}`;
  return `${s.soft ? "soft" : "hard"} ${s.t}`;
}
// the row of the strategy chart a hand belongs to: "16", "A7", "88"
function keyOf(cards) {
  const s = score(cards); if (isPair(cards)) { const v = val(cards[0]); return v === 1 ? "AA" : v === 10 ? "TT" : `${v}${v}`; }
  if (s.soft) { const other = s.t - 11; return other === 10 ? "AT" : `A${other}`; }
  return String(s.t);
}

/* ---------- rules ---------- */
// dbl: "any" two cards, "9-11" or "10-11"; peek: the dealer checks for blackjack before the players act
const DEFAULT = { decks: 6, s17: true, das: true, ls: false, rsa: false, hsa: false, peek: true, bj: 1.5, dbl: "any", hands: 4 };
const rules = r => ({ ...DEFAULT, ...(r || {}) });
const canDouble = (cards, r, split) => {
  if (cards.length !== 2 || (split && !r.das)) return false; const s = score(cards);
  return r.dbl === "any" ? true : r.dbl === "9-11" ? !s.soft && s.t >= 9 && s.t <= 11 : !s.soft && s.t >= 10 && s.t <= 11;
};

/* ---------- chances ---------- */
// how many of each value are left in a shoe of so many decks once these cards are gone
function counts(decks, gone) { const n = [0, 4, 4, 4, 4, 4, 4, 4, 4, 4, 16].map(x => x * decks); (gone || []).forEach(c => { n[val(c)]--; }); return n; }
function probs(n) { const tot = n.reduce((a, b) => a + b, 0); return n.map(x => x / tot); }
const FULL = probs(counts(1));

// the mix of cards left when the Hi-Lo true count is tc: each point means half a low card fewer and half a high card more per deck
const mix = tc => { const q = [0, 4 + tc * .1, 4 - tc * .1, 4 - tc * .1, 4 - tc * .1, 4 - tc * .1, 4 - tc * .1, 4, 4, 4, 16 + tc * .4]; return q.map(x => x / 52); };

// the dealer's final totals from one upcard: chance of 17, 18, 19, 20, 21, bust, and blackjack when it was not checked first
const dealMemo = new Map();
function dealer(up, p, r) {
  const key = up + "|" + r.s17 + "|" + p.map(x => x.toFixed(6)).join(); if (dealMemo.has(key)) return dealMemo.get(key);
  const memo = new Map(), add = (a, b, k) => { for (const x in b) a[x] = (a[x] || 0) + b[x] * k; };
  // hard is the sum with every ace as 1
  const from = (hard, ace, cards) => {
    const soft = ace && hard + 10 <= 21, t = soft ? hard + 10 : hard;
    if (t > 21) return { bust: 1 };
    if (t > 17 || (t === 17 && !(soft && !r.s17))) return { [t]: 1 };
    const k = hard * 2 + (ace ? 1 : 0); if (memo.has(k)) return memo.get(k);
    const out = {}; for (let c = 1; c <= 10; c++) if (p[c]) add(out, from(hard + c, ace || c === 1, cards + 1), p[c]); memo.set(k, out); return out;
  };
  const bjWith = up === 1 ? 10 : up === 10 ? 1 : 0, pbj = bjWith ? p[bjWith] : 0, out = {};
  // the hole card is known not to complete a blackjack
  for (let c = 1; c <= 10; c++) if (p[c] && c !== bjWith) add(out, from(up + c, up === 1 || c === 1, 2), p[c] / (1 - pbj));
  const res = { d: out, bj: pbj }; dealMemo.set(key, res); if (dealMemo.size > 4000) dealMemo.clear(); return res;
}
const outcomes = ["bust", 17, 18, 19, 20, 21];

/* ---------- expected value of every choice ---------- */
// How much each choice wins or loses on average, in bets, against this upcard.
// p is the mix of cards still to come (taken as fixed while the hand is played), so a different shoe gives different values.
function values(cards, up, r, p) {
  r = rules(r); p = p || probs(counts(r.decks, [...cards, upCard(up)])); const D = dealer(up, p, r), d = D.d, pbj = r.peek ? 0 : D.bj;
  const lost = stake => pbj ? pbj * stake : 0, keep = 1 - pbj;
  const stand = t => t > 21 ? -1 : (d.bust || 0) + outcomes.reduce((a, k) => typeof k === "number" ? a + (k < t ? d[k] || 0 : k > t ? -(d[k] || 0) : 0) : a, 0);
  const memo = new Map();
  // the value of the hand from here on, hitting and standing only (no doubling after a hit)
  const play = (hard, ace) => {
    const soft = ace && hard + 10 <= 21, t = soft ? hard + 10 : hard; if (t > 21) return -1;
    const k = hard * 2 + (ace ? 1 : 0); if (memo.has(k)) return memo.get(k); memo.set(k, -1);
    const s = stand(t); let v = s; if (t < 21) v = Math.max(s, hit(hard, ace)); memo.set(k, v); return v;
  };
  const hit = (hard, ace) => { let v = 0; for (let c = 1; c <= 10; c++) if (p[c]) v += p[c] * play(hard + c, ace || c === 1); return v; };
  const dbl = (hard, ace) => { let v = 0; for (let c = 1; c <= 10; c++) if (p[c]) { const h = hard + c, a = ace || c === 1, t = a && h + 10 <= 21 ? h + 10 : h; v += p[c] * stand(t); } return 2 * v; };
  const best2 = (a, b, split) => { // the best way to play two given cards (values), not split again
    const h = a + b, ace = a === 1 || b === 1, soft = ace && h + 10 <= 21, t = soft ? h + 10 : h; let v = Math.max(stand(t), hit(h, ace));
    const dOk = split ? r.das : true, tHard = !soft, ok = r.dbl === "any" || (tHard && t >= (r.dbl === "9-11" ? 9 : 10) && t <= 11);
    if (dOk && ok) v = Math.max(v, dbl(h, ace)); return v;
  };
  const s = score(cards), v0 = val(cards[0]), hard = s.hard, ace = cards.some(c => val(c) === 1), out = {};
  const nat = s.bj ? r.bj : null; // a two-card 21 of the first deal is paid as a blackjack
  out.stand = keep * (nat != null ? nat : stand(s.t)) - lost(1);
  if (s.t < 21 || s.soft) out.hit = keep * hit(hard, ace) - lost(1);
  if (cards.length === 2 && canDouble(cards, r, false)) out.double = keep * dbl(hard, ace) - lost(2);
  if (isPair(cards)) {
    // one split hand, with up to n more splits left on it; aces get one card each
    const one = n => { let v = 0; for (let c = 1; c <= 10; c++) if (p[c]) { const again = n > 0 && c === v0 && (v0 !== 1 || r.rsa); let w; if (v0 === 1 && !r.hsa) { const t = c === 1 ? 12 : 11 + c; w = stand(t); if (again) w = Math.max(w, 2 * one(n - 1)); } else { w = best2(v0, c, true); if (again) w = Math.max(w, 2 * one(n - 1)); } v += p[c] * w; } return v; };
    out.split = keep * 2 * one(Math.max(0, (r.hands || 4) - 2)) - lost(2);
  }
  if (r.ls && cards.length === 2) out.surrender = r.peek ? -.5 : keep * -.5 - pbj;
  return out;
}
const upCard = v => (v === 1 ? "A" : v === 10 ? "T" : String(v)) + "s";
// what taking insurance is worth for each unit of the insurance bet: it pays 2 to 1 when the hole card is a ten
const insurance = p => p[10] * 2 - (1 - p[10]);

/* ---------- basic strategy for 4 to 8 decks (published charts, checked against values() in the tests) ---------- */
// H hit, S stand, D double or else hit, Ds double or else stand, P split, R surrender or else hit, Rs or else stand, Rp or else split
// Without peek the dealer may still turn out to have a blackjack, which takes doubled and split bets too: no extra money against 10 and ace then
const at = u => UPS.indexOf(u);
// where a table does not let you double these cards, the second letter of the square counts
const single = cells => cells.map(c => c === "D" ? "H" : c === "Ds" ? "S" : c), limits = r => r.dbl === "9-11" || r.dbl === "10-11";
function rowHard(t, r) {
  const L = (s) => s.split(" ");
  if (t <= 8) return L("H H H H H H H H H H"); if (t === 9) return L(r.dbl === "10-11" ? "H H H H H H H H H H" : "H D D D D H H H H H"); if (t === 10) return L("D D D D D D D D H H");
  if (t === 11) return L(`D D D D D D D D ${r.peek ? "D" : "H"} ${r.s17 || !r.peek ? "H" : "D"}`); if (t === 12) return L("H H S S S H H H H H"); if (t <= 14) return L("S S S S S H H H H H");
  if (t === 15) return L(`S S S S S H H H ${r.ls ? "R" : "H"} ${r.ls && !r.s17 ? "R" : "H"}`); if (t === 16) return L(`S S S S S H H ${r.ls ? "R R R" : "H H H"}`);
  if (t === 17) return L(`S S S S S S S S S ${r.ls && !r.s17 ? "Rs" : "S"}`); return L("S S S S S S S S S S");
}
function rowSoft(o, r) {
  const L = s => limits(r) ? single(s.split(" ")) : s.split(" "); if (o <= 3) return L("H H H D D H H H H H"); if (o <= 5) return L("H H D D D H H H H H"); if (o === 6) return L("H D D D D H H H H H");
  if (o === 7) return L(`${r.s17 ? "S" : "Ds"} Ds Ds Ds Ds S S H H H`); if (o === 8) return L(`S S S S ${r.s17 ? "S" : "Ds"} S S S S S`); return L("S S S S S S S S S S");
}
function rowPair(v, r) {
  const L = s => s.split(" "); if (v === 1) return L(`P P P P P P P P P ${r.peek ? "P" : "H"}`); if (v === 10) return L("S S S S S S S S S S"); if (v === 9) return L("P P P P P S P P S S");
  if (v === 8) return L(r.peek ? `P P P P P P P P P ${r.ls && !r.s17 ? "Rp" : "P"}` : `P P P P P P P P ${r.ls ? "R R" : "H H"}`); if (v === 7) return L("P P P P P P H H H H"); if (v === 6) return L(`${r.das ? "P" : "H"} P P P P H H H H H`);
  if (v === 5) return rowHard(10, r); if (v === 4) return L(!r.das ? "H H H H H H H H H H" : r.dbl === "10-11" && r.s17 ? "H H H H P H H H H H" : "H H H P P H H H H H"); return L(`${r.das ? "P P" : "H H"} P P P P H H H H`);
}
// the whole chart: rows with their cells, for the chart on screen
function chart(r) {
  r = rules(r); const line = (key, name, cells) => ({ key, name, cells });
  return {
    hard: [["17", "17 or more", 17], ["16", "16", 16], ["15", "15", 15], ["14", "14", 14], ["13", "13", 13], ["12", "12", 12], ["11", "11", 11], ["10", "10", 10], ["9", "9", 9], ["8", "8 or less", 8]].map(([k, n, t]) => line(k, n, rowHard(t, r))),
    soft: [9, 8, 7, 6, 5, 4, 3, 2].map(o => line("A" + o, `A, ${o}`, rowSoft(o, r))),
    pair: [1, 10, 9, 8, 7, 6, 5, 4, 3, 2].map(v => line(v === 1 ? "AA" : v === 10 ? "TT" : `${v}${v}`, v === 1 ? "A, A" : `${v}, ${v}`, rowPair(v, r)))
  };
}
// the chart's answer for these cards. ctx: what is allowed right now
function basic(cards, up, r, ctx) {
  r = rules(r); ctx = ctx || {}; const s = score(cards), two = cards.length === 2, split = two && isPair(cards) && ctx.split !== false, dbl = two && ctx.double !== false && canDouble(cards, r, ctx.afterSplit), sur = two && r.ls && ctx.surrender !== false && !ctx.afterSplit;
  const code = split ? rowPair(val(cards[0]), r)[at(up)] : s.soft ? rowSoft(s.t - 11, r)[at(up)] : rowHard(s.t, r)[at(up)];
  const act = c => c === "P" ? "split" : c === "Rp" ? (sur ? "surrender" : "split") : c === "D" ? (dbl ? "double" : "hit") : c === "Ds" ? (dbl ? "double" : "stand") : c === "R" ? (sur ? "surrender" : "hit") : c === "Rs" ? (sur ? "surrender" : "stand") : c === "S" ? "stand" : "hit";
  return { act: act(code), code, row: split ? "pair" : s.soft ? "soft" : "hard" };
}

// what a code of the chart says to do first
const FIRST = { H: "hit", S: "stand", D: "double", Ds: "double", P: "split", R: "surrender", Rs: "surrender", Rp: "surrender" };
// the square of the lessons' chart a decision belongs to, as "16-10", "A7-6" or "88-1". Null when there is none, or when these cards or this table ask for something else than the first choice of that square
function square(cards, up, r, ctx) {
  const a = basic(cards, up, r, ctx), b = basic(cards, up, null, ctx); if (a.act !== FIRST[b.code]) return null;
  const s = score(cards), key = a.row === "pair" ? keyOf(cards) : a.row === "soft" ? (s.t > 12 && s.t < 21 ? "A" + (s.t - 11) : "") : String(Math.max(8, Math.min(17, s.t)));
  return key ? `${key}-${up}` : null;
}

/* ---------- counting: the Hi-Lo system ---------- */
const HILO = { 1: -1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 0, 8: 0, 9: 0, 10: -1 };
const tag = c => HILO[val(c)];
const running = cards => cards.reduce((a, c) => a + tag(c), 0);
// true count: the running count for each deck left. Rounded down, the usual way with the index numbers below
const trueCount = (rc, decksLeft, exact) => { const x = rc / Math.max(.5, decksLeft); return exact ? x : Math.floor(x); };
const halfDecks = cards => Math.max(.5, Math.round(cards / 26) / 2);

// When the count changes a play. From the published "Illustrious 18" and "Fab 4" (Don Schlesinger, Blackjack Attack), for 6 decks, S17.
// at or above idx: act; below it: below. key is the chart row, up the dealer's card value
const INDEX = [
  { id: "ins", key: "ins", up: 1, idx: 3, act: "insure", below: "no", group: "Illustrious 18", say: "Take insurance" },
  { id: "16v10", key: "16", up: 10, idx: 0, act: "stand", below: "hit", group: "Illustrious 18" },
  { id: "15v10", key: "15", up: 10, idx: 4, act: "stand", below: "hit", group: "Illustrious 18" },
  { id: "TTv5", key: "TT", up: 5, idx: 5, act: "split", below: "stand", group: "Illustrious 18" },
  { id: "TTv6", key: "TT", up: 6, idx: 4, act: "split", below: "stand", group: "Illustrious 18" },
  { id: "10v10", key: "10", up: 10, idx: 4, act: "double", below: "hit", group: "Illustrious 18" },
  { id: "12v3", key: "12", up: 3, idx: 2, act: "stand", below: "hit", group: "Illustrious 18" },
  { id: "12v2", key: "12", up: 2, idx: 3, act: "stand", below: "hit", group: "Illustrious 18" },
  { id: "11vA", key: "11", up: 1, idx: 1, act: "double", below: "hit", group: "Illustrious 18" },
  { id: "9v2", key: "9", up: 2, idx: 1, act: "double", below: "hit", group: "Illustrious 18" },
  { id: "10vA", key: "10", up: 1, idx: 4, act: "double", below: "hit", group: "Illustrious 18" },
  { id: "9v7", key: "9", up: 7, idx: 3, act: "double", below: "hit", group: "Illustrious 18" },
  { id: "16v9", key: "16", up: 9, idx: 5, act: "stand", below: "hit", group: "Illustrious 18" },
  { id: "13v2", key: "13", up: 2, idx: -1, act: "stand", below: "hit", group: "Illustrious 18" },
  { id: "12v4", key: "12", up: 4, idx: 0, act: "stand", below: "hit", group: "Illustrious 18" },
  { id: "12v5", key: "12", up: 5, idx: -2, act: "stand", below: "hit", group: "Illustrious 18" },
  { id: "12v6", key: "12", up: 6, idx: -1, act: "stand", below: "hit", group: "Illustrious 18" },
  { id: "13v3", key: "13", up: 3, idx: -2, act: "stand", below: "hit", group: "Illustrious 18" },
  { id: "14v10", key: "14", up: 10, idx: 3, act: "surrender", below: "hit", group: "Fab 4", ls: true },
  { id: "15v10s", key: "15", up: 10, idx: 0, act: "surrender", below: "hit", group: "Fab 4", ls: true },
  { id: "15v9", key: "15", up: 9, idx: 2, act: "surrender", below: "hit", group: "Fab 4", ls: true },
  { id: "15vA", key: "15", up: 1, idx: 1, act: "surrender", below: "hit", group: "Fab 4", ls: true }
];
const devWord = d => d.act === "surrender" ? "Surrender" : d.act === "insure" ? "Take insurance" : { stand: "Stand", hit: "Hit", double: "Double", split: "Split" }[d.act];
// where the numbers differ when the dealer hits soft 17
const H17 = { "11vA": -1, "10vA": 3, "12v6": -3, "15vA": -1 };
const indexOf = (d, r) => !r.s17 && H17[d.id] != null ? H17[d.id] : d.idx;
// the count's answer for a decision: the chart, unless an index says something else. tc undefined means basic strategy only.
// dev is the index that decided, near the one that was looked at without changing the play
function best(cards, up, r, ctx, tc) {
  r = rules(r); ctx = ctx || {}; const b = basic(cards, up, r, ctx); if (tc == null) return { ...b, dev: null, near: null };
  const two = cards.length === 2, pair = two && isPair(cards) && ctx.split !== false && val(cards[0]) !== 5, s = score(cards), key = pair ? keyOf(cards) : s.soft ? "A" : String(s.t);
  const sur = two && r.ls && ctx.surrender !== false && !ctx.afterSplit, L = INDEX.filter(d => d.key === key && d.up === up && d.key !== "ins"), S1 = L.find(d => d.act === "surrender"), P1 = L.find(d => d.act !== "surrender" && (d.act !== "double" || two && ctx.double !== false && canDouble(cards, r, ctx.afterSplit) && (r.peek || up !== 1 && up !== 10)));
  const out = (act, d) => ({ act, code: b.code, row: b.row, dev: act === b.act ? null : d, near: d });
  if (sur && S1 && tc >= indexOf(S1, r)) return out("surrender", S1);
  if (sur && !S1 && b.act === "surrender") return { ...b, dev: null, near: null };
  if (P1) { const act = tc >= indexOf(P1, r) ? P1.act : P1.below; return out(act, sur && S1 && b.act === "surrender" ? S1 : P1); }
  if (S1 && b.act === "surrender") return out(basic(cards, up, r, { ...ctx, surrender: false }).act, S1);
  return { ...b, dev: null, near: S1 && sur ? S1 : null };
}
const insureNow = tc => tc != null && tc >= 3;

/* ---------- a whole round, by the numbers ---------- */
// the long-run result per bet for these rules, by going through every first deal (cards drawn from a full shoe, values as above). Worked out once for each set of rules
const edges = new Map(), edgeKey = (r, tc) => [...Object.keys(DEFAULT).map(k => r[k]), tc].join();
// the usual tables come ready from content/edges.js, made by the build step with this same function
const known = list => { for (const k in list) edges.set(k, list[k]); };
function edge(r, tc) {
  r = rules(r); const key = edgeKey(r, tc); if (edges.has(key)) return edges.get(key);
  const n = counts(r.decks), tot = r.decks * 52; let ev = 0;
  for (const up of UPS) for (let a = 1; a <= 10; a++) for (let b = a; b <= 10; b++) {
    const m = n.slice(), pu = m[up] / tot; m[up]--; const pa = m[a] / (tot - 1); m[a]--; const pb = m[b] / (tot - 2); m[b]--;
    let w = pu * pa * pb * (a === b ? 1 : 2), p = probs(m); if (tc != null) { const q = mix(tc); w = q[up] * q[a] * q[b] * (a === b ? 1 : 2); p = q; } if (!w) continue; const cards = [upCard(a), upCard(b)], d = dealer(up, p, r), bj = d.bj, nat = score(cards).bj; let v;
    if (r.peek) v = nat ? (1 - bj) * r.bj : bj * -1 + (1 - bj) * Math.max(...Object.values(values(cards, up, r, p)));
    else v = nat ? (1 - bj) * r.bj : Math.max(...Object.values(values(cards, up, r, p)));
    ev += w * v;
  }
  edges.set(key, ev); return ev;
}

const ACTNAME = { hit: "Hit", stand: "Stand", double: "Double", split: "Split", surrender: "Surrender", insure: "Take insurance", no: "No insurance" };
const BJ = { RANKS, SUITS, SYM, SUITNAME, RNAME, PLUR, UPNAME, UPS, upLabel, upCard, val, isCard, label, cardName, deck, shuffle, newShoe, seeded, hash, score, isPair, describe, keyOf, DEFAULT, rules, canDouble, counts, probs, FULL, dealer, outcomes, values, insurance, rowHard, rowSoft, rowPair, chart, basic, FIRST, square, HILO, tag, running, trueCount, halfDecks, INDEX, H17, indexOf, mix, devWord, best, insureNow, edge, edgeKey, known, ACTNAME };
if (typeof module !== "undefined" && module.exports) module.exports = BJ; else root.BJ = BJ;
})(typeof self !== "undefined" ? self : this);
