/* Your chart: the 280 squares of the strategy chart fill in as you answer them right, in the drills and at the tables.
   The answers are kept in store.js (cells). Here: how well a square is known, which ones a drill should ask, and the page. */
(function () {
"use strict";
const B = window.BJ, St = window.Store, C = window.Coach, Wd = window.Widgets, { $, $$, esc, plural, meter, beside } = window.UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
// the chart of the school without surrender, the one the lessons teach. from: the lesson after which a part is known
const GRID = B.chart({}), PARTS = [["hard", "Hard hands", "hard-double"], ["soft", "Soft hands", "soft-eighteen"], ["pair", "Pairs", "pair-nines"]];
const SQUARES = PARTS.flatMap(([part, , from]) => GRID[part].flatMap((row, y) => row.cells.map((code, x) => ({ key: `${row.key}-${B.UPS[x]}`, part, from, row, code, x, y, up: B.UPS[x] })))), byKey = Object.fromEntries(SQUARES.map(q => [q.key, q]));
// a square next to a different answer is the kind people mix up. The edge of the chart counts as more of the same
SQUARES.forEach(q => { const at = (y, x) => { const r = GRID[q.part][y], c = r && r.cells[x]; return !c || c[0] === q.code[0]; }; q.border = !(at(q.y - 1, q.x) && at(q.y + 1, q.x) && at(q.y, q.x - 1) && at(q.y, q.x + 1)); });
/* How well a square is known, from its record [asked, right, right in a row, day]: 0 not met, 1 missed last time, 2 halfway, 3 solid.
   One right answer is enough inside a block. At a border, and after a miss, it takes two in a row */
const cell = k => St.s.cells[k], need = q => { const c = cell(q.key); return q.border || c && c[1] < c[0] ? 2 : 1; };
const level = k => { const q = byKey[k], c = cell(k); return !q || !c || !c[0] ? 0 : !c[2] ? 1 : c[2] >= need(q) ? 3 : 2; };
const LEVEL = ["Not met yet", "Missed last time", "Halfway", "Solid"];
function count(part) { const L = part ? SQUARES.filter(q => q.part === part) : SQUARES, n = [0, 0, 0, 0]; L.forEach(q => n[level(q.key)]++); return { all: L.length, met: L.length - n[0], missed: n[1], half: n[2], solid: n[3] }; }
// squares for a round of practice: first the ones that went wrong, then the ones that are halfway, then new ones from what was taught. A solid one comes back after three weeks
function pick(n, r) {
  r = r || Math.random; const today = St.dayNo(), knows = pg() ? pg().knows : () => true, weight = q => { const c = cell(q.key); return [knows(q.from) ? q.border ? 3 : 1 : .05, 8, 4, c && today - c[3] > 20 ? 1.5 : .15][level(q.key)]; };
  // each square draws a lot, and a heavy one draws better on average
  return SQUARES.map(q => [Math.pow(r(), 1 / weight(q)), q.key]).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]);
}
const nameOf = q => q.row.name;
// the whole chart as a small picture: a column for every hand, a row for every card of the dealer
const mini = () => `<svg class="mc-mini" viewBox="0 0 196 70" aria-hidden="true">${SQUARES.map(q => { const col = q.y + (q.part === "hard" ? 0 : q.part === "soft" ? 10 : 18); return `<rect class="k-${q.code[0].toLowerCase()} lv${level(q.key)}" x="${col * 7 + .5}" y="${q.x * 7 + .5}" width="6" height="6" rx="1.4"/>`; }).join("")}</svg>`;
const card = () => { const n = count(); return `<a class="courserow wide mc-card" href="#my-chart"><span class="cr-text"><b>Your chart</b><small>${n.met ? `${n.solid} of ${n.all} squares are solid${n.missed ? `, ${n.missed} went wrong last time` : ""}.` : "The 280 squares of the strategy chart fill in as you get them right."}</small></span>${mini()}</a>`; };

let on = "";
function page() {
  const { view, room, light, chosen } = pg(), n = count(); light("#2450a8", "#0e6b45");
  view.innerHTML = room(`${window.Plan.chips("my-chart")}<header class="page-head"><h1>Your chart</h1><p>The strategy chart has ${n.all} squares. Each one fills in when you play it right, in a drill or at a table.</p></header>
    <section class="mc-top"><div class="st-glass st-panel mc-sum"><span class="st-outline net" aria-hidden="true">${n.solid}</span><div><b>${n.solid} of ${n.all} squares are solid</b><span class="pbar"><i style="width:${n.solid / n.all * 100}%"></i></span><small>${n.met ? [n.half ? `${n.half} halfway` : "", n.missed ? `${n.missed} missed last time` : "", n.all - n.met ? `${n.all - n.met} not met yet` : ""].filter(Boolean).join(", ") || "That is the whole chart." : "Play the drill or a few rounds at a table, and the first squares light up."}</small></div><div class="st-actions"><a class="st-btn primary" href="#drill-squares">Practice weak squares</a><a class="st-btn glass" href="#sprint">60-second sprint</a><a class="st-btn glass" href="#paint">Paint it from memory</a></div></div>
    <div class="st-glass st-panel"><h2>By part</h2><div class="st-meters">${PARTS.map(([k, t]) => { const c = count(k); return meter(t, c.solid / c.all, `${c.solid}/${c.all}`); }).join("")}</div><p class="note">Inside a block of the same color one right answer is enough. At a border, where the answer changes next door, it takes two in a row. A miss sets a square back.</p></div></section>
    <section class="st-glass st-panel widget mychart"><h2>Every square <small>tap one to see why</small></h2><div class="w-body"><div class="stratwrap"><div class="strats">${Wd.chartHTML(B.rules({}), ["hard", "soft", "pair"], "")}</div><div class="stratside"><div class="legend">${[["h", "H", "Hit"], ["s", "S", "Stand"], ["d", "D", "Double"], ["p", "P", "Split"]].map(x => `<span><i class="k-${x[0]}">${x[1]}</i>${x[2]}</span>`).join("")}</div><div class="legend mc-legend">${LEVEL.map((t, i) => `<span><i class="k-h lv${i}">${i ? "H" : ""}</i>${t}</span>`).join("")}</div><div class="cellnote" id="mc-note" aria-live="polite"></div></div></div></div></section>
    <p class="note">6 decks, the dealer stands on soft 17, double after a split, no surrender: the chart of the lessons. For other rules see the <a href="#library-charts"><b>strategy charts</b></a> in the Library.</p>`, "page-room"); chosen();
  $$(".mychart [data-cell]", view).forEach(b => {
    const [, key, up] = b.dataset.cell.split(":"), k = `${key}-${up}`, lv = level(k), q = byKey[k]; b.classList.add("lv" + lv); b.setAttribute("aria-label", `${nameOf(q)} against ${B.UPNAME[q.up]}: ${lv ? `${B.ACTNAME[B.FIRST[q.code]].toLowerCase()}, ` : ""}${LEVEL[lv].toLowerCase()}`);
    b.onclick = () => { on = k; $$(".mychart [data-cell]", view).forEach(x => x.setAttribute("aria-pressed", String(x === b))); note(q, b); };
  });
  if (on && byKey[on]) { const b = $(`.mychart [data-cell^="${byKey[on].part}:${byKey[on].row.key}:${byKey[on].up}:"]`, view); if (b) { b.setAttribute("aria-pressed", "true"); note(byKey[on]); } }
}
const ago = d => { const n = St.dayNo() - d; return n < 1 ? "today" : n === 1 ? "yesterday" : `${n} days ago`; };
function note(q, at) {
  const c = cell(q.key), A = C.advise(Wd.sample(q.row.key), q.up, B.rules({})), lv = level(q.key), left = c ? need(q) - c[2] : 0;
  const head = `${nameOf(q)} against ${B.UPNAME[q.up]}: ${B.ACTNAME[B.FIRST[q.code]].toLowerCase()}`, so = c && c[0] ? `Asked ${plural(c[0], "time")}, right ${plural(c[1], "time")}, last ${ago(c[3])}.${lv < 3 ? ` ${plural(left, "more right answer")}${left > 1 ? " in a row" : ""} to go.` : ""}` : "It has not come up yet.", box = $("#mc-note");
  box.innerHTML = `<h3>${head}</h3><p>${esc(A.why)}</p><p class="note"><b>${LEVEL[lv]}.</b> ${so}</p>`;
  if (at) beside(box, at, head, `${A.why} **${LEVEL[lv]}.** ${so}`);
}
pages.push({ re: /^my-chart$/, tab: "you", run: page });
// answers from another device
St.on(what => { if (what === "sync" && pg() && pg().shown === "my-chart") window.UI.settle(pg().refresh); });
window.MyChart = { SQUARES, byKey, level, count, pick, card, mini, nameOf, LEVEL };
})();
