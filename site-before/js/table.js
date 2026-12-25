/* The blackjack table on the page: solo, full, casino floor, counting, tournament, the weekly challenge and the table test, with a coach,
   a report after the session and every round to look at again. The rules are in round.js, the players in players.js, the advice in coach.js. */
(function () {
"use strict";
const B = window.BJ, R = window.Round, C = window.Coach, Pl = window.Players, Bd = window.Board, St = window.Store, Wd = window.Widgets, { $, $$, esc, plural, icon, say, toast, gradePill, capital, num, pct } = window.UI;
const KEY = "twenty-one-table", read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const SCHOOL = { decks: 6, s17: true, das: true, ls: true, bj: 1.5 };
const GAMES = {
  solo: { title: "Just you and the dealer", sub: "The best place to learn", text: "Every move graded, with the reason. Take all the time you want.", color: "#0e6b45", color2: "#a71930", art: ["Ah", "Kh"], others: 0, rules: SCHOOL },
  full: { title: "Full table", sub: "Four players, four ways to play", text: "One plays by the chart, one never busts, one follows hunches, one copies the dealer.", color: "#1f4fbf", color2: "#0e6b45", art: ["8s", "8d"], others: 4, rules: SCHOOL },
  floor: { title: "Casino floor", sub: "The rules most tables have", text: "The dealer hits soft 17 and there is no surrender. A little harder, and closer to a real visit.", color: "#7a1f5c", color2: "#1f3a8a", art: ["As", "6d"], others: 2, rules: { ...SCHOOL, s17: false, ls: false } },
  casino: { title: "Your casino", sub: "The rules of the place you go to", text: "Two other players, and a dealer who plays by the rules that you have set.", color: "#b45309", color2: "#7a1f5c", art: ["Kh", "5s"], others: 2, rules: SCHOOL },
  count: { title: "Counting table", sub: "Keep the count, size your bets", text: "Bet with the true count. The coach asks for the count and knows the plays that change with it.", color: "#0f766e", color2: "#1f3a5f", art: ["5c", "Kd"], others: 1, rules: SCHOOL, count: true },
  tour: { title: "Tournament", sub: "Five players, twenty rounds", text: "1,000 chips each, bets from 25 to 500. Whoever has the most after the last round wins.", color: "#8a6a12", color2: "#a71930", art: ["Ac", "Jc"], others: 4, rules: SCHOOL, tour: 20 },
  test: { title: "Table test", sub: "Thirty hands without a coach", text: "Every kind of decision comes up. With 90% right you pass and get a certificate.", color: "#1f3a8a", color2: "#8a6a12", art: ["Tc", "6d"], others: 0, rules: { ...SCHOOL, ls: false }, test: 30 },
  week: { title: "Weekly challenge", sub: "Fifteen hands, the same for everyone", text: "You and your friends get the same cards. The best decisions win, not the best luck.", color: "#a71930", color2: "#1f4fbf", art: ["Td", "9d"], others: 0, rules: SCHOOL, week: 15 }
};
GAMES.live = { title: "Table with friends", sub: "Everyone on their own screen, live", color: "#0f766e", color2: "#1f3a5f", art: ["Jh", "Ah"] };
const START = 1000, UNIT = 10, signed = Bd.signed, chipsOf = Bd.chipsOf, sgn = n => (n > 0 ? "+" : n < 0 ? "\u2212" : "") + Math.abs(n);
let set = { coach: "each", fast: false, bet: UNIT, ...(read(KEY + "-set") || {}) }, X = null, root = null, timer = 0, hint = null, drawn = null, byKey = false, stage = "";
const save = () => keep(KEY, X), me = () => X.T.seats.findIndex(s => s.you), game = () => GAMES[X.kind], counting = () => !!game().count;
// in the challenge and in the test the coach says nothing until the last hand: this is how many hands they have
const still = k => GAMES[k].week || GAMES[k].test || 0, silent = () => still(X.kind);

/* ---------- two hands at once ---------- */
// a second seat of yours, left of the first. Both live on the same chips, and the second one keeps the same number of them
const TWO = ["solo", "floor", "casino"], mine = () => X.T.seats.filter(s => s.you), second = () => X.T.seats.findIndex((s, i) => s.you && i > me()), wants = () => !!set.two && TWO.includes(X.kind);
function seatTwo() { const T = X.T, i = me(), k = second(); if (wants() === k > 0) return; if (k > 0) T.seats.splice(k, 1); else T.seats.splice(i + 1, 0, { ...T.seats[i], name: "Your 2nd hand", hands: [], bet: 0, net: 0, ins: 0 }); X.bets = []; }
// what the other hand has at stake cannot be used a second time
function purse(f) { const T = X.T, s = T.turn && T.seats[T.turn.s], held = s && s.you ? mine().reduce((a, x) => a + (x === s ? 0 : R.spent(x)), 0) : 0; if (!held) return f(); s.chips -= held; try { return f(); } finally { s.chips += held; } }
function refill() { const T = X.T, M = mine(); if (game().tour || M[0].chips >= T.min * M.length) return; M.forEach(s => { s.chips = START; }); toast("The school gives you 1,000 new chips"); }
function setTwo(on) { set.two = on; keep(KEY + "-set", set); if (X.stage === "bet") { seatTwo(); refill(); save(); } else if (X.stage === "play") toast(`${on ? "Two hands" : "One hand"} from the next round on`); }
const SQ2 = 2.745; // two hands against one dealer swing together: the square of the swing is this many times that of one hand (150,000 rounds by the chart)

/* ---------- the week of the challenge ---------- */
function weekOf(d) { d = d || new Date(); const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7)); const y = t.getUTCFullYear(), n = Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7); return { key: `${y}-${String(n).padStart(2, "0")}`, n, seed: R.blend(y, n, 2121) }; }
const weekSeed = key => { const [y, n] = key.split("-").map(Number); return R.blend(y, n, 2121); };

/* ---------- a session ---------- */
// luck or skill for the rounds of a session, in units: how many rounds, their result, what perfect play would have brought, what mistakes cost, the bets and their squares
const noSkill = () => ({ n: 0, net: 0, odds: 0, cost: 0, bet: 0, sq: 0 });
function begin(kind) {
  const g = GAMES[kind], foes = Pl.lineup(g.others), seats = foes.map(f => ({ ...f, chips: START })), k = Math.floor(seats.length / 2); seats.splice(k, 0, { name: "You", you: true, chips: START }); const rules = kind === "casino" ? { ...window.Casino.rules() } : { ...g.rules, ...((read(KEY + "-rules") || {})[kind] || {}) };
  X = { v: 1, kind, at: Date.now(), hands: [], g: [], net: 0, n: 0, p: 0, rounds: 0, tops: {}, sk: noSkill(), asks: 0, hits: 0, T: R.create({ rules, seats, pen: still(kind) ? 1 : .75, min: g.tour ? 25 : UNIT, max: g.tour ? 500 : 0, seed: undefined }), bets: [], ask: 5 + Math.floor(Math.random() * 4) };
  if (kind === "week") X.week = weekOf().key; if (g.test) X.plan = window.Test.hands(); X.stage = "bet"; seatTwo(); if (g.tour) tourBets(); save();
}
// in a tournament one seat after the other says its bet, and the first seat moves on by one every round
const order = () => { const T = X.T, n = T.seats.length, f = T.round % n; return Array.from({ length: n }, (_, i) => (f + i) % n); };
function tourBets() { const T = X.T, o = order(), at = o.indexOf(me()); X.bets = T.seats.map(() => 0); o.slice(0, at).forEach(i => { X.bets[i] = Pl.tourneyBet(T, i, T.round + 1, game().tour, o); }); }
// the true count for the odds of a round, to half a point. After the cut card the next round starts a new shoe
const fine = T => R.cutOut(T) ? 0 : Math.max(-8, Math.min(8, Math.round(R.rc(T) / Math.max(.5, R.decksLeft(T)) * 2) / 2));
function place(bet) {
  const T = X.T, g = game(), i = me(); X.g = []; hint = null; X.fin = false; const tc = counting() ? R.tc(T) : null; X.ev = g.tour ? 0 : B.edge(T.rules, counting() ? fine(T) : undefined) * bet / T.min;
  if (counting()) { const m = C.gradeBet(bet, T.min, R.cutOut(T) ? 0 : tc); X.g.push({ bet: true, a: bet, g: m.grade, t: "bet", why: m.why, b: m.best, c: tc }); }
  if (g.tour) { X.bets[i] = bet; const o = order(); o.slice(o.indexOf(i) + 1).forEach(k => { X.bets[k] = Pl.tourneyBet(T, k, T.round + 1, g.tour, o); }); } else X.bets = T.seats.map((s, k) => s.you ? bet : Pl.bet(T, k, T.min));
  if (!g.tour) T.seats.forEach(s => { if (s.chips < T.min * 8 && !s.you) s.chips = START; });
  set.bet = bet; keep(KEY + "-set", set); if (X.kind === "week") { T.r = R.blend(weekSeed(X.week), T.round + 1); R.reshuffle(T); }
  // the hands of the test lie ready: they are taken out of a fresh shoe and put on top. Without a hole card the dealer's other card comes last, as it should
  let top; if (g.test) { R.reshuffle(T); top = X.plan[T.round].slice(0, T.rules.peek ? 4 : 3); top.forEach(c => T.shoe.splice(T.shoe.indexOf(c), 1)); }
  R.deal(T, X.bets, top); X.stage = "play"; save(); drawAll(); tick();
}
const myTurn = () => X.T.phase === "play" && !!X.T.turn && !!X.T.seats[X.T.turn.s].you;
function tick() {
  clearTimeout(timer); if (!X || !root || !root.isConnected) return; const T = X.T;
  if (T.phase === "over") return ended(); if (T.phase === "ins" || myTurn()) return ask(); const slow = set.fast ? .4 : 1;
  timer = setTimeout(() => {
    if (!root || !root.isConnected) return;
    if (T.phase === "dealer") R.dealerStep(T); else R.act(T, Pl.decide(T));
    drawTable(); drawDock(); tick();
  }, (T.phase === "dealer" ? 760 : 620) * slow);
}
function ask() {
  const T = X.T; save(); drawAll(); const M = mine(), up = B.UPNAME[R.up(T)];
  if (T.phase === "ins") return say(`The dealer shows an ace. ${M[0].hands.length ? `You have ${M.map(s => B.describe(s.hands[0].cards)).join(" and ")}. ` : ""}Do you want insurance?`);
  const h = R.hand(T), s = T.seats[T.turn.s]; say(`Your move${M.length > 1 ? `, ${s === M[0] ? "first" : "second"} bet` : ""}${s.hands.length > 1 ? `, hand ${T.turn.h + 1} of ${s.hands.length}` : ""}. You have ${B.describe(h.cards, h.split)}. The dealer shows ${up}.`);
}
const tcNow = () => counting() ? R.tc(X.T) : undefined;
function insure(yes) {
  const T = X.T, M = mine(), all = M.reduce((a, s) => a + s.bet, 0), m = C.gradeInsurance(yes, counting() ? R.tc(T) : null, T.rules, M.every(s => s.hands.length && B.score(s.hands[0].cards).bj)); X.g.push({ ins: true, a: yes ? "insure" : "no", g: m.grade, t: "ins", why: m.why, b: m.best, h: hint ? 1 : 0, x: m.grade === "best" ? 0 : m.cost * all / T.min }); hint = null;
  R.insure(T, T.seats.map((x, k) => x.you ? yes ? x.bet / 2 : 0 : game().tour ? 0 : Pl.insurance(T, k))); save(); drawAll(); tellMove(X.g[X.g.length - 1]); tick();
}
function play(a) {
  const T = X.T; if (!myTurn()) return; const L = purse(() => R.legal(T)); if (!L[a]) return; const h = R.hand(T), tc = tcNow(), late = game().tour && T.round > game().tour - 2;
  const m = C.grade(h.cards.slice(), R.up(T), T.rules, L, a, tc), sq = hint || late || m.dev ? null : B.square(h.cards, R.up(T), T.rules, L); if (sq && m.grade !== "ok") St.square(sq, m.grade === "best");
  X.g.push({ a, g: m.grade, t: m.topic, why: m.why, b: m.best, h: hint ? 1 : 0, c: tc, late: late ? 1 : 0, k: h.cards.slice(), x: m.cost * h.bet / T.min, ...(T.turn.s === me() ? {} : { two: 1 }) }); hint = null; // x: what the choice costs on average, in units. two: made with the second hand
  purse(() => R.act(T, a)); save(); drawAll(); tellMove(X.g[X.g.length - 1]); tick();
}
const tellMove = m => { if (set.coach === "each" && !silent()) say(`${{ best: "Best play", ok: "Close", mistake: "Mistake" }[m.g]}. ${m.why}`); };
// decisions of a round that count: not those after a hint, nor the last rounds of a tournament, where the chart is not the whole answer
const counted = g => g.filter(m => !m.h && !m.late);
const pts = L => L.reduce((a, m) => a + (m.g === "best" ? 1 : m.g === "ok" ? .5 : 0), 0);
// decisions by topic for the whole session: the list of rounds keeps only the last 120
const byTopic = m => { const t = X.tops[m.t] = X.tops[m.t] || { n: 0, p: 0 }; t.n++; t.p += pts([m]); };
// what a finished round adds to the progress: the result, the decisions, what luck and skill had to do with it, and cards for the deck
function measure(M, net, L) {
  const T = X.T, one = M[0].bet / T.min, bet = one * M.length, odds = (X.ev || 0) * M.length, sq = one * one * (M.length > 1 ? SQ2 : 1), cost = X.g.reduce((a, m) => a + (m.x || 0), 0), k = X.sk, won = h => h.res === "win";
  if (game().tour || game().test) St.table({ net: 0, moves: L }); else { k.n++; k.net += net; k.odds += odds; k.cost += cost; k.bet += bet; k.sq += sq; St.table({ net, moves: L, bet, sq, odds, cost, week: weekOf().key }); }
  if (window.Deck) window.Deck.give(...new Set([...M.flatMap(s => [s.hands.length === 1 && B.score(s.hands[0].cards).bj && !game().test && "2h", s.hands.some(h => h.dbl && won(h)) && "4h", s.hands.length > 1 && s.hands.every(won) && "5h"]), X.rounds >= 30 && score(X) >= 90 && "9h"].filter(Boolean)));
}
// your result of the round, and the round in one sentence, for one hand or for two
const won = () => Math.round(mine().reduce((a, s) => a + s.net, 0) * 100) / 100, ending = () => { const L = X.hands.filter(h => h.no === X.T.round); return L.length ? Bd.told({ ...L[0].r, hands: L.flatMap(h => h.r.hands) }) : "You sat this one out."; };
function ended() {
  const T = X.T, M = mine(), s = M[0], all = won(); if (!X.fin) {
    X.fin = true; X.stage = "over"; const L = counted(X.g), net = all / T.min; X.net = Math.round((X.net + net) * 100) / 100;
    if (M.length > 1) { const left = Math.round((s.chips + M[1].net) * 100) / 100; M.forEach(x => { x.chips = left; }); } // each seat has paid or got its own part, and the chips are shared
    if (s.hands.length) { X.rounds++; for (let b = M.length - 1; b >= 0; b--) X.hands.unshift({ no: T.round, ...(b ? { b } : {}), r: R.record(T, T.seats.indexOf(M[b])), g: M.length > 1 ? X.g.filter(m => m.ins || m.bet || (m.two || 0) === b) : X.g, net: M[b].net, bet: M[b].bet, at: Date.now() }); X.hands.length = Math.min(X.hands.length, 120); }
    L.forEach(byTopic); X.n += L.length; X.p += pts(L); if (s.hands.length) measure(M, net, L);
    if (game().tour) { if (T.round >= game().tour || !s.chips || T.seats.filter(x => x.chips > 0).length < 2) finishTour(); } if (silent() && T.round >= silent()) game().test ? finishTest() : finishWeek();
    // now and then the counting table asks for the running count
    if (counting() && !X.done && --X.ask <= 0) { X.ask = 5 + Math.floor(Math.random() * 4); X.quiz = true; } save();
    if (X.hands[0]) say(`${ending()} ${all ? signed(all) : ""}`);
  }
  drawAll();
}
function finishTour() { const T = X.T, i = me(), my = T.seats[i].chips; X.done = true; X.place = 1 + T.seats.filter((s, k) => k !== i && s.chips > my).length; St.tourney(X.place, X.place <= 2); }
function finishWeek() { X.done = true; X.first = St.weekly(X.week, score(X), X.net, X.hands.slice(0, game().week).reverse().map(h => [Math.round(h.net / X.T.min * 2) / 2, h.g.length ? Math.round(pts(h.g) / h.g.length * 100) : -1])); if (window.Klass && X.first) window.Klass.weekly(X); }
function finishTest() { X.done = true; X.first = St.tested(score(X), window.Test.PASS); }
const score = x => x.n ? Math.round(x.p / x.n * 100) : 0;
function next() {
  if (X.done) return report(); const T = X.T; if (scrollY > 60) window.scrollTo(0, 0); X.stage = "bet"; T.phase = "bet"; T.seats.forEach(s => { s.hands = []; s.bet = 0; s.net = 0; s.ins = 0; }); T.dealer = { cards: [], hole: false }; T.turn = null; seatTwo(); refill();
  if (game().test) { say(`Hand ${T.round + 1} of ${game().test}.`); return place(UNIT); }
  if (R.cutOut(T) && X.kind !== "week") { R.reshuffle(T); X.shuffled = true; if (counting()) toast("New shoe. The count starts again at 0"); } else X.shuffled = false; if (game().tour) tourBets(); save(); drawAll();
  if (X.kind === "week") say(`Hand ${T.round + 1} of ${game().week}.`);
}

/* ---------- drawing ---------- */
const drawAll = () => { drawTable(); drawDock(); drawSide(); };
function head() { const T = X.T, g = game(), r = T.round + (X.stage === "bet" ? 1 : 0); if (silent()) return `Hand ${Math.min(r, silent())} of ${silent()}`; if (g.tour) { const L = T.seats.map(s => s.chips).sort((a, b) => b - a), p = 1 + L.filter(c => c > T.seats[me()].chips).length; return `Round ${Math.min(r, g.tour)} of ${g.tour} \u00b7 place ${p}`; } return `Round ${r}${X.hands.length ? ` \u00b7 <b class="${X.net < 0 ? "minus" : "plus"}">${sgn(Math.round(X.net * 10) / 10)}</b> bets` : ""}`; }
function drawTable() {
  const el = $("#tb-table", root); if (!el) return; const T = X.T; if (X.stage === "bet") T.seats.forEach((s, i) => { s.bet = X.bets[i] && game().tour && i !== me() ? X.bets[i] : 0; });
  // cards that were not there at the last drawing deal in. The same picture is not drawn twice, so a card that is still on its way arrives
  window.Sound.table("table", T, [me(), second()]);
  const now = Bd.places(T), old = drawn && drawn.el === el ? drawn.at : now, html = Bd.html(T, { me: me(), also: second(), fresh: new Set(now.filter(p => !old.includes(p))), tap: true }), plain = html.replaceAll(" deal\"", "\""); $("#tb-head", root).innerHTML = head();
  if (drawn && drawn.el === el && drawn.plain === plain) return; drawn = { el, plain, at: now }; el.innerHTML = html; $$("[data-seat]", el).forEach(b => b.onclick = () => about(b, +b.dataset.seat));
}
function about(at, i) { const s = X.T.seats[i], y = Pl.STYLES[s.style]; window.UI.meaning(at, s.you ? { term: "You", def: `${chipsOf(s.chips)} chips. ${silent() ? "Your score comes after the last hand." : X.n ? `${score(X)}% of your decisions matched the coach in this session.` : "Your first decision is still to come."}` } : { term: `${s.name}: ${y ? y.name.toLowerCase() : "player"}`, def: y ? y.tip : "" }); }
const countBox = () => { const T = X.T; return `<div class="cbox"><div><small>Running count</small><b>${sgn(R.rc(T)) || "0"}</b></div><div><small>Decks left</small><b>${num(B.halfDecks(T.shoe.length))}</b></div><div><small>True count</small><b>${sgn(R.tc(T)) || "0"}</b></div></div>`; };
function drawDock() {
  const el = $("#tb-dock", root); if (!el) return; const T = X.T, M = mine(), s = M[0], held = el.contains(document.activeElement), last = X.g.filter(m => !m.bet).slice(-1)[0], week = !!silent(), quiet = week || set.coach !== "each";
  const verdict = m => m && !quiet ? `<div class="verdict">${gradePill(m.g)}<p>${esc(m.why)}</p></div>` : "";
  if (X.stage === "bet") return betDock(el, held);
  if (T.phase === "ins") {
    const bj = M.every(x => x.hands.length && B.score(x.hands[0].cards).bj), all = s.bet * M.length; el.innerHTML = `${hint ? `<div class="verdict hinted"><span class="st-pill gold">Coach: ${hint.best === "insure" ? "take it" : "no"}</span><p>${esc(hint.why)}</p></div>` : ""}<p class="ask-line"><b>The dealer shows an ace. Insurance?</b> <span>${bj ? `You have blackjack. Insurance now is the same as "even money".` : `It costs ${chipsOf(all / 2)}${M.length > 1 ? ` for both hands` : ""} and pays 2 to 1 if the hole card is a ten.`}</span></p><div class="action-bar"><button type="button" class="st-btn ${hint && hint.best === "insure" ? "primary" : "glass"}" data-ins="1" ${s.chips < all * 1.5 && !bj ? "disabled" : ""}>${bj ? "Even money" : "Take insurance"}</button><button type="button" class="st-btn ${hint && hint.best !== "insure" ? "primary" : "glass"}" data-ins="0">No insurance</button>${week ? "" : '<button type="button" class="st-btn glass small ask" data-go="hint">Hint</button>'}</div>`;
    $$("[data-ins]", el).forEach(b => b.onclick = e => { byKey = !e.detail; insure(b.dataset.ins === "1"); }); const h = $('[data-go="hint"]', el); if (h) h.onclick = toggleHint; if (held && byKey) $('[data-ins="0"]', el).focus({ preventScroll: true }); return;
  }
  if (myTurn()) {
    const L = purse(() => R.legal(T)), h = R.hand(T), A = [["hit", "Hit"], ["stand", "Stand"], ["double", "Double"], ["split", "Split"], ["surrender", "Surrender"]].filter(a => L[a[0]] || ["hit", "stand"].includes(a[0])), told = green(); el.innerHTML = `${hint ? `<div class="verdict hinted"><span class="st-pill gold">Coach: ${B.ACTNAME[hint.act].toLowerCase()}</span><p>${esc(hint.why)}</p></div>` : verdict(last)}<div class="action-bar ${A.length > 3 ? "two" : ""} ${told ? "told" : ""}">${A.map(([a, t]) => `<button type="button" class="st-btn ${hint && hint.act === a ? "primary" : "glass"}" data-act="${a}" ${L[a] ? "" : "disabled"}>${t}${told ? ` <small>${DOES[a](chipsOf(h.bet))}</small>` : a === "double" || a === "split" ? ` <small>+${chipsOf(h.bet)}</small>` : ""}</button>`).join("")}${week ? "" : `<button type="button" class="st-btn glass small ask" data-go="hint" aria-pressed="${!!hint}">Hint</button>`}</div>`;
    $$("[data-act]", el).forEach(b => b.onclick = e => { byKey = !e.detail; play(b.dataset.act); }); const hb = $('[data-go="hint"]', el); if (hb) hb.onclick = toggleHint; if (held && byKey) $("[data-act]", el).focus({ preventScroll: true }); return;
  }
  if (T.phase === "over") {
    const net = won(), L = X.g.filter(m => !m.bet), show = L.slice().sort((a, b) => (b.x || 0) - (a.x || 0))[0], best = L.filter(m => m.g === "best").length, note = week || !L.length ? "" : best === L.length ? "The coach would have played it the same way." : `The coach agrees with ${best} of ${plural(L.length, "decision")}.`;
    if (X.quiz) return quizDock(el);
    el.innerHTML = `<div class="dock-end"><span class="st-outline net" aria-hidden="true">${net ? signed(net) : "0"}</span><div class="de-text"><b>${esc(ending())}</b><small>${note}</small></div><div class="st-actions">${L.length && !week ? `<a class="st-btn glass" href="#hand-s${T.round}${show.two ? "b" : ""}">Review</a>` : ""}<button type="button" class="st-btn primary" data-go="next">${X.done ? "See the result" : game().test ? "Next hand" : "Next round"}</button></div></div>${set.coach === "each" && !week ? verdict(L.filter(m => m.g !== "best")[0] || last) : set.coach === "end" && !week ? L.map(verdictAll).join("") : ""}`;
    const b = $('[data-go="next"]', el); b.onclick = e => { byKey = !e.detail; next(); }; if (held || byKey) b.focus({ preventScroll: true }); return;
  }
  el.innerHTML = `<p class="waiting">${T.phase === "dealer" ? "The dealer plays" : T.turn ? `${esc(T.seats[T.turn.s].name)} is playing` : "Dealing"}</p>${verdict(last)}`;
}
const verdictAll = m => `<div class="verdict">${gradePill(m.g)}<p>${esc(m.why)}</p></div>`;
function betDock(el, held) {
  const T = X.T, M = mine(), s = M[0], g = game(), min = Math.min(T.min, s.chips), max = Math.min(Math.floor(s.chips / M.length), T.max || s.chips), list = (g.count ? C.RAMP.slice(1).map(k => k * T.min) : g.tour ? [25, 50, 100, 250, 500] : [10, 20, 50, 100, 200]).filter(v => v <= max), others = g.tour ? order().slice(0, order().indexOf(me())) : []; let bet = Math.max(min, Math.min(max, g.tour || g.count ? T.min : set.bet));
  if (silent()) { const own = g.test && window.Casino.own(), mineNow = own && window.Casino.same(own, T.rules); el.innerHTML = `<p class="ask-line">${g.test ? `<b>Thirty hands, no coach, no hints.</b> <span>You pass with ${window.Test.PASS}% right decisions.${own ? ` ${mineNow ? `With the rules of ${esc(window.Casino.name())}.` : "With the rules of the school."}` : ""}</span>${own ? ` <button type="button" class="linkish" data-rules>${mineNow ? "Use the school's rules" : `Use the rules of ${esc(window.Casino.name())}`}</button>` : ""}` : `<b>Every hand is 10 chips.</b> <span>Only your decisions count.</span>`}</p><div class="st-actions"><button type="button" class="st-btn primary" data-go="deal">Deal hand ${T.round + 1}</button></div>`; const b = $('[data-go="deal"]', el), w = $("[data-rules]", el); if (w) w.onclick = () => { T.rules = B.rules(mineNow ? g.rules : own); save(); drawAll(); $("[data-rules]", root).focus({ preventScroll: true }); }; b.onclick = e => { byKey = !e.detail; place(10); }; if (held || byKey) b.focus({ preventScroll: true }); return; }
  const last = X.hands[0] && X.g.find(m => m.bet), line = X.shuffled || !T.round ? "A fresh shoe." : `${plural(B.halfDecks(T.shoe.length), "deck")} left.`, tour = g.tour ? tourLine() : "";
  el.innerHTML = `${g.count && set.coach === "each" && last ? `<div class="verdict">${gradePill(last.g)}<p>Last bet: ${esc(last.why)}</p></div>` : ""}<div class="betdock"><p class="ask-line"><b>${g.count ? "Your bet for this count" : M.length > 1 ? "Your bet on each hand" : "Your bet"}</b> <span>${g.tour ? `${others.length ? `${plural(others.length, "player")} bet before you. ` : "You bet first. "}${tour}` : g.count ? `${line} Bets from ${T.min} up to ${T.min * 8}.` : `${line} You have ${chipsOf(s.chips)}.`}</span>${TWO.includes(X.kind) && (M.length > 1 || St.s.table.hands >= 10) ? ` <button type="button" class="linkish" data-two>${M.length > 1 ? "Play one hand" : "Play two hands"}</button>` : ""}</p>
    <div class="betrow"><button type="button" class="st-icon-btn sm" data-step="-1" aria-label="Bet less">\u2212</button><output class="eq" aria-live="polite">${chipsOf(bet)}</output><button type="button" class="st-icon-btn sm" data-step="1" aria-label="Bet more">+</button><div class="st-chips" role="group" aria-label="Bet">${list.map(v => `<button type="button" data-bet="${v}" aria-pressed="${v === bet}">${chipsOf(v)}</button>`).join("")}</div><button type="button" class="st-btn primary" data-go="deal">Deal</button></div></div>`;
  const show = v => { bet = Math.max(min, Math.min(max, v)); $("output", el).textContent = chipsOf(bet); $$("[data-bet]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.bet === bet))); }; $$("[data-bet]", el).forEach(b => b.onclick = () => show(+b.dataset.bet)); $$("[data-step]", el).forEach(b => b.onclick = () => show(bet + +b.dataset.step * T.min));
  const t = $("[data-two]", el); if (t) t.onclick = () => { setTwo(M.length < 2); drawAll(); ($("[data-two]", root) || $('[data-go="deal"]', root)).focus({ preventScroll: true }); };
  const d = $('[data-go="deal"]', el); d.onclick = e => { byKey = !e.detail; place(bet); }; if (held || byKey) d.focus({ preventScroll: true });
}
function tourLine() { const T = X.T, g = game(), my = T.seats[me()].chips, top = Math.max(...T.seats.filter(s => !s.you).map(s => s.chips)), left = g.tour - T.round; return left > 5 ? `You have ${chipsOf(my)}. Bet small and wait: the last five rounds decide.` : my >= top ? `${left === 1 ? "Last round." : `${left} rounds left.`} You lead by ${chipsOf(my - top)}. Bet about what the others bet.` : `${left === 1 ? "Last round." : `${left} rounds left.`} You are ${chipsOf(top - my)} behind the leader. You need a bet that passes them when you win.`; }
function quizDock(el) {
  const T = X.T, rc = R.rc(T); let v = 0; el.innerHTML = `<div class="betdock"><p class="ask-line"><b>What is the running count?</b> <span>Everything you have seen since the last shuffle.</span></p><div class="betrow"><button type="button" class="st-icon-btn sm" data-d="-1" aria-label="One less">\u2212</button><output class="eq" aria-live="polite">0</output><button type="button" class="st-icon-btn sm" data-d="1" aria-label="One more">+</button><button type="button" class="st-btn primary" data-go="c">Check</button></div></div>`;
  const o = $("output", el); $$("[data-d]", el).forEach(b => b.onclick = () => { v += +b.dataset.d; o.textContent = sgn(v) || "0"; });
  $('[data-go="c"]', el).onclick = e => { byKey = !e.detail; const ok = v === rc, near = Math.abs(v - rc) === 1; X.quiz = false; X.asks++; if (ok) X.hits++; St.askedCount(ok); St.answer("table-count", ok, 0); X.g.push({ bet: true, a: v, g: ok ? "best" : near ? "ok" : "mistake", t: "tally", why: "" }); byTopic(X.g[X.g.length - 1]); X.lastCount = { v, rc }; save(); toast(ok ? `Right, the count is ${sgn(rc) || "0"}. +2 XP` : `The count is ${sgn(rc) || "0"}, you said ${sgn(v) || "0"}`); drawAll(); };
}
// somebody who has neither learned the moves nor played a few rounds yet: the buttons say what they do
const green = () => !St.passed("start-moves") && !St.s.start && St.s.table.k < 20;
const DOES = { hit: () => "one more card", stand: () => "stop here", double: b => `+${b}, one card`, split: b => `+${b}, two hands`, surrender: () => "half your bet back" };
function toggleHint() { const T = X.T; if (hint) hint = null; else if (T.phase === "ins") { const a = C.gradeInsurance(false, counting() ? R.tc(T) : null, T.rules); hint = { best: a.best, why: a.why }; } else hint = purse(() => C.forTable(T, tcNow())); drawDock(); const b = $('[data-go="hint"]', root); if (b) b.focus({ preventScroll: true }); if (hint) say(`${hint.act ? `The coach would ${B.ACTNAME[hint.act].toLowerCase()}. ` : ""}${hint.why}`); }

function drawSide() {
  const el = $("#tb-side", root); if (!el) return; const T = X.T, g = game(), week = !!silent(), last = X.g.filter(m => !m.bet).slice(-1)[0], show = counting() && (set.count === "shown" || X.stage !== "play" && !X.quiz && set.count !== "hidden");
  const coach = g.test ? `<p>Hard hands, soft hands, pairs and insurance: every kind of decision comes up. The coach says nothing until the last hand. A close choice counts half.</p>` : week ? "<p>In the challenge the coach stays quiet until the last hand. Your score is the quality of your decisions, not your luck. Your friends see it on the Class page.</p>" : hint ? `<span class="st-pill gold">Coach: ${hint.act ? B.ACTNAME[hint.act].toLowerCase() : hint.best === "insure" ? "take it" : "no"}</span><p>${esc(hint.why)}</p>` : set.coach === "off" ? "<p>The coach is off. You can still ask for a hint, and every round can be reviewed.</p>" : last ? `${gradePill(last.g)}<p>${esc(last.why)}</p>` : `<p>${green() ? "Get closer to 21 than the dealer, without going over. " : ""}Make a move and the coach tells you how good it was, and why. Not sure? Ask for a hint first.</p>${green() ? '<p>New to the game? <button type="button" class="linkish" data-help>The rules on one page</button></p>' : ""}`;
  const choice = (name, cur, list) => `<div class="choice"><span>${name}</span><div class="st-chips wrap" role="group" aria-label="${name}">${list.map(([v, t]) => `<button type="button" data-set="${v}" aria-pressed="${String(cur) === v.split(":")[1]}">${t}</button>`).join("")}</div></div>`;
  el.innerHTML = `<section class="st-glass st-panel side-coach${green() && !last && !hint ? " first" : ""}"><h2>Coach</h2><div class="feedback plain verdicts">${coach}</div></section>
    ${g.count ? `<section class="st-glass st-panel"><h2>The count <small>${X.asks ? `${X.hits} of ${X.asks} right` : ""}</small></h2>${show ? countBox() : `<p class="note">${set.count === "hidden" ? "Hidden. The coach asks every few rounds." : "Shown between the rounds. During a round, keep it in your head."}</p>`}${choice("Show the count", set.count || "between", [["count:shown", "Always"], ["count:between", "Between rounds"], ["count:hidden", "Never"]])}</section>` : ""}
    ${g.tour ? `<section class="st-glass st-panel"><h2>Chips</h2><ol class="ranks-list">${T.seats.map((s, i) => [s, i]).sort((a, b) => b[0].chips - a[0].chips).map(([s, i]) => `<li class="${i === me() ? "me" : ""}"><b>${esc(i === me() ? "You" : s.name)}</b><span>${chipsOf(s.chips)}</span></li>`).join("")}</ol></section>` : ""}
    <section class="st-glass st-panel"><h2>This round</h2>${X.stage === "bet" ? '<p class="note">Nothing dealt yet.</p>' : Bd.logHTML(T, me())}</section>
    <section class="st-glass st-panel"><h2>Table settings</h2>${week ? "" : choice("Coach", set.coach, [["coach:each", "After each move"], ["coach:end", "After the round"], ["coach:off", "Off"]])}${choice("Speed", set.fast, [["fast:false", "Normal"], ["fast:true", "Fast"]])}${window.Sound.can ? choice("Sounds", window.Sound.on, [["sound:false", "Off"], ["sound:true", "On"]]) : ""}${TWO.includes(X.kind) ? choice("Your hands", !!set.two, [["two:false", "One"], ["two:true", "Two"]]) : ""}${wants() ? '<p class="note">Twice the practice. In a casino two bets also cost you twice as much, and the luck swings about 1.7 times as far.</p>' : ""}${X.kind === "casino" ? `<p class="note">${esc(capital(window.Casino.words(T.rules).join(", ")))}. House edge: ${(-B.edge(T.rules) * 100).toFixed(2)}%. <a href="#casino">Change the rules</a></p>` : week || g.tour ? "" : `<details class="rules"><summary>Rules of this table</summary><div class="stack tight">${Wd.ruleRows(T.rules, Wd.RULES.filter(x => ["decks", "s17", "bj", "ls", "das", ...(g.count ? [] : ["peek"])].includes(x[0])))}<p class="note">A change starts a new shoe with the next round. House edge with these rules: ${(-B.edge(T.rules) * 100).toFixed(2)}%.</p></div></details>`}<p class="note keys">Keys: H hit, S stand, D double, P split, R surrender, N next round.</p></section>`;
  $$("[data-set]", el).forEach(b => b.onclick = () => { const [k, v] = b.dataset.set.split(":"); if (k === "two") setTwo(v === "true"); else if (k === "sound") window.Sound.turn(v === "true"); else { set[k] = v === "true" ? true : v === "false" ? false : v; keep(KEY + "-set", set); } drawAll(); const n = $(`[data-set="${b.dataset.set}"]`, root); if (n) n.focus({ preventScroll: true }); });
  const D = $("details.rules", el); if (D) { D.open = !!set.rulesOpen; D.ontoggle = () => { set.rulesOpen = D.open; }; }
  $$("[data-rule]", el).forEach(b => b.onclick = () => { if (X.stage === "play") return toast("Finish this round first"); T.rules = B.rules({ ...T.rules, [b.dataset.rule]: Wd.parse(b.dataset.rule, b.dataset.val) }); const all = read(KEY + "-rules") || {}; all[X.kind] = { ...(all[X.kind] || {}), [b.dataset.rule]: T.rules[b.dataset.rule] }; keep(KEY + "-rules", all); R.reshuffle(T); X.shuffled = true; if (X.stage === "over") next(); else { save(); drawAll(); } });
}

/* ---------- opening a table ---------- */
function open(el, kind, again) {
  window.Ask.item = null; root = el; const old = X && X.kind === kind ? X : read(KEY); if (!again && old && old.v === 1 && old.kind === kind && !(kind === "week" && old.week !== weekOf().key) && Array.isArray(old.hands)) { X = old; X.rounds = X.rounds || X.hands.length; X.tops = X.tops || tally(X.hands); X.sk = X.sk || noSkill(); if (kind === "casino" && X.stage !== "play" && !window.Casino.same(X.T.rules, window.Casino.rules())) { X.T.rules = { ...window.Casino.rules() }; R.reshuffle(X.T); X.shuffled = true; if (X.stage === "over") next(); save(); } } else begin(kind);
  root.innerHTML = `<header class="crumbs table-head"><a class="st-btn glass small back" href="#play">${icon("left")}<span class="hide-s">Tables</span></a><h1>${GAMES[kind].title}</h1><span class="count" id="tb-head"></span>${still(kind) ? "" : `<button type="button" class="st-icon-btn sm tb-ask" data-ask="" aria-label="Ask the coach">${icon("chat")}</button><span class="hide-s">${window.Help.button()}</span><button type="button" class="st-btn glass small" id="tb-end">End<span class="hide-s"> session</span></button>`}</header><div class="play-grid full"><div class="stack tight"><div id="tb-table"></div><div id="tb-dock"></div></div><aside id="tb-side" class="stack"></aside></div>`;
  const e = $("#tb-end"); if (e) e.onclick = () => X.hands.length ? report() : (location.hash = "play"); document.body.classList.add("at-table"); window.Ask.item = { kind: still(kind) ? "still" : "table", name: still(kind) ? GAMES[kind].title : `Your round at the table`, get text() { return X ? describeNow() : ""; } }; if (X.done) return report(); if (X.stage === "bet") { seatTwo(); refill(); } window.Sound.start("table", X.T, [me(), second()]); drawAll(); if (X.stage === "play") { if (X.T.phase === "over") ended(); else tick(); }
}
// the coach's own numbers for the decision that is open, so that an answer starts from them
function worked() { const A = purse(() => C.forTable(X.T, tcNow())); return A ? `The coach's calculator: best is ${B.ACTNAME[A.act].toLowerCase()}. Average results: ${Object.entries(A.v).map(([a, v]) => `${B.ACTNAME[a].toLowerCase()} ${(v * 100).toFixed(1)}% of the bet`).join(", ")}. Reason: ${A.why}` : ""; }
function describeNow() {
  const T = X.T, M = mine(), H = M.flatMap(s => s.hands), g = game(); if (silent()) return `The student is in the middle of the ${g.test ? `table test: ${g.test} hands without a coach, passed with ${window.Test.PASS}% right decisions` : `weekly challenge: ${g.week} hands without a coach, the same for all friends`}. They are at hand ${Math.max(1, T.round)}. Do not tell them how to play a hand now, whatever they ask. Say kindly that the coach is quiet until the last hand, and that every hand can be looked at afterwards. Other questions are fine.`;
  return `The student sits at the school's blackjack table "${game().title}". Rules: ${window.Casino.words(T.rules).join(", ")}. ${X.stage === "bet" ? "They are about to bet." : `${M.length > 1 ? "They play two bets at once. " : ""}Their hand${H.length > 1 ? "s" : ""}: ${H.map(h => `${h.cards.join(" ")} (${B.describe(h.cards, h.split)})`).join("; ")}. Dealer shows ${T.dealer.cards[0]}${T.dealer.hole ? ", the second card is face down" : T.dealer.cards.length > 1 ? `, full hand ${T.dealer.cards.join(" ")}` : ""}.${myTurn() ? ` It is their move. ${worked()}` : ""}`}${counting() ? ` They count cards: running count ${R.rc(T)}, true count ${R.tc(T)}.` : ""} Last coach comments: ${X.g.slice(-3).map(m => `${m.a}: ${m.g}, ${m.why}`).join(" | ") || "none yet"}`;
}
function close() { clearTimeout(timer); root = null; document.body.classList.remove("at-table"); }
document.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey || !root || !root.isConnected || !X || /textarea|select/i.test(e.target.tagName) || e.target.tagName === "INPUT" || $("dialog[open]")) return; const k = e.key.toLowerCase(), press = sel => { const b = $(sel, root); if (b && !b.disabled) { e.preventDefault(); if (!e.repeat) { byKey = true; b.focus({ preventScroll: true }); b.click(); } return true; } };
  const m = { h: "hit", s: "stand", d: "double", p: "split", r: "surrender" }[k]; if (m && myTurn()) return void press(`[data-act="${m}"]`); if (k === "n") { press('#tb-dock [data-go="next"]') || press('#tb-dock [data-go="deal"]'); }
});

/* ---------- after the session ---------- */
const topicRows = t => Object.entries(t).filter(([k, x]) => C.TOPICS[k] && x.n).map(([k, x]) => ({ k, n: x.n, share: x.p / x.n, name: C.TOPICS[k][0], lesson: C.TOPICS[k][1] })).sort((a, b) => a.share - b.share);
function tally(hands) { const t = {}; hands.forEach(h => counted(h.g).forEach(m => { const x = t[m.t] = t[m.t] || { n: 0, p: 0 }; x.n++; x.p += m.g === "best" ? 1 : m.g === "ok" ? .5 : 0; })); return t; }
const hrefOf = h => `#hand-s${h.no}${h.b ? "b" : ""}`; // the second of two hands has a page of its own
// one line for a round: the cards you started with, or, for a decision m, the cards you had then
function handRow(h, href, m) {
  const first = h.r.log.find(e => e.w), start = first ? first.w : h.r.hands[0].c.slice(0, 2), now = m && m.k || start;
  return `<a class="st-row hand-row" href="${href}"><span class="hand tight">${window.UI.cards(now.length < 5 ? now : start, { size: "sm" })}</span><span><b>${capital(B.describe(now))}${now.length < 5 ? "" : ` with ${now.length} cards`} against ${B.UPNAME[B.val(h.r.up)]}</b><small>${m ? `${B.ACTNAME[m.a] || "Insurance"}, better: ${B.ACTNAME[m.b] || "no insurance"}` : esc(Bd.told(h.r))}</small></span><span class="st-row-col"><b class="${h.net < 0 ? "minus" : h.net > 0 ? "plus" : ""}">${h.net ? signed(h.net) : "0"}</b></span></a>`;
}
function report() {
  clearTimeout(timer); const T = X.T, g = game(), rows = topicRows(X.tops), bad = X.hands.flatMap(h => counted(h.g).filter(m => m.g !== "best" && !m.bet).map(m => ({ h, m }))).sort((a, b) => (b.m.x || 0) - (a.m.x || 0) || (b.m.g === "mistake") - (a.m.g === "mistake")).filter((x, i, a) => a.findIndex(y => y.h === x.h) === i).slice(0, 6), weak = rows.find(r => r.n >= 2 && r.share < .85), title = window.Page.byId, pc = score(X), win = g.tour && X.done && X.place === 1 || g.test && X.done && pc >= window.Test.PASS, said = g.test ? window.Test.words(X, pc) : null;
  const nth = n => ({ 1: "1st", 2: "2nd", 3: "3rd" })[n] || n + "th", top = g.tour ? X.done ? { k: win ? "You win the tournament" : X.place === 2 ? "In the prizes" : "Tournament over", n: nth(X.place), s: `of ${T.seats.length}, ${chipsOf(T.seats[me()].chips)} chips` } : { k: "Tournament so far", n: chipsOf(T.seats[me()].chips), s: "chips" } : g.test ? { k: said.head, n: `${pc}%`, s: `right decisions. You need ${window.Test.PASS}%.` } : g.week ? { k: X.first === false ? "Played again" : X.done ? "Challenge finished" : "Challenge so far", n: `${pc}`, s: "out of 100 for your decisions" } : { k: "Session so far", n: sgn(Math.round(X.net * 10) / 10), s: `bets won or lost in ${plural(X.rounds, "round")}` };
  window.Ask.item = { kind: "session", name: g.test ? "This test" : "This session", get text() { return `The student looks at the report of a session at the school's blackjack table "${g.title}": ${plural(X.rounds, "round")}, result ${sgn(X.net)} bets, ${pc}% of decisions matched the coach. By topic: ${rows.map(r => `${r.name} ${Math.round(r.share * 100)}% of ${r.n}`).join("; ") || "none"}. Mistakes: ${bad.map(({ h, m }) => `${m.k ? m.k.join(" ") : "insurance"} against ${h.r.up}, played ${m.a}, better ${m.b}`).join("; ") || "none"}.`; } };
  root.innerHTML = `<header class="crumbs table-head"><a class="st-btn glass small back" href="#play">${icon("left")}Tables</a><h1>${g.title}</h1></header>
    <section class="st-moment inline ${win ? "" : "report-top"}"><div class="st-reveal"><span class="st-kicker">${top.k}</span><span class="st-outline net">${top.n}</span><span class="st-reveal-sub">${top.s}</span><div class="st-verdict"><b>${said ? said.best : g.week ? sgn(X.net) : pc + "%"}</b><span>${said ? said.line : g.week ? `bets won or lost. ${X.first === false ? "Your first try this week is the one that counts." : "Your friends see your score on the Class page."}` : X.n ? "of your decisions matched the coach. That number is yours; the chips are mostly luck." : "No decisions yet."}</span></div>
    <div class="st-actions">${X.done ? g.test ? `${win ? '<a class="st-btn primary" href="#certificate-table">Your certificate</a>' : ""}<button type="button" class="st-btn ${win ? "glass" : "primary"}" data-go="again">Take it again</button>` : g.week ? `<a class="st-btn primary" href="#class">See the class</a>` : `<button type="button" class="st-btn primary" data-go="again">New ${g.tour ? "tournament" : "session"}</button>` : `<button type="button" class="st-btn primary" data-go="on">Keep playing</button><button type="button" class="st-btn glass" data-go="again">Start over</button>`}${window.Ask.state === "off" ? "" : '<button type="button" class="st-btn glass" data-ask="How did I play in this ${g.test ? "test" : "session"}, and what should I work on?">Ask the coach</button>'}</div></div></section>
    <div class="pair"><section class="st-glass st-panel"><h2>Rounds worth a second look</h2>${bad.length ? `<div class="st-rows">${bad.map(({ h, m }) => handRow(h, hrefOf(h), m)).join("")}</div>${said && said.cost ? `<p class="note">${said.cost}</p>` : ""}` : `<p class="note">${X.n ? "None. Every decision was the coach's best play." : "Play a few rounds first."}</p>`}</section>
    <section class="st-glass st-panel"><h2>Your decisions by topic <small>matched the coach</small></h2>${rows.length ? `<div class="st-meters">${rows.map(r => window.UI.meter(r.name, r.share, Math.round(r.share * 100) + "%")).join("")}</div>` : '<p class="note">Play a few rounds and your decisions show up here.</p>'}${weak && title[weak.lesson] ? `<p class="note">Work on this next: <a href="#lesson-${weak.lesson}"><b>${esc(title[weak.lesson].title)}</b></a></p>` : ""}${X.asks ? `<p class="note">The count: ${X.hits} of ${X.asks} right.</p>` : ""}</section></div>
    ${window.Skill.session(X.sk)}
    <section class="st-shelf"><div class="st-shelf-head"><h2>${X.hands.some(h => h.b) ? "Every hand" : "Every round"}</h2><span>${X.hands.some(h => h.b) ? `${X.hands.length > 40 ? "the last 40, " : ""}${plural(X.rounds, "round")}` : X.rounds > 40 ? `the last 40 of ${plural(X.rounds, "round")}` : plural(X.rounds, "round")}</span></div><div class="st-rows">${X.hands.slice(0, 40).map(h => handRow(h, hrefOf(h))).join("")}</div></section>`;
  const go = k => $(`[data-go="${k}"]`, root); if (go("again")) go("again").onclick = () => { open(root, X.kind, true); window.scrollTo(0, 0); }; if (go("on")) go("on").onclick = () => { open(root, X.kind); window.scrollTo(0, 0); }; window.scrollTo(0, 0); const h = $("h1", root); h.tabIndex = -1; h.focus({ preventScroll: true });
}
// the rounds that may be looked at: those of a challenge or a test only when it is over
const shown = S => S && GAMES[S.kind] && (S.done || !still(S.kind)) ? S.hands || [] : [];
// a round of this session by its number, for the review page
const handOf = (no, b) => { const S = X || read(KEY), L = shown(S).filter(x => x.no === no), h = L.find(x => !!x.b === !!b), o = L.find(x => x !== h); return h ? { ...h, kind: S.kind, week: S.week, title: `Round ${no}`, other: o ? [hrefOf(o), o.b ? "Your 2nd hand" : "Your 1st hand"] : null } : null; };
const latest = i => { const S = X || read(KEY), h = shown(S)[i]; return h ? { ...h, kind: S.kind } : null; };
const resumable = () => { const S = X || read(KEY); return S && S.v === 1 && GAMES[S.kind] && !S.done && (S.kind !== "week" || S.week === weekOf().key) && (S.hands.length || S.stage === "play") ? { kind: S.kind, rounds: S.rounds || S.hands.length, net: S.net } : null; };
window.Tables = { GAMES, SCHOOL, open, close, weekOf, weekSeed, topicRows, handOf, latest, handRow, hrefOf, resumable, sgn, score, WEEK: GAMES.week.week };
})();
