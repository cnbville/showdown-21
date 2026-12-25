/* The table test: thirty hands without a coach. This file picks the hands and finds the words for the result. The table (table.js) deals them,
   and the certificate for it is painted in cert.js. */
(function () {
"use strict";
const B = window.BJ, St = window.Store, { plural } = window.UI, PASS = 90, TOP = 97; // percent of right decisions: to pass, and to pass with distinction
const pick = L => L[Math.floor(Math.random() * L.length)], mix = L => B.shuffle(L.slice()), CARDS = B.deck();
const any = not => pick(CARDS.map(c => B.val(c)).filter(v => v !== not)); // a value, as often as a deck has it
// real cards for the values of one hand, never the same card twice: some casinos play with one deck
const cards = L => L.reduce((a, v) => [...a, pick(CARDS.filter(c => B.val(c) === v && !a.includes(c)))], []);
// two cards that make a hard total and are no pair
const duo = t => mix(pick([2, 3, 4, 5, 6, 7, 8, 9].map(a => [a, t - a]).filter(([a, b]) => a < b && b < 11)));
const name = ([[a, b], up]) => `${a === b ? "p" + a : a === 1 || b === 1 ? "s" + (a + b) : a + b}-${up}`; // the square of the chart
/* Twelve hard hands, eight soft hands, nine pairs, and a blackjack against an ace. The dealer shows every card from 2 to 9 three times, a ten three times and an ace
   three times. No square comes twice. A hand is a list: your first card, the dealer's open card, your second card, the dealer's other card */
function hands() {
  const own = [...[9, 10, 11, 12, 13, 14, 15, 16, ...mix([8, 9, 10, 11, 12, 12, 13, 14, 15, 16, 16]).slice(0, 4)].map(duo), ...[2, 3, 4, 5, 6, 7, 8, pick([6, 7])].map(v => mix([1, v])), ...[1, 2, 3, 4, 6, 7, 8, 9, pick([5, 10])].map(v => [v, v])];
  let L; do { const up = mix([2, 3, 4, 5, 6, 7, 8, 9, 10].flatMap(v => [v, v, v]).concat(1, 1)); L = own.map((c, i) => [c, up[i]]); } while (new Set(L.map(name)).size < L.length);
  // under an ace or a ten there is no blackjack, so that every hand comes to its question. Only the hand against your own blackjack is left to luck
  const [first, second] = mix([1, 10]); return mix([...L.map(([[a, b], up]) => [a, up, b, any(up === 1 ? 10 : up === 10 ? 1 : 0)]), [first, 1, second, any(0)]].map(cards));
}
const passed = () => St.s.test.best >= PASS;
// the result in words: x = the session at the table, pc = its score
function words(x, pc) {
  const L = x.hands.flatMap(h => h.g), n = g => L.filter(m => m.g === g).length, bad = n("mistake"), near = n("ok"), cost = Math.round(L.reduce((a, m) => a + (m.x || 0), 0) * 10) / 10;
  return { head: pc >= TOP ? "Passed with distinction" : pc >= PASS ? "Table test passed" : "Not passed yet", best: `${n("best")} of ${L.length}`,
    line: `decisions were the best play${near ? `. ${near === 1 ? "One was" : near + " were"} close and ${near === 1 ? "counts" : "count"} half` : ""}${bad ? `. ${plural(bad, "mistake")}` : near ? "" : ". A perfect test"}.`, cost: cost >= .1 ? `Together these choices cost about ${cost.toFixed(1).replace(".0", "")} ${cost === 1 ? "bet" : "bets"}, on average.` : "" };
}
// the row on the page You
const row = () => St.s.test.n ? `<a class="courserow wide" href="#${passed() ? "certificate-table" : "table-test"}"><span class="cr-text"><b>The table test</b><small>${passed() ? `Passed with ${St.s.test.best}% right decisions. Your certificate is a picture with your name.` : `Your best so far: ${St.s.test.best}% right decisions. You pass with ${PASS}%.`}</small></span><span class="st-btn glass">${passed() ? "Open" : "Try again"}</span></a>` : "";
window.Test = { hands, words, passed, row, PASS, TOP };
})();
