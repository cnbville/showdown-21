/* The rules on one page, for somebody who has never played and for everybody who forgot something. A button with data-help opens it on top of a lesson, a drill
   or a table, so nobody loses their place. It is also a page of its own (#rules), for the search and for the menu of the Mac app. */
(function () {
"use strict";
const { $, esc, md, card, icon } = window.UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
/* ---------- what the cards count: in the first lesson, in the Library, and here ---------- */
const VALUES = [[["5h", "9c"], "2 to 10", "count what they show"], [["Jd", "Qs", "Kh"], "Jack, queen, king", "count 10 each"], [["As"], "Ace", "counts 11, or 1 if 11 would be too much"]];
const values = () => `<ul class="values">${VALUES.map(([c, name, what]) => `<li><span class="hand" aria-hidden="true">${c.map(x => card(x, "sm")).join("")}</span><span class="v-text"><b>${name}</b> <small>${what}</small></span></li>`).join("")}</ul>`;

const MOVES = [["Hit", "One more card. You may do it again and again, until you stand or go over 21."], ["Stand", "You keep what you have. Your turn is over."], ["Double", "Twice the bet for exactly one more card. Only with your first two cards."],
  ["Split", "Two cards of the same value become two hands, each with its own bet."], ["Surrender", "You give the hand up and get half your bet back. Only as your first move, and not at every table."]];
const PAYS = [["You win", "As much as you bet"], ["Blackjack", "An ace and a card worth 10 as your first two cards. It pays 3 to 2: 15 for a bet of 10"], ["The same total", "Nobody wins, and your bet comes back. This is called a push"], ["You lose", "The bet is gone"]];
const list = a => `<dl class="terms">${a.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl>`;
// the first decisions are the ones that lesson 8 teaches, in its own words
const first = () => (pg().byId["start-first-hands"] || { keep: [] }).keep;
const body = h => `
  <section><${h}>The goal</${h}><p>Beat the dealer's total without going over 21. If you go over, you lose at once, even if the dealer goes over later. That is called a bust.</p></section>
  <section><${h}>What the cards count</${h}>${values()}<p>While an ace counts 11, your hand is **soft**: one more card cannot take it over 21. Every other hand is **hard**.</p></section>
  <section><${h}>Your moves</${h}>${list(MOVES)}</section>
  <section><${h}>The dealer</${h}><p>Has no choice. With 16 or less the dealer takes a card, with 17 or more the dealer stops. You see one of the dealer's two cards while you decide.</p></section>
  <section><${h}>What it pays</${h}>${list(PAYS)}</section>
  ${first().length ? `<section><${h}>Not sure what to do?</${h}><ul class="body">${first().map(t => `<li>${md(t)}</li>`).join("")}</ul><p>"Against a 6" means that the dealer's open card is a 6.</p></section>` : ""}`.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
// where to go from here: the next lesson of the first course until it is done, then the chart
const onward = () => {
  const c = pg().C[0], l = c.lessons.find(x => !window.Store.passed(x.id)), begun = c.lessons.some(x => window.Store.passed(x.id));
  return `<div class="st-actions">${l ? `<a class="st-btn primary" href="#lesson-${l.id}">${begun ? `Go on with ${esc(l.title)}` : "Learn it step by step"}</a>` : '<a class="st-btn primary" href="#library-charts">Strategy charts</a>'}<a class="st-btn glass" href="#library-glossary">All the words</a></div>`;
};

/* ---------- on top of the page ---------- */
function open(from) {
  if ($("dialog.rules")) return; const d = document.createElement("dialog"), here = from && from.closest("dialog"); if (here) here.close();
  d.className = "ask sheet rules"; d.setAttribute("aria-labelledby", "rl-t");
  d.innerHTML = `<div class="sheet-in"><header><h2 id="rl-t">The rules on one page</h2><button type="button" class="st-icon-btn sm" data-x aria-label="Close">${icon("x")}</button></header>${body("h3")}${onward()}</div>`;
  document.body.append(d); $("[data-x]", d).onclick = () => d.close(); d.onclick = e => { if (e.target === d || e.target.closest("a")) d.close(); };
  d.onclose = () => { d.remove(); if (from && from.isConnected && !here) from.focus({ preventScroll: true }); }; d.showModal(); d.scrollTop = 0;
}
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-help]"); if (b) open(b); });
const button = () => '<button type="button" class="st-btn glass small" data-help>Rules</button>';

function page() {
  const { view, room, light, back } = pg(); light("#0e6b45", "#a71930");
  view.innerHTML = room(`<div class="crumbs">${back("library-rules", "Library")}</div><header class="page-head"><h1>The rules on one page</h1><p>All you need for the first round. The lessons take it slowly, one idea at a time.</p></header><div class="rules-page">${body("h2")}${onward()}</div>`, "page-room");
}
pages.push({ re: /^rules$/, tab: "library", run: page });
window.Help = { open, button, values };
})();
