// One evening at the casino: many whole evenings with random answers, perfect ones, and the ways in and out of it.
// node tools/t/evening.js [parts]     parts: shares, random, perfect, leave, broke, short, coach, phone
const { chromium } = require("playwright"), path = require("path"); const only = (process.argv[2] || "").split(",").filter(Boolean), N = +process.env.N || 25;
let bad = 0; const parts = {}, part = (n, f) => { parts[n] = f; }, ok = (n, c, info) => { if (!c) { bad++; console.log(`BAD  ${n}`, info == null ? "" : typeof info === "string" ? info.slice(0, 400) : JSON.stringify(info).slice(0, 400)); } return c; };
// long waits (the dealer's cards) are cut short, so that an evening takes a second and not ten minutes
const FAST = () => { const real = window.setTimeout; window.setTimeout = (f, ms, ...a) => real(f, ms >= 300 && ms <= 900 ? 1 : ms, ...a); };
const open = async (b, vp, slow) => { const cx = await b.newContext({ viewport: vp || { width: 1280, height: 860 }, reducedMotion: "reduce" }), p = await cx.newPage(); p.errs = []; p.on("pageerror", e => p.errs.push(String(e))); p.on("console", m => m.type() === "error" && p.errs.push(m.text())); if (!slow) await cx.addInitScript(FAST); await p.goto(URL0 + "#evening"); await p.waitForSelector("#drill button"); return p; };
let URL0 = "";

// plays whole evenings inside the page. how: "random", "best", or the grade to prefer. Returns what happened
const play = (p, n, how) => p.evaluate(async ([n, how]) => {
  const out = [], $ = s => document.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms)), text = () => document.querySelector("#view").innerText, evs = {}; const pick = L => L[Math.floor(Math.random() * L.length)];
  for (let k = 0; k < n; k++) {
    let steps = 0, low = 1e9, tip = false; const trouble = [], brought = () => window.Evening.now ? window.Evening.now.brought : 0; let last = 0;
    for (;;) {
      if (++steps > 900) { trouble.push("no end: " + text().slice(0, 200)); break; }
      const E = window.Evening.now, wrong = (text().match(/undefined|NaN|\[object|\$[-\u2212]|\*\*|Infinity/) || [])[0]; if (wrong) trouble.push(wrong + " in " + text().slice(0, 300));
      if (E) { low = Math.min(low, E.money); last = E.brought; if (!(E.money >= 0) || E.bet && E.bet > E.money && E.money >= E.t.min && !$("#drill [data-act], #drill [data-next], #drill [data-i]")) trouble.push("money " + E.money + " bet " + E.bet); }
      const B = [...document.querySelectorAll("#drill button:not(:disabled)")]; if (!B.length) { await wait(3); continue; }
      const nx = $("#drill [data-next]"); if (nx) { nx.click(); await wait(0); continue; }
      if (!E) { const start = B.find(b => /Walk in|Another evening/.test(b.textContent)); if ($(".ev-rows")) { // the report
          const num = s => +s.replace(/[$,+]/g, "").replace("\u2212", "-"), rows = [...document.querySelectorAll(".ev-rows > div")].map(d => [d.querySelector("span b").textContent, num(d.lastElementChild.textContent)]), sum = rows.slice(0, -1).reduce((a, r) => a + r[1], 0), end = rows[rows.length - 1][1];
          const head = $(".ev-end").innerText, share = head.match(/(\d+) of (\d+)/), m = head.match(/You brought \$([\d,]+) and take \$([\d,.]+) home/); if (Math.abs(sum - end) > .001) trouble.push("the rows give " + sum + ", the evening " + end); if (!m || num(m[2]) - num(m[1]) !== end) trouble.push("head and rows differ: " + head.slice(0, 200)); if (m && num(m[1]) !== last) trouble.push("brought " + m[1] + " not " + last);
          out.push({ steps, low, end, share: share ? [+share[1], +share[2]] : null, rows, trouble, tip, again: [...document.querySelectorAll('#ev-side a[href^="#lesson-"]')].map(a => a.getAttribute("href")) }); start.click(); await wait(0); break; }
        start.click(); await wait(0); continue; }
      const opts = [...document.querySelectorAll("#drill [data-i]:not(:disabled)")];
      if (opts.length) { const title = $("#drill h2").textContent; evs[title] = (evs[title] || 0) + 1; if (how === "random") pick(opts).click(); else { let done = false; for (const b of opts) { /* the best answer is the one whose reasons the page gives; ask the program */ const g = window.__grade && window.__grade(title, b.textContent); if (g === "best") { b.click(); done = true; if (/\$5 chip/.test(b.textContent)) tip = true; break; } } if (!done) { trouble.push("no best answer for " + title); pick(opts).click(); } } await wait(0); continue; }
      const acts = B.filter(b => b.dataset.act); if (!acts.length) { trouble.push("nothing to press: " + text().slice(0, 200)); break; }
      if (acts.length === 1 && acts[0].dataset.act === "next") { acts[0].click(); await wait(0); continue; }
      if (how === "random") pick(acts).click(); else { const T = E.T, a = T.phase === "ins" ? "no" : window.Coach.grade(window.Round.hand(T).cards.slice(), window.Round.up(T), T.rules, window.Round.legal(T), "stand"), want = T.phase === "ins" ? "no" : a.best; (acts.find(b => b.dataset.act === want) || (trouble.push("best is " + want), acts[0])).click(); }
      await wait(0);
    }
  }
  return { out, evs };
}, [n, how]);
// the shares of wins and losses that the evening draws from, against rounds that are really played
part("shares", async () => {
  const B = require("../../site/js/bj.js"), src = require("fs").readFileSync(path.join(__dirname, "../../site/js/evening.js"), "utf8"), S = eval(src.match(/const SHARES = (\[\[.*?\]\])/)[1]), R = require("../../site/js/round.js"), rules = B.rules({}); let n = 0; const got = {}, t = Date.now(), T = R.create({ rules, seats: [{ name: "x", chips: 1e9 }], seed: 5 });
  const best = {}; while (Date.now() - t < 45000) { for (let i = 0; i < 2000; i++) { R.deal(T, [1]); if (T.phase === "ins") R.insure(T, [0]); let c = 0; while (T.phase === "play" && c++ < 40) { const h = R.hand(T), L = R.legal(T), s = B.score(h.cards), k = [B.isPair(h.cards) ? "p" + B.val(h.cards[0]) : (s.soft ? "s" : "h") + s.t, R.up(T), h.cards.length > 2 ? 3 : 2, +L.double, +L.split, +L.afterSplit].join(); const a = best[k] || (best[k] = require("../../site/js/coach.js").advise ? require("../../site/js/coach.js").advise(h.cards.slice(), R.up(T), rules, L).act : B.best(h.cards, R.up(T), rules).act); R.act(T, a); } while (T.phase === "dealer") R.dealerStep(T); const x = Math.round(T.seats[0].net * 2) / 2; got[x] = (got[x] || 0) + 1; n++; } }
  let sum = 0; for (const [x, q] of S) { const g = (got[x] || 0) / n, se = Math.sqrt(q * (1 - q) / n); sum += q; console.log(`  ${String(x).padStart(4)}  in the program ${(q * 100).toFixed(2)}%  played ${(g * 100).toFixed(2)}%`); ok(`share of ${x}`, Math.abs(g - q) < 4 * se + .0006, [q, g, n]); } ok("shares add up", Math.abs(sum - 1) < 1e-9, sum); console.log(`  ${n} rounds, average ${(Object.keys(got).reduce((a, x) => a + x * got[x], 0) / n * 100).toFixed(2)}%, in the program ${(S.reduce((a, [x, q]) => a + x * q, 0) * 100).toFixed(2)}%`);
});
const random = vp => async b => {
  const p = await open(b, vp), { out, evs } = await play(p, N, "random"); ok("all evenings ended", out.length === N, out.length); const t = out.flatMap(o => o.trouble); ok("no trouble", !t.length, t.slice(0, 3)); ok("no errors", !p.errs.length, p.errs.slice(0, 3)); ok("money never below zero", out.every(o => o.low >= 0)); ok("lesson links", out.every(o => o.again.length <= 5)); const missing = await p.evaluate(L => L.filter(h => !window.Page.byId[h.slice(8)]), [...new Set(out.flatMap(o => o.again))]); ok("links lead to lessons", !missing.length, missing);
  ok("never wider than the screen", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); console.log(`  ${N} evenings, steps ${Math.min(...out.map(o => o.steps))} to ${Math.max(...out.map(o => o.steps))}, results ${Math.min(...out.map(o => o.end))} to ${Math.max(...out.map(o => o.end))}; came up: ${Object.keys(evs).sort((a, c) => evs[c] - evs[a]).map(k => `${k} ${evs[k]}`).join(", ")}`);
};
part("random", random({ width: 1280, height: 860 })); part("phone", random({ width: 390, height: 844 }));
part("perfect", async b => {
  const p = await open(b); await p.evaluate(() => { window.__grade = (title, label) => { const o = window.Evening.asked; const x = o && o.options.find(x => x.label === label); return x && x.grade; }; });
  const { out } = await play(p, N, "best"), t = out.flatMap(o => o.trouble); ok("no trouble", !t.length, t.slice(0, 3)); ok("no errors", !p.errs.length, p.errs.slice(0, 3)); ok("every decision right", out.every(o => o.share && o.share[0] === o.share[1]), out.map(o => o.share)); ok("only the price of the evening and luck", out.every(o => o.rows.every(r => /What such an evening|Luck|Your evening/.test(r[0]) || r[0] === "Extras" && o.tip && r[1] === -5)), out.map(o => o.rows.map(r => r[0] + " " + r[1]))); ok("nothing to look at again", out.every(o => !o.again.length));
  console.log(`  ${N} perfect evenings, on average ${(out.reduce((a, o) => a + o.end, 0) / N).toFixed(0)} dollars, price of an evening ${[...new Set(out.map(o => -o.rows[0][1]))].sort((a, c) => a - c).join(" ")}`);
});
// away and back: at a question, after the answer, in the middle of a hand, with the dealer at work, at the report
part("leave", async b => {
  const p = await open(b), away = async () => { await p.evaluate(() => { location.hash = "home"; }); await p.waitForFunction(() => !document.querySelector("#ev-side")); await p.evaluate(() => { location.hash = "evening"; }); await p.waitForSelector("#drill button"); }, title = () => p.evaluate(() => (document.querySelector("#drill h2") || {}).textContent), click = s => p.evaluate(s => document.querySelector(s).click(), s), now = f => p.evaluate(f);
  await click("#drill button"); ok("first the tables", await title() === "Three tables"); const signs = await p.evaluate(() => document.querySelector("#drill .art").textContent); await away(); ok("the same three tables", await p.evaluate(() => document.querySelector("#drill .art").textContent) === signs); await click('#drill [data-i="0"]'); const t = await now(() => window.Evening.now.t.name); await away(); ok("after the answer: the next question", await title() === "Your bet", await title()); ok("table kept", await now(() => window.Evening.now.t.name) === t && t === "A"); await click('#drill [data-i="0"]'); await click("#drill [data-next]");
  await p.waitForSelector("#drill [data-act]"); // a blackjack ends the round at once, so this looks at the first hand that asks for a move before and after
  const asks = () => p.evaluate(() => !!document.querySelector('#drill [data-act="stand"]')), state = () => now(() => [window.Evening.now.money, window.Evening.now.k].join()); let seen = 0; for (let i = 0; i < 12 && !seen; i++) { if (await asks()) { const was = await state(); await away(); await p.waitForSelector("#drill [data-act]"); if (await asks()) { seen = 1; ok("in a hand: dealt again, no money lost", await state() === was, [was, await state()]); } } else await p.evaluate(() => { const b = document.querySelector('#drill [data-act="next"], #drill [data-act="no"]'); if (b) b.click(); }); await p.waitForTimeout(20); } ok("left in the middle of a hand", seen === 1, seen);
  for (let i = 0; i < 300 && (await now(() => window.Evening.now.step)) < 3; i++) { const what = await p.evaluate(() => { const E = window.Evening.now, a = document.querySelector('#drill [data-act="stand"]:not(:disabled), #drill [data-act="no"]:not(:disabled), #drill [data-act="next"]:not(:disabled)'); if (a) a.click(); return a ? a.dataset.act : ""; }); if (what === "stand" && i % 3 === 0) { const k = await now(() => window.Evening.now.k), m = await now(() => window.Evening.now.money); await away(); ok("while the dealer plays", await now(() => window.Evening.now.money) >= 0 && ((await now(() => window.Evening.now.k)) >= k || (await now(() => window.Evening.now.step)) >= 3), [k, m]); } await p.waitForTimeout(4); }
  ok("five hands", await now(() => window.Evening.now.hands) >= 5, await now(() => window.Evening.now.hands)); const { out } = await play(p, 1, "random"); ok("the evening still ends", out.length === 1 && !out[0].trouble.length, out[0] && out[0].trouble); ok("no errors", !p.errs.length, p.errs.slice(0, 3));
  await p.evaluate(() => { location.hash = "play"; }); await p.waitForSelector('a[href="#evening"]'); ok("the card shows the best evening", /Best: \d+%/.test(await p.textContent('a[href="#evening"]')), await p.textContent('a[href="#evening"]')); await p.reload(); await p.evaluate(() => { location.hash = "evening"; }); await p.waitForSelector("#drill button"); ok("the start page counts the evenings", /1 evening so far|2 evenings so far/.test(await p.textContent("#drill")), await p.textContent("#drill"));
});
// no money left: the cash machine twice, then the door; and going home at once
part("broke", async b => {
  const p = await open(b), run = again => p.evaluate(async again => {
    const $ = s => document.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms)), seen = []; [...document.querySelectorAll("#drill button")].find(b => /Walk in|Another evening/.test(b.textContent)).click(); $('#drill [data-i="0"]').click(); $("#drill [data-next]").click(); $('#drill [data-i="0"]').click(); $("#drill [data-next]").click();
    for (let i = 0; i < 2000 && window.Evening.now; i++) { const E = window.Evening.now, h = ($("#drill h2") || {}).textContent; if (h === "The cash machine" && !$("#drill [data-next]")) { seen.push([E.brought, E.money, $("#drill .story").textContent]); $(`#drill [data-i="${again ? 0 : 1}"]`).click(); continue; } if (!/cash machine/.test(h || "")) E.money = Math.min(E.money, E.t.min); const b = $("#drill [data-next]") || $("#drill [data-i]:not(:disabled)") || $('#drill [data-act="stand"]:not(:disabled), #drill [data-act="no"]:not(:disabled), #drill [data-act="next"]:not(:disabled)'); if (b) b.click(); await wait(2); }
    return { seen, end: $(".ev-end") ? $(".ev-end").innerText : "", rows: $(".ev-rows") ? $(".ev-rows").innerText : "" }; }, again);
  const a = await run(true); ok("the cash machine twice at most", a.seen.length === 2 && a.seen[0][0] === 300 && a.seen[1][0] === 500, a.seen); ok("then home, with $700 brought", /You brought \$700/.test(a.end), a.end); const c = await run(false); ok("home at the first empty pocket", c.seen.length <= 1 && /You brought \$300/.test(c.end), c); ok("no strange numbers", !/NaN|undefined|\$[-\u2212]/.test(a.end + a.rows + c.end + c.rows)); ok("no errors", !p.errs.length, p.errs.slice(0, 3));
});

// all the money is in the bet: nobody asks for insurance, and nobody ends up owing something
part("short", async b => {
  const p = await open(b), r = await p.evaluate(async () => {
    const $ = s => document.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms)), out = { hands: 0, aces: 0, even: 0, asked: 0, low: 1e9 }; [...document.querySelectorAll("#drill button")].find(b => /Walk in/.test(b.textContent)).click(); $('#drill [data-i="0"]').click(); $("#drill [data-next]").click(); $('#drill [data-i="0"]').click();
    const E = window.Evening.now, step = E.step; E.bet = E.money = E.t.min; $("#drill [data-next]").click(); let round = 0;
    for (let i = 0; i < 9000 && out.hands < 260; i++) {
      out.low = Math.min(out.low, E.money); const T = E.T, yes = $('#drill [data-act="yes"]'), next = $('#drill [data-act="next"]');
      if (T && T.round !== round) { round = T.round; if (T.dealer.cards[0][0] === "A") { out.aces++; if (yes) { if (window.BJ.score(T.seats[0].hands[0].cards).bj) out.even++; else out.asked++; } } }
      if (next) { out.hands++; E.step = step; E.k = 0; E.bet = E.money = E.t.min; next.click(); } else { const b = yes || $('#drill [data-act="stand"]') || $('#drill [data-act]:not(:disabled)'); if (b) b.click(); } await wait(1);
    } return out; });
  ok("no insurance without chips", r.hands === 260 && r.aces > 5 && !r.asked && r.low >= 0, r); ok("no errors", !p.errs.length, p.errs.slice(0, 3)); if (process.env.SHOW) console.log(r);
});

// what the coach hears, at the door, at the tables, in a hand, at a question and at the end
part("coach", async b => {
  const p = await open(b), say = () => p.evaluate(() => window.Ask.item.text), got = {}, ALL = ["door", "tables", "hand", "over", "question", "answered", "rest", "end"]; let nights = 0; for (let i = 0; i < 4000; i++) {
    const t = await say(), k = await p.evaluate(() => { const E = window.Evening.now, $ = s => document.querySelector(s); if (!E) return $(".ev-rows") ? "end" : "door"; if (!E.t) return "tables"; if ($(".ev-felt")) return E.T.phase === "over" ? "over" : "hand"; if ($("#drill [data-i]:not(:disabled)")) return "question"; if ($("#drill [data-i]")) return "answered"; return "rest"; }); ok("clean words, " + k, !/undefined|NaN|\[object|\*\*|null/.test(t), t); ok("a full sentence, " + k, t.length > 150, t); got[k] = got[k] || t;
    if (k === "hand") ok("cards in it", /Their cards: ([2-9JQKA]|10)/.test(t) && /The dealer shows an? /.test(t), t); if (k === "question") ok("does not give it away", /not answered yet/.test(t), t); if (k === "end" && (ALL.every(x => got[x]) || ++nights > 5)) break; /* a short evening does not show every screen */ await p.evaluate(() => { const b = document.querySelector("#drill [data-next]") || document.querySelector('#drill [data-act="next"]') || document.querySelector('#drill [data-act="stand"], #drill [data-act="no"]') || document.querySelector("#drill [data-i='2']:not(:disabled)") || document.querySelector("#drill .st-btn:not(:disabled)"); if (b) b.click(); }); await p.waitForTimeout(3); }
  ok("all screens seen", ALL.every(k => got[k]), Object.keys(got)); ok("no errors", !p.errs.length, p.errs.slice(0, 3)); if (process.env.SHOW) console.log(Object.entries(got).map(([k, t]) => `  ${k}: ${t}`).join("\n"));
});

(async () => { const s = await require("../serve.js")(path.join(__dirname, "../../site")), b = await chromium.launch(); URL0 = s.url + "index.html"; await Promise.all(Object.keys(parts).filter(k => !only.length || only.includes(k)).map(async k => { const t = Date.now(), was = bad; try { await parts[k](b); } catch (e) { bad++; console.log(`BAD  ${k}`, String(e.stack || e).slice(0, 900)); } console.log(`${bad === was ? "ok  " : "    "} ${k} ${((Date.now() - t) / 1000).toFixed(0)}s`); })); await b.close(); s.close(); console.log(bad ? bad + " problems" : "all good"); process.exit(bad ? 1 : 0); })();
