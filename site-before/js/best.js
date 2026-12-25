/* Check a hand: put in the cards you remember, and see the best move, the reason, and what every other choice costs.
   The search uses the same page for questions such as "16 vs 10". Cards are written by rank alone here, with T for every ten-value card. */
(function () {
"use strict";
const B = window.BJ, C = window.Coach, Wd = window.Widgets, { $, $$, esc, cards, capital, gradePill, totalOf, pct, say } = window.UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
const RANKS = [..."A23456789T"], UPS = [..."23456789TA"], suited = s => [...s].map((x, i) => x + "shdc"[i % 4]), key = x => x === "T" ? "10" : x;
let H = { c: "", up: "", split: false, tc: null, r: null }, from = "";

/* ---------- a hand written in words ---------- */
const NAMES = { ace: "A", deuce: "2", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "T", jack: "T", queen: "T", king: "T" };
const NOISE = new Set("the an dealer dealers shows showing with and my i have hold what do should how play to hand card cards is of pair two hard you it when if".split(" "));
const one = w => /^(10|[tjqk])$/.test(w) ? "T" : /^[2-9a]$/.test(w) ? w.toUpperCase() : NAMES[w] || "", many = w => w.endsWith("s") && one(w.slice(0, -1)) || w.endsWith("es") && one(w.slice(0, -2)) || "";
// a total as two cards that make it: 16 is a ten and a 6
const made = n => n === 20 ? "TT" : n > 11 ? "T" + (n - 10) : { 11: "65", 10: "64", 9: "54", 8: "53", 7: "52", 6: "42", 5: "32" }[n] || "";
// the cards of one hand: "soft 18", "A 7", "a7", "two 8s", "88", "king and 6", "5 4 7", "16". Null when a word does not belong to a hand
function handOf(t) {
  const soft = t.match(/\bsoft (1[3-9]|20)\b/), all = t.split(/\s+/).filter(Boolean); if (soft) return all.every(w => w === "soft" || w === "a" || w === soft[1] || NOISE.has(w)) ? "A" + (soft[1] - 11) : null;
  const w = all.filter((x, i) => !(x === "two" && one(all[i + 1] || "") && !many(all[i + 1] || "")) ? !NOISE.has(x) || x === "two" && !all.slice(i + 1).some(many) : true), out = [];
  // "a" is an ace, unless it only stands in front of a number: "a 16", "a pair of 8s"
  for (let i = 0; i < w.length; i++) {
    const x = w[i], n = /^\d\d$/.test(x) ? +x : 0; if (x === "a" && w[i + 1] && (many(w[i + 1]) || +w[i + 1] > 10)) continue;
    if (many(x)) out.push(many(x), many(x)); else if (n > 10 && n < 21) { if (w.filter(y => y !== "a").length > 1) return null; return made(n); } else if (one(x)) out.push(one(x)); else if (/^(10|[2-9atjqk]){2,9}$/.test(x)) out.push(...x.match(/10|./g).map(one)); else return null;
  }
  return out.length > 1 ? out.join("") : out.length && /[4-9T]/.test(out[0]) ? made(out[0] === "T" ? 10 : +out[0]) || null : null;
}
function parse(q) {
  const t = ` ${String(q).toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim()} `, side = t.split(/ (?:v|vs|versus|against) /); let hand = null, up = "";
  if (side.length === 2) { const d = side[1].split(" ").filter(w => w && !NOISE.has(w)); up = d.length && d.slice(0, -1).every(w => w === "a") ? one(d[d.length - 1]) : ""; hand = up && handOf(side[0]); }
  // without a word between them the last card is the dealer's, but only after something that is a hand by itself: "88 10", "soft 18 9"
  else if (side.length === 1) { const w = t.trim().split(" "), rest = w.slice(0, -1); up = one(w[w.length - 1]); hand = up && rest.length && (rest.length > 1 ? rest[0] === "soft" : !one(rest[0])) ? handOf(rest.join(" ")) : null; }
  return hand && up && hand.length < 10 && !B.score(suited(hand)).bust ? { c: hand, up } : null;
}
const hash = (c, up) => `best-move${c.length > 1 && up ? `-${c}-${up}` : ""}`;

/* ---------- the answer ---------- */
const TRY = [["T6", "T"], ["A7", "9"], ["88", "A"], ["T2", "3"], ["99", "7"]];
const title = (h, up, split) => `${capital(B.describe(h, split))} against ${B.UPNAME[B.val(up + "s")]}`;
function solve(c, u, r, split, tc) {
  const h = suited(c), up = B.val(u + "s"), two = h.length === 2, s = B.score(h), can = { hit: s.t < 21 || s.soft, stand: true, double: two && B.canDouble(h, r, split), split: B.isPair(h), surrender: r.ls && two && !split, afterSplit: split };
  const t = tc == null ? undefined : tc, A = C.advise(h, up, r, can, t); return { h, up, s, can, A, tc: t, title: title(h, u, split), list: Object.keys(A.v).map(a => ({ a, v: A.v[a], g: C.grade(h, up, r, can, a, t) })).sort((x, y) => (y.a === A.act) - (x.a === A.act) || y.v - x.v) };
}
const dollars = v => `${v < 0 ? "\u2212" : "+"}$${Math.abs(v * 100).toFixed(Math.abs(v) < .1 ? 1 : 0)}`;
// what one more card makes of the hand, and what to do then
function after(c, x, r) {
  return `<h3>After one more card</h3><div class="bm-next" role="list">${RANKS.map(k => { const h = suited(c + k), s = B.score(h), a = s.bust ? "bust" : s.t === 21 ? "stand" : B.basic(h, x.up, r, { split: false }).act; return `<span role="listitem" class="${s.bust ? "bad" : ""}"><b>${key(k)}</b><i>${s.bust ? "Bust" : totalOf(h)}</i><small>${s.bust ? "" : B.ACTNAME[a]}</small></span>`; }).join("")}</div>`;
}
function result() {
  const box = $("#bm-out"), n = H.c.length, s = n ? B.score(suited(H.c)) : null, idle = t => { box.innerHTML = `<h2>The best move</h2><p class="note">${t}</p>${n || H.up ? "" : `<h3>Hands that many players get wrong</h3><div class="st-chips wrap">${TRY.map(([c, u], i) => `<button type="button" data-try="${i}">${title(suited(c), u)}</button>`).join("")}</div>`}`; $$("[data-try]", box).forEach(b => b.onclick = () => { [H.c, H.up] = TRY[+b.dataset.try]; again('[data-go="new"]'); }); };
  $("#bm-now").innerHTML = "";
  if (s && s.bust) return idle(`${s.t} is a bust. The hand is over, and the bet is gone.`); if (n < 2 || !H.up) return idle(n || H.up ? `Now put in ${!H.up ? "the card that the dealer shows" : n ? "your next card" : "your cards"}.` : "Put in your cards and the card that the dealer shows.");
  if (s.bj && !H.split) return idle(`Blackjack. There is nothing to decide: it ${H.up === "A" || H.up === "T" ? "wins unless the dealer has one too" : "wins at once"}, and pays ${H.r.bj === 1.2 ? "6 to 5" : "3 to 2"}.${H.up === "A" ? " If you are offered even money, say no." : ""}`);
  const x = solve(H.c, H.up, H.r, H.split, H.tc), best = x.A.act, top = Math.max(.3, ...x.list.map(o => Math.abs(o.v))), part = B.isPair(x.h) ? "pairs" : x.s.soft ? "soft" : "hard", old = B.basic(x.h, x.up, null, x.can).act, full = !H.r.ls && n === 2 && !H.split && H.tc == null && B.basic(x.h, x.up, { ...H.r, ls: true }, { ...x.can, surrender: true }).act === "surrender", topic = C.TOPICS[x.list[0].g.topic] || C.TOPICS.hard, l = pg().byId[topic[1]];
  $("#bm-now").innerHTML = `<b>${B.ACTNAME[best]}</b><span>${esc(x.title)}</span>`;
  box.innerHTML = `<span class="st-label">${esc(x.title)}</span><h2 class="bm-best">${B.ACTNAME[best]}</h2><p>${esc(x.A.why)}</p>
    <h3>For every $100 you bet, on average</h3><ul class="bm-list">${x.list.map(o => `<li class="${o.a === best ? "on" : ""}"><b>${B.ACTNAME[o.a]}</b><span class="t" aria-hidden="true"><i class="${o.v < 0 ? "neg" : ""}" style="${o.v < 0 ? "right" : "left"}:50%;width:${Math.min(50, Math.abs(o.v) / top * 50)}%"></i></span><span class="bm-v">${dollars(o.v)}</span>${gradePill(o.g.grade)}</li>`).join("")}</ul>
    ${full ? '<p class="note">If your table offers <b>surrender</b>, giving up half the bet is a little better still.</p>' : ""}${H.tc == null && old !== best && !(best === "surrender") ? `<p class="note">At the table of the lessons it would be: <b>${B.ACTNAME[old].toLowerCase()}</b>. The rules make the difference.</p>` : ""}
    ${best === "hit" ? after(H.c, x, H.r) : ""}
    <div class="st-tiles"><div><b>${pct(C.breaks(x.up, H.r))}</b><small>The dealer busts</small></div><div><b>${x.s.soft ? "0%" : pct(C.bustOn(x.s.t))}</b><small>One card busts you</small></div></div>
    <div class="st-actions"><a class="st-btn glass" href="#drill-${part}">Practice hands like this</a>${l ? `<a class="st-btn glass" href="#lesson-${l.id}">Lesson: ${esc(l.title)}</a>` : ""}</div>`;
}
const told = () => { if (H.c.length < 2 || !H.up) return ""; const s = B.score(suited(H.c)); if (s.bust || s.bj && !H.split) return ""; const x = solve(H.c, H.up, H.r, H.split, H.tc); return `The student checks a hand: ${x.title}${H.split ? ", after a split" : ""}. Rules: ${window.Casino.words(H.r).join(", ")}.${H.tc == null ? "" : ` True count ${H.tc}.`} The coach's calculator: best is ${B.ACTNAME[x.A.act].toLowerCase()}. Average results: ${x.list.map(o => `${B.ACTNAME[o.a].toLowerCase()} ${(o.v * 100).toFixed(1)}% of the bet`).join(", ")}. Reason: ${x.A.why}`; };

/* ---------- the page ---------- */
// the address follows the cards, so a hand can be opened again
const again = q => { try { history.replaceState(null, "", "#" + hash(H.c, H.up)); } catch (e) {} draw(q); };
function draw(focus) {
  const s = H.c ? B.score(suited(H.c)) : null, full = H.c.length > 8 || s && (s.bust || s.t === 21 && H.c.length > 1), pad = (list, k, on) => list.map(x => `<button type="button" data-${k}="${x}" ${on == null ? "" : `aria-pressed="${on === x}"`} ${k === "add" && full ? "disabled" : ""} ${x === "T" ? 'aria-label="10, jack, queen or king"' : x === "A" ? 'aria-label="Ace"' : ""}>${key(x)}</button>`).join("");
  const two = H.c.length > 1 ? suited(H.c) : [...suited(H.c), null, null].slice(0, 2), named = window.Casino.own();
  $("#bm-set").innerHTML = `<div class="felt"><div class="bm-half"><span class="who">Dealer</span><div class="hand">${cards([H.up ? H.up + "d" : null, H.up && H.r.peek ? "back" : null])}</div></div><div class="bm-half"><div class="hand">${cards(two, { size: "lg" })}</div><span class="who">Your hand${H.c ? ` <b>${totalOf(suited(H.c), H.split)}</b>` : ""}</span></div></div>
    <div class="choice"><span>The dealer shows</span><div class="bm-pad" role="group" aria-label="The dealer shows">${pad(UPS, "up", H.up)}</div></div>
    <div class="choice"><span>Your cards, one after the other</span><div class="bm-pad" role="group" aria-label="Add one of your cards">${pad(RANKS, "add")}</div></div>
    <div class="st-actions"><button type="button" class="st-btn glass small" data-go="back" ${H.c ? "" : "disabled"}>Take back a card</button><button type="button" class="st-btn glass small" data-go="new" ${H.c || H.up ? "" : "disabled"}>New hand</button></div>
    <details class="rules" ${H.open ? "open" : ""}><summary>${named ? `Rules of ${esc(window.Casino.name())}` : "Rules of the table"}, count, split</summary><div class="stack tight">${Wd.ruleRows(H.r, Wd.RULES)}<div class="choice"><span>This hand came from a split</span>${Wd.chips("This hand came from a split", [["split:", "No"], ["split:1", "Yes"]], H.split ? "split:1" : "split:")}</div><div class="choice"><span>True count, if you were counting</span>${Wd.chips("True count", [["tc:", "Not counting"], ...[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(n => ["tc:" + n, n > 0 ? "+" + n : n < 0 ? "\u2212" + -n : "0"])], "tc:" + (H.tc == null ? "" : H.tc))}</div><p class="note"><a href="#casino">Set the rules of your casino once</a>, and this page starts with them.</p></div></details>`;
  const el = $("#bm-set");
  $$("[data-up]", el).forEach(b => b.onclick = () => { H.up = b.dataset.up; again(`[data-up="${H.up}"]`); }); $$("[data-add]", el).forEach(b => b.onclick = () => { H.c += b.dataset.add; again(`[data-add="${b.dataset.add}"]`); });
  $('[data-go="back"]', el).onclick = () => { H.c = H.c.slice(0, -1); again('[data-go="back"]'); }; $('[data-go="new"]', el).onclick = () => { H.c = H.up = ""; H.split = false; again('[data-up="2"]'); };
  $$("[data-rule]", el).forEach(b => b.onclick = () => { const { rule, val } = b.dataset; H.r = { ...H.r, [rule]: Wd.parse(rule, val) }; again(`[data-rule="${rule}"][data-val="${val}"]`); }); $$("[data-v]", el).forEach(b => b.onclick = () => { const [k, v] = b.dataset.v.split(":"); if (k === "split") H.split = !!v; else H.tc = v === "" ? null : +v; again(`[data-v="${b.dataset.v}"]`); });
  $("details", el).ontoggle = e => { H.open = e.target.open; }; result();
  if (focus) { const b = $(focus + ":not(:disabled)", el) || $('[data-go="new"]:not(:disabled)', el); if (b) b.focus({ preventScroll: true }); const x = $("#bm-out .bm-best"); say(x ? `${$("#bm-out .st-label").textContent}: ${x.textContent}` : $("#bm-out .note").textContent); }
}
function page(m) {
  const { view, room, light, back } = pg(), now = JSON.stringify(window.Casino.own()); light("#1f3a8a", "#a71930"); if (!H.r || now !== from) { H.r = { ...window.Casino.rules() }; from = now; } if (m[1]) { H.c = m[1].toUpperCase().replace(/[JQK]/g, "T"); H.up = m[2].toUpperCase().replace(/[JQK]/, "T"); H.split = false; H.tc = null; }
  view.innerHTML = room(`<div class="crumbs">${back("library-tools", "Calculators")}</div><header class="page-head"><h1>Check a hand</h1><p>Not sure how you should have played it? Put the cards in. You see the best move, the reason, and the price of every other choice.</p></header><div class="bm"><section class="st-glass st-panel bm-in"><p class="lab-now" id="bm-now" aria-hidden="true"></p><div class="bm-set" id="bm-set"></div></section><section class="st-glass st-panel" id="bm-out"></section></div>`, "page-room");
  window.Ask.item = { kind: "hand", get name() { return H.c.length > 1 && H.up ? title(suited(H.c), H.up, H.split) : "Check a hand"; }, get text() { return told(); }, ask: ["Explain this in other words", "When would the other choice be right?", "What should I remember from this hand?"] }; draw();
}
// for the search: the answer to "16 vs 10" as a card that leads here
function found(q) {
  const p = parse(q); if (!p) return ""; const h = suited(p.c), s = B.score(h), r = window.Casino.rules(), go = "#" + hash(p.c, p.up); if (s.bj) return ""; const x = solve(p.c, p.up, r, false, null);
  return `<a class="daily bm-found" href="${go}"><span class="cr-text"><small>${esc(x.title)}</small><b>${B.ACTNAME[x.A.act]}</b><small>${esc(x.A.why)}</small></span>${window.UI.fan(h.slice(0, 4))}<span class="st-btn primary">Every choice</span></a>`;
}
const link = () => '<a class="courserow wide" href="#best-move"><span class="cr-text"><b>Check a hand</b><small>Not sure how you should have played it? Put in the cards and see the best move, the reason, and the price of every other choice.</small></span><span class="st-btn glass">Open</span></a>';
pages.push({ re: /^best-move(?:-([a2-9tjqk]{2,9})-([a2-9tjqk]))?$/i, tab: "library", run: page }, { re: /^best-move-/, tab: "library", run() { pg().go("best-move"); } });
window.Best = { parse, solve, found, link, suited };
})();
