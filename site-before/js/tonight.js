/* Going to a casino tonight? What to learn in the time that is left, what to take along, and five rules for the table. */
(function () {
"use strict";
const { $, $$, esc, icon, plural } = window.UI, St = window.Store, KEY = "twenty-one-tonight", pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
// a lesson by its id, or a part of the school: address, name, what for, minutes, and when it is done
const PARTS = {
  rounds: ["table-solo", "Twenty rounds with the coach", "Rules, moves and payouts together, with play money", 15, () => St.s.table.hands >= 20],
  test: ["table-test", "The table test", "Thirty hands without a coach. With 90% right you are ready", 9, () => window.Test.passed()],
  evening: ["evening", "One evening", "A rehearsal: pick a table, play three hours, leave in time", 10, () => window.Evening.done()]
};
const LISTS = [
  [20, "20 minutes", ["start-round", "start-first-hands", "casino-signals", "casino-sign"]],
  [60, "An hour", ["start-card-values", "start-round", "start-first-hands", "casino-chips", "casino-signals", "casino-sign", "casino-europe", "casino-budget", "rounds"]],
  [120, "An afternoon", ["start-card-values", "start-soft-hard", "start-round", "start-first-hands", "casino-chips", "casino-signals", "casino-sign", "casino-europe", "casino-manners", "casino-budget", "rounds", "hard-stiff", "hard-double", "soft-small", "pair-always-never", "rules-insurance", "rules-side-bets", "test", "evening"]]
];
const BAG = [
  ["id", "Identity card or passport", "The original. A photo does not count everywhere."],
  ["cash", "The money for tonight, in cash", "And nothing else: leave your bank cards at home."],
  ["card", "Your strategy card on paper", "Most casinos let you use it. Ask the dealer first.", "card", "Open the card"],
  ["site", "The website of the casino, checked", "Opening hours, age, clothes, entrance fee and table rules.", "casino", "Enter the rules"],
  ["home", "Your way home", "Decide now how you get back, and when."]
];
const RULES = [
  ["Only sit down at 3\u00a0to\u00a02", "The sign has to say that a blackjack pays 3 to 2. A table with 6 to 5 costs you about four times as much."],
  ["12 to 16: look at the dealer", "Stand when the dealer shows 2 to 6. Take a card against everything else."],
  ["Split aces and 8s, double 11", "Double 11 against everything except an ace. In Europe the dealer often has only one card: then no second bet against a 10 or an ace."],
  ["No insurance, no side bets", "Whatever the dealer asks and whatever your neighbor has just won."],
  ["Stop when the money or the time is gone", "You decided on both at home. The table is a bad place to decide again."]
];
const today = () => St.dayKey();
let S = null;
function load() { let x = null; try { x = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} x = x && typeof x === "object" ? x : {}; S = { time: LISTS.some(l => l[0] === x.time) ? x.time : 60, day: today(), bag: x.day === today() && Array.isArray(x.bag) ? x.bag.filter(k => BAG.some(b => b[0] === k)) : [] }; }
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
// the list for the chosen time, with what the student knows already
const list = () => LISTS.find(l => l[0] === S.time)[2].map(k => { const p = PARTS[k], l = pg().byId[k]; return p ? { go: p[0], title: p[1], sub: p[2], min: p[3], done: p[4]() } : { go: "lesson-" + k, title: l.title, sub: l.summary, min: l.minutes, done: pg().knows(k) }; });
function draw() {
  const L = list(), open = L.filter(x => !x.done), min = open.reduce((a, x) => a + x.min, 0), next = open[0], known = L.length - open.length;
  $("#tn-say").textContent = !open.length ? "You know everything on this list. Have a good evening." : `${known ? `${plural(known, "point")} done. ` : ""}About ${min} minutes to go${min > S.time * 1.25 ? ", so start at the top and see how far you get" : ""}.`;
  $("#tn-list").innerHTML = L.map((x, i) => `<a class="st-row lesson-row ${x.done ? "done" : x === next ? "next" : ""}" href="#${x.go}"><span class="st-row-num">${i + 1}</span><span class="state">${x.done ? icon("check") : x === next ? icon("play") : ""}</span><span><b>${esc(x.title)}</b><small>${esc(x.sub)}</small></span><span class="st-row-col">${x.done ? "Done" : `<b>${x.min}</b> min`}</span></a>`).join("");
  $$("[data-time]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.time === S.time)); $$("[data-bag]").forEach(b => b.setAttribute("aria-pressed", S.bag.includes(b.dataset.bag)));
}
function page() {
  const { view, room, light, back } = pg(); load(); light("#b45309", "#7a1f5c");
  view.innerHTML = room(`<div class="crumbs">${back("play", "Play")}</div><header class="page-head"><h1>Going to a casino tonight?</h1><p>Say how much time you have. You get the lessons that help most tonight, what to take along, and five rules for the table.</p></header>
    <div class="choice"><span>Time to learn</span><div class="st-chips wrap" role="group" aria-label="Time to learn">${LISTS.map(([v, t]) => `<button type="button" data-time="${v}">${t}</button>`).join("")}</div></div>
    <div class="tn"><section class="stack"><h2 class="sub">Your list</h2><p class="note" id="tn-say" aria-live="polite"></p><div class="st-rows" id="tn-list"></div></section>
    <section class="st-glass st-panel"><h2>To take along</h2><ul class="tn-bag">${BAG.map(([k, t, s, go, name]) => `<li><button type="button" class="tn-tick" data-bag="${k}" aria-pressed="false">${icon("check")}<span><b>${t}</b><small>${s}</small></span></button>${go ? `<a class="st-btn glass small" href="#${go}">${name}</a>` : ""}</li>`).join("")}</ul></section></div>
    <section class="stack"><h2 class="sub">Five rules for the table</h2><ol class="tn-rules">${RULES.map(([t, s], i) => `<li><span class="st-outline" aria-hidden="true">${i + 1}</span><b>${t}</b><p>${s}</p></li>`).join("")}</ol></section>
    <section class="st-glass st-panel" id="tn-money"></section>
    <div class="pair"><a class="courserow wide" href="#guard"><span class="cr-text"><b>Session guard</b><small>Enter your limits before you leave. It keeps time, tracks your money and tells you when to stop.</small></span><span class="st-btn glass">Set it up</span></a><a class="courserow wide" href="#visits"><span class="cr-text"><b>Back home?</b><small>Write the visit down. After a few evenings you see what blackjack really costs you.</small></span><span class="st-btn glass">Open the log</span></a></div>`, "page-room");
  $$("[data-time]", view).forEach(b => b.onclick = () => { S.time = +b.dataset.time; keep(); draw(); });
  $$("[data-bag]", view).forEach(b => b.onclick = () => { const k = b.dataset.bag; S.bag = S.bag.includes(k) ? S.bag.filter(x => x !== k) : [...S.bag, k]; keep(); draw(); });
  window.Widgets.mount($("#tn-money"), "budget", {}); draw();
}
const link = () => '<a class="courserow wide" href="#tonight"><span class="cr-text"><b>Going to a casino tonight?</b><small>What to learn in the time you have left, what to take along, and five rules for the table.</small></span><span class="st-btn glass">Get ready</span></a>';
pages.push({ re: /^tonight$/, tab: "play", run: page });
window.Tonight = { link, LISTS, PARTS };
})();
