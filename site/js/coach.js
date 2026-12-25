/* The coach: the best choice for a hand, the grade for another one, and the reason in plain words.
   The advice comes from the engine (bj.js). No drawing here. In Node it exports the same object. */
(function (root) {
"use strict";
const B = typeof module !== "undefined" && module.exports ? require("./bj.js") : root.BJ;
const R = typeof module !== "undefined" && module.exports ? require("./round.js") : root.Round;
const pc = x => Math.round(x * 100) + "%", signed = n => (n > 0 ? "+" : n < 0 ? "\u2212" : "") + Math.abs(n), num = x => String(Math.round(x * 100) / 100);
const DO = { hit: "take a card", stand: "stand", double: "double", split: "split", surrender: "give up half" }, NAME = B.ACTNAME;
// what a decision was about, and the lesson that teaches it
const TOPICS = { hard: ["Hit or stand", "hard-stiff"], double: ["Doubling", "hard-double"], soft: ["Soft hands", "soft-eighteen"], pair: ["Pairs", "pair-always-never"], surrender: ["Surrender", "hard-surrender"], ins: ["Insurance", "rules-insurance"], count: ["Plays by the count", "edge-index-plays"], bet: ["Bet size", "edge-bets"], tally: ["Keeping the count", "count-running"] };
// a choice that costs less than this part of the bet is close enough to be called fine
const CLOSE = .03;

const breaks = (up, r) => B.dealer(up, B.FULL, r).d.bust || 0;
// the chance that one card takes a hard total over 21
const bustOn = t => t < 12 ? 0 : (t >= 21 ? 13 : t - 8) / 13;

// why the best choice is best
function reason(cards, up, r, a, tc) {
  const s = B.score(cards), u = B.UPNAME[up], t = s.t, k = B.keyOf(cards), pair = B.isPair(cards) && (a.row === "pair" || a.act === "split"), v = B.val(cards[0]), brk = pc(breaks(up, r)), strong = up === 1 || up >= 7;
  if (a.near && tc != null && (a.dev || a.near.idx != null && a.act === a.near.act)) {
    const d = a.near, idx = B.indexOf(d, r), name = d.key === "TT" ? "a pair of tens" : d.key, yes = a.act === d.act;
    const more = { stand: "more tens are left, so a card busts you more often and the dealer busts more often too", double: "more tens are left, and a ten is the card you want", split: "the dealer is likely to bust, so more money on the table pays", surrender: "with so many tens left the dealer is too strong to play on" }[d.act];
    return `The true count is ${signed(tc)}. ${yes ? `From ${signed(idx)} upwards, ${DO[d.act]} with ${name} against ${u}: ${more}.` : `${name} against ${u} only changes at ${signed(idx)} or higher. Below that, ${DO[a.act]}.`}`;
  }
  // a dealer who takes the second card last can still turn over a blackjack, and that takes every chip that was added
  if (!r.peek && (up === 1 || up === 10) && a.act === "hit" && cards.length === 2 && (t === 11 && !s.soft || pair && (v === 1 || v === 8))) return `This dealer takes the second card last. A blackjack would then take ${pair ? "both bets of a split" : "the doubled bet too"}, so ${pair ? "keep the pair together and take a card" : `just take a card with ${t}`}.`;
  // a double or a split that would be right if the rules of this table were better
  if (cards.length === 2 && a.act !== "double" && !B.canDouble(cards, r) && B.basic(cards, up, { ...r, dbl: "any" }).act === "double") return `This would be a double, but this table allows it only with ${r.dbl === "9-11" ? "9, 10 and 11" : "10 and 11"}${s.soft ? ", and not with an ace that counts 11" : ""}. ${a.act === "stand" ? `Soft ${t} is good enough to keep.` : "So take a card. It cannot bust you."}`;
  if (pair && !r.das && a.act === "hit" && B.basic(cards, up, { ...r, das: true }).act === "split") return `Splitting is only right here when you may double afterwards, and this table does not allow that. Take a card with ${s.t}.`;
  if (a.act === "surrender") return `${pair ? `A pair of ${B.PLUR[v]}` : `Hard ${t}`} against ${u} loses more than half your bet on average, however you play it. Giving up half costs less.`;
  if (pair && a.act === "split") {
    if (v === 1) return "Two hands that start with 11 are far better than one soft 12.";
    if (v === 8) return `16 is the worst total in the game. Two hands that start with 8 are both better${strong && up !== 7 ? ". You still lose more often than you win, but less than with any other choice" : ""}.`;
    if (v === 9) return up <= 6 ? `The dealer is weak with ${u}. Two hands that start with 9 win more than one 18.` : `Against ${u}, 18 is behind a little too often. Two hands that start with 9 do better.`;
    if (v === 4) return `With ${u} the dealer busts ${brk} of the time, and you may double when a split 4 catches a good card. That makes two hands worth more than one 8.`;
    return up === 7 ? `The dealer often ends on 17 with a 7. Two hands that start with ${v} do better against that than one ${s.t}.` : `The dealer busts ${brk} of the time with ${u}. Two hands make more of that than one ${s.t}.`;
  }
  if (pair) {
    if (v === 10) return "20 wins about 7 times in 10 and rarely loses. Splitting turns one great hand into two ordinary ones.";
    if (v === 9) return up === 7 ? "Your 18 beats the 17 the dealer so often makes with a 7. Keep it." : `Two nines against ${u} would both be behind. 18 is the better place to be.`;
    if (v === 5) return a.act === "double" ? `Two fives are worth 10. Four cards in thirteen turn it into 20, and ${u} is not strong enough to fear.` : `Two fives are worth 10, a good start for one hand and a poor one for two. Against ${u}, just take a card.`;
    if (v === 4) return `8 is a fair start, and two hands that start with 4 are not. Take a card.`;
    if (a.act === "hit") return `Against ${u}, two hands that start with ${v} would put twice the money out while you are behind. Take a card with ${s.t}.`;
  }
  if (s.soft) {
    if (a.act === "double") return t === 18 || t === 19 ? `Soft ${t} is ahead and the dealer is weak with ${u}, busting ${brk} of the time. One card cannot bust you, so put more money out now.` : `One card cannot bust a soft hand, and the dealer busts ${brk} of the time with ${u}. That is the moment for more money.`;
    if (a.act === "hit") return t === 18 ? `18 loses more often than it wins against ${u}. One card cannot bust a soft hand, and many cards make it better.` : `One card cannot bust a soft hand, and soft ${t} rarely wins if you keep it. Take a card for free.`;
    return t === 18 ? `Soft 18 holds up well against ${u}. Doubling or hitting would give some of that away.` : t >= 21 ? "21 cannot get better." : `Soft ${t} already wins most of the time. Keep it.`;
  }
  if (t <= 8) return `No card can bust ${t}, and ${t} never wins by itself. Take a card.`;
  if (t <= 11) return a.act === "double" ? `Four cards in thirteen are worth ten and turn ${t} into ${t + 10}. Against ${u} that is worth twice the money.` : cards.length > 2 ? `No card can bust ${t}. Take one.` : `No card can bust ${t}, so take one. ${up === 1 || up === 10 ? `Against ${u}, twice the money would be too much: the dealer makes a strong hand too often.` : `Against ${u}, a single extra card for double the money is not quite worth it.`}`;
  if (t >= 17) return `A card busts ${t} ${pc(bustOn(t))} of the time. Stand, whatever the dealer shows.`;
  if (a.act === "stand") return `The dealer busts ${brk} of the time with ${u}, and a card would bust your ${t} ${pc(bustOn(t))} of the time. Let the dealer take the risk.`;
  if (t === 12 && up <= 3) return `Only a ten busts 12, four cards in thirteen. With ${u} the dealer busts ${brk} of the time, a little too rarely to wait for.`;
  return `Standing on ${t} only wins when the dealer busts, ${brk} of the time with ${u}. A card loses less in the long run, even though it busts you ${pc(bustOn(t))} of the time.`;
}

const money = c => c >= .995 ? `${num(c)} bets` : c < .005 ? "less than 1% of the bet" : `about ${Math.max(1, Math.round(c * 100))}% of the bet`;
// what a choice is worth: 0.13 wins 13% of the bet on average
const worth = v => v == null ? "" : v >= 0 ? `wins ${pc(v)} of the bet on average` : `loses ${pc(-v)} of the bet on average`;
const topicOf = (cards, best, act) => best.dev || best.near && best.act === best.near.act && best.near.idx !== undefined ? "count" : best.act === "surrender" || act === "surrender" ? "surrender" : best.row === "pair" ? "pair" : best.act === "double" || act === "double" ? best.row === "soft" ? "soft" : "double" : best.row === "soft" ? "soft" : "hard";

/* cards, the dealer's card value, rules, what is allowed now (from Round.legal), and the true count when the student plays by it */
function advise(cards, up, rules, can, tc) {
  rules = B.rules(rules); can = can || { hit: true, stand: true, double: cards.length === 2 && B.canDouble(cards, rules), split: B.isPair(cards), surrender: rules.ls && cards.length === 2 };
  const ctx = { double: !!can.double, split: !!can.split, surrender: !!can.surrender, afterSplit: !!can.afterSplit }, best = B.best(cards, up, rules, ctx, tc), all = B.values(cards, up, rules, tc == null ? undefined : B.mix(tc)), v = {};
  for (const a in all) if (can[a]) v[a] = all[a];
  return { act: best.act, code: best.code, row: best.row, dev: best.dev, v, topic: topicOf(cards, best), why: reason(cards, up, rules, best, tc), best };
}
function grade(cards, up, rules, can, act, tc) {
  const A = advise(cards, up, rules, can, tc), same = act === A.act, cost = Math.max(0, (A.v[A.act] || 0) - (A.v[act] == null ? A.v[A.act] || 0 : A.v[act])), g = same ? "best" : cost < CLOSE ? "ok" : "mistake", topic = topicOf(cards, A.best, act);
  const said = same ? A.why : `${NAME[A.act]} is the better play here. ${A.why} ${cost < .001 ? "In this exact hand the two come out about the same." : `Your choice costs ${money(cost)} each time.`}`;
  return { grade: g, why: said, best: A.act, cost, topic, v: A.v, dev: A.dev };
}
// insurance: a side bet of half the stake that the hole card is a ten
function gradeInsurance(took, tc, rules, natural) {
  const p = tc == null ? B.probs(B.counts(B.rules(rules).decks, ["As"])) : B.mix(tc), e = B.insurance(p), yes = B.insureNow(tc), same = took === yes, cost = Math.abs(e) / 2, tens = pc(p[10]);
  const base = yes ? `At a true count of ${signed(tc)}, about ${tens} of the cards left are tens. Insurance pays 2 to 1, so it wins more than it costs.` : `About ${tens} of the hole cards are tens. Insurance pays 2 to 1, so it needs one in three to break even.${tc != null ? ` That happens from a true count of +3.` : ""}`;
  return { grade: same ? "best" : cost < CLOSE ? "ok" : "mistake", topic: "ins", best: yes ? "insure" : "no", cost, why: `${base}${natural && !yes ? ` The same goes for "even money" with a blackjack.` : ""}${same ? "" : yes ? " Take it." : ` It loses about ${pc(-e)} of what you put on it.`}` };
}
// the bet for a true count: units of the smallest bet. Edge grows by about half a percent with each point, and so does the bet
const RAMP = [1, 1, 2, 4, 6, 8], units = tc => RAMP[Math.max(0, Math.min(RAMP.length - 1, tc))];
// your edge at a true count from -5 to +6 and more, in percent of the bet: 6 decks, three quarters dealt, from the simulated rounds behind the table in widgets.js
const AHEAD = [-3.4, -2.2, -1.7, -1.2, -.6, -.1, .6, 1.1, 1.6, 2.2, 3.4, 4.4], ahead = tc => AHEAD[Math.max(-5, Math.min(6, tc)) + 5];
function gradeBet(bet, unit, tc) {
  const want = units(tc) * unit, ok = bet === want, near = tc <= 1 ? bet <= unit * 2 : bet >= want / 2 && bet <= want * 1.5, x = tc < 1 ? "The house is ahead, so bet the minimum." : tc === 1 ? "At +1 you are only just ahead, so stay with one unit." : `At a true count of ${signed(tc)} you are ahead by about ${ahead(tc)}%, so bet ${units(tc)} units.`;
  return { grade: ok ? "best" : near ? "ok" : "mistake", topic: "bet", best: want, why: `${x}${ok ? "" : ` You bet ${num(bet / unit)}.`}` };
}
// the same for a table: T is a Round, i a seat
const forTable = (T, tc) => { const h = R.hand(T); return h ? advise(h.cards, R.up(T), T.rules, R.legal(T), tc) : null; };

const Coach = { TOPICS, CLOSE, advise, grade, gradeInsurance, gradeBet, RAMP, units, ahead, forTable, reason, breaks, bustOn, worth, signed, topicOf };
if (typeof module !== "undefined" && module.exports) module.exports = Coach; else root.Coach = Coach;
})(typeof self !== "undefined" ? self : this);
