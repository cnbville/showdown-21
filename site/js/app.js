/* Pages and navigation. Each view draws into #view from the address hash. */
(function () {
"use strict";
const P = window.BJ, St = window.Store, { $, $$, esc, md, pct, num, plural, card, cards, hand, fan, felt, icon, toast, meter, setFace } = window.UI;
const LOOK = [["#0e6b45", "#a71930", ["As", "Kh"]], ["#a71930", "#1f3a8a", ["Qh", "Jd"]], ["#b45309", "#7c2d12", ["Ts", "6h"]], ["#1f4fbf", "#0e6b45", ["8s", "8d"]], ["#7a1f5c", "#1f3a8a", ["Ad", "Jc"]], ["#8a6a12", "#a71930", ["9c", "7h"]], ["#0f766e", "#1f3a5f", ["5c", "Kd"]], ["#b4381a", "#3f4b63", ["Td", "Tc"]], ["#3f4b63", "#a71930", ["Ac", "7s"]], ["#155e75", "#8a6a12", ["6s", "7s", "8s"]]];
const C = window.School.courses.map((c, i) => ({ ...c, n: i + 1, color: LOOK[i % LOOK.length][0], color2: LOOK[i % LOOK.length][1], art: LOOK[i % LOOK.length][2] }));
const LESSONS = C.flatMap(c => c.lessons.map((l, i) => ({ ...l, course: c, n: i + 1 })));
const byId = Object.fromEntries(LESSONS.map(l => [l.id, l])), courseById = Object.fromEntries(C.map(c => [c.id, c]));
const doneIn = c => c.lessons.filter(l => St.passed(l.id)).length;
// a course is complete once its final exam is passed; the school is the list of lessons with an exam after each course
const complete = c => !!St.s.certs[c.id];
const STEPS = C.flatMap(c => [...LESSONS.filter(l => l.course === c).map(l => ({ c, l })), { c, exam: true }]);
const open = s => !complete(s.c) && (s.exam || !St.passed(s.l.id));
// the student is at the lesson opened last. Looking something up in a course before the one the placement test chose does not move that back
const ahead = () => { const at = STEPS.findIndex(s => s.l && s.l.id === St.s.last), from = STEPS.findIndex(s => s.c.id === St.s.start), i = at < from && !St.passed(St.s.last) ? from : Math.max(0, at); return [...STEPS.slice(i), ...STEPS.slice(0, i)].filter(open); }, nextStep = () => ahead()[0] || null;
// what a student has met so far: passed, covered by a passed exam, or skipped by the placement test
const knows = id => { const l = byId[id]; return !l || St.passed(id) || complete(l.course) || (courseById[St.s.start] || { n: 0 }).n > l.course.n; };
const reached = () => Math.max(1, ...C.map(c => doneIn(c) || complete(c) || c.id === St.s.start ? c.n : 0));
const share = c => complete(c) ? 1 : doneIn(c) / c.lessons.length;
const andList = a => a.length < 2 ? a.join("") : a.length === 2 ? a.join(" and ") : `${a.slice(0, 2).join(", ")} and ${a.length - 2} more`;
const glide = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
// a row of choices that does not fit starts at the chosen one
const chosen = () => { const on = $('.st-chips [aria-current], .st-chips [aria-pressed="true"]', view), row = on && on.parentNode; if (row && row.scrollWidth > row.clientWidth) row.scrollLeft += on.getBoundingClientRect().left - row.getBoundingClientRect().left - 16; };
const SAVED = () => St.kept ? "Your progress is saved on this device." : "This browser does not keep your progress. Copy your progress code under You before you leave.";
let retry = ""; // the exam to go back to after a review round
const hours = m => m < 90 ? `${m} min` : `${num(Math.round(m / 30) / 2)} hours`, minutes = c => c.lessons.reduce((a, l) => a + l.minutes, 0);
const view = $("#view");
const room = (inner, cls) => `<div class="st-room ${cls || ""}"><i></i><i></i><i></i><div class="st-wrap"><div class="inner stack">${inner}</div></div></div>`;
const plain = inner => `<div class="st-wrap"><div class="inner stack plain-page">${inner}</div></div>`;
const light = (a, b) => { const s = document.documentElement.style; s.setProperty("--accent", a); s.setProperty("--accent-2", b); };
const back = (href, text) => `<a class="st-btn glass small back" href="#${href}">${icon("left")}${esc(text)}</a>`;

/* ---------- home ---------- */
function weekDots() { const today = St.dayKey(), d0 = (new Date().getDay() + 6) % 7; return `<div class="week">${["M", "T", "W", "T", "F", "S", "S"].map((x, i) => { const k = St.shift(today, i - d0); return `<span class="${St.s.days[k] ? "on" : ""} ${i === d0 ? "today" : ""}"><i></i>${x}</span>`; }).join("")}</div>`; }
const poster = c => { const d = doneIn(c), n = c.lessons.length; return `<div class="st-ranked"><span class="st-outline" aria-hidden="true">${c.n}</span><a class="st-poster" style="--accent:${c.color}" href="#course-${c.id}">${fan(c.art)}<span class="st-pill ${complete(c) ? "good" : ""}">${complete(c) ? "Complete" : c.level}</span><span class="st-poster-cap"><b>${esc(c.title)}</b><small>${d ? `${d} of ${n} lessons` : plural(n, "lesson")}</small><span class="pbar"><i style="width:${share(c) * 100}%"></i></span></span></a></div>`; };
// drills in the order that fits the student: the ones that can be played now, then the rest by the lesson that teaches them
const drills = () => { const at = d => d.id === "review" ? (St.waiting() ? 0 : 1e3) : knows(d.from) || (St.s.drills[d.id] || {}).n ? 0 : LESSONS.indexOf(byId[d.from]) + 1; return window.Drills.LIST.filter(d => !d.when || d.when()).sort((a, b) => at(a) - at(b)); };
const drillCard = d => { const s = St.s.drills[d.id], due = d.id === "review" ? St.due().length : 0, acc = due ? `${due} waiting` : d.id !== "review" && s && s.n ? Math.round(s.right / s.n * 100) + "%" : d.from && !knows(d.from) ? `Course ${byId[d.from].course.n}` : null; return `<a class="drillcard" style="--accent:${d.color}" href="#drill-${d.id}">${fan(d.art)}<span class="dc-text"><b>${esc(d.title)}</b><small>${esc(d.sub)}</small></span>${acc == null ? "" : `<span class="st-pill">${acc}</span>`}</a>`; };
function shelf(title, note, inner, id) { return `<section class="st-shelf"><div class="st-shelf-head"><h2>${title}</h2><div class="shelf-nav">${note ? `<span>${note}</span>` : ""}<button type="button" class="st-icon-btn sm" data-rail="${id}" data-dir="-1" aria-label="Scroll back">${icon("left")}</button><button type="button" class="st-icon-btn sm" data-rail="${id}" data-dir="1" aria-label="Scroll forward">${icon("right")}</button></div></div><div class="st-rail" id="${id}" tabindex="0" aria-label="${title}">${inner}</div></section>`; }
function bindRails() { $$("[data-rail]", view).forEach(b => b.onclick = () => { const r = $("#" + b.dataset.rail); r.scrollBy({ left: +b.dataset.dir * r.clientWidth * .8, behavior: glide() }); }); }

function home() {
  const s = nextStep(), l = s && s.l, c = s ? s.c : C[C.length - 1], total = LESSONS.length, d = LESSONS.filter(x => St.passed(x.id)).length, fresh = !d && !St.s.last && !Object.keys(St.s.certs).length, lv = St.level(), key = St.dayKey(), today = St.s.daily[key], ready = knows("start-first-hands") || today != null;
  const H = !s ? { pill: "School finished", meta: "Every exam passed", h: "You finished the school", line: "Keep sharp with today's five, your old mistakes and the tables.", go: ["#play", "Play a table"] }
    : fresh ? { pill: "Start here", meta: `Course 1: ${c.title}`, h: "Learn blackjack, start to strong", line: `${C.length} courses and ${total} short lessons, from your first card to counting a shoe. Learn it here, before a casino teaches you the expensive way.`, go: ["#lesson-" + l.id, "Start lesson 1"] }
    : s.exam ? { pill: "Up next", meta: `Course ${c.n}: ${c.title}`, h: "Final exam", line: "Twelve questions from the whole course. Pass to earn your certificate.", go: ["#exam-" + c.id, "Take the exam"] }
    : { pill: "Up next", meta: `Course ${c.n}: ${c.title}`, h: l.title, line: l.summary, go: ["#lesson-" + l.id, `Lesson ${l.n} of ${c.lessons.length}`] };
  light(c.color, c.color2);
  view.innerHTML = `<section class="st-hero home-hero"><div class="st-hero-art"></div><span class="st-outline" aria-hidden="true">${fresh ? 1 : c.n}</span>${fan(c.art, "hero-fan")}
    <div class="st-hero-copy st-wrap"><div class="inner stack tight">
      <div class="st-hero-meta"><span class="st-pill">${H.pill}</span><span>${esc(H.meta)}</span></div>
      <h1>${esc(H.h)}</h1>
      <p class="st-hero-line">${esc(H.line)}</p>
      <div class="st-actions"><a class="st-btn primary" href="${H.go[0]}">${icon("play")}${esc(H.go[1])}</a>${fresh ? '<a class="st-btn glass" href="#placement">I already play</a>' : !ready ? (knows("start-soft-hard") ? '<a class="st-btn glass" href="#drill-totals">Add up some hands</a>' : '<a class="st-btn glass" href="#courses">All courses</a>') : today == null ? '<a class="st-btn glass" href="#daily">Play today\'s five</a>' : '<a class="st-btn glass" href="#table-solo">Play some rounds</a>'}</div>
    </div></div></section>
  <div class="st-wrap"><div class="inner stack loose">
    <section class="strip">
      <div class="s-level"><span class="st-label">Level ${lv.n}</span><b>${lv.name}</b><span class="pbar"><i style="width:${lv.frac * 100}%"></i></span><small>${lv.next ? `${lv.next - lv.xp} XP to ${lv.nextName}` : `${lv.xp} XP`}</small></div>
      <div class="s-week"><span class="st-label">${St.streak() ? `${plural(St.streak(), "day")} in a row` : "This week"}</span>${weekDots()}<small>${St.weekXp()} XP this week</small></div>
      <a class="s-daily" href="#daily"><span class="st-label">Today's five</span><b>${today == null ? "Ready to play" : `${num(today)} out of 5`}</b><small>${today != null ? "New questions tomorrow" : ready ? "Five quick questions, the same for all your friends" : "Best after course 1. All your friends get the same five"}</small></a>
    </section>
    <section id="home-plan" class="stack"></section>
    <section id="home-meet" class="stack"></section>
    <section id="home-duel" class="stack"></section>
    ${shelf("Courses", `${d} of ${total} lessons done`, C.map(poster).join(""), "rail-courses")}
    ${window.News.shelf()}
    ${shelf("Drills", "", drills().map(drillCard).join(""), "rail-drills")}
    <section id="home-live" class="stack"></section>
    <section id="board"></section>
  </div></div>`;
  bindRails(); drawBoard(); window.Plan.card($("#home-plan")); window.Meet.card($("#home-meet")); window.Duel.card($("#home-duel")); window.Live.card($("#home-live"));
}

/* ---------- friends board ---------- */
async function drawBoard() {
  const el = $("#board"); if (!el) return; const cl = St.cloud, week = r => { const k = St.dayKey(), mon = St.shift(k, -((new Date().getDay() + 6) % 7)); return r.day >= mon ? r.week : 0; };
  if (cl.state === "local") { el.innerHTML = `<div class="st-shelf-head"><h2>Friends board</h2></div><p class="note">${window.claude ? "Sign in to Claude to see the friends board. If it stays empty, ask the owner of the school to invite you as an editor." : "The friends board lives on the school's page on claude.ai. " + SAVED()}</p>`; return; }
  const rows = cl.rows.slice().sort((a, b) => week(b) - week(a) || b.xp - a.xp), names = rows.length ? await St.names(rows.map(r => r.id)) : {}; if (!document.body.contains(el)) return; const held = el.contains(document.activeElement) && document.activeElement.id;
  const alive = St.shift(St.dayKey(), -1);
  el.innerHTML = `<div class="st-shelf-head"><h2>Friends board</h2><span>XP this week</span></div>${rows.length ? `<div class="st-rows">${rows.map((r, i) => `<div class="st-row"><span class="st-row-num">${i + 1}</span><span class="st-row-thumb av" aria-hidden="true" data-av="${i}"></span><span><b data-nm="${i}"></b><small>${plural(r.lessons, "lesson")} · ${r.day >= alive ? plural(r.streak, "day") + " in a row" : "resting"}${r.daily != null && r.day === St.dayKey() ? ` · today's five: ${num(r.daily)}` : ""}${r.test ? " · table test passed" : ""}</small></span><span class="st-row-col"><b>${week(r)}</b> XP</span></div>`).join("")}</div>` : '<p class="note">Nobody has joined yet.</p>'}
    <div class="st-actions">${cl.state === "view" ? '<p class="note">To join, ask the owner of the school to invite you as an editor. Until then your progress stays in this browser.</p>' : St.s.board ? '<button type="button" class="st-btn glass small" id="b-leave">Leave the board</button>' : '<button type="button" class="st-btn primary" id="b-join">Join the board</button><p class="note">Friends will see your name, XP, lessons done, your streak, and that you passed the table test.</p>'}</div>`;
  rows.forEach((r, i) => { const p = names[r.id]; const n = p && p.name || r.name; $(`[data-nm="${i}"]`, el).textContent = r.id !== cl.me ? n || "A friend" : n ? n + " (you)" : "You"; setFace($(`[data-av="${i}"]`, el), p && p.name || r.name || "A friend", p && p.avatarUrl); });
  const j = $("#b-join"), lv = $("#b-leave"); if (j) j.onclick = async () => { j.disabled = true; if (await St.joinBoard()) toast("You are on the board"); else { j.disabled = false; toast("That did not save. Ask the owner to invite you as an editor."); } }; if (lv) lv.onclick = () => { St.leaveBoard(); toast("You left the board"); };
  if (held) { const b = document.getElementById(held); if (b) b.focus({ preventScroll: true }); }
}

/* ---------- courses ---------- */
function courses() {
  const c0 = (nextStep() || STEPS[0]).c; light(c0.color, c0.color2);
  const groups = ["Beginner", "Intermediate", "Advanced", "Extra"].map(lv => [lv, C.filter(c => c.level === lv)]).filter(g => g[1].length);
  view.innerHTML = plain(`<header class="page-head"><h1>Courses</h1><p>Take them in order, or jump to what you need. Every course ends with a final exam and a certificate.</p></header>
    <div class="findbar"><label class="search" for="l-search"><span class="st-label">Find a lesson</span><input type="search" id="l-search" placeholder="Insurance, soft 18, splitting" autocomplete="off"></label><a class="st-btn glass" href="#placement">Find my starting point</a></div>
    <div id="found" class="st-rows" hidden></div><div id="all" class="stack loose">${groups.map(([lv, list]) => `<section class="stack"><h2 class="sub">${lv}</h2><div class="courselist">${list.map(c => { const d = doneIn(c), n = c.lessons.length; return `<a class="courserow" style="--accent:${c.color}" href="#course-${c.id}"><span class="cr-art"><span class="st-outline" aria-hidden="true">${c.n}</span>${fan(c.art)}</span><span class="cr-text"><b>${esc(c.title)}</b><small>${esc(c.tagline)}</small><span class="pbar"><i style="width:${share(c) * 100}%"></i></span><span class="cr-meta">${complete(c) ? "Complete" : d === n ? "Exam next" : `${d} of ${n} lessons`} · ${hours(minutes(c))}</span></span></a>`; }).join("")}</div></section>`).join("")}</div>`);
  const q = $("#l-search"), found = $("#found"), all = $("#all"); q.oninput = () => {
    const w = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean); found.hidden = !w.length; all.hidden = !!w.length; if (!w.length) return;
    const text = l => [l.title, l.summary, l.course.title, ...l.goals].join(" ").toLowerCase(), score = l => w.filter(x => l.title.toLowerCase().includes(x)).length, hit = LESSONS.filter(l => w.every(x => text(l).includes(x))).sort((a, b) => score(b) - score(a));
    found.innerHTML = hit.length ? hit.map(l => lessonRow(l, l.course.n, `${l.course.title} · ${l.summary}`)).join("") : '<p class="note">No lesson matches that. The Library has a glossary of blackjack words.</p>';
  };
}
const lessonRow = (l, n, sub, next) => { const s = St.s.lessons[l.id], ok = St.passed(l.id); return `<a class="st-row lesson-row ${ok ? "done" : next ? "next" : ""}" href="#lesson-${l.id}"><span class="st-row-num">${n}</span><span class="state">${ok ? icon("check") : next ? icon("play") : ""}</span><span><b>${esc(l.title)}</b><small>${esc(sub)}</small></span><span class="st-row-col">${s && s.best ? `<b>${s.best}%</b> best` : `<b>${l.minutes}</b> min`}</span></a>`; };
const watchRow = id => { const w = window.Watch.forLesson(id); return w ? `<a class="st-row lesson-row watch-row ${St.s.watch[w.id] ? "done" : ""}" href="#watch-${w.id}"><span class="st-row-num" aria-hidden="true"></span><span class="state">${icon(St.s.watch[w.id] ? "check" : "play")}</span><span><b>Watch: ${esc(w.title)}</b><small>${esc(w.line)}</small></span><span class="st-row-col"><b>${w.min}</b> min</span></a>` : ""; };
function course(id) {
  const c = courseById[id]; if (!c) return go("courses"); light(c.color, c.color2);
  const d = doneIn(c), n = c.lessons.length, ok = complete(c), nx = ok ? null : c.lessons.find(l => !St.passed(l.id)), sp = c.spots || [], spd = sp.filter(s => St.s.spots[s.id]).length, ex = St.s.exams[c.id];
  view.innerHTML = `<section class="st-hero course-hero"><div class="st-hero-art"></div><span class="st-outline" aria-hidden="true">${c.n}</span>${fan(c.art, "hero-fan")}<div class="st-hero-copy st-wrap"><div class="inner stack tight"><div class="st-hero-meta"><span class="st-pill">${c.level}</span><span>${plural(n, "lesson")} and a final exam · ${hours(minutes(c))}</span></div><h1>${esc(c.title)}</h1><p class="st-hero-line">${esc(c.about)}</p><div class="st-actions">${nx ? `<a class="st-btn primary" href="#lesson-${nx.id}">${icon("play")}${d ? "Continue" : "Start"}: ${esc(nx.title)}</a>` : ok ? `<button type="button" class="st-btn primary" id="see-cert">See your certificate</button>` : `<a class="st-btn primary" href="#exam-${c.id}">${icon("play")}Take the final exam</a>`}<a class="st-btn glass" href="#courses">All courses</a></div></div></div></section>
    <div class="st-wrap"><div class="inner stack loose"><section class="st-shelf"><div class="st-shelf-head"><h2>Lessons</h2><span>${d} of ${n} done</span></div><div class="st-rows">${c.lessons.map((l, i) => lessonRow(l, i + 1, l.summary, l === nx) + watchRow(l.id)).join("")}</div></section>
    <div class="pair odd">${window.Short.link(c)}${sp.length ? `<section class="courserow wide"><span class="cr-text"><b>Table decisions</b><small>${plural(sp.length, "real situation")} that use what this course teaches. ${spd ? `You have played ${spd}.` : ""}</small></span><a class="st-btn glass" href="#decisions-${c.id}">Play them</a></section>` : ""}
    <section class="courserow wide"><span class="cr-text"><b>Final exam</b><small>${ok ? `Passed. Your best score is ${ex ? ex.best : 75}%.` : ex ? `Your best score is ${ex.best}%. You need 75%.` : "Twelve questions from the whole course. Know it all already? Take it any time."}</small></span><a class="st-btn glass" href="#exam-${c.id}">${ex ? "Take it again" : "Take the exam"}</a></section></div></div></div>`;
  const b = $("#see-cert"); if (b) b.onclick = () => certificate(c);
}

/* ---------- a lesson ---------- */
// lessons that lead straight to a page of the school where the thing can be done
const GUARD = ["guard", ["Ac", "9h"], "For your next visit", "Session guard", "Your money, time and break limits, kept for you while you play."], DECK = ["countdown", ["5h", "8c", "Kd"], "Practice this", "Count down a deck", "49 cards against the clock. Three stay hidden and check your count."], TABLE = k => ["table-" + k, window.Tables.GAMES[k].art, "Try it now", window.Tables.GAMES[k].title, window.Tables.GAMES[k].text];
const GO = { "start-first-hands": TABLE("solo"), "casino-budget": GUARD, "odds-bankroll": GUARD, "pro-head": GUARD, "count-running": DECK, "count-pairs": DECK, "count-table": TABLE("count"), "edge-bets": TABLE("count"), "pro-tournaments": TABLE("tour"), "pro-routine": ["table-test", ["Tc", "6d"], "Are you there?", "The table test", "Thirty hands without a coach. With 90% right you pass and get a certificate."], "start-dealer": ["dealer", ["6c", "Td"], "Try it yourself", "Be the dealer", "Draw by the house rules, then settle every bet."], "rules-pick-table": ["drill-pick", ["6s", "5h"], "Practice this", "Pick a table", "Read three signs and find the best seat."], "pair-chart": ["card", ["8s", "8d"], "To take with you", "Strategy card", "The whole chart for your rules on one page."], "pro-home-game": ["night", ["Js", "Jd"], "For your evening at home", "Blackjack night", "Keeps everybody's chips and shows who is ahead."], "odds-systems": ["lab", ["9s", "9h"], "Try it out", "The lab", "Play thousands of evenings with any betting system, in a few seconds."] };
function lesson(id) {
  const l = byId[id]; if (!l) return go("courses"); const c = l.course; light(c.color, c.color2); St.visit(id);
  const idx = LESSONS.indexOf(l), nx = LESSONS[idx + 1], told = window.Watch.forLesson(id), last = l.n === c.lessons.length;
  view.innerHTML = room(`<div class="crumbs">${back("course-" + c.id, c.title)}<span class="crumb-end"><span class="count">Lesson ${l.n} of ${c.lessons.length}</span>${c.level === "Beginner" ? window.Help.button() : ""}</span></div>
    <header class="lesson-head"><span class="st-outline" aria-hidden="true">${l.n}</span><h1>${esc(l.title)}</h1><p>${esc(l.summary)}</p></header>
    <div class="lesson-grid"><article class="blocks">${l.blocks.map(window.Lesson.block).join("")}
      ${told ? `<a class="w-link" href="#watch-${told.id}">${fan(told.art)}<span class="cr-text"><small>Watch it in a hand, ${told.min} min</small><b>${esc(told.title)}</b><small>${esc(told.line)}</small></span><span class="wc-play">${icon("play")}</span></a>` : ""}
      ${GO[id] ? `<a class="w-link" href="#${GO[id][0]}">${fan(GO[id][1])}<span class="cr-text"><small>${GO[id][2]}</small><b>${GO[id][3]}</b><small>${GO[id][4]}</small></span><span class="wc-play">${icon("play")}</span></a>` : ""}
      <section class="checkbox" id="check"><div class="st-glass st-panel"><h2>Lesson check <small>${plural(l.check.length, "question")}</small></h2><p class="q">Ready? Get 70% to pass the lesson.</p><div class="st-actions"><button type="button" class="st-btn primary" id="start-check">Start the check</button></div></div></section>
      ${window.Ask.state === "off" ? "" : `<p class="note unclear">Something still unclear? <button type="button" class="linkish" data-ask="">Ask the coach about this lesson</button></p>`}
      <nav class="lesson-nav" aria-label="Lessons">${idx ? `<a class="st-btn glass" href="#lesson-${LESSONS[idx - 1].id}">${icon("left")}Previous</a>` : "<span></span>"}${last && !complete(c) ? `<a class="st-btn glass" href="#exam-${c.id}">Final exam${icon("right")}</a>` : nx ? `<a class="st-btn glass" href="#lesson-${nx.id}">Next lesson${icon("right")}</a>` : ""}</nav></article>
    <aside class="lesson-side"><div class="st-glass st-panel"><h2>After this lesson</h2><ul class="goals">${l.goals.map(g => `<li>${md(g)}</li>`).join("")}</ul></div><div class="st-glass st-panel"><h2>${esc(c.title)}</h2><ol class="st-feed side-feed">${c.lessons.map((x, i) => `<li class="${x.id === id ? "now" : St.passed(x.id) ? "" : "future"}"><a href="#lesson-${x.id}" ${x.id === id ? 'aria-current="page"' : ""}><span class="n">${i + 1}</span><b>${esc(x.title)}</b>${St.passed(x.id) ? icon("check") : ""}</a></li>`).join("")}</ol></div></aside></div>`, "page-room");
  window.Lesson.mountBlocks(view, l.blocks, c.level === "Beginner"); for (const h of $$(".blocks :is(h2,h3)", view)) { if (h.tagName === "H2") break; h.setAttribute("aria-level", "2"); } // what comes before the first section is a section of its own to a screen reader
  const box = $("#check"), start = () => { box.innerHTML = '<section class="st-glass st-panel"></section>'; window.Lesson.check(box.firstChild, l, (score, right, n, missed) => {
    const r = St.lesson(id, score), pass = score >= 70, still = complete(c) ? [] : c.lessons.filter(x => !St.passed(x.id)), exam = !still.length && !complete(c), gaps = last && still.length, toExam = ["Take the final exam", () => { location.hash = "exam-" + c.id; }];
    window.Drills.result(box, { kicker: pass ? "Lesson passed" : "Not yet", score: `${right}/${n}`, sub: !pass ? "You need 70% to pass" : r.gain ? `+${r.gain} XP` : "Still sharp", list: missed, keep: pass ? l.keep : null, line: pass ? (exam ? `That was the last lesson of **${c.title}**. The final exam is next.` : gaps ? `That is the end of **${c.title}**. Still open: ${andList(still.map(x => `**${x.title}**`))}.` : nx ? `Next up: **${nx.title}**. ${nx.summary}` : "That was the last lesson in the school.") : "Read about these once more, then try the check again. They are also saved under **Review mistakes**.", actions: pass ? [...(exam ? [toExam] : gaps ? [["Open the first one", () => { location.hash = "lesson-" + still[0].id; }], toExam] : nx ? [["Next lesson", () => { location.hash = "lesson-" + nx.id; }]] : []), ["Back to the course", () => { location.hash = "course-" + c.id; }]] : [["Try again", start], ["Back to the top", () => window.scrollTo({ top: 0, behavior: glide() })]] });
  }); const f = $("[data-i]", box); if (f) f.focus({ preventScroll: true }); box.scrollIntoView({ block: "center" }); };
  $("#start-check").onclick = start; window.Listen.mount(l);
}

/* ---------- the big moment ---------- */
let closeCert = null; // set while a certificate is open
function certificate(c, first) {
  const was = document.activeElement, nx = C[c.n], el = document.createElement("div"), when = St.s.certs[c.id] ? new Date(St.s.certs[c.id]) : new Date();
  el.className = "st-moment fixed st"; el.style.setProperty("--accent", c.color); el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Course complete");
  el.innerHTML = `<div class="st-reveal"><span class="st-kicker">Course complete</span><span class="st-outline" aria-hidden="true">${c.n}</span><span class="st-reveal-sub"></span><h2>${esc(c.title)}</h2><div class="st-verdict"><b>${(St.s.exams[c.id] || { best: 75 }).best}%</b><span>in the final exam. Passed on ${when.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}.</span></div><div class="st-actions">${first && c.level !== "Extra" && window.Cert.whole() ? '<a class="st-btn primary" href="#certificate-diploma">Get your diploma</a>' : `<a class="st-btn primary" href="#${nx ? "course-" + nx.id : "train"}">${nx ? `Next course: ${esc(nx.title)}` : "Keep practicing"}</a>`}<a class="st-btn glass" href="#certificate-${c.id}">As a picture</a><button type="button" class="st-btn glass">Close</button></div></div>`;
  $(".st-reveal-sub", el).textContent = St.s.name ? `${St.s.name} has finished` : "You have finished";
  const close = closeCert = () => { closeCert = null; el.remove(); document.removeEventListener("keydown", key, true); if (was && document.body.contains(was)) was.focus({ preventScroll: true }); }, key = e => { if (e.key === "Escape") { e.stopPropagation(); close(); } else if (e.key === "Tab") { const f = $$("a,button", el), i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); } };
  document.addEventListener("keydown", key, true); $("button", el).onclick = close; $$("a", el).forEach(a => a.onclick = close); document.body.append(el); $("a", el).focus({ preventScroll: true });
}

/* ---------- final exams and the starting point ---------- */
function exam(id) {
  const c = courseById[id]; if (!c) return go("courses"); light(c.color, c.color2); const x = St.s.exams[id], d = doneIn(c), n = c.lessons.length;
  view.innerHTML = room(`<div class="crumbs">${back("course-" + c.id, c.title)}</div><header class="page-head slim"><h1>Final exam</h1><p>${esc(c.title)}</p></header><div id="drill"><section class="st-glass st-panel round"><h2>Before you start <small>${x ? `Best so far ${x.best}%` : "About 6 minutes"}</small></h2><ul class="goals big"><li>Eight questions from the lessons and four table decisions.</li><li>You need 75% to pass. A playable choice in a decision counts half.</li><li>The questions change every time, and you can try as often as you like.</li></ul>${d < n && !complete(c) ? `<p class="note">You have finished ${d} of ${n} lessons. That is fine: passing the exam completes the course.</p>` : ""}<div class="st-actions"><button type="button" class="st-btn primary" id="go-exam">Start the exam</button><a class="st-btn glass" href="#short-${c.id}">The course in short</a></div></section></div>`, "page-room narrow");
  const root = $("#drill"), run = () => window.Drills.exam(root, c, (pts, n) => {
    const score = Math.round(pts / n * 100), pass = score >= 75, r = St.exam(c.id, score), nx = C[c.n];
    if (pass && nx && !complete(nx)) St.visit(nx.lessons[0].id);
    window.Drills.result(root, { kicker: pass ? "Exam passed" : "Not yet", score: `${num(pts)}/${n}`, sub: !pass ? "You need 75% to pass" : r.gain ? `+${r.gain} XP` : "Still sharp", line: pass ? (nx ? `${c.id === "soft-hands-and-pairs" && !window.Test.passed() ? "You know the whole chart now. The table test shows if it works at a table, too. " : ""}Next course: **${nx.title}**. ${nx.tagline}` : "That was the last exam in the school.") : "The questions you missed are waiting under **Review mistakes**. Go through those, then come back.", actions: pass ? [nx ? ["Next course", () => { location.hash = "course-" + nx.id; }] : ["Keep practicing", () => { location.hash = "train"; }], ["Your certificate", () => certificate(c)], ...(c.id === "soft-hands-and-pairs" && !window.Test.passed() ? [["The table test", () => { location.hash = "table-test"; }]] : [])] : [["Review mistakes", () => { retry = c.id; location.hash = "drill-review"; }], ["Try again", run], ["The course in short", () => { location.hash = "short-" + c.id; }]] });
    if (r.first) certificate(c, true);
  });
  $("#go-exam").onclick = () => { run(); root.scrollIntoView({ block: "start" }); };
}
function placement() {
  light("#1f4fbf", "#0e6b45");
  view.innerHTML = room(`<div class="crumbs">${back("courses", "Courses")}</div><header class="page-head slim"><h1>Find your starting point</h1><p>For anyone who has played before.</p></header><div id="drill"><section class="st-glass st-panel round"><h2>How it works <small>3 to 8 minutes</small></h2><ul class="goals big"><li>Up to three questions from each course, getting harder.</li><li>It stops when a course has something to teach you, and sends you there.</li><li>Guessing sends you too far, so pick the answer you would really give.</li></ul><div class="st-actions"><button type="button" class="st-btn primary" id="go-place">Start</button></div></section></div>`, "page-room narrow");
  const root = $("#drill");
  // the extra courses are not a stage: whoever passes all the others is sent there
  const stages = C.filter(c => c.level !== "Extra"); $("#go-place").onclick = () => window.Drills.placement(root, stages, (k, asked) => {
    const top = k >= stages.length, c = C[Math.min(k, C.length - 1)]; St.place(k ? c.id : ""); if (k) St.visit(c.lessons[0].id); window.Plan.renew();
    window.Drills.result(root, { kicker: "Your starting point", score: String(c.n), sub: `Course ${c.n}: ${c.title}`, line: top ? `You passed every stage in ${asked} questions. The other games of 21 may still be new to you, and the exams of the first ${stages.length} courses bring you their certificates.` : k ? `${c.about} You can still take the exams of the courses before it to earn their certificates.` : "Start at the beginning. It goes quickly when some of it is familiar.", actions: [["Go to the course", () => { location.hash = "course-" + c.id; }], ["See all courses", () => { location.hash = "courses"; }]] });
  });
}

/* ---------- training ---------- */
function train() {
  light("#1f4fbf", "#0e6b45"); const t = St.s.daily[St.dayKey()], sp = window.Drills.spots(), seen = sp.filter(s => St.s.spots[s.id]).length;
  view.innerHTML = plain(`${window.Page.tableChips("train")}<header class="page-head"><h1>Drills</h1><p>Short rounds with instant feedback. Little and often beats one long session.</p></header>
    <a class="daily" href="#daily"><span class="cr-text"><b>Today's five</b><small>${t == null ? "Five mixed questions. Everyone gets the same ones, so you can compare scores." : `You scored ${num(t)} out of 5. New questions tomorrow.`}</small></span>${fan(["Ah", "2c", "3d", "7s", "8h"])}<span class="st-btn primary">${t == null ? "Play" : "Play again"}</span></a>
    <div class="pair">${window.MyChart.card()}${window.Sprint.card()}${window.Dealer.card()}${window.Guard.card()}</div>
    <div class="drillgrid">${drills().map(drillCard).join("")}</div><p class="note">${drills().some(d => d.from && !knows(d.from)) ? "A course number on a card shows which course teaches its ideas. " : ""}${seen} of ${sp.length} decisions seen so far.</p>`);
}
function drill(id, courseId) {
  const d = window.Drills.LIST.find(x => x.id === id); if (!d) return go("train"); const c = courseId && courseById[courseId]; light(c ? c.color : d.color, c ? c.color2 : "#0e6b45");
  const top = c ? back("course-" + c.id, c.title) : back("train", "Drills");
  const l = byId[d.from]; view.innerHTML = room(`<div class="crumbs">${top}${l && l.course.level === "Beginner" ? window.Help.button() : ""}</div><header class="page-head slim"><h1>${esc(d.title)}</h1><p>${c ? esc("From the course " + c.title) : esc(d.sub)}</p></header>${id === "spots" ? `<div class="st-chips" role="group" aria-label="Course">${[["", "All courses"], ...C.filter(x => (x.spots || []).length).map(x => [x.id, x.title])].map(([v, t]) => `<button type="button" data-c="${v}" aria-pressed="${v === (courseId || "")}">${esc(t)}</button>`).join("")}</div>` : ""}<div id="drill"></div>`, "page-room narrow");
  $$("[data-c]", view).forEach(b => b.onclick = () => { location.hash = b.dataset.c ? "decisions-" + b.dataset.c : "drill-spots"; }); chosen(); window.Drills.run($("#drill"), id, { course: courseId, exam: id === "review" ? retry : "", reach: reached() });
}
function daily() {
  // the same five for all friends, so they cannot be made easier for somebody who has just begun
  const l = C[0].lessons.find(x => !knows(x.id)); light("#a71930", "#1f4fbf"); view.innerHTML = room(`<div class="crumbs">${back("home", "Home")}${window.Help.button()}</div><header class="page-head slim"><h1>Today's five</h1><p>${new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</p>${l ? `<p class="note">Best after course 1. You are at lesson ${byId[l.id].n}: <a href="#lesson-${l.id}">${esc(l.title)}</a>.</p>` : ""}</header><div id="drill"></div>`, "page-room narrow"); window.Drills.daily($("#drill"));
}

/* ---------- library ---------- */
// the odds page: worked out once by the engine, for the table of the school
let oddsHTML = "";
const p1 = x => (x * 100).toFixed(1) + "%", s1 = x => (x > 0 ? "+" : x < 0 ? "\u2212" : "") + (Math.abs(x) * 100).toFixed(1) + "%";
function odds() {
  if (oddsHTML) return oddsHTML; const r = P.rules({ ls: true }), D = P.UPS.map(u => [u, P.dealer(u, P.FULL, r).d]), T = [17, 18, 19, 20, 21, "bust"], table = (head, rows, fit) => `<div class="st-table${fit ? " fit" : ""}"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(x => `<tr>${x.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const H = [["Hard 20", ["Ts", "Kh"]], ["Hard 18", ["Ts", "8h"]], ["Hard 16", ["Ts", "6h"]], ["Hard 12", ["Ts", "2h"]], ["11", ["6s", "5h"]], ["10", ["6s", "4h"]], ["Soft 18", ["As", "7h"]], ["Soft 17", ["As", "6h"]], ["8, 8", ["8s", "8h"]], ["A, A", ["As", "Ah"]]], best = (c, u) => Math.max(...Object.values(P.values(c, u, r)));
  return oddsHTML = `<section><h2 class="sub">How the dealer ends</h2>${table(["Dealer shows", ...T.map(t => t === "bust" ? "Busts" : t)], D.map(([u, d]) => [`<b>${P.upLabel(u)}</b>`, ...T.map(t => t === "bust" ? `<b>${p1(d[t] || 0)}</b>` : p1(d[t] || 0))]), true)}<p class="note">Dealer stands on soft 17. For a 10 and an ace: after the dealer has checked and has no blackjack.</p></section>
    <section><h2 class="sub">When one card busts you</h2>${table(["Your hard total", "11 or less", 12, 13, 14, 15, 16, 17, 18, 19, 20], [["Chance to bust", "0%", ...[4, 5, 6, 7, 8, 9, 10, 11, 12].map(k => p1(k / 13))]])}</section>
    <section><h2 class="sub">What a hand is worth</h2>${table(["Your hand", ...P.UPS.map(P.upLabel)], H.map(([n, c]) => [`<b class="nb">${n}</b>`, ...P.UPS.map(u => { const v = best(c, u); return `<span class="${v < 0 ? "minus" : "plus"}">${s1(v)}</span>`; })]))}<p class="note">Average result for each bet when you play the hand as well as possible, against each open card of the dealer. Worked out by the school's own engine for 6 decks with surrender.</p></section>`;
}
function library(tab) {
  const T = [["rules", "Rules and payouts"], ["charts", "Strategy charts"], ["odds", "Odds"], ["counting", "Counting"], ["tools", "Calculators"], ["glossary", "Glossary"]]; tab = T.some(t => t[0] === tab) ? tab : "rules"; light("#8a6a12", "#a71930");
  const rows = L => `<div class="st-rows">${L.map(([n, d, x], i) => `<div class="rank-row plainrow"><span class="st-row-num">${i + 1}</span><span class="rk"><b>${n}</b><small>${d}</small></span><span class="st-row-col"><b>${x}</b></span></div>`).join("")}</div>`, w = (id, p) => `<section data-w="${id}" data-p="${esc(JSON.stringify(p || {}))}"></section>`;
  const body = {
    rules: () => `<section class="stack"><h2 class="sub">What the cards count</h2>${window.Help.values()}</section><section class="stack"><h2 class="sub">A round in seven lines</h2><ol class="numbered short">${["Everybody bets before any card is dealt.", "You get two cards face up. The dealer gets one up and one down.", "With an ace or ten up, the dealer checks for blackjack first. With an ace, insurance is offered before that.", "You play your hand: hit, stand, double, split or surrender. Over 21 loses at once.", "The dealer turns the second card and draws to 17 by fixed rules.", "Closer to 21 wins. The same total is a push, and your bet comes back.", "Blackjack, an ace and a ten-value card as the first two, beats every other 21."].map((t, i) => `<li><span class="st-outline" aria-hidden="true">${i + 1}</span><div><p>${t}</p></div></li>`).join("")}</ol></section>
      <section class="stack"><h2 class="sub">What it pays</h2>${rows([["Blackjack", "3 to 2: 15 for a bet of 10. Avoid tables that pay 6 to 5", "3 : 2"], ["Win", "Closer to 21 than the dealer, or the dealer busts", "1 : 1"], ["Doubled win", "Twice the bet, one card, paid on all of it", "1 : 1"], ["Insurance", "Half your bet, wins when the hole card makes a dealer blackjack", "2 : 1"], ["Push", "The same total as the dealer", "0"], ["Surrender", "Give the hand up before you do anything else", "\u2212\u00bd"]])}</section>
      <div class="toolgrid">${w("moves")}${w("signals")}${w("rule-cost")}</div>`,
    charts: () => `<p class="note">Find your hand on the left and the dealer's open card on top. Change the rules to match the table you are going to. The school's tables use 6 decks, and the dealer stands on soft 17.</p>${window.Casino.line()}${w("strategy-chart", window.Casino.own() ? { rules: window.Casino.own() } : {})}<div class="pair">${window.Casino.link()}${window.Card.link()}</div>`,
    odds,
    counting: () => `<section class="stack"><h2 class="sub">Hi-Lo in four steps</h2>${rows([["Give every card a value", "2 to 6 count +1. 7, 8 and 9 count 0. Tens, faces and aces count \u22121", "Tag"], ["Keep the running count", "Start at 0 after a shuffle and add every card you see", "Add"], ["Turn it into the true count", "Divide by the decks left to deal and round down", "Divide"], ["Bet and play by it", "One unit up to +1, then 2, 4, 6 and 8 units at +2, +3, +4 and +5", "Bet"]])}</section><div class="toolgrid">${w("true-count")}${w("edge-by-count")}${w("count-along")}${w("counter-plan")}</div><section class="stack"><h2 class="sub">Plays that change</h2>${w("count-plays")}</section><p class="note">Counting in your head is not illegal in most places, but casinos may ask you to stop or leave. Rules differ from place to place. <a href="#lesson-pro-law">Read the lesson</a></p>`,
    tools: () => `<div class="pair">${window.Best.link()}${window.Casino.link()}</div><div class="toolgrid">${[["house-edge", window.Casino.own() ? { rules: window.Casino.own() } : {}], ["ev", { hand: "16", up: 10 }], ["dealer-bust", {}], ["bust-chance", {}], ["insurance", {}], ["side-bets", {}], ["budget", {}], ["swings", {}], ["doubling-up", {}], ["hand-total", {}]].map(([id, p]) => w(id, p)).join("")}</div>`,
    glossary: () => `<label class="search" for="g-search"><span class="st-label">Find a word</span><input type="search" id="g-search" placeholder="Hole card, push, penetration" autocomplete="off"></label><dl class="terms" id="g-list"></dl>`
  }[tab]();
  // the tools sit on glass, so those pages are lit; the reading pages stay plain
  const page = ["charts", "tools", "counting", "rules"].includes(tab) ? x => room(x, "page-room lib-room") : plain;
  view.innerHTML = page(`<header class="page-head"><h1>Library</h1></header><nav class="st-chips" aria-label="Library sections">${T.map(([v, t]) => `<a href="#library-${v}" ${v === tab ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav><div class="stack loose">${body}</div>`);
  chosen(); $$("[data-w]", view).forEach(el => window.Widgets.mount(el, el.dataset.w, el.dataset.p ? JSON.parse(el.dataset.p) : {})); $$(".toolgrid", view).forEach(window.UI.stacks);
  const s = $("#g-search"); if (s) { const G = window.School.glossary, draw = () => { const q = s.value.trim().toLowerCase(), hit = G.filter(g => !q || g.term.toLowerCase().includes(q) || (q.length > 2 && g.def.toLowerCase().includes(q))).sort((a, b) => (b.term.toLowerCase().startsWith(q) - a.term.toLowerCase().startsWith(q)) || a.term.localeCompare(b.term)); $("#g-list").innerHTML = hit.map(g => `<div><dt>${esc(g.term)}</dt><dd>${md(g.def)}</dd></div>`).join("") || '<p class="note">No word matches that. Try a shorter one.</p>'; }; s.oninput = draw; draw(); }
}

/* ---------- you ---------- */
function you() {
  const lv = St.level(), S = St.s; light("#a71930", "#0e6b45"); const days = 35, today = St.dayKey(), dr = window.Drills.LIST.filter(d => S.drills[d.id] && S.drills[d.id].n), max = Math.max(20, ...Object.values(S.days)), done = C.filter(complete);
  view.innerHTML = room(`${window.Plan.chips("you")}<header class="you-head"><div><span class="st-label">Level ${lv.n}</span><h1>${lv.name}</h1><p>${lv.xp} XP${lv.next ? `. ${lv.next - lv.xp} more to reach ${lv.nextName}.` : ""}</p><span class="pbar"><i style="width:${lv.frac * 100}%"></i></span></div><span class="st-outline" aria-hidden="true">${lv.n}</span></header>
    <div class="pair">${window.Deck.link()}${window.MyChart.card()}</div>
    <div class="you-grid"><section class="st-glass st-panel"><h2>Last five weeks</h2><div class="habit"><div class="heat" role="img" aria-label="${Object.keys(S.days).length} days with practice">${Array.from({ length: days }, (_, i) => { const k = St.shift(today, i - days + 1), v = S.days[k] || 0; return `<i style="--v:${v ? .25 + .75 * Math.min(1, v / max) : 0}" title="${k}: ${v} XP"></i>`; }).join("")}</div><div class="st-tiles"><div><b>${St.streak()}</b><small>Days in a row</small></div><div><b>${St.weekXp()}</b><small>XP this week</small></div><div><b>${S.table.hands}</b><small>Rounds played</small></div></div></div></section>
    <section class="st-glass st-panel"><h2>Courses</h2><div class="st-meters">${C.map(c => meter(c.title, share(c), complete(c) ? "Done" : `${doneIn(c)}/${c.lessons.length}`)).join("")}</div></section>
    <section class="st-glass st-panel"><h2>Skills <small>right answers</small></h2>${dr.length ? `<div class="st-meters">${dr.map(d => meter(d.title, S.drills[d.id].right / S.drills[d.id].n, Math.round(S.drills[d.id].right / S.drills[d.id].n * 100) + "%")).join("")}</div>` : '<p class="note">Play a round of drills and your accuracy shows up here.</p>'}</section>
    <section class="st-glass st-panel"><h2>Certificates</h2>${done.length ? `<div class="certs">${done.map(c => `<button type="button" class="cert" style="--accent:${c.color}" data-cert="${c.id}"><span class="st-outline">${c.n}</span><b>${esc(c.title)}</b></button>`).join("")}</div>` : '<p class="note">Pass the final exam of a course to earn its certificate.</p>'}${window.Cert.row()}${window.Test.row()}</section>
    <section class="st-glass st-panel"><h2>Your details</h2><label class="field" for="p-name"><span>Name on certificates</span><input type="text" id="p-name" maxlength="40" autocomplete="off" value="${esc(S.name)}"></label><p class="note">${St.cloud.state === "synced" ? "Your progress is saved to your account on this page. Only you can see it, apart from what the friends board shows if you join." : SAVED()}</p></section>
    <section class="st-glass st-panel"><h2>Move your progress</h2><p class="note">Use a progress code to take your progress to another device, such as from the browser to the Mac app.</p><div class="st-actions"><button type="button" class="st-btn glass small" id="code-copy">Copy my code</button></div><label class="field" for="code-in"><span>Paste a code</span><textarea id="code-in" rows="3" spellcheck="false"></textarea></label><div class="st-actions"><button type="button" class="st-btn glass small" id="code-use">Add this progress</button></div></section><section class="st-glass st-panel" id="app-card" hidden></section></div>
    <section id="board"></section><section class="danger"><div class="st-shelf-head"><h2>Start over</h2></div><p class="note">Clears your lessons, XP, certificates and saved mistakes${St.cloud.state === "synced" ? " on every device" : ""}.</p><div class="st-actions"><button type="button" class="st-btn glass small" id="wipe">Erase my progress</button></div></section>`, "page-room you-room");
  (window.Update || window.Desk).card($("#app-card")); window.UI.stacks($(".you-grid", view)); $$("[data-cert]", view).forEach(b => b.onclick = () => certificate(courseById[b.dataset.cert])); $("#p-name").onchange = e => { St.name(e.target.value); toast("Name saved"); };
  $("#code-copy").onclick = () => window.UI.copy(St.exportCode(), "#code-in", "Code copied");
  $("#code-use").onclick = () => { try { St.importCode($("#code-in").value); toast("Progress added"); you(); } catch (e) { toast("That is not a progress code"); } };
  const w = $("#wipe"); w.onclick = () => { if (w.dataset.sure) { if (Date.now() - w.dataset.sure < 700) return; St.reset(); toast("Progress cleared"); you(); return; } w.dataset.sure = Date.now(); w.textContent = "Tap again to erase everything"; setTimeout(() => { if (document.body.contains(w)) { delete w.dataset.sure; w.textContent = "Erase my progress"; } }, 4000); }; drawBoard();
}

/* ---------- navigation ---------- */
const go = h => { location.replace("#" + h); };
// what the pages in other files share with this one. A page is { re, tab, run(match) }, kept in window.PAGES
window.Page = { view, C, LESSONS, byId, courseById, knows, ahead, nextStep, complete, room, plain, light, back, shelf, bindRails, chosen, go, glide, drawBoard, drills, drillCard, drill, tableChips: on => `<nav class="st-chips" aria-label="Play">${[["play", "Tables"], ["train", "Drills"], ["watch", "Watch hands"]].map(([h, t]) => `<a href="#${h}" ${h === on ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`, refresh: () => { const y = scrollY; route(true); scrollTo(0, y); }, get shown() { return shown; } };
let shown = null, quiet = false;
function route(keep) {
  let h = (location.hash || "").slice(1) || "home"; try { h = decodeURIComponent(h); } catch (e) {}
  if (!/^(drill-review$|exam-)/.test(h)) retry = "";
  const m = h.match(/^(lesson|course|exam|drill|decisions|library)-(.+)$/); let tab = h; shown = h; window.UI.closeTip();
  if (closeCert) closeCert(); window.Tables.close(); window.Watch.close(); window.Listen.close(); const page = (window.PAGES || []).map(p => [p, h.match(p.re)]).find(x => x[1]);
  if (page) { tab = page[0].tab; page[0].run(page[1]); }
  else if (m) { tab = { lesson: "courses", course: "courses", exam: "courses", drill: "play", decisions: "play", library: "library" }[m[1]]; ({ lesson, course, exam, drill, decisions: x => drill("spots", x), library })[m[1]](m[2]); }
  else if (h === "daily") { tab = "play"; daily(); } else if (h === "train") { tab = "play"; train(); } else if (h === "placement") { tab = "courses"; placement(); } else if ({ home, courses, library, you }[h]) ({ home, courses, library: () => library(), you })[h](); else { tab = "home"; home(); }
  $$("[data-tab]").forEach(a => { if (a.dataset.tab === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  $$(".st-table", view).forEach(t => { if (t.scrollWidth > t.clientWidth) { t.tabIndex = 0; t.setAttribute("role", "group"); t.setAttribute("aria-label", "Table, scrolls sideways"); } }); // so that the arrow keys can move it
  const t = $("h1", view); document.title = h === "home" || !t ? "Twenty-One School" : `${t.textContent} · Twenty-One School`;
  if (!keep) { window.scrollTo(0, 0); }
}
window.addEventListener("hashchange", () => { route(); const t = $("h1", view); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } });
// progress can arrive from another device: refresh only the pages that show it, never one in use
St.on(what => window.UI.settle(() => {
  if (what === "board") return void drawBoard(); if (what === "link" || what === "book") return;
  const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName), y = scrollY, rails = $$(".st-rail", view).map(r => r.scrollLeft), again = f => { f(); $$(".st-rail", view).forEach((r, i) => { r.scrollLeft = rails[i] || 0; }); scrollTo(0, y); };
  if (shown === "home") { if (what === "status") drawBoard(); else again(home); }
  else if (shown === "you") { if (what && !typing && !$("#code-in").value) again(you); else drawBoard(); }
  else if (what === "sync" && !typing) { if (shown === "courses" && !$("#l-search").value) again(courses); else if (shown === "train") again(train); else if (/^course-/.test(shown || "")) again(() => course(shown.slice(7))); }
}));
// a page left open overnight moves on to the new day
let day = St.dayKey(); const newDay = () => { if (document.hidden || St.dayKey() === day) return; day = St.dayKey(); if (["home", "train", "you", "plan"].includes(shown)) { const y = scrollY; route(true); scrollTo(0, y); } };
document.addEventListener("visibilitychange", newDay); window.addEventListener("focus", newDay); setInterval(newDay, 60000);
// a double click or a held key counts once: the next button has only just appeared under the pointer
let pressed = -1e3; const inRound = e => !!e.target.closest && !!e.target.closest("#drill button, #check button, #tb-dock :is([data-act],[data-go],[data-ins],[data-i])");
document.addEventListener("click", e => { if (!e.detail || !inRound(e)) return; const t = performance.now(); if (t - pressed < 400) { e.preventDefault(); e.stopPropagation(); } else pressed = t; }, true);
document.addEventListener("keydown", e => { if (e.repeat && (e.key === "Enter" || e.key === " ") && inRound(e)) e.preventDefault(); }, true);
// number keys answer questions
document.addEventListener("keydown", e => { if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName)) return; const k = "123456789".indexOf(e.key); if (k < 0) return; const box = $("#drill") || $("#check"); if (!box) return; const o = $$(".opts [data-i]:not(:disabled), [data-act]", box)[k]; if (o) o.click(); });
window.addEventListener("scroll", () => document.body.classList.toggle("scrolled", scrollY > 24), { passive: true });
const start = d => { if (d && d.hash && !location.hash) history.replaceState(null, "", d.hash); route(); if (d && d.y) scrollTo(0, d.y); };
const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => ({ hash: location.hash, y: scrollY }));
if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
})();
