/* Paint the chart: an empty strategy chart to fill in from memory, one part at a time. */
(function () {
"use strict";
const B = window.BJ, St = window.Store, UI = window.UI, { $, $$ } = UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page, KEY = "twenty-one-paint", RULES = B.rules({ ls: false });
const PARTS = [["hard", "Hard hands"], ["soft", "Soft hands"], ["pair", "Pairs"]], ACTS = [["H", "Hit"], ["S", "Stand"], ["D", "Double"], ["P", "Split"]], NAME = Object.fromEntries(ACTS.map(([k, t]) => [k, t.toLowerCase()]));
// work: what is painted, by part. A square is called "16-7": the row, then the place of the dealer's card in it. again: only the wrong ones are painted anew
let part = "hard", act = "H"; const work = {};
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
// two cards for a row of the chart, to get the reason behind a square
const two = key => { const v = part === "soft" ? [1, +key[1]] : part === "pair" ? (x => [x, x])(key[0] === "A" ? 1 : key[0] === "T" ? 10 : +key[0]) : +key > 11 ? [10, key - 10] : [Math.floor(key / 2) + 1, key - Math.floor(key / 2) - 1]; return [B.upCard(v[0]), B.upCard(v[1])[0] + "h"]; };

function draw() {
  const box = $("#paint"), S = work[part] || (work[part] = { at: {}, done: false, again: false }), C = B.chart(RULES)[part], all = C.length * 10, right = Object.fromEntries(C.flatMap(r => r.cells.map((c, i) => [`${r.key}-${i}`, c[0]]))), name = Object.fromEntries(C.map(r => [r.key, r.name])); if (act === "P" && part !== "pair") act = "H"; let brush = false;
  box.innerHTML = `<div class="paint-bar"><div class="paint-acts" role="group" aria-label="Move to paint">${ACTS.filter(a => a[0] !== "P" || part === "pair").map(([k, t]) => `<button type="button" class="k-${k.toLowerCase()}" data-k="${k}" aria-pressed="${k === act}">${t}</button>`).join("")}</div><span class="count"></span></div>
    <table class="strat"><thead><tr><th><span class="sr">Your hand</span></th>${B.UPS.map(u => `<th scope="col">${B.upLabel(u)}</th>`).join("")}</tr></thead><tbody>${C.map(r => `<tr><th scope="row"><button type="button" data-row="${r.key}" aria-label="Paint the whole row ${r.name}">${r.name}</button></th>${r.cells.map((_, i) => `<td><button type="button" data-c="${r.key}-${i}"></button></td>`).join("")}</tr>`).join("")}</tbody></table><div class="after" aria-live="polite"></div>`;
  const cells = $$("[data-c]", box), after = $(".after", box), wrong = () => cells.filter(b => S.at[b.dataset.c] !== right[b.dataset.c]), label = id => { const [key, i] = id.split("-"); return `${name[key]} against ${B.UPNAME[B.UPS[i]]}`; };
  // once checked, every square shows what the chart says, and the ones that were wrong are marked
  const look = b => { const id = b.dataset.c, k = S.at[id], w = right[id], x = S.done ? w : k || "", off = S.done && k !== w; b.className = `${x ? "k-" + x.toLowerCase() : ""} ${off ? "off" : ""}`; b.textContent = x; b.setAttribute("aria-label", `${label(id)}: ${!S.done ? k ? NAME[k] : "empty" : off ? `${NAME[w]}, you said ${NAME[k]}` : `${NAME[w]}, right`}`); };
  const foot = () => { const n = Object.keys(S.at).length; $(".count", box).textContent = S.done ? "" : `${n} of ${all}`; if (S.done || n < all || after.firstChild) return; after.innerHTML = '<div class="st-actions"><button type="button" class="st-btn primary">Check the chart</button></div>'; $("button", after).onclick = check; };
  const put = b => { if (S.at[b.dataset.c] !== act) { S.at[b.dataset.c] = act; look(b); foot(); } };
  const check = () => {
    S.done = true; cells.forEach(look); const share = Math.round((1 - wrong().length / all) * 100), b = read(), mine = b[part] || {}, day = St.dayKey();
    if (!S.again) { if (mine.day !== day && share >= 50) St.addXp(Math.round(share / 8)); b[part] = { best: Math.max(mine.best || 0, share), day }; try { localStorage.setItem(KEY, JSON.stringify(b)); } catch (e) {} } best(); result(); const f = $("button", after); f.focus({ preventScroll: true }); f.scrollIntoView({ block: "nearest" });
  };
  const best = () => { const b = read(), known = PARTS.filter(p => b[p[0]]); $("#paint-best").textContent = known.length ? ` Your best so far: ${known.map(p => `${b[p[0]].best}% of the ${p[1].toLowerCase()}`).join(", ")}.` : ""; };
  const result = () => {
    const bad = wrong().length, next = PARTS[(PARTS.findIndex(p => p[0] === part) + 1) % 3]; $(".count", box).textContent = "";
    after.innerHTML = `<div class="feedback"><p><b>${all - bad} of ${all} squares are right.</b> ${bad ? "The marked squares now show what the chart says. Tap one to read why." : "You know this part by heart."}</p></div><div class="st-actions">${bad ? '<button type="button" class="st-btn primary" data-a="fix">Paint the marked ones again</button>' : `<button type="button" class="st-btn primary" data-a="next">Next: ${next[1].toLowerCase()}</button>`}<button type="button" class="st-btn glass" data-a="new">Start over</button></div>`;
    $$("[data-a]", after).forEach(b => b.onclick = () => { if (b.dataset.a === "fix") { wrong().forEach(c => { delete S.at[c.dataset.c]; }); S.done = false; S.again = true; draw(); } else if (b.dataset.a === "new") { delete work[part]; draw(); } else { part = next[0]; page(); } box.scrollIntoView({ block: "start" }); });
  };
  const pick = k => { const b = $(`[data-k="${k}"]`, box); if (!b) return; act = k; $$("[data-k]", box).forEach(x => x.setAttribute("aria-pressed", String(x === b))); }; $$("[data-k]", box).forEach(b => b.onclick = () => pick(b.dataset.k)); box.onkeydown = e => { if (!e.metaKey && !e.ctrlKey && !e.altKey && e.key.length === 1) pick(e.key.toUpperCase()); };
  $$("[data-row]", box).forEach(b => b.onclick = () => { if (!S.done) cells.filter(c => c.dataset.c.startsWith(b.dataset.row + "-")).forEach(put); });
  cells.forEach(b => { look(b); b.onclick = () => { if (!S.done) return put(b); const id = b.dataset.c, [key, i] = id.split("-"); UI.meaning(b, { term: `${label(id)}: ${NAME[right[id]]}`, def: window.Coach.advise(two(key), B.UPS[i], RULES).why }); }; });
  // a stroke paints every square it goes over. A finger only paints sideways, because up and down it scrolls the page; a tap is a click, see above
  const body = $("tbody", box), under = e => { const x = document.elementFromPoint(e.clientX, e.clientY), c = x && x.closest("[data-c]"); return c && body.contains(c) ? c : null; }; let from = null;
  body.onpointerdown = e => { brush = !S.done && e.button === 0; from = brush ? under(e) : null; if (from && e.pointerType === "mouse") { e.preventDefault(); put(from); } };
  body.onpointermove = e => { if (!brush || !e.buttons) return void (brush = false); const c = under(e); if (!c || c === from) return; if (from) put(from); from = c; put(c); }; body.onpointerup = body.onpointercancel = () => { brush = false; };
  best(); if (S.done) result(); else foot();
}
function page() {
  const { view, room, light, back } = pg(); light("#1f4fbf", "#0e6b45");
  view.innerHTML = room(`<div class="crumbs">${back("my-chart", "Your chart")}</div><header class="page-head slim"><h1>Paint the chart</h1><p>Fill in the strategy chart from memory. Pick a move, then tap its squares or draw over them. The name of a row paints the whole row.</p></header><div class="st-chips" role="group" aria-label="Part of the chart">${PARTS.map(([k, t]) => `<button type="button" data-part="${k}" aria-pressed="${k === part}">${t}</button>`).join("")}</div><section class="st-glass st-panel paint" id="paint"></section><p class="note">The rules of the school: 4 to 8 decks, the dealer stands on soft 17, you may double after a split, no surrender.<span id="paint-best"></span></p>`, "page-room narrow");
  $$("[data-part]", view).forEach(b => b.onclick = () => { part = b.dataset.part; $$("[data-part]", view).forEach(x => x.setAttribute("aria-pressed", String(x === b))); draw(); }); draw();
}
pages.push({ re: /^paint$/, tab: "you", run: page });
window.Paint = { best: read };
})();
