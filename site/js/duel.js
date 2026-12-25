/* Duels: sixty seconds of the sprint against your friends. Everybody gets the same hands in the same order. The offer is kept in the document of the person
   who made it (posts/<id>, field d), a result in the document of the person who played (votes/<id>, field d: right answers by duel). The first try counts. */
(function () {
"use strict";
const { $, $$, plural, toast, settle } = window.UI, St = window.Store, K = window.Klass, DAY = 864e5, OPEN = 14 * DAY, MOST = 3, TOP = 120;
const isId = x => /^[a-z0-9]{6,24}$/.test(x), score = n => Number.isInteger(n) && n >= 0 && n <= TOP, fine = y => K.isObj(y) && Number.isInteger(y.seed) && y.seed > 0 && y.seed < 2 ** 32 && score(y.n) && y.at > Date.now() - OPEN && y.at < Date.now() + DAY;
// what is open, the newest first. A duel stays open for two weeks
function duels() {
  const L = []; if (St.link()) K.rows("posts").forEach((x, by) => { if (K.isObj(x.d)) Object.entries(x.d).slice(0, 10).forEach(([id, y]) => { if (isId(id) && fine(y)) L.push({ id, by, seed: y.seed, n: y.n, at: y.at }); }); });
  return L.sort((a, b) => b.at - a.at || (a.id < b.id ? -1 : 1));
}
const find = id => duels().find(d => d.id === id) || null;
// everybody who has played it, the best first
function results(d) { const L = [{ by: d.by, n: d.n }]; K.rows("votes").forEach((x, by) => { const n = by !== d.by && K.isObj(x.d) ? x.d[d.id] : null; if (score(n)) L.push({ by, n }); }); return L.sort((a, b) => b.n - a.n); }
const mine = d => { const r = results(d).find(x => x.by === K.uid()); return r ? r.n : null; };

/* ---------- writing: only my own documents ---------- */
const offer = (seed, n) => K.edit("posts", v => { v.d = Object.fromEntries([...Object.entries(K.isObj(v.d) ? v.d : {}).filter(x => fine(x[1])).sort((a, b) => b[1].at - a[1].at).slice(0, MOST - 1), [K.newId(), { seed, n: Math.min(n, TOP), at: Date.now() }]]); });
const drop = id => K.edit("posts", v => { if (K.isObj(v.d)) delete v.d[id]; });
const played = (id, n) => K.edit("votes", v => { const o = K.isObj(v.d) ? v.d : {}; if (score(o[id])) return; v.d = Object.fromEntries([...Object.entries(o).sort((a, b) => a[0] < b[0] ? -1 : 1).slice(-20), [id, Math.min(n, TOP)]]); });

/* ---------- on the Class page and on the home page ---------- */
const nm = id => `<b data-nm="${id}"></b>`, safe = window.UI.esc;
function html(d) {
  const R = results(d), own = d.by === K.uid(), me = mine(d), best = R[0].n;
  return `<article class="meet duel" data-duel="${d.id}"><div class="mt-day" aria-hidden="true"><small>Best</small><b>${best}</b><small>right</small></div><div class="mt-text"><h3>${own ? "Your sixty seconds" : `Sixty seconds against ${nm(safe(d.by))}`} <small>${K.ago(d.at)}</small></h3><ol class="du-list">${R.slice(0, 8).map((r, i) => `<li${r.by === K.uid() ? ' class="me"' : ""}><i>${1 + R.findIndex(x => x.n === r.n)}</i>${nm(safe(r.by))}<span>${r.n}<small> right</small></span></li>`).join("")}</ol>${own && R.length < 2 ? '<p class="note">Nobody has answered yet.</p>' : ""}</div>
    <div class="st-actions">${own ? '<button type="button" class="st-btn glass" data-off>Take it back</button>' : me === null && K.canWrite() ? `<a class="st-btn primary" href="#sprint-${d.id}">Take the duel</a>` : `<a class="st-btn glass" href="#sprint-${d.id}">Practice these hands</a>`}</div></article>`;
}
function draw(el) {
  const page = el.id === "cl-duel", all = duels(), L = page ? all.slice(0, 6) : all.filter(d => d.by !== K.uid() && mine(d) === null && d.at > Date.now() - 7 * DAY).slice(0, 1);
  const h = !page ? (L.length && K.canWrite() ? `<a class="courserow wide" href="#sprint-${L[0].id}"><span class="cr-text"><b>A duel with <span data-nm="${safe(L[0].by)}"></span></b><small>${plural(L[0].n, "right answer")} in 60 seconds. You get the same hands. Can you beat it?</small></span><span class="st-btn primary">Take it</span></a>` : "")
    : L.length ? `<div class="st-shelf-head"><h2>${L.length > 1 ? "Duels" : "A duel"}</h2><span>The same hands, sixty seconds</span></div>${L.map(html).join("")}${K.canWrite() ? '<div class="st-actions"><a class="st-btn glass small" href="#sprint">Start another duel</a></div>' : ""}`
    : K.canWrite() ? '<a class="courserow wide" href="#sprint"><span class="cr-text"><b>Start a duel</b><small>Play the 60-second sprint and pass it on. Your friends get the same hands in the same order.</small></span><span class="st-btn glass">To the sprint</span></a>' : "";
  if (el.last === h) return; const a = document.activeElement, held = el.contains(a) && a.closest("[data-duel]") && a.closest("[data-duel]").dataset.duel; el.last = el.innerHTML = h;
  $$("[data-off]", el).forEach(b => b.onclick = async () => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Tap again to take it back"; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = "Take it back"; } }, 4000); return; } if (await drop(b.closest("[data-duel]").dataset.duel)) toast("The duel is gone"); redraw(); });
  K.faces(el); if (held) { const b = $(`[data-duel="${held}"] .st-btn`, el); if (b) b.focus({ preventScroll: true }); }
}
const redraw = () => { $$("[data-duels]").forEach(draw); if (window.Sprint && window.Sprint.news) window.Sprint.news(); }, card = el => { if (el && el.isConnected) { el.dataset.duels = "1"; draw(el); } };
window.Duel = { card, redraw: () => settle(redraw), duels, find, results, mine, offer, played, fresh: since => duels().some(d => d.by !== K.uid() && d.at > since) };
})();
