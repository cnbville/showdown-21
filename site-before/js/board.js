/* Draws a blackjack table: the dealer, the seats in an arc, chips, the shoe and the tray. Used by the tables, the live table and the hands to watch.
   Seat 0 acts first and sits on the right, the way a player sees it. */
(function () {
"use strict";
const B = window.BJ, R = window.Round, C = window.Coach, { esc, cards, card, totalOf, plural, capital, gradePill } = window.UI, evRow = (...a) => window.Widgets.evRow(...a);
const chipsOf = n => Math.abs(n).toLocaleString("en-US"), signed = n => (n > 0 ? "+" : n < 0 ? "\u2212" : "") + chipsOf(n);
const RES = { win: ["good", "Win"], blackjack: ["good", "Blackjack"], push: ["gold", "Push"], lose: ["", "Loses"], bust: ["miss", "Bust"], surrender: ["", "Half back"] };
const signText = r => `Blackjack pays ${r.bj === 1.2 ? "6 to 5" : "3 to 2"} \u00b7 Dealer ${r.s17 ? "stands on all 17s" : "hits soft 17"} \u00b7 ${r.peek ? "Insurance pays 2 to 1" : "Second card last"}`;

// every open card with its place. A shoe holds the same card several times, so a card alone does not say which one is new
const places = T => [...T.seats.flatMap((s, i) => s.hands.flatMap((h, k) => h.cards.map((c, j) => `${i}.${k}.${j}.${c}`))), ...T.dealer.cards.map((c, j) => j === 1 && T.dealer.hole ? "" : `d.${j}.${c}`).filter(Boolean)];
// how much width the cards of a seat need, counted in card widths: --u for the widest row, --g gaps in it. Your hands lie in one row, those of others in rows of two
const room = (hands, me) => { const w = hands.map(h => 1 + Math.max(1, h.cards.length - 1) * (me ? .58 : .5)), sum = a => a.reduce((x, y) => x + y, 0), rows = me ? [w] : [w.slice(0, 2), w.slice(2)]; return `--u:${Math.max(1.5, ...rows.map(sum)).toFixed(2)};--g:${Math.min(hands.length, me ? 4 : 2) - 1 > 0 ? Math.min(hands.length, me ? 4 : 2) - 1 : 0}`; };
/* o: me (your seat), also (your second seat, when you play two hands), fresh (Set of places that just got a card), you, tap */
function html(T, o) {
  o = o || {}; const over = T.phase === "over", dl = T.dealer, list = dl.cards.map((c, i) => i === 1 && dl.hole ? "back" : c), n = T.seats.length, all = T.rules.decks * 52, seen = all - T.shoe.length;
  // the seats follow the round edge of the table. Yours is wider than the others (flex-grow in table.css), so the middle moves with it
  const wide = i => i === o.me || i === o.also ? 2.6 : 1, lift = i => { let a = 0, all = 0; T.seats.forEach((s, k) => { all += wide(k); if (k > i) a += wide(k); }); return -Math.round(((2 * (a + wide(i) / 2)) / all - 1) ** 2 * 80 * Math.min(1, (n / 5) ** 2)); };
  const seat = (s, i) => {
    const twin = i === o.also, me = i === o.me || twin, turn = T.turn && T.turn.s === i, inn = s.hands.length, many = s.hands.length > 1, bets = s.hands.reduce((a, h) => a + h.bet, 0) || s.bet, won = over && inn && s.net > 0, lost = over && inn && s.net < 0;
    const handHTML = (h, k) => { const on = turn && T.turn.h === k, z = B.score(h.cards), nat = z.bj && !h.split, res = nat && !(over && h.res === "push") || z.bust ? null : over ? RES[h.res] : h.sur ? RES.surrender : null /* the total already says bust or blackjack */, small = many && (!me || o.also > 0 && inn > 2); return `<div class="bh ${on ? "on" : ""} ${h.done && turn && !on ? "wait" : ""}"><div class="hand">${cards(h.cards, { fresh: o.fresh && ((c, j) => o.fresh.has(`${i}.${k}.${j}.${c}`)), size: me ? many ? "" : "lg" : "" })}</div><span class="bt-tot ${z.bust ? "bust" : nat ? "nat" : small && res ? { win: "won", push: "push" }[h.res] || "lost" : ""}">${h.cards.length ? many && z.bust ? z.t : totalOf(h.cards, h.split) : ""}${small && res || many && z.bust ? `<span class="sr"> ${z.bust ? "Bust" : res[1]}</span>` : ""}</span>${res && !small ? `<span class="st-pill ${res[0]}">${res[1]}</span>` : many ? `<span class="bt-bet">${chipsOf(h.bet)}</span>` : ""}</div>`; };
    return `<div class="bseat ${me ? "me" : ""} ${turn ? "turn" : ""} ${won ? "won" : lost ? "lost" : ""} ${s.away || !s.name ? "empty" : ""}" style="--lift:${lift(i)}px">
      <div class="bhands ${many ? "many" : ""}" style="${room(s.hands, me)}">${inn ? s.hands.map(handHTML).join("") : `<div class="bh"><span class="ring" aria-hidden="true"></span></div>`}</div>
      <span class="bbet" ${bets ? "" : "hidden"}><span class="chip"></span>${chipsOf(bets)}${s.ins ? ` <small>+${chipsOf(s.ins)} insurance</small>` : ""}</span>
      <${o.tap ? `button type="button" data-seat="${i}"` : "div"} class="bplate"><b>${esc(twin ? "2nd hand" : me && o.you !== false ? "You" : s.name || "Empty seat")}</b><small>${s.name ? over && inn ? `<em class="${s.net < 0 ? "minus" : "plus"}">${s.net ? signed(s.net) : "Push"}</em>` : s.away ? "away" : twin ? "" : chipsOf(s.chips) : "\u2013"}</small></${o.tap ? "button" : "div"}></div>`;
  };
  const left = plural(Math.round(T.shoe.length / 26) / 2, "deck");
  return `<div class="bfelt" style="--n:${n}"><div class="bdeal"><span class="who">Dealer${list.length && !dl.hole && list.length > 1 ? ` <b>${totalOf(list)}</b>` : ""}</span><div class="hand" style="--c:${Math.max(2, list.length)}">${list.length ? cards(list, { fresh: o.fresh && ((c, j) => o.fresh.has(`d.${j}.${c}`)) }) : card(null) + card(null)}</div></div>
    <span class="bshoe" aria-label="${left} left in the shoe"><i style="--f:${T.shoe.length / all}"></i><small>${left}</small></span><span class="btray" aria-hidden="true"><i style="--f:${seen / all}"></i><small>Played</small></span>
    <span class="bsign">${signText(T.rules)}</span><div class="bseats ${o.also > 0 ? "two" : ""}">${T.seats.map((s, i) => [s, i]).reverse().map(([s, i]) => seat(s, i)).join("")}</div></div>`;
}

// one line for each thing that happened
const WORD = { hit: "takes a card", stand: "stands", double: "doubles", split: "splits", surrender: "gives up half", ins: "takes insurance" };
function logHTML(T, me) {
  const L = T.log.map(e => `<li><b>${e.s === me ? "You" : esc(T.seats[e.s].name)}</b> ${e.s === me ? { hit: "take a card", stand: "stand", double: "double", split: "split", surrender: "give up half", ins: "take insurance" }[e.a] : WORD[e.a]}${e.c ? `: <span class="${"hd".includes(e.c[1]) ? "redsuit" : ""}">${B.label(e.c)}</span>` : ""}</li>`);
  if (!T.dealer.hole && T.dealer.cards.length > 1) L.push(`<li><b>Dealer</b> ${T.dealer.cards.map(c => `<span class="${"hd".includes(c[1]) ? "redsuit" : ""}">${B.label(c)}</span>`).join(" ")}: ${totalOf(T.dealer.cards).toLowerCase()}</li>`); return L.length ? `<ol class="log">${L.join("")}</ol>` : '<p class="note">No moves yet.</p>';
}
// the result of a round in one sentence. who: the name of the player, when the round is not yours
function told(rec, who) {
  const d = B.score(rec.d), D = d.bj ? "The dealer has blackjack" : d.bust ? `The dealer busts with ${d.t}` : `The dealer has ${d.t}`, L = rec.hands; if (!L.length) return `${who || "You"} sat this one out.`;
  if (L.length > 1) return `${D}. ${who ? who + "'s" : "Your"} ${L.length} hands: ${L.map(h => ({ win: "won", lose: "lost", push: "pushed", bust: "bust", blackjack: "blackjack", surrender: "half back" })[h.r]).join(", ")}.`; const h = L[0], t = B.score(h.c).t;
  if (who) return { blackjack: `${who} has blackjack!`, push: d.bj ? "Blackjack against blackjack: a push." : `${D}, ${who} too. The bet comes back.`, win: `${D}, ${who} has ${t} and wins.`, lose: `${D}, ${who} has ${t} and loses.`, bust: `${who} busts with ${t}.`, surrender: `${who} gave up half the bet.` }[h.r];
  return { blackjack: "Blackjack!", push: d.bj ? "Blackjack against blackjack: a push." : `${D}, you too. Your bet comes back.`, win: `${D}, you have ${t}. You win.`, lose: `${D}, you have ${t}. You lose.`, bust: `You bust with ${t}.`, surrender: "You gave up half your bet." }[h.r];
}

/* ---------- one finished round, looked at again ---------- */
// item: { r: record, g: grades as the table made them (or none), tc: true count at each decision when it was counted }
function decisions(r, g) {
  const n = {}; return r.log.filter(e => e.a !== "ins").map((e, i) => { const two = e.w.length === 2, sp = r.log.slice(0, r.log.indexOf(e)).some(x => x.a === "split"), can = { hit: true, stand: true, double: two && B.canDouble(e.w, r.r, sp), split: B.isPair(e.w) && r.hands.length <= r.r.hands && !(sp && B.val(e.w[0]) === 1 && !r.r.rsa), surrender: r.r.ls && two && !sp, afterSplit: sp }, m = g && g[i]; n[e.h] = 1; return { e, can: { ...can, [e.a]: true }, m, x: C.grade(e.w, B.val(r.up), r.r, { ...can, [e.a]: true }, e.a, m && m.c != null ? m.c : undefined) }; });
}
// o: name (of another player), ins (the grade of the insurance decision, when the table gave one)
function review(r, g, o) {
  o = o || {}; const D = decisions(r, g), up = B.val(r.up), took = r.ins > 0 || r.log.some(e => e.a === "ins"), I = up === 1 && r.hands.length ? o.ins || (m => ({ g: m.grade, why: m.why }))(C.gradeInsurance(took, null, r.r, r.hands.length === 1 && !r.hands[0].s && B.score(r.hands[0].c).bj)) : null, first = r.log.find(e => e.w), start = first ? first.w : r.hands[0] ? r.hands[0].c.slice(0, 2) : [];
  const insured = I ? `<li class="st-glass st-panel"><h2>Insurance <small>${capital(B.describe(start))} against ${B.UPNAME[up]}</small></h2><div class="sb-row"><div class="sb-cards"><div class="hand">${cards(start)}</div><span class="vs">against</span><div class="hand">${card(r.up)}</div></div><div class="stack tight"><p>${o.name ? esc(o.name) : "You"}: <b>${took ? "took insurance" : "no insurance"}</b> ${gradePill(I.g)}</p><p class="body">${esc(I.why)}</p></div></div></li>` : "";
  const final = window.Lesson.block({ t: "round", dealer: r.d, hands: r.hands.map((h, i) => ({ name: r.hands.length > 1 ? `Hand ${i + 1}` : o.name || "You", cards: h.c, result: h.r, pays: h.n ? `${signed(h.n)}${h.d ? ", doubled" : ""}` : "" })) });
  return `${final}<ol class="steps-back">${insured}${D.map((d, i) => { const top = Math.max(.3, ...Object.values(d.x.v).map(Math.abs)); return `<li class="st-glass st-panel"><h2>Decision ${i + 1} <small>${capital(B.describe(d.e.w))} against ${B.UPNAME[up]}</small></h2><div class="sb-row"><div class="sb-cards"><div class="hand">${cards(d.e.w)}</div><span class="vs">against</span><div class="hand">${card(r.up)}</div></div><div class="stack tight"><p>${o.name && o.name !== "You" ? esc(o.name) : "You"}: <b>${B.ACTNAME[d.e.a].toLowerCase()}</b> ${o.hide ? "" : gradePill(d.x.grade)}</p>${o.hide ? "" : `<p class="body">${esc(d.x.why)}</p><div class="vbars">${Object.entries(d.x.v).sort((a, b) => b[1] - a[1]).map(([a, v]) => evRow(B.ACTNAME[a], v, top, a === d.x.best)).join("")}</div>`}</div></div></li>`; }).join("") || (insured ? "" : `<li><p class="note">There was nothing to decide in this round.</p></li>`)}</ol>`;
}
window.Board = { html, places, logHTML, told, review, decisions, signText, chipsOf, signed, RES };
})();
