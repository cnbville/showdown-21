/* Search: lessons, words, drills, told hands and pages of the school, found while you type. */
(function () {
"use strict";
const { $, $$, esc, icon, say } = window.UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
// pages that are neither a lesson nor a drill: [address, name, what is there, other words for it]
const PLACES = [
  ["best-move", "Check a hand", "Any hand against any card: the best move, the reason and the price of a mistake", "calculator advice what should i do solver"], ["casino", "Your casino", "The rules of the place you go to, for the charts, the strategy card and a table", "house rules settings european second card last"],
  ["rules", "The rules on one page", "The goal, what the cards count, your moves, the dealer, and what it pays", "how to play basics beginner start card values ace king queen jack help cheat sheet"], ["short", "In short", "What to remember from every lesson of a course, on one page", "summary recap repeat overview main points revise cheat sheet from memory"], ["tonight", "Going to a casino tonight?", "What to learn in the time you have left, what to take along, and five rules for the table", "trip visit evening checklist prepare quick beginner"],
  ["certificate-diploma", "Certificates and diploma", "Your results as pictures with your name", "exam print download save"],
  ["paint", "Paint the chart", "Fill in the strategy chart from memory", "basic strategy test memorize exam"],
  ["evening", "One evening at the casino", "Pick a table, play, and keep your head for three hours", "story night out game trip simulation"],
  ["lab", "The lab", "Thousands of evenings with any way of playing and betting", "simulator system martingale"], ["my-chart", "Your chart", "The squares of the strategy chart that you already know", "basic strategy progress weak"], ["sprint", "60-second sprint", "As many right plays as you can in one minute", "speed clock fast duel challenge friend"],
  ["deck", "Your deck", "52 cards to earn", "achievements badges awards"], ["dealer", "Be the dealer", "Draw by the house rules, then settle every bet", "croupier payouts shift"], ["night", "Blackjack night", "Play at home with real cards. This page keeps the chips", "friends party home score"],
  ["card", "Strategy card", "Basic strategy for your table on one page", "cheat sheet print pocket download"], ["countdown", "Count down a deck", "49 cards against the clock", "counting speed exercise"], ["guard", "Session guard", "Money, time and break limits for a casino visit", "timer budget stop"],
  ["plan", "This week", "A few tasks that fit the days you have", "weekly plan goals schedule"], ["notebook", "Notebook", "Hands and notes that you kept", "saved"], ["visits", "Casino visits", "What you won and lost on real evenings", "log diary results money"], ["class", "Class", "Hands from your friends, the weekly challenge, the live table, and the next evening together", "vote share date appointment plan meet"],
  ["library-charts", "Strategy charts", "Basic strategy for any rules", "table"], ["library-odds", "Odds", "How the dealer ends, and what every hand is worth", "probability chance percent"], ["library-counting", "Counting in four steps", "Card values, true count, bets and plays", "hi-lo index illustrious"], ["library-tools", "Calculators", "House edge, budget, swings, insurance and side bets", ""], ["library-rules", "Rules and payouts", "A round in seven lines, and what it pays", "how to play"], ["library-glossary", "Glossary", "Every blackjack word in the school", "terms meaning"],
  ["daily", "Today's five", "Five questions, the same for all your friends", "daily quiz"], ["placement", "Find my starting point", "For anyone who has played before", "test level"], ["you", "You", "Level, certificates, your name and your progress code", "profile settings backup"]
];
const TRY = ["16 vs 10", "Soft 18", "Insurance", "6 to 5", "Surrender", "True count", "Tipping", "Side bets", "Bankroll"], KINDS = ["Words", "Lessons", "Practice", "Told hands"];

/* ---------- what can be found ---------- */
// what a lesson says, in the order of the page. The parts that only steer the drawing are left out
const QUIET = new Set(["t", "id", "lesson", "tone", "act", "grade", "about", "hero", "up", "part", "cards", "hands", "play", "plays", "rules", "difficulty", "answer", "fixed"]);
const texts = x => typeof x === "string" ? [x.replace(/\*\*/g, "")] : Array.isArray(x) ? x.flatMap(texts) : x && typeof x === "object" ? Object.keys(x).filter(k => !QUIET.has(k)).flatMap(k => texts(x[k])) : [];
const low = s => s.toLowerCase().replace(/\u2019/g, "'"), entry = (kind, title, sub, go, more, parts) => ({ kind, title, sub, go, t: low(title), h: low(`${sub} ${more || ""}`), parts: parts || [], b: low((parts || []).join("\n")) });
let index = null, last = "", timer = 0, hit = ""; const full = new Set(); // full: the groups that show all they have
function build() {
  const S = window.School, G = window.Tables.GAMES;
  return [...S.glossary.map(g => entry("Words", g.term, g.def.replace(/\*\*/g, ""), "")), ...pg().LESSONS.map(l => entry("Lessons", l.title, `Course ${l.course.n}, lesson ${l.n}`, "lesson-" + l.id, [l.summary, ...l.goals].join(" "), [l.summary, ...texts(l.blocks)])),
    ...Object.keys(G).map(k => entry("Practice", G[k].title, G[k].sub, k === "live" ? k : "table-" + k, "table play rounds" + (["solo", "floor", "casino"].includes(k) ? " two hands at once" : k === "test" ? " exam certificate without help" : ""))), ...window.Drills.LIST.map(d => entry("Practice", d.title, d.sub, "drill-" + d.id, "drill")), ...PLACES.map(([go, name, sub, more]) => entry("Practice", name, sub, go, more)), ...S.watch.map(w => entry("Told hands", w.title, w.line, "watch-" + w.id, "story"))];
}
// "splitting" finds "split" as well. Numbers and very short words count only as whole words
const stem = x => x.length < 5 ? x : x.replace(/([^aeiou])\1ing$/, "$1").replace(/(ing|ies|es|s|ed)$/, ""), short = x => x.length < 3 || /^\d/.test(x), safe = x => x.replace(/[^a-z0-9]/g, "\\$&");
// where a word begins in a text, or -1. "hit" is not in "white"
const seek = x => { const re = new RegExp(`(^|[^a-z0-9])${safe(x)}${short(x) ? "(?![a-z0-9])" : ""}`); return s => { const m = re.exec(s); return m ? m.index + m[1].length : -1; }; };
function find(q) {
  if (!index) index = build(); const whole = low(q).trim(), w = [...new Set(whole.split(/[\s,?!]+/).filter(Boolean).map(stem))].slice(0, 6), has = w.map(seek);
  const score = e => { let n = e.t === whole ? 30 : e.t.startsWith(whole) ? 12 : e.t.includes(whole) ? 6 : 0; for (const f of has) { const p = f(e.t) >= 0 ? 8 : f(e.h) >= 0 ? 3 : f(e.b) >= 0 ? 1 : 0; if (!p) return 0; n += p; } return n; };
  return { w, has, list: w.length ? index.map(e => [score(e), e]).filter(x => x[0]).sort((a, b) => b[0] - a[0]) : [] };
}

/* ---------- the page ---------- */
// a text with the words that were looked for marked
function glow(s, w) {
  const L = w.filter(x => x !== "a").map(x => safe(x) + (short(x) ? "(?![a-z0-9])" : "")); if (!L.length) return esc(s); let out = "", at = 0;
  for (const m of s.matchAll(new RegExp(`(^|[^a-z0-9])(${L.join("|")})`, "gi"))) { const i = m.index + m[1].length; out += `${esc(s.slice(at, i))}<mark>${esc(m[2])}</mark>`; at = i + m[2].length; } return out + esc(s.slice(at));
}
// the passage of a lesson that has the most of these words, cut to a line or two
function passage(e, w, has) {
  let best = e.parts[0] || "", top = 0; for (const p of e.parts) { const l = low(p), n = has.filter(f => f(l) >= 0).length + (p.length > 40 ? .5 : 0) /* a sentence says more than a square of a table */; if (n > top && n >= 1) { top = n; best = p; } } if (best.length < 160) return best;
  const l = low(best), hits = has.map(f => f(l)).filter(i => i >= 0), at = Math.max(0, (hits.length ? Math.min(...hits) : 0) - 50), from = at && at < best.length - 60 ? best.indexOf(" ", at) + 1 : 0, cut = best.slice(from, from + 150); return `${from ? "\u2026" : ""}${from + 150 < best.length ? cut.replace(/\s\S*$/, "\u2026") : cut}`;
}
const row = (e, w, has) => { const inner = `<b>${glow(e.title, w)}</b><small>${e.kind === "Lessons" ? `<i>${esc(e.sub)}.</i> ${glow(passage(e, w, has), w)}` : glow(e.sub, w)}</small>`; return e.go ? `<a class="find" href="#${e.go}">${inner}${icon("right")}</a>` : `<div class="find">${inner}</div>`; };
function draw() {
  const box = $("#find-list"), q = last.trim(); if (!box) return; clearTimeout(timer);
  if (!q) { box.innerHTML = `<div class="st-chips wrap" role="group" aria-label="Examples">${TRY.map(t => `<button type="button" data-try="${t}">${t}</button>`).join("")}</div>`; $$("[data-try]", box).forEach(b => b.onclick = () => { const i = $("#find"); i.value = last = b.dataset.try; i.focus(); draw(); }); return; }
  const { w, has, list } = find(q), groups = KINDS.map(k => [k, list.filter(x => x[1].kind === k)]).filter(g => g[1].length).sort((a, b) => b[1][0][0] - a[1][0][0]);
  // "16 vs 10" is a question about a hand: the answer comes first, and Enter opens it
  hit = window.Best.found(q);
  box.innerHTML = hit + groups.map(([k, L]) => { const n = full.has(k) ? L.length : k === "Words" ? 3 : 6; return `<section class="stack tight"><h2 class="sub">${k}</h2><div>${L.slice(0, n).map(x => row(x[1], w, has)).join("")}</div>${L.length > n ? `<div class="st-actions"><button type="button" class="st-btn glass small" data-full="${k}">Show all ${L.length}</button></div>` : ""}</section>`; }).join("") || (hit ? "" : '<p class="note">Nothing in the school matches that. Try a single word, such as "soft" or "insurance", or a hand, such as "16 vs 10".</p>');
  $$("[data-full]", box).forEach(b => b.onclick = () => { full.add(b.dataset.full); draw(); }); timer = setTimeout(() => say(hit ? $(".bm-found .cr-text", box).textContent : `${list.length} results`), 700);
}
function page() {
  const { view, plain, light } = pg(); light("#3f4b63", "#0e6b45");
  view.innerHTML = plain(`<header class="page-head"><h1>Search</h1></header><label class="search" for="find"><span class="st-label">Find anything in the school</span><input type="search" id="find" placeholder="Soft 18, insurance, true count" autocomplete="off" enterkeyhint="search"></label><div id="find-list" class="stack loose"></div>`);
  const i = $("#find"); i.value = last; i.oninput = () => { last = i.value; full.clear(); draw(); }; i.onkeydown = e => { const a = $("a.bm-found, a.find"); if (e.key === "Enter" && a) a.click(); }; draw(); setTimeout(() => { if (i.isConnected) { i.focus({ preventScroll: true }); i.select(); } }, 30);
}
// "/" or Cmd K opens the search from everywhere, and the arrow keys go through the results
document.addEventListener("keydown", e => {
  if (!e.key || $("dialog[open]")) return; const t = e.target, typing = /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName), i = $("#find");
  if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey || e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); if (i) i.focus(); else location.hash = "search"; return; }
  if (!i || e.key !== "ArrowDown" && e.key !== "ArrowUp") return; const L = [i, ...$$("a.bm-found, a.find")], k = L.indexOf(t), x = k < 0 ? null : L[k + (e.key === "ArrowDown" ? 1 : -1)]; if (x) { e.preventDefault(); x.focus(); }
});
pages.push({ re: /^search$/, tab: "search", run: page });
window.Search = { find, PLACES };
})();
