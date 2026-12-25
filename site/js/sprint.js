/* The sprint: right decisions by the chart, as many as you can in 60 seconds. The same mix of squares for everybody, so that scores can be compared.
   As a duel (#sprint-<id>, duel.js) it deals the hands of a friend's sprint once more, in the same order. */
(function () {
"use strict";
const B = window.BJ, St = window.Store, { $, $$, esc, felt, plural, capital, say, toast } = window.UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
const LONG = 60, FINE = 3, ACTS = [["hit", "Hit", "H"], ["stand", "Stand", "S"], ["double", "Double", "D"], ["split", "Split", "P"]];
let G = null, box = null, want = ""; // the sprint that is running, its place on the page, and the duel it belongs to
const duel = () => want && window.Duel ? window.Duel.find(want) : null, friend = d => window.Klass.nameOf(d.by);

function page(id) {
  const { view, room, light, back } = pg(); G = null; want = id || ""; light("#b4381a", "#2450a8");
  view.innerHTML = room(`<div class="crumbs">${back("train", "Drills")}</div><header class="page-head slim"><h1>${want ? "A duel" : "60-second sprint"}</h1><p>${want ? "Sixty seconds, and the same hands for everyone." : "The strategy chart against the clock."}</p></header><div id="sp-box"></div>`, "page-room narrow"); box = $("#sp-box"); intro();
}
function intro(why) {
  const s = St.s.sprint, d = duel(), me = d && window.Duel.mine(d), own = d && d.by === window.Klass.uid(); box.dataset.at = want ? d ? "duel" + me : "none" : "";
  if (want && !why) { const nm = d && `<b data-nm="${esc(d.by)}"></b>`; why = !d ? !St.link() ? "Duels need the class. Open the school online and sign in to Claude." : !window.Klass.ready() ? "Looking for the duel ..." : "This duel is not open. A duel ends after two weeks, or when your friend takes it back." : own ? `This is your own duel: ${plural(d.n, "right answer")}. You can practice the hands again, and your result stays.` : me !== null ? `You had ${plural(me, "right answer")}, and ${nm} had ${d.n}. Your first try counts, but you can practice these hands again.` : `${nm} had ${plural(d.n, "right answer")}. You get the same hands in the same order, and your first try counts.`; }
  box.innerHTML = `<section class="st-glass st-panel round"><h2>How it works${s.best ? ` <small>Your best: ${s.best}</small>` : ""}</h2>${why ? `<p class="q">${why}</p>` : ""}<ul class="goals big"><li>One hand after the other. Play each one by the chart: hit, stand, double or split.</li><li>A right answer brings the next hand at once. A mistake costs ${FINE} seconds.</li><li>20 right answers are three seconds a hand, quick enough for any table.</li></ul><p class="note">6 decks, the dealer stands on soft 17, no surrender.<span class="keys"> Keys: H hit, S stand, D double, P split.</span></p><div class="st-actions"><button type="button" class="st-btn primary" id="sp-go">Start</button></div></section>`;
  const b = $("#sp-go"); b.onclick = begin; if (d) window.Klass.faces(box); if (why) b.focus({ preventScroll: true });
}
function begin() {
  const d = duel(), seed = d ? d.seed : 1 + Math.floor(Math.random() * 4294967294); G = { seed, r: B.seeded(seed), duel: d, t0: performance.now(), lost: 0, right: 0, asked: 0, missed: [], last: [], busy: false, shown: 0, q: null };
  box.innerHTML = `<section class="st-glass st-panel sp-run"><div class="sp-top"><span class="eq sp-clock" role="timer" aria-label="Seconds left">${LONG}</span><span class="pbar"><i style="width:100%"></i></span><span class="sp-score"><b class="eq">0</b><small>right</small></span></div><div class="sp-felt"></div><div class="opts sp-opts" role="group" aria-label="Your move">${ACTS.map(([a, t, k]) => `<button type="button" class="st-btn glass" data-a="${a}">${t}<small class="keys">${k}</small></button>`).join("")}</div><p class="sp-said" aria-live="polite"></p></section>`;
  $$("[data-a]", box).forEach(b => b.onclick = () => answer(b.dataset.a)); next(); $("[data-a]", box).focus({ preventScroll: true }); box.scrollIntoView({ block: "center" }); requestAnimationFrame(frame);
}
const left = () => LONG - (performance.now() - G.t0) / 1000 - G.lost;
function frame() {
  if (!G) return; if (!box.isConnected) { G = null; return; } const s = left(); if (s <= 0) return finish(); const n = Math.ceil(s); if (n !== G.shown) { G.shown = n; const c = $(".sp-clock", box); c.textContent = n; c.classList.toggle("soon", n <= 10); }
  $(".sp-run .pbar i", box).style.width = s / LONG * 100 + "%"; requestAnimationFrame(frame);
}
// borders of the chart come three times as often as the squares inside a block, and nothing comes back within ten hands
function next() {
  const L = window.MyChart.SQUARES.filter(q => !G.last.includes(q.key)); let x = G.r() * L.reduce((a, q) => a + (q.border ? 3 : 1), 0), q = L[0]; for (const y of L) { x -= y.border ? 3 : 1; if (x <= 0) { q = y; break; } } G.last = [q.key, ...G.last].slice(0, 10);
  const cards = window.Drills.handFor(q.key, G.r); G.q = { q, act: B.FIRST[q.code], cards }; $(".sp-felt", box).innerHTML = felt({ up: window.Drills.cardOf(q.up, G.r, 2), hero: cards }); $(".sp-said", box).textContent = "";
  $$("[data-a]", box).forEach(b => { b.classList.remove("right", "wrong", "rest"); b.disabled = b.dataset.a === "split" && !B.isPair(cards) || b.dataset.a === "double" && cards.length > 2; }); if (document.activeElement && document.activeElement.disabled) $("[data-a]", box).focus({ preventScroll: true }); say(`${capital(B.describe(cards))} against ${B.UPNAME[q.up]}`);
}
function answer(a) {
  if (!G || G.busy) return; const g = G, x = G.q, ok = a === x.act; G.asked++; St.square(x.q.key, ok);
  if (ok) { G.right++; $(".sp-score b", box).textContent = G.right; return next(); }
  G.lost += FINE; G.busy = true; G.missed.push({ x, a }); $$("[data-a]", box).forEach(b => b.classList.add(b.dataset.a === x.act ? "right" : b.dataset.a === a ? "wrong" : "rest")); $(".sp-said", box).textContent = `${B.ACTNAME[x.act]}. ${FINE} seconds gone.`;
  setTimeout(() => { if (G === g) { G.busy = false; next(); } }, 1100);
}
function finish() {
  const g = G, was = St.s.sprint.best, best = St.sprint(g.right); G = null; const seen = new Set(), list = g.missed.filter(m => !seen.has(m.x.q.key) && seen.add(m.x.q.key)).slice(0, 6).map(({ x, a }) => `**${capital(B.describe(x.cards))} against ${B.UPNAME[x.q.up]}**: ${B.ACTNAME[x.act].toLowerCase()}, you said ${B.ACTNAME[a].toLowerCase()}`);
  const pace = g.right ? `One right answer every ${(LONG / g.right).toFixed(1)} seconds.` : "", line = !g.right ? "Look at the chart once, then go again." : g.right > was && was ? `A new best. The old one was ${was}. ${pace}` : g.right > was ? `Your first mark is set. ${pace}` : `Your best is ${best}. ${pace}`;
  // a duel: the first try goes to the friends. After a normal sprint the same hands can be passed on
  const d = g.duel, first = !!d && window.Duel.mine(d) === null, vs = !d ? "" : d.by === window.Klass.uid() ? "Practice counts for you alone. The result of your duel stays." : !first ? "This was practice. Your first try stands in the duel." : g.right > d.n ? `**${friend(d)}** had ${d.n}. You win this duel!` : g.right === d.n ? `**${friend(d)}** had ${d.n} as well. A draw.` : `**${friend(d)}** had ${d.n}. This duel goes to your friend.`; if (first) { window.Duel.played(d.id, g.right).then(ok => { if (ok) St.addXp(5); }); }
  const pass = !d && g.right && window.Duel && window.Klass.canWrite() ? [["Challenge your friends", async e => { const b = e.currentTarget; b.disabled = true; if (await window.Duel.offer(g.seed, g.right)) { b.textContent = "Your friends see it now"; toast("The duel is on the Class page"); } else b.disabled = false; }]] : [];
  window.Drills.result(box, { kicker: "Time is up", score: g.right, sub: `right in ${LONG} seconds${g.missed.length ? `, ${plural(g.missed.length, "mistake")}` : g.right ? ", no mistakes" : ""}`, line: vs ? `${vs}${g.right > was ? ` And ${g.right} is your new best.` : ""}` : line, list, actions: [[d ? "The same hands again" : "Go again", begin], ...pass, ...(d ? [["All duels", () => { location.hash = "class"; }]] : []), ...(g.missed.length ? [["Practice weak squares", () => { location.hash = "drill-squares"; }]] : []), ["Your chart", () => { location.hash = "my-chart"; }]] });
}
document.addEventListener("keydown", e => { if (!G || e.repeat || e.metaKey || e.ctrlKey || e.altKey || $("dialog[open]")) return; const x = ACTS.find(y => y[2].toLowerCase() === e.key.toLowerCase()), b = x && $(`[data-a="${x[0]}"]`, box); if (b && !b.disabled) { e.preventDefault(); answer(x[0]); } });
document.addEventListener("visibilitychange", () => { if (document.hidden && G && box.isConnected) { G = null; intro("The sprint stopped because the page was out of sight."); } });
const card = () => { const s = St.s.sprint; return `<a class="courserow wide" href="#sprint"><span class="cr-text"><b>60-second sprint</b><small>${s.best ? `Your best is ${plural(s.best, "right answer")}. Beat it.` : "How many hands can you play right in one minute?"}</small></span><span class="st-btn glass">Go</span></a>`; };
pages.push({ re: /^sprint(?:-([a-z0-9]{6,24}))?$/, tab: "play", run: m => page(m && m[1]) });
// a duel that arrives, is played elsewhere or is taken back while its first page is open
const news = () => { if (!want || G || !box || !box.isConnected || !$("#sp-go", box)) return; const d = duel(), at = d ? "duel" + window.Duel.mine(d) : "none"; if (box.dataset.at !== at || !d) intro(); };
window.Sprint = { card, news };
})();
