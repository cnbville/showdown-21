/* A blackjack night at home: real cards on the table and friends around it. This page keeps the chips, the rounds and the ranking. Everything stays on this device. */
(function () {
"use strict";
const { $, $$, esc, icon, plural, toast } = window.UI, { signed, chipsOf } = window.Board, pages = window.PAGES = window.PAGES || [], pg = () => window.Page, KEY = "twenty-one-night", MOST = 8;
// what a result pays, in bets
const RES = [["bj", "Blackjack"], ["win", "Win"], ["push", "Push"], ["lose", "Lose"]], PAYS = { bj: 1.5, win: 1, push: 0, lose: -1 };
const WAYS = [["bank", "One dealer all night", "The dealer does not bet. The bank pays, and it never runs out."], ["turns", "The deal goes around", "Whoever deals sits out for a few rounds. The bank pays."], ["own", "The dealer is the bank", "The deal goes around, and the dealer pays and collects with their own chips. So the edge of the house goes around too."]];
const SET = { start: [200, 500, 1000], min: [5, 10, 20], max: [50, 100, 200], turn: [3, 5, 10] };
const HOW = ["Shuffle two decks together, or more. One deck is fine for two or three players.", "Everybody bets. Then one card for each player, starting on your left, and one for you, face up. Then a second one for each player, and one for you, face down.", "With an ace or a ten up, look at your second card first. A blackjack ends the round.", "The players act in the same order. Whoever goes over 21 loses the bet at once.", "Turn your second card. Take cards up to 16 and stand from 17.", "Settle from the last player back to the first. A blackjack gets 3 to 2, every other win gets even money.", "Shuffle again when about a quarter of the cards is left."];
const two = x => Math.round(x * 100) / 100, list = (x, f) => Array.isArray(x) ? x.filter(f) : [], money = v => `<span class="${v < 0 ? "minus" : v > 0 ? "plus" : ""}">${v ? signed(v) : "0"}</span>`;

let N = null, W = []; // the night, and the round that is being written down: [bet, [[result, doubled], ...]] for each player
const blank = () => N.names.map((_, i) => [N.bets[i] || N.min * 2, [["", 0]]]), keep = () => { try { localStorage.setItem(KEY, JSON.stringify(N)); } catch (e) {} };
function load() {
  let r = null; try { r = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} r = r && typeof r === "object" ? r : {}; const n = x => Number.isFinite(x) ? x : 0, names = list(r.names, x => typeof x === "string" && x).map(x => x.slice(0, 16)).slice(0, MOST), pick = k => SET[k].includes(r[k]) ? r[k] : SET[k][1], seat = i => Number.isInteger(i) && i >= 0 && i < names.length, at = (a, i) => Array.isArray(a) ? a[i] : 0;
  const good = q => q && (q.d === -1 || seat(q.d)) && Array.isArray(q.p) && q.p.every(x => Array.isArray(x) && seat(x[0]) && Number.isFinite(x[1]) && Array.isArray(x[2]) && x[2].every(h => Array.isArray(h) && h[0] in PAYS));
  N = { on: r.on === true && names.length > 1, names, way: WAYS.some(w => w[0] === r.way) ? r.way : "bank", start: pick("start"), min: pick("min"), max: pick("max"), turn: pick("turn"), d: seat(r.d) ? r.d : -1, left: n(r.left) || 1, rounds: list(r.rounds, good).map(q => ({ d: q.d, l: n(q.l) || 1, p: q.p })), buys: names.map((_, i) => n(at(r.buys, i))), gone: names.map((_, i) => at(r.gone, i) === true), bets: names.map((_, i) => n(at(r.bets, i))),
    past: list(r.past, x => x && Number.isFinite(x.at) && Array.isArray(x.r)).slice(0, 30).map(x => ({ at: x.at, n: n(x.n), r: list(x.r, y => Array.isArray(y) && typeof y[0] === "string").map(y => [y[0].slice(0, 16), n(y[1])]) })) };
  if (N.on && N.way !== "bank" && N.d < 0) N.d = 0; W = blank();
}
const won = (bet, H) => H.reduce((a, [r, x]) => a + bet * (x ? 2 : 1) * PAYS[r], 0), inn = i => i !== N.d && !N.gone[i], bought = i => N.start * (1 + N.buys[i]);
// what everybody has in front of them
function chips() { const c = N.names.map((_, i) => bought(i)); N.rounds.forEach(q => q.p.forEach(([i, bet, H]) => { const w = won(bet, H); c[i] += w; if (N.way === "own" && q.d >= 0) c[q.d] -= w; })); return c.map(two); }
const rank = () => { const c = chips(); return N.names.map((name, i) => ({ i, name, net: two(c[i] - bought(i)) })).sort((a, b) => b.net - a.net); };
// the deal goes to the next one who is still there
const after = d => { for (let k = 1; k <= N.names.length; k++) { const i = (d + k) % N.names.length; if (!N.gone[i]) return i; } return d; };
const steps = () => [...new Set([0, 1, 2, 3, 4, 5, 6, 8, 10, 15, 20, 40].map(k => k * N.min).filter(x => x < N.max).concat(N.max))];

/* ---------- before the first round ---------- */
function setup(names) {
  const { view, room, light, back } = pg(), y = names ? scrollY : 0; light("#7a1f5c", "#8a6a12"); names = names || (N.names.length ? N.names.slice() : ["", "", ""]);
  const row = (k, title, t) => `<div class="choice"><span>${title}</span><div class="st-chips wrap" role="group" aria-label="${title}">${SET[k].map(v => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${v === N[k]}">${t ? t(v) : v}</button>`).join("")}</div></div>`;
  view.innerHTML = room(`<div class="crumbs">${back("play", "Play")}</div><header class="page-head"><h1>Blackjack night</h1><p>Real cards, your own table, friends instead of a casino. You deal by hand, and this page keeps everybody's chips.</p></header>
    <div class="pl-setup"><section class="st-glass st-panel"><h2>Who plays?</h2><div class="bn-names">${names.map((n, i) => `<label class="field" for="bn-n${i}"><span>Player ${i + 1}</span><input type="text" id="bn-n${i}" maxlength="16" autocomplete="off" value="${esc(n)}"></label>`).join("")}</div>${names.length < MOST ? '<div class="st-actions"><button type="button" class="st-btn glass small" id="bn-add">Add a player</button></div>' : ""}
      <div class="choice"><span>Who deals?</span><div class="st-chips wrap" role="group" aria-label="Who deals?">${WAYS.map(w => `<button type="button" data-k="way" data-v="${w[0]}" aria-pressed="${w[0] === N.way}">${w[1]}</button>`).join("")}</div><p class="note">${WAYS.find(w => w[0] === N.way)[2]}</p></div>
      ${N.way === "bank" ? "" : row("turn", "The deal moves on after", v => `${v} rounds`)}${row("start", "Chips for everybody")}${row("min", "Smallest bet")}${row("max", "Highest bet")}
      <div class="st-actions"><button type="button" class="st-btn primary" id="bn-go">${icon("play")}Start the night</button></div></section>
    <div class="stack"><section class="st-glass st-panel"><h2>How to deal</h2><ol class="bn-how">${HOW.map(x => `<li>${x}</li>`).join("")}</ol></section>${history()}</div></div>`, "page-room"); if (y) scrollTo(0, y);
  const read = () => $$(".bn-names input", view).map(x => x.value.trim()), focus = q => { const b = $(q, view); if (b) b.focus({ preventScroll: true }); };
  $$("[data-k]", view).forEach(b => b.onclick = () => { const { k, v } = b.dataset; N[k] = k === "way" ? v : +v; keep(); setup(read()); focus(`[data-k="${k}"][data-v="${v}"]`); });
  const add = $("#bn-add"); if (add) add.onclick = () => { const L = read(); setup([...L, ""]); focus(`#bn-n${L.length}`); };
  $("#bn-go").onclick = () => { const L = read().filter(Boolean); if (L.length < 2) { toast("Write down at least two names"); return focus(`#bn-n${read().indexOf("")}`); } Object.assign(N, { on: true, names: L, rounds: [], buys: L.map(() => 0), gone: L.map(() => false), bets: L.map(() => 0), d: N.way === "bank" ? -1 : 0, left: N.turn }); W = blank(); keep(); table(); scrollTo(0, 0); };
}
function history() {
  if (!N.past.length) return ""; const sum = new Map(); N.past.forEach(x => x.r.forEach(([n, v]) => sum.set(n, two((sum.get(n) || 0) + v)))); const day = x => new Date(x.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return `<section class="st-glass st-panel"><h2>Nights so far <small>${plural(N.past.length, "night")}</small></h2><ol class="ranks-list">${[...sum].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([n, v]) => `<li><b>${esc(n)}</b>${money(v)}</li>`).join("")}</ol><p class="note">${N.past.slice(0, 4).filter(x => x.r.length).map(x => `${day(x)}: <b>${esc(x.r[0][0])}</b>`).join(", ")}</p></section>`;
}

/* ---------- the night ---------- */
function table() {
  const { view, room, light, back } = pg(), n = N.rounds.length, L = rank(), bank = two(-L.reduce((a, x) => a + x.net, 0)), y = scrollY; light("#7a1f5c", "#0e6b45"); window.UI.stayOn("night", true);
  view.innerHTML = room(`<header class="crumbs table-head">${back("play", "Play")}<h1>Blackjack night</h1><span class="count">${n ? `${plural(n, "round")} booked` : "The first round"}</span></header>
    <div class="play-grid full"><section class="st-glass st-panel"><h2>Round ${n + 1} <small>${N.d < 0 ? `Bets from ${N.min} to ${N.max}` : `<b>${esc(N.names[N.d])}</b> deals, ${N.left > 1 ? `${N.left} rounds to go` : "for the last time"}`}</small></h2><div id="bn-rows"></div>
      <div class="st-actions"><button type="button" class="st-btn primary" id="bn-book">Book the round</button>${n ? '<button type="button" class="st-btn glass" id="bn-undo">Take back the last one</button>' : ""}</div></section>
    <aside class="stack"><section class="st-glass st-panel"><h2>Ranking</h2><ol class="ranks-list">${L.map(x => `<li><b>${esc(x.name)}</b>${money(x.net)}</li>`).join("")}</ol>${N.way === "own" ? "" : `<p class="note">The bank: ${money(bank)}</p>`}</section>
    <section class="st-glass st-panel"><details class="rules"><summary>Players and chips</summary><div class="stack tight">${N.names.map((x, i) => `<div class="bn-p"><b>${esc(x)}</b><button type="button" class="st-btn glass small" data-buy="${i}">+${N.start} chips</button><button type="button" class="st-btn glass small" data-gone="${i}">${N.gone[i] ? "Is back" : "Leaves"}</button></div>`).join("")}${N.names.length < MOST ? '<div class="bn-p"><input type="text" id="bn-new" maxlength="16" autocomplete="off" aria-label="Name of a new player" placeholder="New player"><button type="button" class="st-btn glass small" id="bn-join">Joins</button></div>' : ""}</div></details><div class="st-actions"><button type="button" class="st-btn glass small" id="bn-end">End the night</button></div></section></aside></div>`, "page-room table-room bn-room"); scrollTo(0, y); rows();
  const again = () => { keep(); table(); $("details.rules", view).open = true; };
  $("#bn-book").onclick = () => { N.rounds.push({ d: N.d, l: N.left, p: N.names.flatMap((_, i) => inn(i) && W[i][0] ? [[i, W[i][0], W[i][1].map(h => h.slice())]] : []) }); N.names.forEach((_, i) => { if (inn(i)) N.bets[i] = W[i][0]; }); if (N.way !== "bank" && --N.left < 1) { N.left = N.turn; N.d = after(N.d); toast(`${N.names[N.d]} deals now`); } W = blank(); keep(); table(); $("#bn-undo").focus({ preventScroll: true }); };
  const u = $("#bn-undo"); if (u) u.onclick = () => { const q = N.rounds.pop(); N.d = q.d; N.left = q.l; W = blank(); q.p.forEach(([i, b, H]) => { W[i] = [b, H.map(h => h.slice())]; }); keep(); table(); };
  $$("[data-buy]", view).forEach(b => b.onclick = () => { N.buys[+b.dataset.buy]++; again(); });
  $$("[data-gone]", view).forEach(b => b.onclick = () => { const i = +b.dataset.gone; if (!N.gone[i] && N.gone.filter(x => !x).length < 3) return toast("Two have to stay. Or end the night"); N.gone[i] = !N.gone[i]; if (i === N.d) { N.d = after(i); N.left = N.turn; } again(); });
  const j = $("#bn-join"); if (j) j.onclick = () => { const x = $("#bn-new").value.trim(); if (!x) return $("#bn-new").focus(); N.names.push(x); N.buys.push(0); N.gone.push(false); N.bets.push(0); W.push([N.min * 2, [["", 0]]]); again(); };
  const e = $("#bn-end"); e.onclick = () => { if (e.dataset.sure) return finish(); e.dataset.sure = 1; e.textContent = "Tap again to end it"; setTimeout(() => { if (e.isConnected) { delete e.dataset.sure; e.textContent = "End the night"; } }, 4000); };
}
// one line for every player who is in. A tap changes W and draws the lines again
function rows() {
  const box = $("#bn-rows"), f = box.contains(document.activeElement) ? document.activeElement.dataset.f : "", c = chips(), L = steps();
  const line = (name, i) => {
    if (!inn(i)) return ""; const w = W[i], n = esc(name), chip = (k, t, on) => `<button type="button" data-f="${i}.${k}"${on == null ? "" : ` aria-pressed="${on}"`}>${t}</button>`; w[0] = Math.max(...L.filter(x => x <= c[i] && x <= w[0]), 0);
    const hands = () => w[0] ? w[1].map((h, k) => `<div class="st-chips wrap" role="group" aria-label="${n}${w[1].length > 1 ? `, hand ${k + 1}` : ""}">${RES.filter(r => r[0] !== "bj" || w[1].length < 2).map(r => chip(`${k}.${r[0]}`, r[1], h[0] === r[0])).join("")}${chip(`${k}.x`, "Doubled", !!h[1])}${k ? chip(`${k}.drop`, "Take away") : w[1].length < 4 ? chip("split", "Split") : ""}</div>`).join("") : '<p class="note">Sits out.</p>';
    return `<div class="bn-row"><div class="bn-who"><b>${n}</b><small>${chipsOf(c[i])} chips</small></div>${c[i] < N.min ? `<button type="button" class="st-btn glass small" data-f="${i}.buy">Buy in again for ${N.start}</button>` : `<div class="bn-bet"><button type="button" class="st-icon-btn sm" data-f="${i}.less" aria-label="${n} bets less">\u2212</button><output class="eq">${w[0] || "\u2013"}</output><button type="button" class="st-icon-btn sm" data-f="${i}.more" aria-label="${n} bets more">+</button></div><div class="bn-hands">${hands()}</div>`}</div>`;
  };
  box.innerHTML = N.names.map(line).join(""); const inside = N.names.flatMap((_, i) => inn(i) && W[i][0] ? W[i][1] : []), open = inside.filter(h => !h[0]);
  if (open.length > 1) box.insertAdjacentHTML("beforeend", '<div class="bn-rest st-chips wrap" role="group" aria-label="Everybody who is still open"><button type="button" data-f="rest.win">The rest wins</button><button type="button" data-f="rest.lose">The rest loses</button></div>');
  $("#bn-book").disabled = !inside.length || open.length > 0; if (f) { const b = $(`[data-f="${f}"]`, box); if (b) b.focus({ preventScroll: true }); }
  box.onclick = e => {
    const b = e.target.closest("[data-f]"); if (!b) return; const [i, k, a] = b.dataset.f.split("."), w = W[i];
    if (i === "rest") open.forEach(h => { h[0] = k; }); else if (k === "buy") { N.buys[i]++; keep(); return table(); }
    else if (k === "less" || k === "more") { const q = L.filter(x => x <= c[i]); w[0] = q[Math.max(0, Math.min(q.length - 1, q.indexOf(w[0]) + (k === "more" ? 1 : -1)))]; }
    else if (k === "split") { w[1].forEach(h => { if (h[0] === "bj") h[0] = ""; }); w[1].push(["", 0]); } else if (a === "drop") w[1].splice(+k, 1);
    else { const h = w[1][+k]; if (a === "x") { h[1] = h[1] ? 0 : 1; if (h[0] === "bj") h[0] = ""; } else { h[0] = h[0] === a ? "" : a; if (a === "bj") h[1] = 0; } } rows();
  };
}
function finish() {
  const L = rank(), n = N.rounds.length, bank = -L.reduce((a, x) => a + x.net, 0), top = L.filter(x => x.net === L[0].net).map(x => x.name); window.UI.stayOn("night", false); N.on = false; if (n) N.past = [{ at: Date.now(), n, r: L.map(x => [x.name, x.net]) }, ...N.past].slice(0, 30); keep(); if (!n) return setup();
  const { view, room, back } = pg(); view.innerHTML = room(`<div class="crumbs">${back("play", "Play")}</div><div id="bn-result"></div>`, "page-room narrow");
  window.Drills.result($("#bn-result"), { kicker: "Good night", score: L[0].net ? signed(L[0].net) : "0", sub: top.length > 1 ? `${top.join(" and ")} share the first place` : `${top[0]} wins the night`, line: `${plural(n, "round")}${N.way === "own" ? "" : bank > 0 ? `, and the bank won **${chipsOf(two(bank))}**` : bank < 0 ? `, and the bank lost **${chipsOf(two(-bank))}**` : ""}.`, list: L.slice(1).map((x, i) => `**${i + 2}. ${x.name}**: ${x.net ? signed(x.net) : "0"}`), actions: [["Another night", () => setup()], ["Back to the tables", () => { location.hash = "play"; }]] });
}
pages.push({ re: /^night$/, tab: "play", run() { if (!N) load(); if (N.on) table(); else setup(); } });
window.Night = { chips, get now() { return N; } };
})();
