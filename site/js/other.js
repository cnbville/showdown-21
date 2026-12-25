/* Other games of 21, worked out: Spanish 21, Free Bet, Blackjack Switch and Double Exposure.
   The shoe is endless here: every card comes as often as in a fresh one. So the numbers land within a few tenths of a percent of the real games.
   In Node it prints the house edges and the best plays: node site/js/other.js. The two tools for the lessons of course 10 and the questions for the drill are at the end. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports;
/* ten: share of the ten-value cards, bj: what a blackjack pays, s17: the dealer stands on soft 17, p22: a dealer's 22 is a push, ties: the dealer wins them,
   free: free doubles and splits, swap: two hands whose second cards may trade places, open: both dealer cards are open, nine: doubles only on 9 to 11 */
const GAMES = {
  plain: { name: "Blackjack", ten: 4 / 13, bj: 1.5 },
  spanish: { name: "Spanish 21", ten: 3 / 12, bj: 1.5, spanish: true },
  free: { name: "Free Bet Blackjack", ten: 4 / 13, bj: 1.5, p22: true, free: true },
  swap: { name: "Blackjack Switch", ten: 4 / 13, bj: 1, p22: true, swap: true },
  open: { name: "Double Exposure", ten: 4 / 13, bj: 1, ties: true, open: true }
};
const UPS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 1], ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ONE = [1, -1];
// the total after one more card. An ace counts 11 for as long as that fits
const step = (t, soft, c) => { const a = c === 1 && t < 11, n = t + (a ? 11 : c), s = soft || a; return n > 21 && s ? [n - 10, false] : [n, s]; };
const two = (a, b) => step(...step(0, false, a), b), natural = (a, b) => a + b === 11 && (a === 1 || b === 1);

/* g: a game. by: another solved game whose plays are followed, to see what the wrong chart costs */
function solve(g, by) {
  const p = [0, ...Array(9).fill((1 - g.ten) / 9), g.ten], ends = {}, ready = {}, told = {};
  // how a dealer ends from here: shares of 17, 18, 19, 20, 21, 22 and more
  function dealer(t, s) {
    const k = t + (s ? "s" : ""); if (ends[k]) return ends[k]; const o = ends[k] = new Float64Array(7);
    if (t > 17 || t === 17 && !(s && !g.s17)) o[Math.min(6, t - 17)] = 1; else ALL.forEach(c => dealer(...step(t, s, c)).forEach((x, i) => { o[i] += p[c] * x; })); return o;
  }
  // what a finished hand brings. w: the stakes as [for a win, for a loss, doubled]. A blackjack of the dealer is already out of the way
  function end(D, t, n, w) {
    if (t > 21) return w[1]; if (g.spanish && t === 21) return w[0] * (w[2] || n < 5 ? 1 : [1.5, 2, 3][Math.min(2, n - 5)]);
    let v = w[0] * (D[6] + (g.p22 ? 0 : D[5])); for (let i = 0; i < 5; i++) v += D[i] * (t > 17 + i ? w[0] : t < 17 + i || g.ties ? w[1] : 0); return v;
  }
  const own = w => [w[0] + 1, w[1] - 1, 1], gift = w => [w[0] + 1, w[1], 1]; // a double with your own money, or with the money of the house
  // exactly one more card. Spanish 21 lets you give up after it for one bet
  const last = (D, t, s, w) => ALL.reduce((a, c) => { const n = step(t, s, c)[0], x = end(D, n, 3, w); return a + p[c] * (g.spanish && n < 22 ? Math.max(x, w[1] + 1) : x); }, 0);
  // 6-7-8 and three 7s pay extra in Spanish 21: 3 to 2, 2 to 1 in one suit, 3 to 1 in spades
  const bonus = (a, b, c) => { const x = [a, b, c].sort().join(""); return x === "678" || x === "777"; };
  // everything a player can do against one dealer hand
  function at(D, up) {
    const memo = {};
    function on(t, s, n, w) { // after a hit
      if (t > 20) return end(D, t, n, w); const m = memo[w] || (memo[w] = {}), k = (t * 2 + (s ? 1 : 0)) * 8 + Math.min(7, n); if (k in m) return m[k]; const stay = end(D, t, n, w);
      return m[k] = by ? by.more(up, t, s) ? hit(t, s, n, w) : stay : Math.max(stay, hit(t, s, n, w), g.spanish ? last(D, t, s, own(w)) : -9);
    }
    const hit = (t, s, n, w) => ALL.reduce((a, c) => a + p[c] * on(...step(t, s, c), n + 1, w), 0);
    // two cards. left: splits still allowed, split: the hand comes from one
    function hand(a, b, w, left, split) {
      const [t, s] = two(a, b), v = { stand: end(D, t, 2, w) }, nine = !s && t > 8 && t < 12;
      if (t < 21) {
        v.hit = ALL.reduce((x, c) => x + p[c] * (g.spanish && bonus(a, b, c) ? w[0] * 1.547 : on(...step(t, s, c), 3, w)), 0);
        if (g.free && nine) v.free = last(D, t, s, gift(w)); else if (!g.nine || nine || s && t > 18) v.double = last(D, t, s, own(w));
        if (g.spanish && !split) v.surrender = -.5;
        if (a === b && left) v.split = half(a, w, left - 1) + half(a, g.free && a < 10 ? [1, 0] : ONE, left - 1);
      }
      let act = Object.keys(v).reduce((x, y) => v[y] > v[x] ? y : x);
      if (by && t < 21) { act = by.first(up, a, b, split); if (act === "double" && v.free != null) act = "free"; if (v[act] == null) act = by.more(up, t, s) ? "hit" : "stand"; }
      return { v, act, top: v[act] };
    }
    // one half of a split pair. Split aces get only one card, except in Spanish 21
    const half = (a, w, left) => ALL.reduce((x, c) => x + p[c] * (a > 1 || g.spanish ? hand(a, c, w, left, true).top : Math.max(end(D, two(1, c)[0], 2, w), g.free && c === 1 && left ? half(1, w, left - 1) + half(1, [1, 0], left - 1) : -9)), 0);
    return { hand, hit, D };
  }
  // the dealer behind one open card, after the look for a blackjack. bj: how often there is one
  const facing = up => ready[up] || (ready[up] = (() => { const no = up === 1 ? 10 : up === 10 ? 1 : 0, bj = no ? p[no] : 0, D = new Float64Array(7); ALL.forEach(c => { if (c !== no) dealer(...two(up, c)).forEach((x, i) => { D[i] += p[c] / (1 - bj) * x; }); }); return { ...at(D, up), bj }; })());
  // the dealer with both cards open
  const shown = (x, y) => { const [t, s] = two(x, y), k = "d" + t + (s ? "s" : ""); return ready[k] || (ready[k] = at(dealer(t, s))); };
  const first = (up, a, b, split) => { const k = [up, a, b, !!split]; return told[k] || (told[k] = facing(up).hand(a, b, ONE, split ? 1 : 3, split).act); };
  const more = (up, t, s) => { const k = "m" + [up, t, s]; if (!(k in told)) told[k] = facing(up).hit(t, s, 3, ONE) > end(facing(up).D, t, 3, ONE); return told[k]; };
  // the house edge as a share of the first bets. swaps: how often it pays to switch, dealer22: how often the dealer ends with 22
  function edge() {
    let ev = 0, swaps = 0;
    if (g.open) { for (const x of ALL) for (const y of ALL) { const A = natural(x, y) ? null : shown(x, y); for (const a of ALL) for (const b of ALL) ev += p[x] * p[y] * p[a] * p[b] * (natural(a, b) ? g.bj : A ? A.hand(a, b, ONE, 1).top : -1); } return { edge: -ev }; }
    for (const up of UPS) {
      const A = facing(up), V = ALL.map(a => ALL.map(b => A.hand(a, b, ONE, 3).top)), val = (a, b) => V[a - 1][b - 1], was = (a, b) => natural(a, b) ? g.bj : val(a, b), lost = (a, b) => !natural(a, b) ? -1 : g.spanish ? g.bj : 0;
      for (const a of ALL) for (const b of ALL) {
        if (!g.swap) { ev += p[up] * p[a] * p[b] * ((1 - A.bj) * was(a, b) + A.bj * lost(a, b)); continue; }
        for (const c of ALL) for (const d of ALL) { const q = p[up] * p[a] * p[b] * p[c] * p[d], keep = was(a, b) + was(c, d), other = val(a, d) + val(c, b); ev += q * ((1 - A.bj) * Math.max(keep, other) + A.bj * (lost(a, b) + lost(c, d))) / 2; if (other > keep + 1e-9) swaps += q * (1 - A.bj); }
      }
    }
    return { edge: -ev, swaps, dealer22: UPS.reduce((a, u) => a + p[u] * (1 - facing(u).bj) * facing(u).D[5], 0) };
  }
  return { edge, facing, shown, first, more };
}

function print() {
  const pc = x => (x * 100).toFixed(2) + "%", CODE = { stand: "S", hit: "H", double: "D", free: "F", split: "P", surrender: "R" }, plain = solve(GAMES.plain), rows = [], say = v => Object.entries(v).sort((a, b) => b[1] - a[1]).map(([k, x]) => `${k} ${x.toFixed(3)}`).join(", ");
  for (let t = 5; t < 20; t++) rows.push([`hard ${t}`, t < 12 ? [2, t - 2] : [10, t - 10]]); for (let k = 2; k < 10; k++) rows.push([`A,${k}`, [1, k]]); for (const k of ALL) rows.push([`${k},${k}`, [k, k]]);
  const L = { ...GAMES, plain17: { ...GAMES.plain, s17: true }, spanish17: { ...GAMES.spanish, s17: true }, free17: { ...GAMES.free, s17: true }, swap17: { ...GAMES.swap, s17: true }, open17: { ...GAMES.open, s17: true, nine: true } };
  for (const [id, g] of Object.entries(L)) { const e = solve(g).edge(); console.log(`${g.name}, dealer ${g.s17 ? "stands on" : "hits"} soft 17${g.nine ? ", doubles on 9 to 11 only" : ""}: ${pc(e.edge)}${g.open || id.startsWith("plain") ? "" : `, with the ordinary chart ${pc(solve(g, plain).edge().edge)}`}${e.swaps ? `, switching pays in ${pc(e.swaps)} of the rounds` : ""}${e.dealer22 ? `, dealer ends with 22 in ${pc(e.dealer22)}` : ""}`); }
  for (const id of ["plain", "spanish", "free", "swap"]) { const x = solve(GAMES[id]); console.log(`\n${GAMES[id].name}\n${"".padEnd(9)}2 3 4 5 6 7 8 9 T A`); rows.forEach(([n, c]) => console.log(n.padEnd(9) + UPS.map(u => CODE[x.facing(u).hand(...c, ONE, 3).act]).join(" "))); }
  const O = solve(GAMES.open), dl = rows.filter(r => r[0].startsWith("hard")).map(r => [r[0].slice(5), r[1]]).concat([["20", [10, 10]]], [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => [`s${11 + k}`, [1, k]])); console.log(`\nDouble Exposure, the dealer's two cards on top\n${"".padEnd(9)}${dl.map(d => d[0].padEnd(4)).join("")}`); rows.forEach(([n, c]) => console.log(n.padEnd(9) + dl.map(d => CODE[O.shown(...d[1]).hand(...c, ONE, 1).act].padEnd(4)).join("")));
  console.log("\nExamples, in bets"); const S = solve(GAMES.spanish), F = solve(GAMES.free), W = solve(GAMES.swap);
  [["plain", plain], ["spanish", S], ["free", F], ["swap", W]].forEach(([n, x]) => [[6, 5, 6], [6, 5, 10], [6, 4, 10], [5, 4, 2], [8, 8, 10], [4, 4, 10], [10, 2, 2], [10, 2, 4], [10, 2, 6], [10, 3, 2], [10, 6, 10], [10, 7, 1], [1, 6, 4], [1, 7, 6]].forEach(([a, b, u]) => console.log(`${n} ${a},${b} against ${u}: ${say(x.facing(u).hand(a, b, ONE, 3).v)}`)));
  [[10, 10, 10, 10], [10, 9, 10, 10], [10, 9, 10, 9], [10, 7, 10, 7], [10, 2, 10, 6], [4, 3, 10, 6], [10, 6, 10, 7], [1, 8, 10, 9], [8, 8, 10, 6], [10, 10, 10, 6], [6, 5, 10, 10], [10, 7, 6, 5]].forEach(([a, b, x, y]) => console.log(`open ${a},${b} against ${x},${y}: ${say(O.shown(x, y).hand(a, b, ONE, 1).v)}`));
}
if (node) { module.exports = { solve, GAMES }; if (require.main === module) print(); return; }

/* ---------- two tools for the lessons ---------- */
const B = root.BJ, { $, $$, felt, hand, totalOf } = root.UI, Wd = root.Widgets, solved = {}, game = id => solved[id] || (solved[id] = solve(GAMES[id]));
// Switch: two hands as they were dealt and with the second cards switched, and what each version brings on average
const versions = ([a, b, c, d], up) => { const A = game("swap").facing(B.val(up)), w = (x, y) => A.hand(B.val(x), B.val(y), ONE, 3).top, was = (x, y) => natural(B.val(x), B.val(y)) ? 1 : w(x, y); return [{ h: [[a, b], [c, d]], v: was(a, b) + was(c, d) }, { h: [[a, d], [c, b]], v: w(a, d) + w(c, b) }]; };
// a blackjack made by switching is an ordinary 21
const swTotal = (h, k) => k && B.score(h).bj ? "21" : totalOf(h), swArt = (up, X, k) => `<div class="felt sw"><span class="who">Dealer</span>${hand([up, "back"])}<div class="sw-two">${X[k].h.map((h, i) => `<div>${hand(h)}<span class="who">Hand ${i + 1} <b>${swTotal(h, k)}</b></span></div>`).join("")}</div></div>`;
const bets = x => `${Math.abs(x).toFixed(2)} bets ${x < 0 ? "behind" : "ahead"}`, focus = (el, q) => { const b = $(q, el); if (b) b.focus({ preventScroll: true }); };
Wd.def("switch-hands", "Switch or keep?", "Your two second cards may trade places", el => {
  let up, X, right = 0, n = 0; const deal = () => { do { const d = B.newShoe(6); up = d[4]; X = versions(d.slice(0, 4), up); } while (Math.abs(X[0].v - X[1].v) < .1); }, names = (s, k) => s.h.map(h => swTotal(h, k).toLowerCase()).join(" and ");
  const draw = said => {
    const best = X[1].v > X[0].v ? 1 : 0, done = said != null; el.innerHTML = `${swArt(up, X, done ? best : 0)}
      <div class="opts two">${["Keep them", "Switch the second cards"].map((t, i) => `<button type="button" class="st-btn glass ${done ? i === best ? "right" : i === said ? "wrong" : "rest" : ""}" data-c="${i}" ${done ? "disabled" : ""}>${t}</button>`).join("")}</div>
      <p class="note" aria-live="polite">${done ? `<b>${said === best ? "Right." : "Not this time."}</b> As dealt you have ${names(X[0], 0)}: ${bets(X[0].v)} on average. Switched it is ${names(X[1], 1)}: ${bets(X[1].v)}.` : "Compare both versions as a whole. One good hand and one weak hand often beat two middling ones."}</p>${done ? `<div class="st-actions"><button type="button" class="st-btn primary small" data-go="n">Next two hands</button><span class="note">${right} of ${n} right</span></div>` : ""}`;
    $$("[data-c]", el).forEach(b => b.onclick = () => { const i = +b.dataset.c; n++; if (i === best) right++; draw(i); focus(el, "[data-go]"); }); const g = $("[data-go]", el); if (g) g.onclick = () => { deal(); draw(); focus(el, "[data-c]"); };
  }; deal(); draw();
});
Wd.def("open-dealer", "When you can see both cards", "Pick the dealer's hand and yours", el => {
  const S = game("open"), D = [["20", ["Kc", "Td"]], ["19", ["Kc", "9d"]], ["17", ["Kc", "7d"]], ["16", ["Kc", "6d"]], ["13", ["Kc", "3d"]], ["11", ["6c", "5d"]], ["Soft 17", ["Ac", "6d"]]], M = [["20", ["Ks", "Qh"]], ["19", ["Ks", "9h"]], ["17", ["Ks", "7h"]], ["12", ["Ks", "2h"]], ["10", ["6s", "4h"]], ["7", ["4s", "3h"]], ["Soft 18", ["As", "7h"]], ["8, 8", ["8s", "8h"]]]; let d = 0, m = 0;
  const draw = () => {
    const c = D[d][1], h = M[m][1], A = S.shown(...c.map(B.val)).hand(...h.map(B.val), ONE, 1), O = Object.entries(A.v).sort((x, y) => y[1] - x[1]), top = Math.max(1, ...O.map(x => Math.abs(x[1])));
    el.innerHTML = `${Wd.chips("The dealer has", D.map((x, i) => ["d" + i, x[0]]), "d" + d)}${Wd.chips("You have", M.map((x, i) => ["m" + i, x[0]]), "m" + m)}${felt({ dealer: c, hero: h })}<div class="vbars" aria-live="polite">${O.map(([a, v]) => Wd.evRow(B.ACTNAME[a], v, top, a === A.act)).join("")}</div><p class="note">Average win or loss for each bet. The dealer hits soft 17 and wins every tie, so your 20 against a 20 is a lost hand unless you draw an ace.</p>`;
    $$("[data-v]", el).forEach(b => b.onclick = () => { const v = b.dataset.v; if (v[0] === "d") d = +v.slice(1); else m = +v.slice(1); draw(); focus(el, `[data-v="${v}"]`); });
  }; draw();
});
/* ---------- questions for the drill "Other games" ---------- */
// a game joins when its lesson is done, and before that all four are asked. Mostly plays that a normal table does not have, and never one where two choices are close
const LESSON = [["spanish", "other-spanish"], ["free", "other-free-bet"], ["swap", "other-switch"], ["open", "other-double-exposure"]], ORDER = ["hit", "stand", "double", "free", "split", "surrender"];
const some = (a, r) => a[Math.floor(r() * a.length)], draw = r => Math.min(10, 1 + Math.floor(r() * 13)), times = x => `${Math.round(x * 100)} times in 100`, cash = v => { const x = Math.round(v * 100); return (x < 0 ? "\u2212" : x ? "+" : "") + "$" + Math.abs(x); };
const say = L => `<ul class="worth">${L.map(([name, v, on, more]) => `<li${on ? ' class="on"' : ""}><b>${name}</b><span>${more || ""}</span><em>${cash(v)}</em></li>`).join("")}</ul>`;
const PUSH = "A dealer's 22 is only a push here, so ";
// why this play is right in this game. was: what the chart of the lessons does with the same hand
const WHY = {
  spanish: ({ act, was }) => act === "surrender" ? "This hand costs more than half a bet on average. Half a bet is the better price." : act === was ? "" : was === "stand" ? "The tens are missing. A card busts you less often, and the dealer busts less often too." : was === "split" ? "With fewer tens the dealer busts less often, so a second bet brings less." : "With fewer tens in the cards, a second bet on one card brings less.",
  free: ({ act, was, a, b }) => act === "free" ? (a === b ? "Two fives are a 10, and the free double on 10 is worth more than the free split." : "The house puts up the second bet. If you win, you win twice. If you lose, only your own bet is gone.") : act === "split" ? "The house pays for the second hand. Take every free split, except with fives." : a === 10 && b === 10 ? "20 is a very good hand, and this split would cost your own money." : act === was ? "" : was === "double" ? `This double would take your own money. ${PUSH}a second bet brings less.` : `${PUSH}waiting for a bust is worth less.`,
  swap: ({ act, was }) => act === was ? "" : was === "stand" ? `${PUSH}waiting for a bust is worth less.` : `${PUSH}a second bet brings less.`,
  open({ act, t, s, dt, ds, bust }) {
    if (dt > 17 || dt === 17 && !ds) return t > dt ? `The dealer has ${dt} and takes no more cards. You are ahead and win for certain.` : act === "hit" ? `${t === dt ? "You are level, and the dealer wins the ties." : "You are behind."} The dealer takes no more cards, so draw until you are ahead.` : `The dealer has ${dt} and takes no more cards. ${act === "double" ? "One card will often put you ahead." : "Two new hands have a better chance to get past it."}`;
    const d = `The dealer still has to draw and busts ${times(bust)}.`, high = !ds && dt > 11;
    return `${d} ${act === "stand" ? t < 17 ? "Do not bust first." : "Your total is good enough to wait." : act === "hit" ? s ? "A card cannot bust your soft hand." : t < 12 ? "A card cannot bust you." : "Your total is too low to wait for that." : high ? "That is the moment for more money." : act === "double" ? "One more card often makes a strong total." : "Two new hands are better than this pair."}`;
  }
};
function question(r) {
  const knows = root.Page ? root.Page.knows : () => true, known = LESSON.filter(l => knows(l[1])), id = some(known.length ? known : LESSON, r)[0], S = game(id), sign = `<p class="drill-sign">${GAMES[id].name} \u00b7 dealer hits soft 17</p>`;
  const card = (v, k) => (v === 1 ? "A" : v === 10 ? some(id === "spanish" ? ["J", "Q", "K"] : ["T", "J", "Q", "K"], r) : String(v)) + "shdc"[(Math.floor(r() * 4) + k) % 4];
  if (id === "swap" && r() < .5) for (;;) { // which version of the two hands
    const L = [0, 1, 2, 3].map(k => card(draw(r), k)), up = card(draw(r), 0), X = versions(L, up), k = X[1].v > X[0].v ? 1 : 0, name = i => X[i].h.map(h => swTotal(h, i).toLowerCase()).join(" and "); if (Math.abs(X[0].v - X[1].v) < .12 || name(0) === name(1)) continue;
    return { q: `The dealer shows ${B.UPNAME[B.val(up)]}. Keep these two hands, or switch the second cards?`, art: sign + swArt(up, X, 0), artAfter: sign + swArt(up, X, k), options: ["Keep them", "Switch"], answer: k, why: `**${k ? "Switch" : "Keep them"}.** ${k ? `Switched you have ${name(1)}, and that is better than ${name(0)}.` : `You have ${name(0)}, and that is better than ${name(1)}.`}`, after: say([0, 1].map(i => [i ? "Switched" : "As dealt", X[i].v, i === k, name(i)])) + '<p class="note">What both hands bring together, on average, with $100 on each.</p>', same: L.join() + up, id, X };
  }
  for (;;) {
    const a = draw(r), b = draw(r), up = draw(r), low = draw(r), open = id === "open"; if (natural(a, b) || open && natural(up, low)) continue;
    const A = open ? S.shown(up, low) : S.facing(up), H = A.hand(a, b, ONE, open ? 1 : 3), V = Object.values(H.v).sort((x, y) => y - x), gap = V[0] - V[1], h = [card(a, 0), card(b, 1)], was = open ? "" : B.basic(h, up, null, { double: true, split: a === b, surrender: false }).act; if (gap < .03 || (open ? gap > .45 : was === H.act || was === "double" && H.act === "free") && r() < .94) continue;
    const d = [card(up, 2), card(low, 3)], [t, s] = two(a, b), [dt, ds] = two(up, low), acts = ORDER.filter(x => x in H.v), name = x => x === "free" ? "Free double" : x === "split" && id === "free" && a < 10 ? "Free split" : B.ACTNAME[x], usual = was && was !== H.act && !(was === "double" && H.act === "free") ? `At a normal table: ${B.ACTNAME[was].toLowerCase()}.` : was ? "The same as at a normal table." : "", why = WHY[id]({ act: H.act, was, a, b, t, s, dt, ds, bust: A.D[5] + A.D[6] });
    return { q: open ? `You have ${B.describe(h)}, the dealer has ${ds ? "soft " : ""}${dt}. What do you do?` : `${B.describe(h).replace(/^./, c => c.toUpperCase())} against ${B.UPNAME[up]}. What do you do?`, art: sign + felt(open ? { dealer: d, hero: h } : { up: d[0], hero: h, fresh: true }), options: acts.map(name), answer: acts.indexOf(H.act), cols: acts.length === 3 ? 3 : 0, why: `**${name(H.act)}.** ${why || usual}`, after: `${why && usual ? `<p class="note">${usual}</p>` : ""}${say(acts.map(x => [name(x), H.v[x], x === H.act]))}<p class="note">What each choice brings on average for every $100 you bet.</p>`, same: `${id} ${B.describe(h)} ${up} ${open ? dt : ""}`, id, H, hand: [a, b], up, low };
  }
}
root.Other = { solve, GAMES, question };
})(typeof self !== "undefined" ? self : this);
