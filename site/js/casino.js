/* Your casino: the rules of the table you go to, set once and kept with your progress. The charts, the strategy card, the calculators,
   "Check a hand" and a practice table start with them, and a drill asks the squares of the chart that change there. */
(function () {
"use strict";
const B = window.BJ, C = window.Coach, St = window.Store, Wd = window.Widgets, { $, $$, esc, plural, cards, toast, settle } = window.UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
// the table of the lessons
const SCHOOL = B.rules({}), KEYS = ["decks", "bj", "s17", "das", "ls", "dbl", "peek"], cut = r => Object.fromEntries(KEYS.map(k => [k, r[k]]));
// the rules of your casino, or null while there are none
const own = () => St.s.casino.r ? B.rules(St.s.casino.r) : null, rules = () => own() || SCHOOL, name = () => St.s.casino.name || "your casino";
const same = (a, b) => KEYS.every(k => a[k] === b[k]);
// the rules in words, the way a sign or a dealer says them
const words = r => [plural(r.decks, "deck"), `blackjack pays ${r.bj === 1.2 ? "6 to 5" : "3 to 2"}`, `dealer ${r.s17 ? "stands on" : "hits"} soft 17`, r.dbl === "any" ? "double any two cards" : `double only ${r.dbl === "9-11" ? "9, 10 and 11" : "10 and 11"}`, `${r.das ? "" : "no "}double after a split`, `${r.ls ? "" : "no "}surrender`, r.peek ? "dealer checks for blackjack" : "dealer's second card last"];

/* ---------- what changes on the chart ---------- */
// every group of squares that asks for something else than the chart of the lessons. Rows with the same answer for the same cards of the dealer go together
function changes(r) {
  const a = B.chart({}), b = B.chart(r || rules()), out = [];
  ["hard", "soft", "pair"].forEach(part => b[part].forEach((row, y) => {
    const by = {}; row.cells.forEach((c, i) => { const now = B.FIRST[c], was = B.FIRST[a[part][y].cells[i]]; if (now !== was) (by[now + was] = by[now + was] || { part, now, was, ups: [], rows: [row.key] }).ups.push(B.UPS[i]); });
    Object.values(by).forEach(x => { const last = out[out.length - 1]; if (last && last.part === part && last.now === x.now && last.was === x.was && String(last.ups) === String(x.ups)) last.rows.push(row.key); else out.push(x); });
  }));
  return out;
}
const squares = L => L.flatMap(x => x.rows.flatMap(k => x.ups.map(u => `${k}-${u}`)));
// for the drill: the squares that change, and those around them that stay as they are
function practice() {
  const r = rules(), hot = squares(changes(r)), set = new Set(hot), grid = B.chart(r), near = new Set();
  hot.forEach(q => { const [key, u] = q.split("-"), part = ["hard", "soft", "pair"].find(p => grid[p].some(x => x.key === key)), y = grid[part].findIndex(x => x.key === key), x = B.UPS.indexOf(+u); [[y - 1, x], [y + 1, x], [y, x - 1], [y, x + 1]].forEach(([i, j]) => { const row = grid[part][i], k = row && B.UPS[j] ? `${row.key}-${B.UPS[j]}` : ""; if (k && !set.has(k)) near.add(k); }); });
  return { hot, near: [...near] };
}
const listed = (L, or) => L.length < 2 ? L.join("") : `${L.slice(0, -1).join(", ")} ${or || "and"} ${L[L.length - 1]}`;
// "a 3 to a 6", "a 9, a 10 and an ace"
const upsText = L => L.length > 2 && L.every((u, i) => !i || u === L[i - 1] + 1) ? `${B.UPNAME[L[0]]} to ${B.UPNAME[L[L.length - 1]]}` : listed(L.map(u => B.UPNAME[u]));
const rowText = x => x.part === "soft" ? `Ace and ${listed(x.rows.map(k => k[1]), "or")}` : x.part === "pair" ? `Two ${listed(x.rows.map(k => k === "AA" ? "aces" : k === "TT" ? "tens" : k[0] + "s"), "or")}` : listed(x.rows.map(k => k === "8" ? "8 or less" : k), "or");
const row = (x, r) => { const key = x.rows[x.rows.length - 1], c = Wd.sample(key); return `<li><span class="hand tight" aria-hidden="true">${cards(c, { size: "sm" })}</span><span><b>${rowText(x)} against ${upsText(x.ups)}</b><small>${esc(C.advise(c, x.ups[0], r).why)}</small></span><span class="cs-now"><i class="k-${x.now === "split" ? "p" : x.now === "surrender" ? "r" : x.now[0]}">${B.ACTNAME[x.now]}</i><small>in the lessons: ${B.ACTNAME[x.was].toLowerCase()}</small></span></li>`; };

/* ---------- the page ---------- */
const FROM = [["This school", {}], ["Common in Europe", { peek: false }], ["Dealer hits soft 17", { s17: false }], ["6 to 5 table", { s17: false, bj: 1.2 }]];
const save = (r, n) => St.casino({ name: n == null ? St.s.casino.name : n, r: cut(r) });
function draw() {
  const r = rules(), e = -B.edge(r), L = changes(r), n = squares(L).length, few = r.decks < 4;
  $$("[data-from]").forEach(b => b.setAttribute("aria-pressed", String(same(r, B.rules(FROM[+b.dataset.from][1])))));
  $("#cs-rules").innerHTML = Wd.ruleRows(r, Wd.RULES); $$("#cs-rules [data-rule]").forEach(b => b.onclick = () => { const { rule, val } = b.dataset; save({ ...r, [rule]: Wd.parse(rule, val) }); draw(); $(`#cs-rules [data-rule="${rule}"][data-val="${val}"]`).focus({ preventScroll: true }); });
  $("#cs-tiles").innerHTML = `<div><b>${(e * 100).toFixed(2)}%</b><small>House edge</small></div><div><b>${e < 0 ? "\u2212" : ""}$${Math.abs(e * 700).toFixed(2)}</b><small>Price of an hour at $10 a hand</small></div><div><b>${n}</b><small>${n === 1 ? "Square" : "Squares"} of the chart changed</small></div>`;
  $("#cs-say").textContent = `${Wd.rate(e)} ${same(r, SCHOOL) ? "These are the rules that the lessons use." : e < -B.edge(SCHOOL) - .00005 ? "Better than the table of the lessons, which has 0.40%." : `The table of the lessons has ${(-B.edge(SCHOOL) * 100).toFixed(2)}%.`}`;
  $("#cs-off").hidden = !own();
  $("#cs-diff").innerHTML = `<h2 class="sub">What changes on the chart</h2>${L.length ? `<p class="note">Everything else stays the way the lessons teach it.</p><ul class="cs-list">${L.map(x => row(x, r)).join("")}</ul><div class="st-actions"><a class="st-btn primary" href="#drill-casino">Practice these squares</a></div>` : `<p class="note">Nothing. ${same(r, SCHOOL) ? "Change a rule, and you see here which hands you have to play in another way." : "These rules change what the game costs, but not how you play your cards."}</p>`}${few ? '<p class="note">The chart is made for 4 to 8 decks. With 1 or 2 decks a few more squares change, each of them by a tiny amount.</p>' : ""}`;
}
function page() {
  const { view, room, light, back } = pg(); light("#7a1f5c", "#b45309"); const go = (h, t, s) => `<a class="courserow wide" href="#${h}"><span class="cr-text"><b>${t}</b><small>${s}</small></span><span class="st-btn glass">Open</span></a>`;
  view.innerHTML = room(`<div class="crumbs">${back("library-charts", "Strategy charts")}</div><header class="page-head"><h1>Your casino</h1><p>Copy the rules from the sign at the table, and ask the dealer for the rest. The whole school can then work with them.</p></header>
    <div class="cas"><section class="st-glass st-panel"><h2>The rules there</h2><label class="field" for="cs-name"><span>Name of the casino</span><input type="text" id="cs-name" maxlength="40" autocomplete="off" placeholder="If you like" value="${esc(St.s.casino.name)}"></label>
      <div class="choice"><span>Start from</span><div class="st-chips wrap" role="group" aria-label="Start from">${FROM.map(([t], i) => `<button type="button" data-from="${i}">${t}</button>`).join("")}</div></div><div class="stack tight" id="cs-rules"></div></section>
    <div class="stack"><section class="st-glass st-panel"><h2>What that means</h2><div class="st-tiles three" id="cs-tiles"></div><p class="note" id="cs-say" aria-live="polite"></p><div class="st-actions"><a class="st-btn primary" href="#table-casino">Sit down at this table</a><button type="button" class="st-btn glass" id="cs-off">Back to the school's rules</button></div></section>
    <section class="stack" id="cs-diff"></section></div></div>
    <section class="stack"><h2 class="sub">With your rules</h2><div class="pair">${go("library-charts", "Strategy charts", "Every square for your table, with the reason.")}${go("card", "Strategy card", "The chart as a picture, to print or for your phone.")}${go("best-move", "Check a hand", "Any hand and any card of the dealer, played by your rules.")}${go("tonight", "Going to a casino tonight?", "What to learn in the time you have left, and what to take along.")}</div></section>`, "page-room");
  $("#cs-name").onchange = e => { save(rules(), e.target.value.trim()); settle(draw); toast("Saved"); };
  $$("[data-from]", view).forEach(b => b.onclick = () => { save({ ...SCHOOL, ...FROM[+b.dataset.from][1] }); draw(); });
  $("#cs-off").onclick = () => { St.casino({ name: "" }); $("#cs-name").value = ""; draw(); toast("The school uses its own rules again"); $("#cs-name").focus({ preventScroll: true }); }; draw();
}
// one line for the pages that start with your rules: whose they are, and where to change them
const line = () => own() ? `<p class="note cs-line">Set to the rules of <b>${esc(name())}</b>. <a href="#casino">Change them</a></p>` : "";
const link = () => `<a class="courserow wide" href="#casino"><span class="cr-text"><b>${own() && St.s.casino.name ? esc(St.s.casino.name) : "Your casino"}</b><small>${own() ? `Its rules: ${esc(words(own()).join(", "))}.` : "Set the rules of the place you go to. The charts, the strategy card and a practice table then follow them."}</small></span><span class="st-btn glass">${own() ? "Open" : "Set it up"}</span></a>`;
pages.push({ re: /^casino$/, tab: "library", run: page });
// the same page on another device
St.on(what => { if (what === "sync" && pg() && pg().shown === "casino" && document.activeElement.id !== "cs-name") settle(pg().refresh); });
window.Casino = { own, rules, name, words, changes, squares, practice, same, line, link, SCHOOL };
})();
