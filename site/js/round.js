/* The rules of one blackjack table: a shoe, a dealer and one to seven seats. No drawing here.
   T is plain data, so a table can be saved and picked up again. In Node it exports the same object. */
(function (root) {
"use strict";
const B = typeof module !== "undefined" && module.exports ? require("./bj.js") : root.BJ;

// the next random number lives in T.r, so a saved table goes on exactly where it was
function rand(T) { const a = T.r = T.r + 0x6D2B79F5 >>> 0; let t = Math.imul(a ^ a >>> 15, a | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
const blend = (...a) => a.reduce((h, x) => { h = Math.imul(h ^ x, 0x9E3779B1) >>> 0; return (h ^ h >>> 15) >>> 0; }, 0x811C9DC5);

/* o: rules, seats [{name, style, you, chips}], pen (part of the shoe dealt before the shuffle), min, max, seed */
function create(o) {
  const r = B.rules(o.rules), T = { v: 1, rules: r, r: (o.seed == null ? Math.random() * 4294967296 : o.seed) >>> 0, pen: o.pen || .75, min: o.min || 1, max: o.max || 0, round: 0, shoe: [], seen: [], shoes: 0, fresh: false,
    seats: o.seats.map(s => ({ name: s.name, style: s.style || "", you: !!s.you, chips: s.chips == null ? 100 : s.chips, bet: 0, hands: [], ins: 0, net: 0, away: false })), dealer: { cards: [], hole: false }, phase: "bet", turn: null, log: [] };
  reshuffle(T); return T;
}
function reshuffle(T) { T.shoe = B.newShoe(T.rules.decks, () => rand(T)); T.seen = []; T.shoes++; T.fresh = true; T.cut = Math.round(T.rules.decks * 52 * (1 - T.pen)); }
const cutOut = T => T.shoe.length <= T.cut;
const decksLeft = T => T.shoe.length / 52;
const rc = T => B.running(T.seen);
const tc = T => B.trueCount(rc(T), B.halfDecks(T.shoe.length + (T.dealer.hole ? 1 : 0)));

const newHand = (cards, bet) => ({ cards, bet, done: false, dbl: false, sur: false, split: false, res: "", net: 0 });
// bets: by seat, 0 sits out. fixed: cards to be dealt first, in the order they come out of the shoe
function deal(T, bets, fixed) {
  if (cutOut(T) || T.every) reshuffle(T); else T.fresh = T.round === 0; T.round++; if (fixed) T.shoe.push(...fixed.slice().reverse());
  T.seats.forEach((s, i) => { s.bet = bets[i] || 0; s.hands = []; s.ins = 0; s.net = 0; }); T.dealer = { cards: [], hole: false }; T.turn = null; T.log = []; T.bj = false;
  const inn = T.seats.filter(s => s.bet > 0); if (!inn.length) { T.phase = "over"; return T; }
  const draw = () => T.shoe.pop(), up = [];
  inn.forEach(s => { const c = draw(); s.hands = [newHand([c], s.bet)]; up.push(c); }); const first = draw(); T.dealer.cards = [first]; up.push(first);
  inn.forEach(s => { const c = draw(); s.hands[0].cards.push(c); up.push(c); }); if (T.rules.peek) { T.dealer.cards.push(draw()); T.dealer.hole = true; }
  T.seen.push(...up); T.phase = B.val(first) === 1 ? "ins" : "play"; if (T.phase === "play") peek(T); return T;
}
const upCard = T => T.dealer.cards[0], up = T => B.val(upCard(T));
// everybody has decided about insurance: list holds the amount for each seat
function insure(T, list) { if (T.phase !== "ins") return T; T.seats.forEach((s, i) => { if (s.hands.length && list[i]) { s.ins = Math.min(list[i], s.bet / 2); T.log.push({ s: i, a: "ins" }); } }); T.phase = "play"; peek(T); return T; }
// insurance costs half the bet again, so it needs that much behind the bet. Even money for a blackjack needs nothing: it can only win
const insurable = s => s.hands.length > 0 && (s.chips >= s.bet * 1.5 || B.score(s.hands[0].cards).bj);
// the dealer looks under a ten or an ace. With a blackjack the round is over before anybody plays
function peek(T) {
  if (T.rules.peek && [1, 10].includes(up(T)) && B.score(T.dealer.cards).bj) { T.bj = true; reveal(T); return finish(T); }
  T.seats.forEach(s => s.hands.forEach(h => { if (B.score(h.cards).bj) h.done = true; })); advance(T);
}
function reveal(T) { if (T.dealer.hole) { T.dealer.hole = false; T.seen.push(T.dealer.cards[1]); } }
// the next hand that still has a decision. Play goes around in seat order
function advance(T) {
  for (let i = T.turn ? T.turn.s : 0; i < T.seats.length; i++) for (let k = T.turn && T.turn.s === i ? T.turn.h : 0; k < T.seats[i].hands.length; k++) { const h = T.seats[i].hands[k]; if (h.cards.length === 1) give(T, h); if (!h.done && B.score(h.cards).t < 21 && !(h.ace && !T.rules.hsa && !again(T, i, h))) { T.turn = { s: i, h: k }; return; } h.done = true; }
  T.turn = null; T.phase = "dealer";
}
const again = (T, i, h) => B.isPair(h.cards) && T.rules.rsa && T.seats[i].hands.length < T.rules.hands;
function give(T, h) { const c = T.shoe.pop(); h.cards.push(c); T.seen.push(c); return c; }
// what the hand in turn may do
function legal(T) {
  if (T.phase !== "play" || !T.turn) return null; const s = T.seats[T.turn.s], h = s.hands[T.turn.h], two = h.cards.length === 2, split1 = s.hands.length > 1, r = T.rules, rich = x => s.chips - spent(s) >= x, locked = h.ace && !r.hsa;
  return { hit: !locked, stand: true, double: !locked && B.canDouble(h.cards, r, split1) && rich(h.bet), split: B.isPair(h.cards) && s.hands.length < r.hands && (!h.ace || r.rsa) && rich(h.bet), surrender: r.ls && two && !split1, afterSplit: split1 };
}
const spent = s => s.hands.reduce((a, h) => a + h.bet, 0) + s.ins;
const hand = T => T.turn ? T.seats[T.turn.s].hands[T.turn.h] : null;
function act(T, a) {
  const L = legal(T); if (!L || !L[a]) return null; const s = T.seats[T.turn.s], h = hand(T), e = { s: T.turn.s, h: T.turn.h, a, had: h.cards.slice() }; T.log.push(e);
  if (a === "stand") h.done = true;
  else if (a === "hit") { e.c = give(T, h); if (B.score(h.cards).t >= 21) h.done = true; }
  else if (a === "double") { h.bet *= 2; h.dbl = true; e.c = give(T, h); h.done = true; }
  else if (a === "surrender") { h.sur = true; h.done = true; }
  else if (a === "split") { const x = h.cards.pop(), n = newHand([x], h.bet); n.split = h.split = true; if (B.val(x) === 1) n.ace = h.ace = true; s.hands.splice(T.turn.h + 1, 0, n); e.c = give(T, h); }
  advance(T); return e;
}
// one step of the dealer: turn the hole card, draw a card, or finish. Returns the card that appeared
function dealerStep(T) {
  if (T.phase !== "dealer") return null; const d = T.dealer; if (d.hole) { reveal(T); if (!playOn(T)) finish(T); return d.cards[1]; }
  if (d.cards.length === 1 && !playOn(T) && !needsSecond(T)) { finish(T); return null; }
  const s = B.score(d.cards); if (d.cards.length > 1 && (!playOn(T) || s.t > 17 || (s.t === 17 && !(s.soft && !T.rules.s17)))) { finish(T); return null; }
  const c = T.shoe.pop(); d.cards.push(c); T.seen.push(c); if (d.cards.length === 2 && !playOn(T)) finish(T); return c;
}
// the dealer draws only when somebody is still in with a hand that is not a blackjack
const playOn = T => T.seats.some(s => s.hands.some(h => !h.sur && !B.score(h.cards).bust && !(B.score(h.cards).bj && !h.split)));
const needsSecond = T => !T.rules.peek && T.seats.some(s => s.ins || s.hands.some(h => !B.score(h.cards).bust || true)) && [1, 10].includes(up(T));
function finish(T) {
  const d = B.score(T.dealer.cards), dbj = d.bj; T.seats.forEach(s => {
    let net = 0; s.hands.forEach(h => {
      const p = B.score(h.cards), nat = p.bj && !h.split; let x;
      if (h.sur) { x = dbj ? -h.bet : -h.bet / 2; h.res = dbj ? "lose" : "surrender"; } else if (nat) { x = dbj ? 0 : h.bet * T.rules.bj; h.res = dbj ? "push" : "blackjack"; } else if (p.bust) { x = -h.bet; h.res = "bust"; }
      else if (dbj) { x = -h.bet; h.res = "lose"; } else if (d.bust || p.t > d.t) { x = h.bet; h.res = "win"; } else if (p.t < d.t) { x = -h.bet; h.res = "lose"; } else { x = 0; h.res = "push"; }
      h.net = x; h.done = true; net += x;
    }); if (s.ins) { const w = dbj ? s.ins * 2 : -s.ins; s.insNet = w; net += w; } else s.insNet = 0; s.net = Math.round(net * 100) / 100; if (s.hands.length) s.chips = Math.round((s.chips + s.net) * 100) / 100;
  }); T.phase = "over"; T.turn = null; return T;
}
// everything about a finished round for one seat, small enough to keep and share
const record = (T, i) => ({ up: upCard(T), d: T.dealer.cards.slice(), r: T.rules, hands: T.seats[i].hands.map(h => ({ c: h.cards.slice(), b: h.bet, r: h.res, n: h.net, d: h.dbl ? 1 : 0, s: h.split ? 1 : 0 })), log: T.log.filter(e => e.s === i).map(e => ({ h: e.h, a: e.a, c: e.c, w: e.had })), ins: T.seats[i].ins, insNet: T.seats[i].insNet || 0, net: T.seats[i].net, bet: T.seats[i].bet });

/* A told round, played to a point. r: { rules, seats: [names], y: your seat, bets, chips, cards: [in the order they leave the shoe], a: [moves], rc, left: the count and the decks before the round }.
   A move is "hit", "stand", ... for the hand in turn, "ins:0,5" for the insurance bets or "deal" for one step of the dealer. k: moves played, -1 = the bets are out, -2 = an empty table */
function told(r, k) {
  const T = create({ rules: r.rules, seats: r.seats.map((name, i) => ({ name, you: i === r.y, chips: r.chips[i] })), min: 5, max: 1000, seed: 21 }); T.shoe.length = Math.round((r.left || T.rules.decks) * 52) - (k < 0 ? 0 : r.cards.length); T.cut = 0;
  if (k < 0) { if (k === -1) T.seats.forEach((s, i) => { s.bet = r.bets[i]; }); return T; }
  deal(T, r.bets, r.cards); for (const m of r.a.slice(0, k)) if (m === "deal") dealerStep(T); else if (m.startsWith("ins")) insure(T, m.slice(4).split(",").map(Number)); else if (!act(T, m)) throw new Error(`"${m}" is not possible here`); return T;
}

const Round = { create, reshuffle, deal, insure, insurable, act, legal, hand, dealerStep, upCard, up, cutOut, decksLeft, rc, tc, spent, record, rand, blend, told };
if (typeof module !== "undefined" && module.exports) module.exports = Round; else root.Round = Round;
})(typeof self !== "undefined" ? self : this);
