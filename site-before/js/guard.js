/* Two pages for real life: the session guard, which keeps the limits of a casino visit, and the deck countdown, the classic counting exercise. */
(function () {
"use strict";
const { $, $$, esc, icon, plural, num, pct, cards, card, toast, say, fan, settle } = window.UI, St = window.Store, B = window.BJ, pg = () => window.Page;
const pages = window.PAGES = window.PAGES || [], KEY = "twenty-one-guard", money = n => { const x = Math.round(Math.abs(n) * 100) / 100; return (n < 0 ? "\u2212" : "") + x.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(x) ? 0 : 2 }); }, signed = n => n > 0 ? "+" + money(n) : money(n);
const REST = [0, 30, 45, 60], HOURS = [1, 1.5, 2, 3, 4, 5], ROUNDS = 70, EDGE = .004, SD = 1.15;
const inside = (x, a, b, d) => Number.isFinite(x) ? Math.max(a, Math.min(b, x)) : d;

/* ---------- what a visit costs and how likely the money lasts ---------- */
// the money moves like a random walk with a small pull downwards. This is the chance that it touches zero before the time is up
const Phi = t => .5 * (1 + Math.sign(t) * Math.sqrt(1 - Math.exp(-2 * t * t / Math.PI)));
function outlook(k) { const n = k.hours * ROUNDS, mean = n * k.bet * EDGE, sd = Math.sqrt(n) * SD * k.bet, m = k.start, safe = m > mean + 8 * sd /* no evening is that bad, and the formula cannot take such numbers */; return { bets: Math.floor(m / k.bet), cost: mean, gone: safe ? 0 : Math.min(.99, Phi(-(m - mean) / sd) + Phi(-(m + mean) / sd) * Math.exp(2 * mean * m / (sd * sd))) }; }

let K = null, beat = 0, sound = null;
function load() {
  let r = null; try { r = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} r = r && typeof r === "object" ? r : {}; const u = r.run;
  K = { start: inside(r.start, 1, 1e7, 200), bet: inside(r.bet, .1, 1e6, 10), hours: HOURS.includes(r.hours) ? r.hours : 2, goal: inside(r.goal, 0, 1e7, 0), rest: REST.includes(r.rest) ? r.rest : 45, mute: r.mute === true, run: u && Number.isFinite(u.at) ? { at: u.at, now: inside(u.now, 0, 1e9, 0), added: inside(u.added, 0, 1e9, 0), said: Array.isArray(u.said) ? u.said.filter(x => typeof x === "string").slice(0, 40) : [], end: Number.isFinite(u.end) ? u.end : 0 } : null };
  const age = K.run ? Date.now() - K.run.at : 0; if (age > 20 * 36e5 || age < -36e5) K.run = null; // a visit left open since another day is over
}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(K)); } catch (e) {} };
function chime(kind) {
  if (K.mute) return; try { const A = window.AudioContext || window.webkitAudioContext; sound = sound || new A(); if (sound.state === "suspended") sound.resume(); const t = sound.currentTime + .05;
    (kind === "soon" ? [[880, 0]] : [[660, 0], [880, .28], [1175, .56]]).forEach(([hz, at]) => { const o = sound.createOscillator(), g = sound.createGain(); o.type = "sine"; o.frequency.value = hz; g.gain.setValueAtTime(0, t + at); g.gain.linearRampToValueAtTime(.32, t + at + .02); g.gain.exponentialRampToValueAtTime(.0008, t + at + 1.1); o.connect(g).connect(sound.destination); o.start(t + at); o.stop(t + at + 1.2); }); } catch (e) {}
}
const clockOf = s => { s = Math.max(0, Math.ceil(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return `${h}:${String(m).padStart(2, "0")}`; }, atTime = t => new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const until = () => K.run.at + K.hours * 36e5, left = () => (until() - Date.now()) / 1000, broken = () => K.run.added > 0 || Date.now() > until() + 10 * 6e4;
// why it is time to go, if it is
const stop = () => { const r = K.run; if (r.now <= 0) return ["The money you brought is gone", "That was the price of the evening, and you had set it yourself. Leave now, and the plan has worked."]; if (left() <= 0) return ["Your time is up", `You planned ${plural(K.hours, "hour")}. Finish the round you are in, take your chips to the cashier and go.`]; if (K.goal && r.now - K.start - r.added >= K.goal) return ["You are ahead by the amount you set", "Take it home. Nothing you do next makes this evening better on average."]; return null; };
function tick() {
  if (!K || !K.run) { clearInterval(beat); beat = 0; return; } const r = K.run, l = left(), mins = (Date.now() - r.at) / 6e4, once = (id, text, kind) => { if (r.said.includes(id)) return; r.said.push(id); keep(); chime(kind); say(text); if (pg() && pg().shown === "guard") redraw(); else toast(text); };
  if (l <= 0) once("end", "Session guard: your time is up"); else if (l <= 600) once("ten", "Session guard: ten minutes left", "soon"); else if (K.rest) { const k = Math.floor(mins / K.rest); if (k > 0) once("rest" + k, "Session guard: time for a short break", "soon"); }
  const b = $("#g-time"); if (b) { b.textContent = l > 0 ? clockOf(l) : "0:00"; $("#g-bar").style.width = Math.min(100, 100 - l / (K.hours * 36) ) + "%"; }
}
const start = () => { if (!beat && K && K.run) beat = setInterval(tick, 1000); };
const redraw = () => { const y = scrollY, id = (document.activeElement || {}).id; guard(); scrollTo(0, y); const b = id && document.getElementById(id); if (b) b.focus({ preventScroll: true }); };

/* ---------- the session guard ---------- */
function guard() {
  if (!K) load(); const { view, room, light, back, byId } = pg(), help = byId["pro-head"] ? `<a class="courserow wide" href="#lesson-pro-head"><span class="cr-text"><b>When it stops being fun</b><small>Signs to watch for, and where to find free, confidential help.</small></span><span class="st-btn glass">Read it</span></a>` : ""; light("#8a6a12", "#0e6b45");
  if (!K.run) {
    const o = outlook(K), row = (id, title, list, key, text) => `<div class="pl-q" role="group" aria-labelledby="${id}"><h2 id="${id}">${title}</h2><div class="st-chips wrap pl-row" style="--n:${list.length}">${list.map(v => `<button type="button" id="g-${key}${v * 10}" data-${key}="${v}" aria-pressed="${v === K[key]}">${text(v)}</button>`).join("")}</div></div>`;
    view.innerHTML = room(`<div class="crumbs">${back("play", "Play")}</div><header class="page-head"><h1>Session guard</h1><p>Decide at home, while you are calm. At the table the guard keeps the time and your limits, so you can think about the cards.</p></header>
      <div class="pl-setup"><section class="st-glass st-panel"><div class="fields ck-fields"><label><span>Money for this visit</span><input type="number" id="g-start" min="1" step="any" inputmode="decimal" value="${K.start}"></label><label><span>Bet for each hand</span><input type="number" id="g-bet" min="0" step="any" inputmode="decimal" value="${K.bet}"></label><label><span>Leave when ahead by, if you like</span><input type="number" id="g-goal" min="0" step="any" inputmode="decimal" value="${K.goal || ""}" placeholder="${K.start}"></label></div>
      ${row("g-h", "How many hours at most?", HOURS, "hours", v => v)}${row("g-r", "A short break every", REST, "rest", v => v ? v + " min" : "No breaks")}
      <div class="st-actions"><button type="button" class="st-btn primary" id="g-go">${icon("play")}I am at the table</button><a class="st-btn glass" href="#lesson-casino-budget">Read the lesson</a></div></section>
      <div class="stack"><section class="st-glass st-panel"><h2>What to expect</h2><div class="st-tiles g-tiles"><div><b>${o.bets}</b><small>Bets you bring</small></div><div><b>${money(o.cost < 10 ? o.cost : Math.round(o.cost))}</b><small>Average cost</small></div><div><b>${o.gone < .01 ? "Under 1%" : pct(o.gone)}</b><small>Chance the money runs out early</small></div></div><p class="note">${o.gone > .35 ? "Tight. Bet less or plan a shorter visit." : o.gone > .1 ? "Fine for most evenings. A bad run can still end it early." : "Comfortable. The money will very likely last."} This assumes about ${ROUNDS} rounds an hour, good decisions and a table that pays 3 to 2.</p></section>
      <section class="st-glass st-panel"><h2>Before you go</h2><ul class="goals"><li>Bring only money you can lose without missing it.</li><li>Leave your cards at home or with a friend.</li><li>Tell somebody when you will be back.</li></ul></section></div></div>${help}`, "page-room");
    const put = (k, v) => { K[k] = v; keep(); redraw(); }, read = (id, k, a, d) => { $("#" + id).onchange = e => { const v = parseFloat(e.target.value); K[k] = inside(v, a, 1e7, d); keep(); settle(redraw); }; };
    read("g-start", "start", 1, 200); read("g-bet", "bet", .1, 10); read("g-goal", "goal", 0, 0); $$("[data-hours]", view).forEach(b => b.onclick = () => put("hours", +b.dataset.hours)); $$("[data-rest]", view).forEach(b => b.onclick = () => put("rest", +b.dataset.rest));
    $("#g-go").onclick = () => { K.run = { at: Date.now(), now: K.start, added: 0, said: [], end: 0 }; keep(); chime("soon"); window.UI.stayOn("guard", true); start(); guard(); scrollTo(0, 0); }; return;
  }
  const r = K.run, brought = K.start + r.added, diff = r.now - brought, why = stop(), step = K.bet;
  view.innerHTML = room(`<header class="crumbs table-head">${back("play", "Play")}<h1>Session guard</h1></header>
    <section class="ck ${why ? "rest" : ""}"><span class="st-label">Time left, until ${atTime(until())}</span><b class="ck-time" id="g-time" role="timer"></b><span class="pbar"><i id="g-bar"></i></span>${why ? `<div class="g-stop" role="alert"><b>${why[0]}</b><p>${why[1]}</p><button type="button" class="st-btn primary" id="g-leave">Leave and write it down</button></div>` : ""}</section>
    <div class="pair"><section class="st-glass st-panel"><h2>Money in front of you</h2><div class="g-money"><button type="button" class="st-btn glass" id="g-less" aria-label="${money(step)} less">\u2212${money(step)}</button><label class="field"><span class="sr">Money now</span><input type="number" id="g-now" min="0" step="any" inputmode="decimal" value="${r.now}"></label><button type="button" class="st-btn glass" id="g-more" aria-label="${money(step)} more">+${money(step)}</button></div><p class="g-diff"><b class="${diff < 0 ? "minus" : diff > 0 ? "plus" : ""}">${diff ? signed(diff) : "Even"}</b><small>${plural(Math.max(0, Math.floor(r.now / K.bet)), "bet")} left of ${Math.floor(brought / K.bet)}</small></p><p class="note">Update it at a shuffle or on a break. There is no need to do it after every hand.</p></section>
    <section class="st-glass st-panel"><h2>Your plan</h2><ul class="goals"><li>Leave when <b>${money(K.start)}</b> is gone.</li><li>Leave at <b>${atTime(until())}</b>.</li>${K.goal ? `<li>Leave when you are <b>${money(K.goal)}</b> ahead.</li>` : ""}<li>Bet <b>${money(K.bet)}</b>, also after a loss.</li>${K.rest ? `<li>Stand up every <b>${K.rest} minutes</b>.</li>` : ""}</ul><div class="st-actions"><button type="button" class="st-btn glass small" id="g-end">Leave the table</button><button type="button" class="st-btn glass small" id="g-add">I took out more money</button><button type="button" class="st-icon-btn sm" id="g-mute" aria-pressed="${!K.mute}" aria-label="Sound">${icon(K.mute ? "mute" : "sound")}</button></div></section></div>
    ${r.added ? `<p class="note">You added ${money(r.added)} to your plan. That happens to many people, and it is worth a thought: would you have agreed to it at home? If you feel you have to win it back, stop now.</p>` : ""}${window.UI.stayOn.works ? "" : '<p class="note">This page cannot keep your screen on. The time runs on anyway, and is right again when you look.</p>'}${help}`, "page-room ck-room");
  const now = v => { r.now = inside(v, 0, 1e9, r.now); keep(); redraw(); }; $("#g-less").onclick = () => now(r.now - step); $("#g-more").onclick = () => now(r.now + step); $("#g-now").onchange = e => { r.now = inside(parseFloat(e.target.value), 0, 1e9, r.now); keep(); settle(redraw); };
  $("#g-mute").onclick = () => { K.mute = !K.mute; keep(); if (!K.mute) chime("soon"); redraw(); };
  const a = $("#g-add"); a.onclick = () => { if (!a.dataset.sure) { a.dataset.sure = 1; a.textContent = `Add ${money(K.start)} to the plan?`; return; } r.added += K.start; r.now += K.start; keep(); redraw(); };
  const leave = () => window.Plan.sheet(null, { d: St.dayKey(new Date(r.at)), title: "", buy: brought, out: r.now, hours: Math.round((Date.now() - r.at) / 36e4) / 10, bet: K.bet, stop: K.start, kept: broken() ? 2 : 1, note: "", saved() { K.run = null; keep(); window.UI.stayOn("guard", false); location.hash = "visits"; } });
  $("#g-end").onclick = leave; const l = $("#g-leave"); if (l) l.onclick = leave; tick(); start();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && K && K.run) tick(); });

/* ---------- counting down a deck ---------- */
let D = null; const HIDE = 3, sg = n => n > 0 ? "+" + n : n < 0 ? "\u2212" + -n : "0";
const secs = t => t < 60 ? `${num(Math.round(t * 10) / 10)} seconds` : `${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, "0")} minutes`;
function countdown() {
  const { view, room, light, back } = pg(), c = St.s.count; light("#0f766e", "#1f3a5f"); if (D) clearInterval(D.timer); D = { per: D ? D.per : 1, step: 0, deck: [], t0: 0, timer: 0 };
  view.innerHTML = room(`<div class="crumbs">${back("play", "Play")}</div><header class="page-head slim"><h1>Count down a deck</h1><p>Three cards of a full deck stay hidden. Count the other 49 as fast as you can. Your count tells you what the hidden ones are.</p></header><section class="st-glass st-panel cdown" id="cd"></section>`, "page-room narrow");
  const el = $("#cd"), wait = () => {
    el.innerHTML = `<div class="cd-top">${fan(["5h", "8c", "Kd"])}<div class="st-tiles"><div><b>${c.decks}</b><small>${c.decks === 1 ? "Deck" : "Decks"} counted</small></div><div><b>${c.decks ? Math.round(c.right / c.decks * 100) + "%" : "\u2013"}</b><small>Counted right</small></div><div><b>${c.fast ? c.fast + " s" : "\u2013"}</b><small>Fastest right one</small></div></div></div>
      <div class="st-chips wrap" role="group" aria-label="Cards at a time">${[[1, "One card at a time"], [2, "Two at a time"], [3, "Three at a time"]].map(([v, t]) => `<button type="button" data-per="${v}" aria-pressed="${v === D.per}">${t}</button>`).join("")}</div><p class="note">2 to 6 count +1, 7 to 9 count 0, tens, faces and aces count \u22121. Tap the cards or press space for the next ones. Being right comes first. Around 30 seconds is a good goal for later.</p>
      <div class="st-actions"><button type="button" class="st-btn primary" id="cd-go">${icon("play")}Start</button><a class="st-btn glass" href="#lesson-count-pairs">Read the lesson</a></div>`;
    $$("[data-per]", el).forEach(b => b.onclick = () => { D.per = +b.dataset.per; wait(); $(`[data-per="${D.per}"]`, el).focus(); }); $("#cd-go").onclick = go;
  }, go = () => { D.deck = B.newShoe(1); D.step = 0; D.t0 = performance.now(); next(); D.timer = setInterval(() => { const t = $("#cd-t"); if (!t) return clearInterval(D.timer); t.textContent = Math.floor((performance.now() - D.t0) / 1000) + " s"; }, 250); },
  next = () => {
    const n = 52 - HIDE; if (D.step >= n) return ask(); const from = D.step; D.step = Math.min(n, D.step + D.per); const show = D.deck.slice(from, D.step);
    el.innerHTML = `<button type="button" class="cd-felt" id="cd-next" aria-label="${show.map(B.cardName).join(", ")}. Next"><span class="hand">${cards(show, { size: "lg" })}</span></button><div class="cd-bar"><span class="pbar"><i style="width:${D.step / n * 100}%"></i></span><small>${D.step} of ${n}</small><b id="cd-t">${Math.floor((performance.now() - D.t0) / 1000)} s</b></div>`; const b = $("#cd-next"); b.onclick = next; b.focus({ preventScroll: true });
  }, ask = () => {
    clearInterval(D.timer); D.time = (performance.now() - D.t0) / 1000; el.innerHTML = `<p class="q">Your count after 49 cards?</p><div class="cd-opts" role="group" aria-label="Your count">${[-3, -2, -1, 0, 1, 2, 3].map(v => `<button type="button" class="st-btn glass" data-v="${v}">${sg(v)}</button>`).join("")}</div>`;
    $$("[data-v]", el).forEach(b => b.onclick = () => { const rc = B.running(D.deck.slice(0, 52 - HIDE)), ok = +b.dataset.v === rc, best = c.fast; St.counted(ok, D.time); done(ok, rc, ok && best && Math.round(D.time) < best); }); $('[data-v="0"]', el).focus();
  }, done = (ok, rc, record) => {
    const rest = D.deck.slice(52 - HIDE); el.innerHTML = `<div class="cd-end"><span class="st-pill ${ok ? "good" : "miss"}">${ok ? record ? "Your fastest" : "Right" : "Not this time"}</span><b>${ok ? secs(D.time) : `The count was ${sg(rc)}`}</b><div class="hand">${cards(rest, { fresh: true })}</div><p class="note">These three were hidden. Together they count ${sg(-rc)}, because a whole deck always ends at 0.${ok ? D.time > 60 ? " Next, try to see two cards as one number." : D.time > 32 ? " Good. Now a little faster." : " That is fast enough for a real table." : ` It took ${secs(D.time)}. Go slower and get it right first; speed comes by itself.`}</p><div class="st-actions"><button type="button" class="st-btn primary" id="cd-again">Again</button><button type="button" class="st-btn glass" id="cd-set">Change the setup</button></div></div>`;
    say(ok ? "Right" : `The count was ${rc}`); $("#cd-again").onclick = go; $("#cd-set").onclick = wait; $("#cd-again").focus();
  }; wait();
}

pages.push({ re: /^guard$/, tab: "play", run: guard }, { re: /^countdown$/, tab: "play", run: countdown });
load(); start(); if (K.run) window.UI.stayOn("guard", true);
// a link to the countdown, for the drills and the Play page
const deckCard = () => { const c = St.s.count; return `<a class="courserow wide" href="#countdown"><span class="cr-text"><b>Count down a deck</b><small>${c.fast ? `Your fastest right one took ${c.fast} seconds. Beat it.` : "49 cards against the clock. Three stay hidden and check your count."}</small></span><span class="st-btn glass">Go</span></a>`; };
window.Guard = { card: deckCard, outlook, get run() { return K && K.run; } };
})();
