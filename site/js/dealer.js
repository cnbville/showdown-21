/* A shift as the dealer: the other side of the table. Three players play their hands, then you draw by the house rules and settle every bet.
   Whoever has done this reads a table fast and notices a wrong payout. */
(function () {
"use strict";
const B = window.BJ, R = window.Round, Bd = window.Board, St = window.Store, { $, $$, esc, plural, capital, say } = window.UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
const ROUNDS = 4, BETS = [10, 20, 20, 30, 40, 50], NTH = ["first", "second", "third", "fourth"], CALL = { lose: 0, push: 1, win: 2, blackjack: 3 }, WORD = { lose: "Lost", push: "Push", win: "Won" }; // the short words are for split hands, which have no room for more on a phone
let G = null, soft = false; // the shift under way, and whether the dealer hits a soft 17

// what a hand is called. A 21 after a split is no blackjack
const total = (c, split) => { const t = B.score(c); return t.bj && !split ? "blackjack" : `${t.soft && t.t < 21 ? "soft " : ""}${t.t}`; };
// the hands that wait for their money, from the last player back to the first, as in a casino
const waiting = T => T.seats.flatMap((s, i) => s.hands.map((h, k) => ({ i, k, h })).filter(x => !B.score(x.h.cards).bust)).reverse();
// a round in which the players are done and somebody is still in
function deal() {
  for (;;) {
    const T = R.create({ rules: { s17: !soft, ls: false }, seats: window.Players.lineup(3).map(p => ({ ...p, chips: 500 })), min: 10, max: 500 }); R.deal(T, T.seats.map(() => BETS[Math.floor(Math.random() * BETS.length)]));
    if (T.phase === "ins") R.insure(T, []); while (T.phase === "play") R.act(T, window.Players.decide(T)); if (waiting(T).length) return T;
  }
}

function page() {
  const { view, room, light, back } = pg(); G = null; light("#7c2d12", "#0e6b45");
  view.innerHTML = room(`<div class="crumbs">${back("train", "Drills")}${window.Sound.button()}</div><header class="page-head slim"><h1>Be the dealer</h1><p>The other side of the table: draw by the house rules, then settle every bet.</p></header><div id="drill"></div>`, "page-room dl-room"); intro();
}
function intro() {
  const root = $("#drill"); root.innerHTML = `<section class="st-glass st-panel round"><h2>Your shift <small>about 3 minutes</small></h2><ul class="goals big"><li>Three players, ${ROUNDS} rounds. They play first, then it is your turn.</li><li>Take cards for as long as the house rules say so. A dealer never has a choice.</li><li>Then settle, from the last player back to the first: collect, push or pay.</li></ul><div class="choice"><span>The sign on your table</span><div class="st-chips wrap" role="group" aria-label="The sign on your table">${[[false, "Dealer stands on soft 17"], [true, "Dealer hits soft 17"]].map(([v, t]) => `<button type="button" data-soft="${+v}" aria-pressed="${v === soft}">${t}</button>`).join("")}</div></div><div class="st-actions"><button type="button" class="st-btn primary" id="dl-go">Start the shift</button></div></section>`;
  $$("[data-soft]", root).forEach(b => b.onclick = () => { soft = b.dataset.soft === "1"; intro(); $(`[data-soft="${+soft}"]`, root).focus({ preventScroll: true }); }); $("#dl-go").onclick = begin;
}
function begin() { G = { n: 0, asked: 0, right: 0, missed: [], house: 0 }; window.Sound.start("dealer"); const root = $("#drill"); root.innerHTML = `<div class="stack"><div id="dl-table"></div><section class="st-glass st-panel round" id="dl-ask"></section></div>`; round(); root.scrollIntoView({ block: "start" }); }

// nobody sees a result before it is settled
function draw(fresh) {
  const { T, list, at, paid, closed } = G, now = !closed && list && list[at], n = T.seats.length, box = $("#dl-table"), seats = T.phase === "over" && !closed ? T.seats.map(s => ({ ...s, chips: Math.round((s.chips - s.net) * 100) / 100 })) : T.seats;
  window.Sound.table("dealer", T, []); box.innerHTML = Bd.html({ ...T, seats, phase: closed ? "over" : now ? "play" : "dealer", turn: now ? { s: now.i, h: now.k } : null }, { me: -1, fresh }); $(".bdeal .who", box).firstChild.nodeValue = "You ";
  if (!closed) paid.forEach(([x, t, cls]) => $$(".bh", $$(".bseat", box)[n - 1 - x.i])[x.k].insertAdjacentHTML("beforeend", `<span class="st-pill ${cls}">${t}</span>`));
}
// one question. right: the place of the right answer, or null when there is only one way on
function ask(small, q, opts, right, why, go) {
  const g = G, box = $("#dl-ask"), one = right == null; box.innerHTML = `<h2>Round ${g.n} of ${ROUNDS} <small>${small}</small></h2><p class="q">${q}</p><div class="${one ? "st-actions" : `opts ${opts.length === 4 ? "dl-four" : "two"}`}" ${one ? "" : 'role="group" aria-label="Your call"'}>${opts.map((o, i) => `<button type="button" class="st-btn ${one ? "primary" : "glass"}" data-i="${i}">${o}</button>`).join("")}</div><div class="after" aria-live="polite"></div>`;
  $$("[data-i]", box).forEach((b, i) => b.onclick = () => {
    if (one) return go(); const ok = i === right; g.asked++; if (ok) g.right++; else g.missed.push(`**${q}** ${why}`); St.answer("shift", ok, ok ? 1 : 0);
    $$("[data-i]", box).forEach((x, k) => { x.disabled = true; x.classList.add(k === right ? "right" : k === i ? "wrong" : "rest"); }); if (ok) { say("Right"); setTimeout(() => { if (G === g && box.isConnected) go(); }, 650); return; }
    $(".after", box).innerHTML = `<div class="feedback"><p><b>Not this time.</b> ${why}</p></div><div class="st-actions"><button type="button" class="st-btn primary" data-next>Go on</button></div>`; const n = $("[data-next]", box); n.onclick = go; n.focus({ preventScroll: true }); n.scrollIntoView({ block: "nearest" });
  }); $("[data-i]", box).focus({ preventScroll: true }); say(q);
}

function round() {
  const T = deal(); Object.assign(G, { T, n: G.n + 1, list: null, at: 0, paid: [], closed: false }); draw(new Set(Bd.places(T)));
  if (T.phase === "over") ask("The deal", "You look under your open card, and it is a blackjack. Nobody gets to play.", ["Settle the bets"], null, "", () => settle()); else ask("The players are done", `You show ${B.UPNAME[R.up(T)]}.`, ["Turn the second card"], null, "", step);
}
// turns the second card, or takes another one
function step() {
  const T = G.T, was = new Set(Bd.places(T)); R.dealerStep(T); if (T.phase !== "over" && B.score(T.dealer.cards).t > 20) R.dealerStep(T); const fresh = new Set(Bd.places(T).filter(x => !was.has(x))); if (T.phase === "over") settle(fresh); else { draw(fresh); choose(); }
}
function choose() {
  const T = G.T, d = B.score(T.dealer.cards), edge = d.t === 17 && d.soft, more = d.t < 17 || edge && !T.rules.s17;
  ask("Your hand", `You have ${total(T.dealer.cards)}. What do the house rules say?`, ["Take a card", "Stand"], more ? 0 : 1, edge ? `This is a soft 17, and the sign on this table says that the dealer ${T.rules.s17 ? "stands on all 17s" : "hits it"}.` : d.t < 17 ? "With 16 or less the dealer always takes a card, whatever the players have." : "From 17 the dealer stands, also when a player has more.", more ? step : () => { R.dealerStep(T); settle(); });
}
function settle(fresh) { G.list = waiting(G.T); pay(fresh); }
function pay(fresh) {
  const { T, list, at } = G, x = list[at]; if (!x) return end(); draw(fresh); const s = T.seats[x.i], h = x.h, b = h.bet, more = b * 1.5, d = B.score(T.dealer.cards), mine = total(T.dealer.cards), theirs = total(h.cards, h.split);
  const why = { blackjack: `a blackjack gets 3 to 2: ${more} for a bet of ${b}.`, win: d.bust ? `you are bust, so every hand that is still in wins: pay ${b}.` : `${theirs} beats ${mine}: pay ${b}.`, push: `both have ${mine}. That is a push, and the bet stays where it is.`, lose: `${mine} beats ${theirs}: collect ${b}.` }[h.res], sign = { blackjack: [`Paid ${more}`, "good"], win: [`Paid ${b}`, "good"], push: ["Push", "gold"], lose: [`Collected ${b}`, ""] }[h.res];
  ask(d.bust ? `You are bust with ${d.t}` : `You have ${mine}`, `${esc(s.name)}${s.hands.length > 1 ? `'s ${NTH[x.k]} hand` : ""} has ${theirs}. The bet is ${b}${h.dbl ? ", doubled" : ""}.`, [`Collect ${b}`, "Push", `Pay ${b}`, `Pay ${more}`], CALL[h.res], capital(why), () => { window.Sound.result(h.res); G.paid.push([x, s.hands.length > 1 ? WORD[h.res] : sign[0], sign[1]]); G.at++; pay(); });
}
// every bet is settled: now the table shows the results
function end() {
  const T = G.T, net = -T.seats.reduce((a, s) => a + s.net, 0), last = G.n === ROUNDS, gone = T.seats.flatMap(s => s.hands).reduce((a, h) => a + (B.score(h.cards).bust ? h.bet : 0), 0); G.house += net; G.closed = true; draw();
  ask("All settled", (net > 0 ? `The house wins ${net} in this round.` : net < 0 ? `The players win ${-net} in this round.` : "Nobody is ahead in this round.") + (gone ? ` Hands that went bust before your turn had already lost ${gone}.` : ""), [last ? "See your score" : "Next round"], null, "", last ? finish : round);
}
function finish() {
  const g = G, f = g.right / g.asked; G = null;
  window.Drills.result($("#drill"), { kicker: "Shift over", score: `${g.right}/${g.asked}`, sub: "right calls", line: `${f === 1 ? "Not one wrong call." : f > .85 ? "A steady hand. Look at the ones below." : "Real dealers practice this for weeks. Go again, it gets quick."} The house ${g.house > 0 ? `won **${g.house}**` : g.house < 0 ? `lost **${-g.house}**` : "broke even"} in your ${plural(ROUNDS, "round")}.`, list: g.missed.slice(0, 6), actions: [["Another shift", begin], ["All drills", () => { location.hash = "train"; }]] });
}
const card = () => `<a class="courserow wide" href="#dealer"><span class="cr-text"><b>Be the dealer</b><small>Draw by the house rules and settle every bet. ${plural(ROUNDS, "round")} behind the table.</small></span><span class="st-btn glass">Go</span></a>`;
pages.push({ re: /^dealer$/, tab: "play", run: page });
window.Dealer = { card, deal, waiting };
})();
