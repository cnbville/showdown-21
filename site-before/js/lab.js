/* The lab: thousands of evenings at a blackjack table, played in a few seconds, to see what a way of playing or a way of betting really does.
   create() is the simulator: plain numbers and no drawing, so it also runs in Node for the tests. The page is at the end. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, B = node ? require("./bj.js") : root.BJ, C = node ? require("./coach.js") : root.Coach;

/* ---------- ways to play: the same players as at the school's tables (players.js) ---------- */
// id, name, what it means, and how a sentence says it
const PLAY = [
  ["book", "By the chart", "Basic strategy for every hand.", "by the chart"],
  ["careful", "Never risk a bust", "Stands on every hard 12 or more, whatever the dealer shows. Splits and doubles only below that.", "without ever risking a bust"],
  ["copy", "Like the dealer", "Hits up to 16, stands from 17, never doubles or splits.", "like the dealer"],
  ["hunch", "By feeling", "Leaves the chart about one time in three, splits tens and takes insurance now and then.", "by feeling"],
  ["count", "Chart and count", "The chart, changed by the true count where that helps. Insurance from +3.", "by the chart and the count"]
];
const HIT = 0, STAND = 1, DOUBLE = 2, GIVE = 3, SPLIT = 4, CODE = { hit: HIT, stand: STAND, double: DOUBLE, surrender: GIVE, split: SPLIT };
// two cards that make this total
const two = (soft, t) => (soft ? [1, t - 11] : t < 12 ? [2, t - 2] : [10, t - 10]).map(B.upCard);
/* What a way of playing does, worked out once and then only looked up. The place of a decision is (soft ? 242 : 0) + total * 11 + the dealer's card.
   first: the first two cards, after: two cards after a split, more: three cards or more. pair and again: split or not, by value * 11 + the dealer's card */
function plays(how, r, tc) {
  const T = { first: new Uint8Array(484), after: new Uint8Array(484), more: new Uint8Array(484), pair: new Uint8Array(121), again: new Uint8Array(121) };
  const pick = (cards, up, ctx) => {
    const s = B.score(cards), book = how === "count" ? B.best(cards, up, r, ctx, tc).act : B.basic(cards, up, r, ctx).act;
    return how === "careful" ? s.soft ? book === "double" ? "hit" : book : s.t >= 12 ? "stand" : book : how === "copy" ? s.t < 17 || s.t === 17 && s.soft && !r.s17 ? "hit" : "stand" : book;
  };
  for (const up of B.UPS) {
    for (const soft of [0, 1]) for (let t = soft ? 12 : 4; t < 21; t++) {
      const k = soft * 242 + t * 11 + up, c = two(soft, t);
      T.first[k] = CODE[pick(c, up, { split: false })]; T.after[k] = CODE[pick(c, up, { split: false, afterSplit: true })]; T.more[k] = CODE[pick(c, up, { split: false, double: false, surrender: false })];
    }
    for (let v = 1; v < 11; v++) { const c = [B.upCard(v), B.upCard(v)]; T.pair[v * 11 + up] = pick(c, up, {}) === "split" ? 1 : 0; T.again[v * 11 + up] = pick(c, up, { afterSplit: true }) === "split" ? 1 : 0; }
  }
  return T;
}

/* ---------- ways to bet ---------- */
// the last part turns the result of a round into the next bet, in units. m is its memory: [units, wins in a row], x the last result, tc the true count
const BETS = [
  ["flat", "Always the same", "One unit, every round.", () => 1],
  ["chase", "Double after a loss", "Until a win brings everything back, then one unit again. Known as the Martingale.", (m, x) => m[0] = x < 0 ? Math.min(4096, m[0] * 2) : x > 0 ? 1 : m[0]],
  ["press", "Double after a win", "1, 2, 4 units while you win, then back to one.", (m, x) => [1, 2, 4][m[1] = x > 0 ? (m[1] + 1) % 3 : x < 0 ? 0 : m[1]]],
  ["ladder", "1, 3, 2, 6", "One step along this row after every win, back to the start after a loss.", (m, x) => [1, 3, 2, 6][m[1] = x > 0 ? (m[1] + 1) % 4 : x < 0 ? 0 : m[1]]],
  ["step", "One more after a loss", "One unit more after a loss, one unit less after a win. Known as the d'Alembert.", (m, x) => m[0] = Math.max(1, m[0] + (x < 0 ? 1 : x > 0 ? -1 : 0))],
  ["count", "By the count", "One unit up to +1, then 2, 4, 6 and 8 units.", (m, x, tc) => C.units(tc)]
];

/* ---------- the simulator ---------- */
const PACE = 70, PEN = .75, MOST = 40000, clock = typeof performance !== "undefined" ? () => performance.now() : Date.now;
/* o: rules, play, bet, unit, max (the highest bet of the table), bank (the money at the start), hours, goal (stop when so much ahead, 0: never), seed.
   run(ms) plays on for about so long, stats() says how it looks so far */
function create(o) {
  const r = B.rules({ ...o.rules, peek: true, rsa: false, hsa: false }), n = r.decks * 52, cut = Math.round(n * (1 - PEN)), shoe = new Uint8Array(n), next = BETS.find(b => b[0] === o.bet)[3], counts = o.play === "count" || o.bet === "count", feel = o.play === "hunch";
  const T = o.play === "count" ? Array.from({ length: 21 }, (_, i) => plays("count", r, i - 10)) : [plays(o.play, r)]; for (let i = 0; i < n; i++) shoe[i] = Math.min(10, i % 13 + 1);
  let s = (o.seed == null ? Math.random() * 4294967296 : o.seed) >>> 0, at = 0, rc = 0;
  const rnd = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  // the cards are mixed while they are dealt: the next one is any of those left
  const draw = () => { if (at === n) at = 0; const j = at + Math.floor(rnd() * (n - at)), c = shoe[j]; shoe[j] = shoe[at]; shoe[at++] = c; return c; };
  const see = c => { rc += c === 1 || c === 10 ? -1 : c < 7 ? 1 : 0; return c; }, tc = () => Math.floor(rc / Math.max(.5, Math.round((n - at) / 26) / 2)), table = T.length > 1 ? () => T[Math.max(0, Math.min(20, tc() + 10))] : () => T[0];
  const start = new Uint8Array(4), total = new Uint8Array(4), stake = new Float64Array(4);
  // one round for this bet, with so much more money in the pocket for doubles, splits and insurance. Returns what it wins or loses
  function round(bet, free) {
    const a0 = see(draw()), up = see(draw()), b0 = see(draw()), hole = draw(), ace0 = a0 === 1 || b0 === 1, nat = ace0 && a0 + b0 === 11, dbj = up + hole === 11 && (up === 1 || hole === 1); let net = 0, ins = 0, hands = 1, live = 0, aces = false;
    if (up === 1 && free >= bet / 2 && (o.play === "count" ? tc() >= 3 : feel && (a0 + b0 + (ace0 ? 10 : 0) >= 19 || rnd() < .3))) ins = bet / 2;
    if (dbj) { see(hole); return (nat ? 0 : -bet) + ins * 2; }
    net -= ins; free -= ins; if (nat) { see(hole); return net + bet * r.bj; } start[0] = a0;
    for (let i = 0; i < hands; i++) {
      const a = start[i]; let b = i ? see(draw()) : b0, hard = a + b, ace = a === 1 || b === 1, fresh = true, on = bet, gone = false;
      while (!aces) { // split aces get one card each
        const soft = ace && hard < 12, t = soft ? hard + 10 : hard; if (t > 20) break;
        const P = table(), k = (soft ? 242 : 0) + t * 11 + up, rich = free >= bet, pair = fresh && a === b && hands < 4 && rich, dbl = fresh && rich && (hands === 1 || r.das);
        let m = pair && (hands > 1 ? P.again : P.pair)[a * 11 + up] ? SPLIT : fresh ? (hands > 1 ? P.after : P.first)[k] : P.more[k];
        if (feel) { if (pair && a === 10 && up > 3 && up < 7) m = SPLIT; else if (t > 11 && t < 17) { if (rnd() < .35) m = m === STAND ? HIT : STAND; } else if (t > 7 && t < 12 && dbl && rnd() < .4) m = DOUBLE; }
        if (m === DOUBLE && !dbl) m = P.more[k];
        if (m === STAND) break; if (m === GIVE) { net -= bet / 2; gone = true; break; }
        if (m === SPLIT) { start[hands++] = a; free -= bet; b = see(draw()); hard = a + b; ace = a === 1 || b === 1; if (a === 1) aces = true; continue; }
        const c = see(draw()); hard += c; if (c === 1) ace = true; fresh = false; if (m === DOUBLE) { free -= bet; on += bet; break; }
      }
      if (gone) continue; const t = ace && hard < 12 ? hard + 10 : hard; if (t > 21) net -= on; else { total[live] = t; stake[live++] = on; }
    }
    see(hole); if (!live) return net; let hard = up + hole, ace = up === 1 || hole === 1, d = 0;
    for (;;) { const soft = ace && hard < 12; d = soft ? hard + 10 : hard; if (d > 17 || d === 17 && !(soft && !r.s17)) break; const c = see(draw()); hard += c; if (c === 1) ace = true; }
    for (let i = 0; i < live; i++) net += d > 21 || total[i] > d ? stake[i] : total[i] < d ? -stake[i] : 0; return net;
  }
  const res = new Float64Array(MOST), length = Math.round(o.hours * PACE); let N = 0, broke = 0, rounds = 0, staked = 0, calm = 0, easy = 0, share = 0;
  // rounds with money for only one more bet, or for none: what was bet in them, and what such a round brings on average, from rounds played for this alone
  const low = [0, 0], short = [[0, 0], [0, 0]], per = k => short[k][1] ? short[k][0] / short[k][1] : 0;
  const probe = () => { for (const k of [0, 1]) if (low[k]) for (let i = Math.max(6000, (N < MOST ? 6e4 : 3e5) - short[k][1]); i > 0; i--) { if (n - at <= cut) { at = 0; rc = 0; } short[k][0] += round(1, k); short[k][1]++; } };
  function evening() {
    const m = [1, 0]; let bank = o.bank, x = 0; at = n; rc = 0;
    for (let k = 0; k < length && bank >= o.unit; k++) {
      if (n - at <= cut) { at = 0; rc = 0; }
      const bet = Math.min(next(m, x, counts ? tc() : 0) * o.unit, o.max, bank); x = round(bet, bank - bet); staked += bet; rounds++;
      if (bank >= bet * 3) { easy++; calm += bet; share += x / bet; } else low[bank >= bet * 2 ? 1 : 0] += bet; bank += x; if (o.goal && bank - o.bank >= o.goal) break;
    }
    if (bank < o.unit) broke++; res[N++] = bank - o.bank;
  }
  const run = ms => { const end = clock() + ms; do for (let i = 0; i < 4 && N < MOST; i++) evening(); while (N < MOST && clock() < end); probe(); return N; };
  function stats() {
    let up = 0, down = 0, sum = 0, gain = 0, loss = 0; for (let i = 0; i < N; i++) { const v = res[i]; sum += v; if (v > 0) { up++; gain += v; } else if (v < 0) { down++; loss -= v; } }
    /* What each unit bet brings. A few very large bets would make a plain average jump around, so it is put together from the average round in parts of its bet:
       with enough money, with money for one double or split, and with none. A count makes the bet and the chances go together, so there it has to be the plain average */
    const rate = staked ? (o.bet === "count" ? sum : (easy ? share / easy * calm : 0) + low[0] * per(0) + low[1] * per(1)) / staked : 0;
    return { n: N, rounds, up: N ? up / N : 0, down: N ? down / N : 0, broke: N ? broke / N : 0, win: up ? gain / up : 0, loss: down ? loss / down : 0, staked: N ? staked / N : 0, rate, mean: N ? rate * staked / N : 0, plain: N ? sum / N : 0, res: res.subarray(0, N) };
  }
  return { run, stats, round, get n() { return N; }, full: () => N >= MOST };
}
if (node) { module.exports = { create, plays, PLAY, BETS, PACE }; return; }

/* ---------- the page ---------- */
const { $, $$, esc, md, plural, say } = root.UI, Wd = root.Widgets, pages = root.PAGES = root.PAGES || [], pg = () => root.Page, KEY = "twenty-one-lab";
const cash = (x, d) => `${x < 0 ? "\u2212" : ""}$${Math.abs(x).toLocaleString("en-US", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 })}`, plus = x => (x > 0 ? "+" : "") + cash(x), of100 = x => x > 0 && x < .005 ? "fewer than 1 in 100" : `${Math.round(x * 100)} of 100`, part = x => x > 0 && x < .005 ? "&lt; 1%" : Math.round(x * 100) + "%";
const BASE = { play: "book", bet: "flat", unit: 10, max: 500, bank: 300, hours: 4, goal: 0, rules: {} };
// questions people ask, as settings of the lab
const ASK = [
  ["Does doubling after a loss win?", { bet: "chase", bank: 1000, goal: 100 }],
  ["What does playing by feeling cost?", { play: "hunch" }],
  ["What does a 6 to 5 table cost?", { rules: { bj: 1.2, s17: false } }],
  ["Do bigger bets after a win help?", { bet: "press" }],
  ["How long does $200 last?", { unit: 25, bank: 200, hours: 8 }],
  ["What is counting worth?", { play: "count", bet: "count", bank: 2000 }]
].map(([q, x]) => [q, { ...BASE, ...x }]);
const LIST = { unit: [5, 10, 25, 50], bank: [100, 200, 300, 500, 1000, 2000, 5000], max: [100, 200, 500, 1000], hours: [1, 2, 4, 8], goal: [0, 50, 100, 200, 500] }, SHOWN = ["decks", "s17", "bj", "das", "ls"], nameOf = (L, id) => L.find(x => x[0] === id);
const same = (a, b) => ["play", "bet", ...Object.keys(LIST)].every(k => a[k] === b[k]) && SHOWN.every(k => B.rules(a.rules)[k] === B.rules(b.rules)[k]);
function tidy(x) { const s = { ...BASE, rules: {} }; if (!x || typeof x !== "object") return { ...ASK[0][1] }; if (nameOf(PLAY, x.play)) s.play = x.play; if (nameOf(BETS, x.bet)) s.bet = x.bet; for (const k in LIST) if (LIST[k].includes(x[k])) s[k] = x[k]; if (x.rules && typeof x.rules === "object") for (const k of SHOWN) if (x.rules[k] != null && typeof x.rules[k] === typeof B.DEFAULT[k]) s.rules[k] = x.rules[k]; return s; }
let S = null, sim = null, timer = 0, el = null, began = 0, drawn = 0, tries = [];

function lab() {
  const { view, room, light, back, chosen } = pg(); if (!S) { let old = null; try { old = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} S = tidy(old); } light("#0f766e", "#7a1f5c");
  view.innerHTML = room(`<div class="crumbs">${back("play", "Play")}</div><header class="page-head"><h1>The lab</h1><p>Choose how to play and how to bet. The lab plays thousands of evenings in a few seconds and shows what comes of it.</p></header>
    <div class="st-chips lab-ask" role="group" aria-label="Questions to try">${ASK.map(([q], i) => `<button type="button" data-ask-lab="${i}">${esc(q)}</button>`).join("")}</div>
    <div class="lab"><section class="st-glass st-panel lab-out" id="lab-out" aria-label="Result"></section><section class="st-glass st-panel lab-set"><p class="lab-now" id="lab-now" aria-hidden="true"></p><div class="lab-rows" id="lab-set"></div></section></div><section class="stack" id="lab-tries"></section>`, "page-room");
  el = $("#lab-out"); el.innerHTML = `<p class="lab-say" id="lab-say"></p><div class="st-tiles lab-tiles" id="lab-tiles"></div><figure class="lab-fig"><figcaption>How the evenings end <small id="lab-n"></small></figcaption><div class="graph lab-graph" id="lab-graph"></div></figure><p class="note" id="lab-why"></p>`;
  $$("[data-ask-lab]", view).forEach(b => b.onclick = () => { S = { ...ASK[+b.dataset.askLab][1], rules: { ...ASK[+b.dataset.askLab][1].rules } }; settings(); begin(); }); settings(); chosen(); begin(); drawTries();
}
function settings() {
  const box = $("#lab-set"), held = document.activeElement && box.contains(document.activeElement) ? document.activeElement.dataset : null, open = $("details", box) && $("details", box).open, r = B.rules(S.rules);
  const row = (name, key, list, text) => `<div class="choice"><span>${name}</span><div class="st-chips wrap" role="group" aria-label="${name}">${list.map(([v, t]) => `<button type="button" data-k="${key}" data-v="${v}" aria-pressed="${S[key] === v}">${t}</button>`).join("")}</div>${text ? `<p class="note">${esc(text)}</p>` : ""}</div>`, money = k => LIST[k].map(v => [v, cash(v)]);
  box.innerHTML = `<h2>Your evening</h2>${row("How you play", "play", PLAY, nameOf(PLAY, S.play)[2])}${row("How you bet", "bet", BETS, nameOf(BETS, S.bet)[2])}${row("One unit", "unit", money("unit"))}${row("Money you bring", "bank", money("bank"))}${row("Time at the table", "hours", LIST.hours.map(h => [h, h === 1 ? "1 hour" : `${h} hours`]))}${row("Go home when ahead by", "goal", LIST.goal.map(v => [v, v ? cash(v) : "Never"]))}${row("Highest bet allowed", "max", money("max"))}
    <details class="rules" ${open ? "open" : ""}><summary>Rules of the table</summary><div class="stack tight">${Wd.ruleRows(r, Wd.RULES.filter(x => SHOWN.includes(x[0])))}</div></details>`;
  $$("[data-k]", box).forEach(b => b.onclick = () => { const k = b.dataset.k; S[k] = LIST[k] ? +b.dataset.v : b.dataset.v; settings(); begin(); }); $$("[data-rule]", box).forEach(b => b.onclick = () => { S.rules = { ...S.rules, [b.dataset.rule]: Wd.parse(b.dataset.rule, b.dataset.val) }; settings(); begin(); });
  if (held) { const b = held.k ? $(`[data-k="${held.k}"][data-v="${held.v}"]`, box) : held.rule ? $(`[data-rule="${held.rule}"][data-val="${held.val}"]`, box) : null; if (b) b.focus({ preventScroll: true }); }
  $$("[data-ask-lab]", pg().view).forEach(b => b.setAttribute("aria-pressed", String(same(S, ASK[+b.dataset.askLab][1])))); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}
// plays in short turns, so that the page stays quick to the touch
function begin() { cancelAnimationFrame(timer); sim = create(S); began = clock(); drawn = 0; el.setAttribute("aria-busy", "true"); turn(); }
function turn() {
  if (!el || !el.isConnected) { sim = null; return; } sim.run(11); const t = clock(), done = sim.full() || t - began > 6000 && sim.n > 600; if (done || t - drawn > 140) { drawn = t; paint(done); }
  if (!done) timer = requestAnimationFrame(turn); else { el.setAttribute("aria-busy", "false"); keepTry(); }
}
function sentence(x) {
  const ahead = of100(x.up), avg = cash(Math.abs(x.mean)), won = x.mean > 0;
  if (S.bet === "count" && won) return `**This wins, slowly.** The average evening brings ${avg}, but only ${ahead} evenings end ahead, and a bad one costs ${cash(x.loss)}.`;
  if (won) return `**About even.** ${ahead} evenings end ahead, and the average evening brings ${avg}.`;
  if (x.up > .55) return `**You go home ahead on ${ahead} evenings, and lose in the long run.** A good evening brings ${cash(x.win)}, a bad one costs ${cash(x.loss)}. The average evening loses ${avg}.`;
  if (x.broke > .25) return `**On ${of100(x.broke)} evenings all the money is gone before the time is up.** ${ahead} evenings end ahead. The average evening costs ${avg}.`;
  return `**${ahead} evenings end ahead. The average evening costs ${avg}.** A good evening brings ${cash(x.win)}, a bad one costs ${cash(x.loss)}.`;
}
function why(x) {
  const r = B.rules(S.rules), system = !["flat", "count"].includes(S.bet), good = S.play === "book" || S.play === "count", L = [];
  if (system) L.push(`**No betting system makes the last number better.** It decides when the large bets are out, not how the cards fall. What the table takes is a part of all the money you bet, and this system puts ${cash(x.staked)} on the table in an average evening.${good && -x.rate + B.edge(r) > .0015 ? " Here the number is even higher than with equal bets: the large bets come when most of the money is gone, and then nothing is left to double down or to split." : ""}`);
  else if (S.bet === "count") L.push(S.play === "count" ? "The large bets are out when many tens and aces are left. That is the only kind of betting that turns the average, and it still takes hundreds of hours before luck stops hiding it." : "Betting by the count puts the large bets where the cards favor you. Playing by the count too adds a little more.");
  else L.push(`You put ${cash(x.staked)} on the table in an average evening, a little at a time. The table keeps a small part of all of it.`);
  if (!good) L.push(`With basic strategy this table would keep about ${cash(-B.edge(r) * 100, 2)} of every $100. Playing ${nameOf(PLAY, S.play)[3]} raises that to about ${cash(-x.rate * 100, 2)}.`);
  if (r.bj < 1.5) L.push("A blackjack that pays 6 to 5 is the most expensive rule on this page. The same evening at a 3 to 2 table costs far less.");
  return L.join(" ");
}
function paint(done) {
  const x = sim.stats(), per = -x.rate * 100; if (!x.n) return; $("#lab-say").innerHTML = md(sentence(x)); $("#lab-why").innerHTML = md(why(x));
  $("#lab-tiles").innerHTML = [[part(x.up), "Evenings that end ahead"], [part(x.broke), "Evenings that go broke"], [`<span class="${x.mean < 0 ? "minus" : "plus"}">${plus(Math.round(x.mean))}</span>`, "Average evening"], [cash(Math.abs(per), Math.abs(per) < 10 ? 2 : 1), per < 0 ? "Won for each $100 bet" : "Lost for each $100 bet"]].map(([b, s]) => `<div><b>${b}</b><small>${s}</small></div>`).join("");
  $("#lab-n").textContent = `${x.n.toLocaleString("en-US")} evenings, ${(x.rounds / 1e6).toFixed(1)} million rounds${done ? "" : " so far"}`; $("#lab-now").innerHTML = `<span><b>${part(x.up)}</b> ahead</span><span><b>${part(x.broke)}</b> broke</span><span><b class="${x.mean < 0 ? "minus" : "plus"}">${plus(Math.round(x.mean))}</b> on average</span>`; hist($("#lab-graph"), x); if (done) say(sentence(x).replace(/\*\*/g, ""));
}

/* ---------- the evenings as a row of columns, from the worst to the best ---------- */
const nice = v => { const p = Math.pow(10, Math.floor(Math.log10(v))), f = v / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; };
let H = null, at = null; const num1 = v => String(Math.round(v * 10) / 10);
function hist(box, x) {
  if (!box || !x.n) return; const m = Math.min(3000, x.n), some = Array.from({ length: m }, (_, i) => x.res[Math.floor(i * x.n / m)]).sort((a, b) => a - b), lo0 = Math.min(0, some[Math.floor(m * .003)]), hi0 = Math.max(0, some[Math.min(m - 1, Math.floor(m * .997))]), W = Math.max(260, Math.round(box.clientWidth)), slim = W < 520, w = nice(Math.max(S.unit, (hi0 - lo0) / (slim ? 22 : 36))), lo = Math.floor(lo0 / w + 1e-9), hi = Math.max(lo + 1, Math.ceil(hi0 / w - 1e-9)), n = hi - lo, bins = new Float64Array(n);
  // the border of a column belongs to the side of the zero; a result of exactly 0 goes to the first column of the good side
  for (let i = 0; i < x.n; i++) { const v = x.res[i] / w, k = v > 0 ? Math.ceil(v - 1e-9) - 1 : Math.floor(v + 1e-9); bins[Math.max(0, Math.min(n - 1, k - lo))]++; }
  const top = Math.max(...bins), hgt = slim ? 190 : 230, base = hgt - 26, L = 4, R = 4, X = k => L + (W - L - R) * k / n, bw = (W - L - R) / n, Y = c => (base - 12) * c / top; H = { bins, lo, w, n, all: x.n, X, W, bw };
  const step = nice(Math.max(1, n * w / (slim ? 4 : 7))), ticks = []; for (let v = Math.ceil(lo * w / step - 1e-9) * step; v <= hi * w + 1e-6; v += step) ticks.push(Math.round(v)); if (!ticks.some(t => !t)) ticks.push(0);
  if (!$("svg", box)) { box.innerHTML = `<svg role="img"></svg><div class="g-tip" hidden><b></b><span></span></div><div class="g-hit" tabindex="0" role="slider" aria-label="How the evenings end, column by column" aria-valuemin="1" aria-valuenow="1"></div>`; reader(box); }
  const svg = $("svg", box), hit = $(".g-hit", box); svg.setAttribute("viewBox", `0 0 ${W} ${hgt}`); svg.setAttribute("width", W); svg.setAttribute("height", hgt); svg.setAttribute("aria-label", `Results of ${x.n.toLocaleString("en-US")} evenings from ${plus(lo * w)} to ${plus(hi * w)}. ${of100(x.up)} end ahead.`); hit.setAttribute("aria-valuemax", n);
  svg.innerHTML = Array.from(bins, (c, k) => { const h = Math.max(c ? 1.5 : 0, Y(c)); return `<rect class="${k + lo < 0 ? "lb-dn" : "lb-up"}" data-b="${k}" x="${(X(k) + .75).toFixed(1)}" y="${(base - h).toFixed(1)}" width="${Math.max(1, bw - 1.5).toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(3, bw / 4).toFixed(1)}"/>`; }).join("") + `<line class="g-zero" x1="${L}" x2="${W - R}" y1="${base}" y2="${base}"/>` + ticks.map(t => { const px = X(t / w - lo); return `<line class="g-zero" x1="${px}" x2="${px}" y1="${base}" y2="${base + 5}"/><text class="g-num" x="${Math.max(2, Math.min(W - 2, px)).toFixed(1)}" y="${hgt - 6}" text-anchor="${px < 24 ? "start" : px > W - 24 ? "end" : "middle"}">${t ? plus(t) : "$0"}</text>`; }).join("");
  if (at != null) mark(box, at);
}
// which evenings a column stands for: under the pointer, a finger or the arrow keys
function mark(box, k) {
  const tip = $(".g-tip", box), hit = $(".g-hit", box); if (!H) return; k = Math.max(0, Math.min(H.n - 1, k)); at = k; const a = (H.lo + k) * H.w, b = a + H.w, share = H.bins[k] / H.all, x = H.X(k) + H.bw / 2, first = k === 0, last = k === H.n - 1;
  const text = `${first ? "Up to" : last ? "From" : "Between"} ${first ? plus(b) : last ? plus(a) : `${plus(a)} and ${plus(b)}`}`; $("b", tip).textContent = share < .01 ? share ? "Fewer than 1 in 100" : "None" : `${num1(share * 100)} of 100`; $("span", tip).textContent = text; tip.hidden = false; const w = tip.offsetWidth; tip.style.left = Math.max(0, Math.min(H.W - w, x - w / 2)) + "px";
  $$("rect", box).forEach(r => r.classList.toggle("on", +r.dataset.b === k)); hit.setAttribute("aria-valuenow", k + 1); hit.setAttribute("aria-valuetext", `${text}: ${$("b", tip).textContent} evenings`);
}
function reader(box) {
  const hit = $(".g-hit", box), off = () => { at = null; $(".g-tip", box).hidden = true; $$("rect.on", box).forEach(r => r.classList.remove("on")); }, near = e => { const r = hit.getBoundingClientRect(); return Math.floor((e.clientX - r.left) / r.width * H.n); };
  hit.onpointermove = hit.onpointerdown = e => mark(box, near(e)); hit.onpointerleave = e => { if (e.pointerType === "mouse" && document.activeElement !== hit) off(); }; hit.onblur = off; hit.onfocus = () => { if (at == null) mark(box, Math.max(0, -H.lo)); };
  hit.onkeydown = e => { const to = { ArrowLeft: at - 1, ArrowDown: at - 1, ArrowRight: at + 1, ArrowUp: at + 1, Home: 0, End: H.n - 1 }[e.key]; if (to == null) return; e.preventDefault(); mark(box, to); };
}

/* ---------- what has been tried, to compare ---------- */
const told = s => { const r = B.rules(s.rules), odd = [r.bj < 1.5 ? "6 to 5" : "", r.s17 ? "" : "dealer hits soft 17", r.decks !== 6 ? plural(r.decks, "deck") : "", r.das ? "" : "no double after a split", r.ls ? "surrender" : ""].filter(Boolean); return [`${nameOf(PLAY, s.play)[1]}, ${nameOf(BETS, s.bet)[1].toLowerCase()}`, [`${cash(s.unit)} a unit`, `${cash(s.bank)} to start`, plural(s.hours, "hour"), s.goal ? `home at ${plus(s.goal)}` : "", ...odd].filter(Boolean).join(", ")]; };
function keepTry() { const x = sim.stats(); tries = [{ s: { ...S, rules: { ...S.rules } }, up: x.up, broke: x.broke, mean: x.mean, rate: x.rate }, ...tries.filter(t => !same(t.s, S))].slice(0, 8); drawTries(); }
function drawTries() {
  const box = $("#lab-tries"); if (!box) return; box.innerHTML = tries.length < 2 ? "" : `<h2 class="sub">What you tried</h2><div class="st-table lab-table"><table><thead><tr><th>Evening</th><th>Ahead</th><th>Broke</th><th>Average</th><th>For each $100</th></tr></thead><tbody>${tries.map(t => { const [a, b] = told(t.s), per = t.rate * 100; return `<tr><td><b>${esc(a)}</b><small>${esc(b)}</small></td><td>${part(t.up)}</td><td>${part(t.broke)}</td><td><span class="${t.mean < 0 ? "minus" : "plus"}">${plus(Math.round(t.mean))}</span></td><td>${per > 0 ? "+" : ""}${cash(per, 2)}</td></tr>`; }).join("")}</tbody></table></div>`;
}
root.addEventListener("resize", () => { if (el && el.isConnected && sim) hist($("#lab-graph"), sim.stats()); });
pages.push({ re: /^lab$/, tab: "play", run: lab });
root.Lab = { create, PLAY, BETS, ASK };
})(typeof self !== "undefined" ? self : this);
