/* The plan for the week, and the log of casino visits. The session guard is in guard.js. */
(function () {
"use strict";
const { $, $$, esc, md, plural, capital, icon, meter, toast, say } = window.UI, St = window.Store, T = window.Tables, G = T.GAMES, signed = window.Board.signed, pg = () => window.Page;
const pages = window.PAGES = window.PAGES || [], count = n => Math.round(n).toLocaleString("en-US");
const dateOf = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); }, day = (k, o) => dateOf(k).toLocaleDateString("en-GB", o || { day: "numeric", month: "long" });
const chips = on => `<nav class="st-chips" aria-label="You">${[["you", "Overview"], ["plan", "This week"], ["deck", "Your deck"], ["my-chart", "Your chart"], ["notebook", "Notebook"], ["visits", "Casino visits"]].map(([h, t]) => `<a href="#${h}" ${h === on ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`;

/* ---------- what a week is made of ---------- */
const DAYS = [1, 2, 3, 4, 5, 6, 7], MIN = [10, 20, 30, 45, 60], drillOf = id => window.Drills.LIST.find(d => d.id === id);
// the Monday of a week, and how many days the running week still has
const monday = wk => { const [y, w] = wk.split("-").map(Number), a = new Date(y, 0, 4); return St.dayKey(new Date(y, 0, 4 - (a.getDay() + 6) % 7 + (w - 1) * 7)); }, daysLeft = () => 7 - (new Date().getDay() + 6) % 7;
// a task: [kind, what, how many, counted from, session]. This is what it is called, where it leads and how many minutes it takes
const KIND = {
  lesson: id => { const l = pg().byId[id]; return l && { b: l.title, s: `Course ${l.course.n}, lesson ${l.n}`, go: "lesson-" + id, m: l.minutes + 3, i: "book" }; },
  exam: id => { const c = pg().courseById[id]; return c && { b: "Final exam", s: c.title, go: "exam-" + id, m: 8, i: "target" }; },
  watch: id => { const w = window.Watch.byId(id); return w && { b: "Watch: " + w.title, s: w.line, go: "watch-" + id, m: w.min, i: "play" }; },
  drill: (id, n) => { const d = drillOf(id); return d && { b: d.title, s: id === "review" ? `${plural(n, "question")} you missed before` : `Drill, ${n} questions`, go: "drill-" + id, m: 4, i: "target" }; },
  table: (id, n) => ({ b: `Play ${n} rounds`, s: `${(G[id] || G.solo).title}, with the coach`, go: "table-" + (G[id] ? id : "solo"), m: Math.round(n * .4), i: "cards" }),
  week: () => ({ b: "Weekly challenge", s: "Fifteen hands, the same for all your friends", go: "table-week", m: 8, i: "people" }),
  tour: () => ({ b: "Play a tournament", s: "Five players, twenty rounds", go: "table-tour", m: 12, i: "cards" }),
  test: () => ({ b: "The table test", s: "Thirty hands without a coach", go: "table-test", m: 9, i: "target" }),
  daily: (id, n) => ({ b: "Today's five", s: n > 1 ? `On ${n} days this week` : "Once this week", go: "daily", m: 2, i: "target" })
};
const info = t => (KIND[t[0]] || (() => null))(t[1], t[2]);
function state([kind, id, n, from], wk) {
  const S = St.s, to = x => ({ done: x - from >= n, have: Math.max(0, Math.min(n, x - from)), of: n }), is = x => ({ done: !!x, have: x ? 1 : 0, of: 1 });
  if (kind === "lesson") { const l = pg().byId[id]; return is(!l || St.passed(id) || pg().complete(l.course)); }
  if (kind === "exam") return is(S.certs[id]); if (kind === "watch") return is(S.watch[id]); if (kind === "week") return is(S.week[id]);
  if (kind === "drill") return to((S.drills[id] || { n: 0 }).n); if (kind === "table") return to(S.table.hands); if (kind === "tour") return to(S.table.sng); if (kind === "test") return to(S.test.n);
  if (kind === "daily") { const d = monday(wk); return to([0, 1, 2, 3, 4, 5, 6].filter(i => S.daily[St.shift(d, i)] != null).length); } return is(1);
}
// sessions for this student: something new, practice that fits it, then hands at the table. The last one holds the weekly challenge
function build(sessions, min, first) {
  first = first || 1; const { ahead, knows } = pg(), S = St.s, wk = T.weekOf().key, had = new Set(first > 1 ? S.plan.list.map(t => t[0] + t[1]) : []), steps = ahead().map(s => s.exam ? ["exam", s.c.id] : ["lesson", s.l.id]).filter(s => !had.has(s[0] + s[1])), will = new Set(), used = new Set(), turns = {}, list = [];
  const can = id => !id || knows(id) || will.has(id), rate = S.table.n ? S.table.p / S.table.n : 0, where = knows("count-true") && knows("edge-bets") && rate >= .85 ? "count" : S.table.hands >= 200 && rate >= .85 ? "floor" : S.table.hands >= 60 && rate >= .8 ? "full" : "solo", skill = d => { const x = S.drills[d.id]; return x && x.n >= 8 ? x.right / x.n : .5; };
  let hands = S.table.hands, due = Math.min(8, St.due().length), challenged = !!S.week[wk] || had.has("week" + wk), tested = window.Test.passed() || had.has("test");
  for (let k = first, end = first + sessions - 1; k <= end; k++) {
    let left = min + (min < 20 ? 1 : 2), lessons = 0, extra = 0, last = null; const here = [], fits = m => m <= left || !here.length;
    const add = (kind, id, n, from) => { const t = [kind, id, n, from, k]; here.push(t); left -= info(t).m; last = t; return true; };
    const learn = () => { const s = steps[0]; if (!s || lessons > 3 || !fits(info([...s, 1]).m)) return false; steps.shift(); lessons++; if (s[0] === "lesson") will.add(s[1]); return add(s[0], s[1], 1, 0); };
    const watch = w => { if (!w || S.watch[w.id] || used.has(w.id) || !fits(w.min)) return false; used.add(w.id); return add("watch", w.id, 1, 0); };
    const practise = () => {
      if (extra > 2) return false; if (last && last[0] === "lesson" && watch(window.Watch.forLesson(last[1]))) { extra++; return true; } if (!fits(4)) return false;
      if (due >= 3) { const n = due; due = 0; extra++; return add("drill", "review", n, (S.drills.review || { n: 0 }).n); }
      // the drill that had the fewest turns this week, and of those the one with the most mistakes
      const D = window.Drills.LIST.filter(x => x.id !== "review" && (!x.when || x.when()) && can(x.from) && !here.some(t => t[1] === x.id)).sort((a, b) => (turns[a.id] || 0) - (turns[b.id] || 0) || skill(a) - skill(b)), d = D[0];
      if ((!d || turns[d.id]) && watch((window.School.watch || []).find(w => can(w.lesson) && !S.watch[w.id] && !used.has(w.id)))) { extra++; return true; } if (!d) return false; const k0 = turns[d.id] = (turns[d.id] || 0) + 1; extra++; return add("drill", d.id, 8, (S.drills[d.id] || { n: 0 }).n + (k0 - 1) * 8);
    };
    const play = () => { const n = Math.min(steps.length ? 40 : 80, Math.floor(left / .4 / 5) * 5); if (n < 5 || !can("start-moves")) return false; add("table", where, n, hands); hands += n; return true; };
    const challenge = () => { if (challenged || !can("start-first-hands") || !fits(8)) return false; challenged = true; return add("week", wk, 1, 0); };
    // the table test: once the whole chart is known, in one of the last two sessions
    const trial = () => { if (tested || k < end - 1 || !can("pair-chart") || !fits(9)) return false; tested = true; return add("test", "", 1, S.test.n); };
    const final = k === end && sessions > 1, most = min >= 60 ? 3 : min >= 30 ? 2 : 1, tour = min >= 45 && can("pro-tournaments") && k === first + Math.floor((sessions - 1) / 2);
    if (!(final && min < 20 && sessions > 2 && challenge())) learn(); if (final) challenge(); if (tour && fits(12)) add("tour", "", 1, S.table.sng); trial(); if (min >= 20) practise();
    while (lessons < most && learn()) if (min >= 45) practise(); if (min >= 20 && (!tour || !steps.length)) play(); while (left >= 4 && (practise() || learn())); // what is left over goes to more practice
    list.push(...here);
  }
  if (first === 1 && can("start-first-hands")) list.push(["daily", "", Math.min(sessions, daysLeft()), 0, 0]);
  return list;
}
// the plan as it stands today. In a new week the old list is counted and a new one is made
function now() {
  const p = St.s.plan; if (!p.days) return null; const wk = T.weekOf().key, soon = T.weekOf(new Date(Date.now() + 7 * 864e5)).key; if (p.wk >= wk && p.wk <= soon) return p;
  const past = p.list.length ? [[p.wk, p.list.filter(t => state(t, p.wk).done).length, p.list.length], ...p.past.filter(x => x[0] !== p.wk)].slice(0, 12) : p.past;
  St.plan({ wk, made: Date.now(), list: build(Math.min(p.days, daysLeft()), p.min), past }, true); return St.s.plan;
}
const choose = (days, min) => { const t = Date.now(); St.plan({ days, min, at: t, wk: T.weekOf().key, made: t, list: build(Math.min(days, daysLeft()), min) }, true); };
const renew = () => { const p = St.s.plan; if (p.days) choose(p.days, p.min); };
const facts = p => { const S = p.list.map(t => ({ t, w: info(t), s: state(t, p.wk), k: t[4] })).filter(x => x.w), ks = [...new Set(S.map(x => x.k).filter(Boolean))]; return { all: S, ks, of: k => S.filter(x => x.k === k), done: S.filter(x => x.s.done).length, n: S.length, next: ks.find(k => S.some(x => x.k === k && !x.s.done)) || 0 }; };
const about = L => L.reduce((a, x) => a + x.w.m, 0), taskHTML = x => `<li class="${x.s.done ? "done" : ""}"><a href="#${x.w.go}"><span class="state">${icon(x.s.done ? "check" : x.w.i)}</span><span class="pt"><b>${esc(x.w.b)}</b><small>${esc(x.w.s)}</small></span><em>${x.s.done ? '<span class="sr">Done</span>' : x.s.of > 1 && x.s.have ? `${x.s.have} of ${x.s.of}` : `${x.w.m} min`}</em></a></li>`;
// lessons a week at this pace, and what that means for the course and the whole school
function forecast(days, min) {
  const { ahead, C } = pg(), steps = ahead(), per = build(days, min).filter(t => t[0] === "lesson" || t[0] === "exam").length; if (!steps.length) return "You have finished every course, so the plan keeps you sharp: drills, rounds at the table and your old mistakes."; if (!per) return "";
  const at = n => day(St.shift(St.dayKey(), Math.ceil(n / per * 7))), c = steps[0].c, here = steps.filter(s => s.c === c).length, weeks = Math.ceil(steps.length / per);
  return steps.length === here ? `At this pace you finish **${c.title}**, your last course, around ${at(here)}.` : `At this pace you finish **${c.title}** around ${at(here)} and ${steps.length === C.reduce((a, x) => a + x.lessons.length + 1, 0) || c.n === 1 ? "the whole school" : "the rest of the school"} in about ${plural(weeks, "week")}.`;
}

/* ---------- the page with the plan ---------- */
let pick = null; // the choice on the setup page
function setup() {
  const { view, room, light, chosen } = pg(), s = St.s.plan; pick = pick || { days: s.days || 3, min: s.min || 20 }; light("#1f4fbf", "#0e6b45");
  const row = (id, title, key, list, text) => `<div class="pl-q" role="group" aria-labelledby="${id}"><h2 id="${id}">${title}</h2><div class="st-chips wrap pl-row" style="--n:${list.length}">${list.map(v => `<button type="button" data-${key}="${v}">${text(v)}</button>`).join("")}</div></div>`;
  view.innerHTML = room(`${chips("plan")}<header class="page-head"><h1>Plan your week</h1><p>Choose how often and how long. The school fills each session with lessons, practice and rounds at the table, and ticks them off as you go.</p></header>
    <div class="pl-setup"><section class="st-glass st-panel">${row("q-days", "How many days a week?", "days", DAYS, v => v)}${row("q-min", "How long each time?", "min", MIN, v => v + " min")}<p class="pl-cast" id="pl-cast" aria-live="polite"></p><div class="st-actions"><button type="button" class="st-btn primary" id="pl-save">${s.days ? "Use this plan" : "Start this plan"}</button>${s.days ? '<button type="button" class="st-btn glass" id="pl-keep">Keep the old plan</button>' : ""}</div></section><section class="st-glass st-panel" id="pl-look"></section></div>`, "page-room"); chosen();
  const paint = () => {
    for (const k of ["days", "min"]) $$(`[data-${k}]`, view).forEach(b => b.setAttribute("aria-pressed", +b.dataset[k] === pick[k]));
    const n = Math.min(pick.days, daysLeft()), L = facts({ list: build(n, pick.min), wk: T.weekOf().key }), one = L.of(1); $("#pl-cast").innerHTML = md(forecast(pick.days, pick.min)) + (n < pick.days ? ` This week has room for ${plural(n, "session")}. From Monday there are ${pick.days}.` : "");
    $("#pl-look").innerHTML = `<h2>Your first session <small>about ${about(one)} min</small></h2><ul class="pl-list">${one.map(taskHTML).join("")}</ul>`;
  };
  $$("[data-days],[data-min]", view).forEach(b => b.onclick = () => { if (b.dataset.days) pick.days = +b.dataset.days; else pick.min = +b.dataset.min; paint(); });
  $("#pl-save").onclick = () => { choose(pick.days, pick.min); pick = null; plan(); scrollTo(0, 0); const h = $("h1", view); h.tabIndex = -1; h.focus({ preventScroll: true }); toast("Your plan is ready"); }; const k = $("#pl-keep"); if (k) k.onclick = () => { pick = null; plan(); }; paint();
}
function plan() {
  const p = now(); if (!p || pick) return setup(); const { view, room, light, C, ahead, chosen } = pg(), L = facts(p), d0 = monday(p.wk), c = (ahead()[0] || { c: C[0] }).c, over = !L.next, full = L.done === L.n, same = d0.slice(0, 7) === St.shift(d0, 6).slice(0, 7); light(c.color, c.color2);
  const any = L.all.filter(x => !x.k), card = k => { const R = L.of(k), ok = R.every(x => x.s.done), on = k === L.next, open = R.find(x => !x.s.done); return `<section class="st-glass st-panel pl-card ${ok ? "ok" : on ? "on" : ""}"><span class="st-outline" aria-hidden="true">${k}</span><h2>Session ${k}${ok ? '<span class="st-pill good">Done</span>' : on ? '<span class="st-pill">Next</span>' : ""}<small>about ${about(R)} min</small></h2><ul class="pl-list">${R.map(taskHTML).join("")}</ul>${on ? `<div class="st-actions"><a class="st-btn primary" href="#${open.w.go}">${icon("play")}${R.some(x => x.s.done) ? "Go on" : "Start"}</a></div>` : ""}</section>`; };
  view.innerHTML = room(`${chips("plan")}<header class="page-head pl-head"><h1>This week</h1><p>${day(d0, same ? { day: "numeric" } : undefined)} to ${day(St.shift(d0, 6))}. ${plural(L.ks.length, "session")} of about ${p.min} minutes, on the days that suit you.</p><div class="pl-bar"><span class="pbar"><i style="width:${L.n ? L.done / L.n * 100 : 0}%"></i></span><b>${L.done} of ${L.n} done</b></div></header>
    ${over ? `<section class="daily pl-full"><span class="cr-text"><b>${full ? "That was the whole week" : "All sessions are done"}</b><small>The next plan starts on Monday. If you have time left, take one more session.</small></span><button type="button" class="st-btn primary" id="pl-more">Add a session</button></section>` : ""}
    <div class="pl-grid n${L.ks.length}">${L.ks.map(card).join("")}</div>
    <div class="pair pl-rest">${any.length ? `<section class="st-glass st-panel"><h2>On any day <small>2 minutes each</small></h2><ul class="pl-list">${any.map(taskHTML).join("")}</ul></section>` : ""}<section class="st-glass st-panel"><h2>Your pace</h2><p class="note">${md(forecast(p.days, p.min))}</p><div class="st-actions"><button type="button" class="st-btn glass small" id="pl-edit">Change the plan</button><button type="button" class="st-btn glass small" id="pl-stop">Stop planning</button></div></section>${p.past.length ? `<section class="st-glass st-panel"><h2>Earlier weeks</h2><div class="st-meters">${p.past.slice(0, 6).map(([wk, a, b]) => meter(day(monday(wk), { day: "numeric", month: "short" }), b ? a / b : 0, `${a} of ${b}`)).join("")}</div></section>` : ""}</div>`, "page-room"); chosen();
  $("#pl-edit").onclick = () => { pick = { days: p.days, min: p.min }; setup(); scrollTo(0, 0); }; const m = $("#pl-more"); if (m) m.onclick = () => { St.plan({ list: [...St.s.plan.list, ...build(1, p.min, Math.max(0, ...L.ks) + 1)] }, true); plan(); };
  $("#pl-stop").onclick = () => { St.plan({ days: 0, min: 0, at: Date.now(), wk: "", made: 0, list: [] }, true); toast("Planning is off"); setup(); scrollTo(0, 0); };
}
// the next session, for the home page
function card(el) {
  if (!el) return; const p = now(); if (!p) { el.innerHTML = '<a class="courserow wide" href="#plan"><span class="cr-text"><b>Make a plan for your week</b><small>Say how much time you have. Lessons, practice and rounds at the table are laid out for you and ticked off as you go.</small></span><span class="st-btn glass">Make a plan</span></a>'; return; }
  const L = facts(p), R = L.of(L.next); el.innerHTML = `<div class="st-shelf-head"><h2>This week</h2><span>${L.done} of ${L.n} done</span></div>${L.next ? `<div class="pl-now"><a class="pl-no" href="#plan"><span class="st-outline" aria-hidden="true">${L.next}</span><b>Session ${L.next}</b><small>about ${about(R)} min</small></a><ul class="pl-list">${R.map(taskHTML).join("")}</ul></div>` : `<a class="courserow wide" href="#plan"><span class="cr-text"><b>${L.done === L.n ? "That was the whole week" : "All sessions are done"}</b><small>${L.done === L.n ? "Everything in your plan is done." : "Only today's five is left for this week."} The next plan starts on Monday.</small></span><span class="st-btn glass">See the week</span></a>`}`;
}

// the next task of the plan, under the result of a lesson, a round of drills, a hand to watch or a session at a table
function line() {
  const p = St.s.plan.days && pg() ? now() : null, L = p && facts(p), x = L && L.next && L.of(L.next).find(y => !y.s.done); if (!x || x.w.go === location.hash.slice(1)) return "";
  return `<p class="pl-line">Next in your plan: <a href="#${x.w.go}">${esc(x.w.b)}</a></p>`;
}

/* ---------- casino visits ---------- */
const net = x => Math.round((x.out - x.buy) * 100) / 100, tidy = n => Math.round(n * 100) / 100, KEPT = { 1: "limits kept", 2: "limits broken" }, sumOf = L => L.reduce((a, x) => a + net(x), 0);
function visits() {
  const { view, room, light, chosen } = pg(), L = St.book.nights(), old = L.slice().reverse(), sum = tidy(sumOf(L)), timed = L.filter(x => x.hours > 0), hrs = timed.reduce((a, x) => a + x.hours, 0), up = L.filter(x => net(x) > 0).length, worst = L.slice().sort((a, b) => net(a) - net(b))[0], asked = L.filter(x => x.kept), kept = asked.filter(x => x.kept === 1).length; light("#8a6a12", "#0e6b45");
  let run = 0; const points = old.map(x => ({ x, sum: run = tidy(run + net(x)) }));
  const row = x => `<button type="button" class="st-row night" data-n="${x.id}"><span class="st-row-num">${+x.d.slice(8)}</span><span class="nt-m">${day(x.d, { month: "short" })}<small>${x.d.slice(0, 4)}</small></span><span><b>${esc(x.title || "Casino visit")}</b><small>${[`${count2(x.buy)} in, ${count2(x.out)} out`, x.hours ? `${count2(x.hours)} hours` : "", x.bet ? `bets of ${count2(x.bet)}` : "", KEPT[x.kept] || ""].filter(Boolean).join(" \u00b7 ")}</small></span><span class="st-row-col"><b>${signed(net(x)) || "0"}</b></span></button>${x.note ? `<p class="nb-note">${esc(x.note)}</p>` : ""}`;
  view.innerHTML = room(`${chips("visits")}<header class="page-head"><h1>Casino visits</h1><p>Write down every visit, the good ones and the bad ones. The log remembers what we like to forget.</p></header><div class="st-actions"><button type="button" class="st-btn primary" id="n-new">${icon("plus")}Add a visit</button><a class="st-btn glass" href="#guard">Session guard</a></div>
    ${L.length ? `<div class="st-tiles nt-tiles"><div><b>${signed(sum) || "0"}</b><small>Total result</small></div><div><b>${up} of ${L.length}</b><small>${L.length === 1 ? "Visit" : "Visits"} ended ahead</small></div><div><b>${timed.length ? signed(tidy(sumOf(timed) / hrs)) || "0" : "\u2013"}</b><small>${timed.length ? `Per hour, over ${plural(tidy(hrs), "hour")}` : "Per hour, once you note the hours"}</small></div><div><b>${signed(net(worst)) || "0"}</b><small>Hardest visit, ${day(worst.d, { day: "numeric", month: "short" })}</small></div>${asked.length ? `<div><b>${kept} of ${asked.length}</b><small>Kept to the limits</small></div>` : ""}</div>
    ${L.length > 1 ? `<section class="st-glass st-panel"><h2>Running total <small>after each visit, from first to last</small></h2><div id="n-graph" class="graph"></div></section>` : ""}
    <section class="stack"><h2 class="sub">All visits</h2><div class="st-rows">${L.map(row).join("")}</div></section>` : `<section class="st-glass st-panel"><h2>Nothing here yet</h2><p class="note">After your next visit, note what you took with you and what you took home. Your total, your result per hour and a graph appear on their own. Only you can see them.</p></section>`}
    <div class="pair"><section class="st-glass st-panel"><h2>Reading the numbers</h2><p class="note">Luck decides a single visit. Over many visits the house edge shows, and a total below zero is the normal price of playing. What you control is the size of your bets, your decisions, and whether you left when you said you would.</p></section><a class="courserow wide" href="#lesson-casino-budget"><span class="cr-text"><b>How much should you bring?</b><small>The lesson on budgets shows how to pick an amount and a bet that fit each other.</small></span><span class="st-btn glass">Open</span></a></div>`, "page-room"); chosen();
  $("#n-new").onclick = () => sheet(); $$("[data-n]", view).forEach(b => b.onclick = () => sheet(b.dataset.n)); const g = $("#n-graph"); if (g) graph(g, points);
}
const count2 = n => tidy(n).toLocaleString("en-US");
// one visit: new (with what the session guard already knows), or one to change
function sheet(id, from) {
  const x = id ? St.book.night(id) : from || null, was = document.activeElement, d = document.createElement("dialog"), val = v => x && v ? v : ""; if (id && !x) return; d.className = "ask sheet"; d.setAttribute("aria-labelledby", "n-t");
  d.innerHTML = `<form class="sheet-in" method="dialog" novalidate><header><h2 id="n-t">${id ? "Change this visit" : "Add a visit"}</h2><button type="button" class="st-icon-btn sm" data-x aria-label="Close">${icon("x")}</button></header>
    <div class="nt-form"><label class="field"><span>Date</span><input type="date" name="d" required max="${St.shift(St.dayKey(), 1)}"></label><label class="field"><span>What or where</span><input type="text" name="title" maxlength="60" placeholder="City casino, 6-deck table" autocomplete="off"></label>
    <label class="field"><span>Money you started with</span><input type="number" name="buy" min="0" step="any" inputmode="decimal" placeholder="100"></label><label class="field"><span>Money you ended with</span><input type="number" name="out" min="0" step="any" inputmode="decimal" placeholder="80"></label>
    <label class="field"><span>Hours, if you know</span><input type="number" name="hours" min="0" max="48" step="any" inputmode="decimal"></label><label class="field"><span>Usual bet</span><input type="number" name="bet" min="0" step="any" inputmode="decimal"></label></div>
    <div class="field"><span id="n-k">Did you keep to your limits?</span><div class="st-chips" role="group" aria-labelledby="n-k">${[[1, "Yes"], [2, "No"], [0, "I set none"]].map(([v, t]) => `<button type="button" data-kept="${v}">${t}</button>`).join("")}</div></div>
    <label class="field"><span>What do you want to remember?</span><textarea name="note" rows="2" maxlength="500"></textarea></label><p class="nt-sum" role="status"></p><p class="note">Use the same currency every time. If you bought more chips later, add that to the money you started with.</p>
    <div class="st-actions"><button type="submit" class="st-btn primary">Save</button>${id ? '<button type="button" class="st-btn glass" data-del>Delete this visit</button>' : ""}</div></form>`;
  const f = $("form", d), F = f.elements, n = k => { const v = parseFloat(F[k].value); return Number.isFinite(v) && v >= 0 ? v : 0; }; F.d.value = x ? x.d : St.dayKey(); let kept = x ? x.kept || 0 : 0; const mark = () => $$("[data-kept]", d).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.kept === kept))); $$("[data-kept]", d).forEach(b => b.onclick = () => { kept = +b.dataset.kept; mark(); }); mark(); for (const k of ["title", "buy", "out", "hours", "bet", "note"]) F[k].value = x && (k === "buy" || k === "out") ? x[k] : val(x && x[k]); if (!id && !F.title.value) F.title.value = St.s.casino.name;
  const paint = () => { const r = net({ buy: n("buy"), out: n("out") }); $(".nt-sum", d).textContent = F.buy.value === "" && F.out.value === "" ? "" : r ? `Result: ${signed(r)}` : "Result: even"; }; f.oninput = paint; paint();
  document.body.append(d); d.addEventListener("close", () => { d.remove(); const b = id && $(`[data-n="${id}"]`) || was; if (b && document.body.contains(b)) b.focus({ preventScroll: true }); }); d.addEventListener("click", e => { if (e.target === d) d.close(); }); $("[data-x]", d).onclick = () => d.close();
  f.onsubmit = e => { e.preventDefault(); if (!/^\d{4}-\d\d-\d\d$/.test(F.d.value)) { F.d.focus(); return toast("Pick a date"); } if (F.buy.value === "" && F.out.value === "") { F.buy.focus(); return toast("Fill in both amounts"); }
    St.book.save("nights", { d: F.d.value, title: F.title.value.trim(), buy: n("buy"), out: n("out"), hours: Math.min(48, n("hours")), bet: n("bet"), stop: x && x.stop || 0, kept, note: F.note.value.trim() }, id); d.close(); again(); toast(id ? "Changed" : "Visit saved"); if (from && from.saved) from.saved(); };
  const del = $("[data-del]", d); if (del) del.onclick = () => { if (del.dataset.sure) { if (Date.now() - del.dataset.sure < 500) return; St.book.drop("nights", id); d.close(); again(); toast("Deleted"); return; } del.dataset.sure = Date.now(); del.textContent = "Tap again to delete it"; };
  d.showModal(); (x || F.title.value ? F.buy : F.title).focus();
}
const again = () => { if (pg().shown === "visits") pg().refresh(); };

/* ---------- the graph: one line, a dot at its end, and a reading for every visit ---------- */
const nice = x => { const p = Math.pow(10, Math.floor(Math.log10(x))), f = x / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; };
function graph(el, P) {
  const n = P.length, lo0 = Math.min(0, ...P.map(p => p.sum)), hi0 = Math.max(0, ...P.map(p => p.sum)), step = nice(Math.max(1e-9, (hi0 - lo0) || 1) / 3.2), lo = Math.floor(lo0 / step + 1e-9) * step, hi = Math.ceil(hi0 / step - 1e-9) * step || step, ticks = []; for (let v = lo; v <= hi + step / 1e3; v += step) ticks.push(tidy(v));
  el.innerHTML = `<svg role="img" aria-label="Running total over ${plural(n, "visit")}, now ${signed(P[n - 1].sum)}. The list below has every visit."></svg><div class="g-tip" hidden><b></b><span></span><small></small></div><div class="g-hit" tabindex="0" role="slider" aria-label="Running total, visit by visit" aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${n}"></div>`;
  const svg = $("svg", el), tip = $(".g-tip", el), hit = $(".g-hit", el), L = 8 + Math.max(...ticks.map(t => signed(t).length)) * 7.4; let W = 0, H = 0, X, Y, at = -1, R = 0, slim = false; const end = signed(P[n - 1].sum);
  const draw = () => {
    W = Math.max(260, Math.round(el.clientWidth)); slim = W < 560; H = slim ? 220 : 270; R = slim ? 12 : 18 + end.length * 9; const top = slim ? 32 : 14; X = i => L + 8 + (W - L - 8 - R) * i / n; Y = v => top + (H - top - 30) * (hi - v) / (hi - lo); const pts = [[X(0), Y(0)], ...P.map((p, i) => [X(i + 1), Y(p.sum)])], line = pts.map(p => p.map(v => v.toFixed(1)).join(" ")).join("L");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("width", W); svg.setAttribute("height", H);
    svg.innerHTML = ticks.map(t => `<line class="${t ? "g-grid" : "g-zero"}" x1="${L}" x2="${W - R + 8}" y1="${Y(t)}" y2="${Y(t)}"/><text class="g-num" x="${L - 8}" y="${Y(t) + 4}" text-anchor="end">${signed(t)}</text>`).join("") + `<path class="g-area" d="M${line}L${pts[n][0].toFixed(1)} ${Y(0)}Z"/><path class="g-line" d="M${line}"/><line class="g-cross" y1="8" y2="${H - 26}" visibility="hidden"/><circle class="g-dot" cx="${pts[n][0]}" cy="${pts[n][1]}" r="5"/><circle class="g-dot g-on" r="5" visibility="hidden"/><text class="g-end" x="${pts[n][0] + (slim ? 6 : 12)}" y="${pts[n][1] + (slim ? -13 : 5)}" text-anchor="${slim ? "end" : "start"}">${end}</text><text class="g-num" x="${X(1)}" y="${H - 6}" text-anchor="${n > 1 ? "start" : "middle"}">${day(P[0].x.d, { day: "numeric", month: "short" })}</text>${n > 1 ? `<text class="g-num" x="${X(n)}" y="${H - 6}" text-anchor="end">${day(P[n - 1].x.d, { day: "numeric", month: "short" })}</text>` : ""}`; if (at >= 0) show(at);
  };
  const show = (i, aloud) => { at = i; const p = P[i], x = X(i + 1), y = Y(p.sum), c = $(".g-cross", svg), o = $(".g-on", svg); c.setAttribute("x1", x); c.setAttribute("x2", x); o.setAttribute("cx", x); o.setAttribute("cy", y); c.setAttribute("visibility", "visible"); o.setAttribute("visibility", "visible");
    const name = `${day(p.x.d, { day: "numeric", month: "short", year: "numeric" })}${p.x.title ? ", " + p.x.title : ""}`; $("b", tip).textContent = signed(p.sum); $("span", tip).textContent = `${signed(net(p.x))} that visit`; $("small", tip).textContent = name; tip.hidden = false; const w = tip.offsetWidth, left = x + 14 + w > W ? x - 14 - w : x + 14; tip.style.left = Math.max(0, left) + "px"; tip.style.top = (slim ? Y(p.sum) > H / 2 ? 0 : H - 34 - tip.offsetHeight : Math.max(0, Math.min(H - tip.offsetHeight - 30, y - tip.offsetHeight / 2))) + "px";
    hit.setAttribute("aria-valuenow", i + 1); hit.setAttribute("aria-valuetext", `${name}: ${signed(net(p.x))}, total ${signed(p.sum)}`); };
  const hide = () => { at = -1; tip.hidden = true; $$(".g-cross,.g-on", svg).forEach(x => x.setAttribute("visibility", "hidden")); };
  const near = e => { const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width; return Math.max(0, Math.min(n - 1, Math.round((x - X(0)) / (X(n) - X(0)) * n) - 1)); };
  hit.onpointermove = e => show(near(e)); hit.onpointerdown = e => show(near(e)); hit.onpointerleave = e => { if (e.pointerType === "mouse" && document.activeElement !== hit) hide(); }; hit.onblur = hide; hit.onfocus = () => { if (at < 0) show(n - 1); };
  hit.onkeydown = e => { const to = { ArrowLeft: at - 1, ArrowDown: at - 1, ArrowRight: at + 1, ArrowUp: at + 1, Home: 0, End: n - 1 }[e.key]; if (to == null) return; e.preventDefault(); show(Math.max(0, Math.min(n - 1, to))); };
  draw(); if (window.ResizeObserver) { const o = new ResizeObserver(() => { if (!document.body.contains(el)) return o.disconnect(); if (Math.round(el.clientWidth) !== W && el.clientWidth) draw(); }); o.observe(el); }
}

pages.push({ re: /^plan$/, tab: "you", run() { pick = null; plan(); } }, { re: /^visits$/, tab: "you", run: visits });
// progress or visits from another device; never while somebody is choosing or typing
St.on(what => { const at = window.Page && window.Page.shown; if ($("dialog[open]")) return; if (at === "plan" && !pick && (what === "sync" || !what) || at === "visits" && what === "book") window.UI.settle(window.Page.refresh); });
window.Plan = { chips, card, line, renew, now, build, state, info, monday, sheet };
})();
