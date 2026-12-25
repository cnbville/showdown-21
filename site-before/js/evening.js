/* One evening at the casino: three hours in about ten minutes. You pick a table, play fifteen hands and answer whatever else comes up.
   The rounds in between are drawn from the real shares of wins and losses. At the end the result is taken apart: what your choices cost, and what was luck. */
(function () {
"use strict";
const B = window.BJ, R = window.Round, C = window.Coach, Bd = window.Board, St = window.Store, UI = window.UI, { $, $$, esc, md, plural, fan, gradePill } = UI;
const pages = window.PAGES = window.PAGES || [], pg = () => window.Page, KEY = "twenty-one-evening", CASH = 300, HOURS = 3, HANDS = 5;
// one round by the chart, in bets, from 20 million rounds of the lab (6 decks, dealer stands on all 17s)
const SHARES = [[-4, .0005], [-3, .002], [-2, .042], [-1, .4341], [0, .0878], [1, .3265], [1.5, .0453], [2, .0587], [3, .0024], [4, .0007]], EDGE = SHARES.reduce((a, [x, p]) => a + x * p, 0);
const draw = () => { let u = Math.random(); for (const [x, p] of SHARES) if ((u -= p) < 0) return x; return -1; };
const SIDE = .0968, SIDECOST = .032; // a side bet that pays 9 to 1: how often it wins, and the share the house keeps
const PLAN = ["table", "bet", "hands", "event", "rest", "event", "hands", "event", "rest", "event", "hands", "event", "rest", "clock"];
let E = null, el = null, asked = null; // the evening that is going on, its place on the page, and the question that is on it
const cash = x => (x < 0 ? "\u2212$" : "$") + (Math.abs(x) % 1 ? Math.abs(x).toFixed(2) : Math.abs(x).toLocaleString("en-US")), sign = x => x > 0 ? "+" + cash(x) : cash(x), tone = x => x < 0 ? "minus" : x > 0 ? "plus" : "", about = x => cash(Math.max(1, Math.round(x)));
const cents = e => e < .0045 ? "less than half a cent" : e < .0075 ? "about half a cent" : `about ${plural(Math.round(e * 100), "cent")}`, edge = () => -B.edge(E.t.R), left = () => Math.max(10, Math.round((HOURS - E.at) * E.t.pace));
const time = () => { const m = Math.round((21 + E.at) * 60); return `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };

/* E.cost is the bill: best (the best table at its smallest bet), table, bets, play and more (side bets, tips, loans), all as averages. Whatever is left between it and the money is luck */
function begin() {
  let q; do q = window.Drills.make.pick(Math.random, CASH); while (!q.best);
  E = { q, t: null, T: null, bet: 0, money: CASH, brought: CASH, at: 0, hour: 0, step: 0, k: 0, line: [[0, CASH]], made: [], seen: [], now: "", cost: { best: 0, table: 0, bets: 0, play: 0, more: 0 }, wrong: 0, hands: 0, beer: 0, side: 0, system: false, extra: 0 };
}
// n rounds have gone by, with so much bet in all of them. slip: what wrong plays take of every bet
function pass(n, bets, slip) { const t = E.t, e = edge(), x = E.q.best.cost / t.pace * n, c = E.cost; E.at += n / t.pace; c.best += x; c.table += e * t.min * n - x; c.bets += e * (bets - t.min * n); c.play += slip * bets; E.line.push([E.at, E.money]); }
// money that changes hands away from the cards. cost: its average, when that is not the amount itself
const pay = (x, cost) => { E.money = Math.max(0, E.money + x); E.cost.more += cost == null ? -x : cost; };

/* ---------- what happens between the hands ---------- */
// when: only then it can come up. first: it goes before the others. ask: the question, the way question() wants it
const EVENTS = [
  { id: "down", first: true, when: () => E.money <= E.brought - 8 * E.bet, ask: () => ({ title: "Behind", lesson: "casino-budget", text: `You are **${cash(E.brought - E.money)} down**, and the next hand feels as if it has to win.`, options: [
    { label: `Bet ${cash(2 * E.bet)} from now on, to win it back faster`, grade: "mistake", why: "The cards do not know that you are behind. Twice the bet costs twice as much on average, and it swings twice as far in both directions.", act() { E.bet *= 2; } },
    { label: `Stay at ${cash(E.bet)} a hand`, grade: "best", why: "That was the plan, and it still fits. Every hand starts from zero." },
    { label: "Take a break outside", grade: "ok", why: "Never wrong. Ten minutes of fresh air cost nothing, and the table will still be there." }] }) },
  { id: "up", first: true, when: () => E.money >= E.brought + 8 * E.bet, ask: () => ({ title: "Ahead", lesson: "odds-bankroll", text: `You are **${cash(E.money - E.brought)} up**. Your friend leans over: "That is the casino's money now. Play big with it!"`, options: [
    { label: `Good idea: ${cash(3 * E.bet)} a hand`, grade: "mistake", why: "There is no casino's money. What you have won is yours, and the house takes its share of it like of any other dollar.", act() { E.bet *= 3; } },
    { label: "Put the winnings away and play on with the rest", grade: "ok", why: "It changes nothing about the odds, but it makes sure that something goes home with you. Many players like it." },
    { label: `Stay at ${cash(E.bet)} a hand`, grade: "best", why: "The odds are the same as at nine o'clock, so there is no reason to change anything." }] }) },
  { id: "side", ask: () => ({ title: "The small circle", lesson: "rules-side-bets", text: "Next to your bet there is a smaller circle for a side bet. Your neighbor has just won **$45** with $5 on it. \"You have to play this on every hand!\"", options: [
    { label: "$5 on it, on every hand", grade: "mistake", why: `It wins about once in ten rounds and pays 9 to 1, and that is not enough. The house keeps about 3 cents of every dollar there, and ${cents(edge())} on your hand. In the ${left()} rounds that are left it costs you about ${about(5 * left() * SIDECOST)}.`, act() { E.side = 5; } },
    { label: "$5 once, for fun", grade: "ok", why: "Once costs 16 cents on average. The danger is the second time.", act() { const won = Math.random() < SIDE; pay(won ? 45 : -5, .16); return won ? "And it really wins **$45**." : "This time it loses."; } },
    { label: "No, thanks", grade: "best", why: "You heard about the win, not about the nine rounds before it. The house keeps about 3 cents of every dollar in that circle." }] }) },
  { id: "even", when: () => E.t.good, ask: () => { const b = E.bet, m = Math.round(1.04 * b * 10) / 10; return { title: "Even money", lesson: "rules-insurance", art: UI.felt({ up: "Ad", hero: ["As", "Kh"], bet: cash(b) }), text: `Blackjack! But the dealer shows an ace and asks: "Even money?" You could have ${cash(b)} at once, whatever the hidden card is.`, options: [
    { label: `Take the ${cash(b)}`, grade: "mistake", why: `Safe, but too cheap. About 3 times in 10 the dealer has a blackjack too, and you win nothing. The other 7 times you win ${cash(1.5 * b)}. On average that is ${cash(m)}.`, act() { pay(b, .04 * b); } },
    { label: "No, turn the card over", grade: "best", why: `About 7 times in 10 you win ${cash(1.5 * b)}, 3 times nothing. On average that is ${cash(m)}, more than the ${cash(b)} on offer.`, act() { const bj = Math.random() < .307; pay(bj ? 0 : 1.5 * b, 0); return bj ? "This time the dealer has it: a push." : `No ten below: you win **${cash(1.5 * b)}**.`; } }] }; } },
  { id: "neighbor", ask: () => ({ title: "A groan from the last seat", lesson: "casino-manners", text: "You hit 16 against a 10 and bust. The dealer then draws to 21. The player in the last seat groans: \"With your card the dealer would have gone bust! You never hit 16!\"", options: [
    { label: "Stand on 16 from now on, to keep the peace", grade: "mistake", why: "Standing loses a little more than hitting there. It is your money, and nobody pays you back for keeping the peace." },
    { label: "Smile and keep playing by the chart", grade: "best", why: "Nobody knows the next card. Your choice helps the others as often as it hurts them. People just remember the bad times." },
    { label: "Explain the odds to your neighbor", grade: "mistake", why: "It will not work, and it holds up the table. Play your hand and enjoy the evening." }] }) },
  { id: "limit", when: () => E.t.good && E.t.min <= 10 && E.bet < 25, ask: () => ({ title: "A new sign", lesson: "casino-sign", text: "The dealer changes the sign on the table: from now on the smallest bet is **$25**. \"Your old limit holds for as long as you keep your seat,\" the dealer says to you.", options: [
    { label: "Bet $25, like the others", grade: "mistake", why: `With ${cash(E.money)} that is only ${plural(Math.floor(E.money / 25), "bet")}. The sign is for the others. Your own limit comes from your money.`, act() { E.bet = 25; } },
    { label: `Change to the next table: ${cash(E.t.min)}, blackjack pays 6 to 5`, grade: "mistake", why: `The smaller bet is no bargain there. With 6 to 5 the house keeps ${cents(edge() + .0136)} of every dollar, here it is ${cents(edge())}.`, act() { E.t = { ...E.t, R: B.rules({ ...E.t.R, bj: 1.2 }), good: false }; E.T = null; } },
    { label: `Keep the seat and go on with ${cash(E.bet)}`, grade: "best", why: "Nobody can make you bet more. Just remember: once you get up, the new limit counts for you too." }] }) },
  { id: "beer", ask: () => ({ title: "The third beer", lesson: "pro-head", text: "Drinks are free for players here, and the waiter is already on the way with your third beer.", options: [
    { label: "Thank you, I will take it", grade: "mistake", why: `It is not free. If it leads to one wrong move in ten hands, it costs you about ${about(.01 * E.bet * E.t.pace)} an hour.`, act() { E.beer = .01; } },
    { label: "A glass of water, please", grade: "best", why: "The same waiter, the same price, and you still know the chart in the last hour." },
    { label: "Take it and stop playing for tonight", grade: "ok", why: "That works too. A drink and the cards only go together one after the other.", act() { E.step = 98; } }] }) },
  { id: "tip", when: () => E.money >= 60 + 8 * E.bet, ask: () => ({ title: "A friendly dealer", lesson: "casino-manners", text: "The dealer has answered all your questions with a smile and is about to go on a break. Do you leave a tip?", options: [
    { label: "Nothing", grade: "ok", why: "Nobody will chase you, and in many countries that is normal. In the United States dealers live largely on tips." },
    { label: "A $5 chip", grade: "best", why: "A small chip now and then is a kind thank-you, and nobody expects more. Outside the United States, do what the others do.", act() { pay(-5); } },
    { label: "$50, because the whole table is watching", grade: "mistake", why: `A tip says thank you. It is not a test. To compare: the cards cost you about ${about(edge() * E.bet * E.t.pace)} an hour on average.`, act() { pay(-50); } }] }) },
  { id: "payment", ask: () => { const b = E.bet; return { title: "Paid too little", lesson: "casino-manners", text: `You double, you win, and **${cash(2 * b)}** lie in your circle. The dealer pays you ${cash(b)} and reaches for the cards.`, options: [
    { label: `Let it go, it is only ${cash(b)}`, grade: "mistake", why: "It is your money, and nobody minds a quiet question. Once the next round starts, it is hard to prove.", act() { pay(b, b); } },
    { label: "Take the missing chips yourself", grade: "mistake", why: "Never touch the casino's chips. Even when you are right, it looks like theft.", act() { pay(b, b); return "The pit boss comes over, and you have to put them back."; } },
    { label: "Ask at once whether the dealer can check it", grade: "best", why: "Calmly, before the next round. The cards still lie there, and it is put right in seconds.", act() { pay(2 * b, 0); return `You get all **${cash(2 * b)}**.`; } }] }; } },
  { id: "friend", when: () => E.money >= 100 + 4 * E.bet, ask: () => ({ title: "A friend without chips", lesson: "casino-budget", text: "Your friend has lost everything and comes over to your table. \"Can you lend me $100? I will win it back in no time.\"", options: [
    { label: "No, but let us get something to eat later", grade: "best", why: "The money for tonight is gone, and that is where the evening at the tables ends. You help more with your company." },
    { label: "$20, and that is all", grade: "ok", why: "Kind, and small enough to forget about. Do not expect it back tonight.", act() { pay(-20); } },
    { label: "Here you are", grade: "mistake", why: "Now two people play with the money that was meant for one, and nobody can win back money on demand.", act() { pay(-100); } }] }) },
  { id: "card", ask: () => ({ title: "A card for players", text: "An employee offers you the casino's card. It is free, and every bet collects points for meals and hotel rooms.", options: [
    { label: "Take it and bet more, for the points", grade: "mistake", why: "The points give back a small part of what the bigger bets cost you. The rest stays with the casino.", act() { E.bet *= 2; } },
    { label: "Take it and play exactly as before", grade: "best", why: "Free is fine, as long as you change nothing for it. Casinos give these cards because many people do." },
    { label: "No, thanks", grade: "ok", why: "Fine as well. You miss a free coffee, and the casino learns a little less about you." }] }) },
  { id: "phone", ask: () => ({ title: "Your phone rings", lesson: "casino-manners", text: "It is your best friend, and the cards are just being dealt.", options: [
    { label: "Answer it at the table, but quickly", grade: "mistake", why: "Most casinos do not allow phones at the table. The dealer has to stop the round, and everybody waits for you." },
    { label: "Let it ring in your pocket", grade: "ok", why: "Nobody minds it once. Next time, switch it to silent before you sit down." },
    { label: "Play the hand, then step away and call back", grade: "best", why: "The round takes a minute. Leave your chips where they are, and your seat waits for you." }] }) },
  { id: "system", when: () => E.money >= 8 * E.bet, ask: () => { let k = 1; while (E.bet * 2 ** k <= E.money - E.bet * (2 ** k - 1)) k++; const p = .5245, often = Math.round((1 - p ** k) / ((1 - p) * p ** k) / .912); return { title: "A sure thing", lesson: "odds-systems", text: "At the bar somebody explains their system to you: \"Double your bet after every loss. One win, and everything is back. It cannot fail!\"", options: [
    { label: "Listen politely and change nothing", grade: "best", why: "No order of bets turns a small minus into a plus. The many small wins are paid for with a few very big losses." },
    { label: "Ask why they are not rich yet", grade: "ok", why: "A fair question. It only starts a long discussion that nobody wins." },
    { label: "Try it for the next hour", grade: "mistake", why: `After ${plural(k, "loss", "losses")} in a row the next bet would have to be ${cash(E.bet * 2 ** k)}, and you would have ${cash(E.money - E.bet * (2 ** k - 1))} left. That comes about once in ${often} rounds.`, act() { E.system = true; } }] }; } }
];

/* ---------- a decision away from the cards ---------- */
// o: { title, text, art, after (the picture with the answer), lesson, whole (the reasons already say it all), options: [{ label, grade, why, act }] }. act changes the evening and may return a sentence. done: what moves on once it is answered
function question(o, done) {
  asked = o; el.innerHTML = `<section class="st-glass st-panel round"><h2>${esc(o.title)}</h2>${o.art ? `<div class="art">${o.art}</div>` : ""}<p class="q story">${md(o.text)}</p><div class="opts list">${o.options.map((x, i) => `<button type="button" class="st-btn glass" data-i="${i}">${esc(x.label)}</button>`).join("")}</div><div class="after" aria-live="polite"></div></section>`;
  const box = el.firstChild, top = o.options.find(x => x.grade === "best"); UI.nameAnswers(box);
  $$("[data-i]", box).forEach((b, i) => b.onclick = () => {
    const x = o.options[i], said = x.act && x.act() || ""; (done || (() => { E.step++; }))(); $$("[data-i]", box).forEach((y, k) => { y.disabled = true; y.classList.add(k === i ? { best: "right", ok: "fine", mistake: "wrong" }[x.grade] : o.options[k] === top ? "right" : "rest"); });
    E.made.push({ g: x.grade, lesson: o.lesson }); St.answer("spots", x.grade === "best", { best: 5, ok: 2, mistake: 0 }[x.grade]); if (o.after) $(".art", box).innerHTML = o.after;
    $(".after", box).innerHTML = `<div class="feedback"><p>${gradePill(x.grade)}</p><p>${md(x.why)} ${md(said)}</p>${x !== top && top && !o.whole ? `<p><b>Better: ${esc(top.label)}.</b> ${md(top.why)}</p>` : ""}</div><div class="st-actions"><button type="button" class="st-btn primary" data-next>Go on</button></div>`; side(); onward($("[data-next]", box));
  });
}
const onward = b => { b.onclick = () => { go(); el.scrollIntoView({ block: "start" }); const f = $("button:not(:disabled)", el); if (f) f.focus({ preventScroll: true }); }; b.focus({ preventScroll: true }); b.scrollIntoView({ block: "nearest" }); };

/* ---------- the steps of the evening ---------- */
const STEP = {
  table() {
    const q = E.q; question({ title: "Three tables", art: q.art, after: q.artAfter, whole: true, lesson: "rules-pick-table", text: `It is nine in the evening. You have **${cash(CASH)}** with you, and that is all that tonight may cost. Three tables have a free seat. Where do you sit down?`,
      options: q.tables.map(t => ({ label: `Table ${t.name}`, grade: t === q.best ? "best" : t.good && CASH / t.min >= 20 ? "ok" : "mistake", why: q.why, act() { E.t = t; } })) });
  },
  bet() {
    const t = E.t, L = { 5: [5, 15, 25], 10: [10, 25, 50], 15: [15, 25, 50], 25: [25, 50, 100], 50: [50, 100, 150] }[t.min] || [t.min, 2 * t.min, 5 * t.min];
    question({ title: "Your bet", lesson: "casino-budget", text: "You change $100 into chips and leave the rest in your pocket. How much do you put on each hand?", options: L.map(b => {
      const n = Math.floor(CASH / b), least = b === t.min, top = least && t === E.q.best, g = n >= 30 || top ? "best" : n >= 15 || least ? "ok" : "mistake";
      return { label: `${cash(b)} a hand`, grade: g, act() { E.bet = b; }, why: n >= 30 ? `You have ${n} of these bets with you. That gets you through an ordinary bad run.` : g === "mistake" ? `You only have ${n} of these bets with you. Half an hour of bad luck, and the evening is over.` : n < 15 ? `It is the smallest bet here, and still you only have ${n} of them with you. This table is too expensive for tonight.` : top ? `The smallest bet at the best table. You have ${n} of these bets with you: enough for most evenings, but not for every one.` : `You have ${n} of these bets with you. It can work, but one bad hour may end the evening early.` };
    }) });
  },
  // five hands with real cards. A hand that is left halfway is dealt again
  hands() {
    const T = E.T || (E.T = R.create({ rules: E.t.R, seats: [{ name: "You", you: true, chips: E.money }], min: E.t.min, pen: .75 })), me = T.seats[0]; let was = new Set(), cost = 0;
    el.innerHTML = '<div class="stack"><div class="ev-felt"></div><div class="action-bar"></div><div class="ev-talk" aria-live="polite"></div></div>'; const cloth = $(".ev-felt", el), bar = $(".action-bar", el), talk = $(".ev-talk", el);
    window.Sound.start("evening"); const show = () => { window.Sound.table("evening", T, [0]); const now = Bd.places(T), fresh = new Set(now.filter(p => !was.has(p))); was = new Set(now); cloth.innerHTML = Bd.html(T, { me: 0, fresh }); };
    const buttons = (L, f) => { bar.innerHTML = L.map(([a, name]) => `<button type="button" class="st-btn ${L.length > 1 ? "glass" : "primary"}" data-act="${a}">${name}</button>`).join(""); $$("button", bar).forEach(b => b.onclick = () => f(b.dataset.act)); $("button", bar).focus({ preventScroll: true }); };
    const judge = g => { E.made.push({ g: g.grade, lesson: (C.TOPICS[g.topic] || [])[1] }); if (g.grade !== "best") { cost += g.cost; E.wrong += g.cost; } talk.innerHTML = `<p>${gradePill(g.grade)} ${esc(g.why)}</p>`; };
    const turn = () => {
      show();
      if (T.phase === "ins" && !R.insurable(me)) { talk.innerHTML = "<p>The dealer offers insurance. All your chips are in the bet, and you miss nothing.</p>"; R.insure(T, [0]); return turn(); }
      if (T.phase === "ins") return buttons([["no", "No insurance"], ["yes", `Insurance for ${cash(E.bet / 2)}`]], a => { judge(C.gradeInsurance(a === "yes", null, T.rules, B.score(me.hands[0].cards).bj)); R.insure(T, [a === "yes" ? E.bet / 2 : 0]); turn(); });
      if (T.phase === "play") { const h = R.hand(T), can = R.legal(T); return buttons(["hit", "stand", "double", "split", "surrender"].filter(a => can[a]).map(a => [a, B.ACTNAME[a]]), a => { judge(C.grade(h.cards.slice(), R.up(T), T.rules, can, a)); R.act(T, a); turn(); }); }
      if (T.phase === "dealer") { bar.innerHTML = '<button type="button" class="st-btn glass" disabled>The dealer plays</button>'; setTimeout(dealer, 650); } else over();
    };
    const dealer = () => { if (!cloth.isConnected) return; R.dealerStep(T); show(); if (T.phase === "dealer") setTimeout(dealer, 650); else over(); };
    const over = () => {
      E.money = me.chips; E.hands++; E.k++; pass(1, E.bet, cost); cost = 0; const end = E.k >= HANDS || E.money < E.t.min; if (end) { E.k = 0; E.step++; } side();
      talk.insertAdjacentHTML("beforeend", `<p><b class="${tone(me.net)}">${me.net ? sign(me.net) : "Push"}</b> ${esc(Bd.told(R.record(T, 0)))}</p>`); buttons([["next", end ? "Go on" : `Hand ${E.k + 1} of ${HANDS}`]], () => { if (end) { go(); el.scrollIntoView({ block: "start" }); } else deal(); });
    };
    const deal = () => { if (E.bet > E.money) E.bet = E.t.min; me.chips = E.money; was = new Set(); talk.innerHTML = ""; R.deal(T, [E.bet]); turn(); }; deal();
  },
  event() {
    let e = EVENTS.find(x => x.id === E.now); if (!e) { const L = EVENTS.filter(x => !E.seen.includes(x.id) && (!x.when || x.when())), F = L.filter(x => x.first), P = F.length ? F : L; e = P[Math.floor(Math.random() * P.length)]; E.seen.push(E.now = e.id); }
    question(e.ask(), () => { E.step++; E.now = ""; });
  },
  // the rest of the hour, or a few more rounds at the end. The mistakes from the hands happen in these rounds as well
  rest(more) {
    const t = E.t, goal = more || Math.max(1, Math.round((E.hour + 1 - E.at) * t.pace)), slip = Math.min(.08, E.wrong / Math.max(1, E.hands) + E.beer), drift = B.edge(t.R) - EDGE - (t.R.bj - 1.5) * .0453, was = E.money, from = E.at, each = Math.max(1, Math.round(goal / 14)); let m = was, n = 0, bets = 0, up = 1, most = 0, extra = 0;
    while (n < goal && m >= t.min) {
      const b = Math.min(m, (m >= E.bet ? E.bet : t.min) * up), x = draw(); m = Math.max(0, m + b * ((x === 1.5 ? t.R.bj : x) + drift - slip)); most = Math.max(most, b); bets += b; if (E.system) up = x < 0 ? up * 2 : x > 0 ? 1 : up;
      if (E.side && m >= E.side) { const w = Math.random() < SIDE ? 9 * E.side : -E.side; m += w; extra += w; E.cost.more += E.side * SIDECOST; } n++; if (n % each === 0 && n < goal) E.line.push([from + n / t.pace, m]);
    }
    E.money = Math.round(m); pass(n, bets, slip); if (more) E.extra = 0; else { E.step++; E.hour++; if (n === goal) E.at = E.hour; } side(); const d = E.money - was, lost = slip * bets, sys = E.system; E.system = false;
    el.innerHTML = `<section class="st-glass st-panel round"><h2>${more ? "The last rounds" : n < goal ? "An early end" : `${["One hour", "Two hours", "Three hours"][E.hour - 1]} played`} <small>${time()}</small></h2><div class="ev-sum"><span class="eq ${tone(d)}">${d ? sign(d) : "$0"}</span><p class="q story">${plural(n, "more round")} went by${n < goal ? ", and then your money was gone" : ""}.${lost >= 1 ? ` ${E.beer ? "Mistakes, with some help from the beer, cost" : "The mistakes from your hands happened there too and cost"} about ${about(lost)} of it.` : ""}${E.side ? ` The side bet ${extra < 0 ? "lost" : "won"} ${cash(Math.abs(extra))}.` : ""}${sys ? ` With the system your biggest bet was ${cash(Math.round(most))}.` : ""}</p></div>${graph()}<div class="st-actions"><button type="button" class="st-btn primary" data-next>Go on</button></div></section>`; onward($("[data-next]", el));
  },
  clock() {
    const d = Math.round(E.money - E.brought); question({ title: "Time to go", lesson: "casino-budget", text: `It is ${time()}, and the time you had planned is over. You are ${d ? `**${cash(Math.abs(d))} ${d < 0 ? "down" : "up"}**` : "exactly even"}. The dealer looks at you and waits for your bet.`, options: [
      { label: d < 0 ? "One more hour, it has to turn around" : "One more hour, it is going so well", grade: "mistake", why: `The cards do not know how your evening went. One more hour costs as much as the others did, and you are tired now.`, act() { E.extra = Math.round(E.t.pace); } },
      { label: "Ten more rounds, then home", grade: "ok", why: "That costs little, as long as it really stays at ten.", act() { E.extra = 10; } },
      { label: "Cash in and go home", grade: "best", why: d < 0 ? "You knew the price before you came. It was an evening out, and it is paid for." : "You keep what you have won, and you end the evening the way you planned it." }] });
  }
};
function broke() {
  if (E.brought >= CASH + 400) { E.step = 99; return go(); }
  question({ title: "The cash machine", lesson: "casino-budget", text: `${E.money ? `You are down to ${cash(E.money)}, too little for another hand.` : `The ${cash(E.brought)} are gone.`} It is ${time()}. Next to the door there is a cash machine.`, options: [
    { label: "Another $200, the luck has to turn", grade: "mistake", why: "New money is a new bet at the same odds, made in a worse mood. The limit from this afternoon was the better idea.", act() { E.money += 200; E.brought += 200; } },
    { label: "Go home, that was the price of the evening", grade: "best", why: "This is what the limit is for. You lost what you were ready to lose, and not a dollar more.", act() { E.step = 99; } },
    { label: "Stay a while and watch the others", grade: "ok", why: "That costs nothing, as long as your bank card stays in your pocket.", act() { E.step = 99; } }] }, () => {});
}
function go() {
  if (!el || !el.isConnected) return; if (!E) return intro(); if (E.bet > E.money) E.bet = E.t.min; side(); if (E.extra) { if (E.money >= E.t.min) return STEP.rest(E.extra); E.extra = 0; }
  const s = PLAN[E.step]; if (!s) return report(); if (E.bet && E.money < E.t.min) return broke(); STEP[s]();
}

/* ---------- the page ---------- */
// the money over the evening, with a line where it started
function graph() {
  const W = 320, H = 110, end = Math.max(HOURS, E.at), V = E.line.map(p => p[1]).concat(E.brought), hi = Math.max(...V) + 15, lo = Math.min(...V) - 15, x = t => (6 + t / end * (W - 12)).toFixed(1), y = v => (6 + (hi - v) / (hi - lo) * (H - 12)).toFixed(1);
  return `<svg class="paths" viewBox="0 0 ${W} ${H}" role="img" aria-label="Your money over the evening, from ${cash(CASH)} to ${cash(E.money)}"><line x1="0" x2="${W}" y1="${y(E.brought)}" y2="${y(E.brought)}"/><polyline class="${E.money < E.brought ? "dn" : "up"}" points="${E.line.map(([t, v]) => `${x(t)},${y(v)}`).join(" ")}"/></svg>`;
}
function side() {
  const box = $("#ev-side"), t = E && E.t; if (!box) return; $("#ev-clock").textContent = t ? time() : ""; if (!t) { box.innerHTML = ""; return; } const d = E.money - E.brought;
  box.innerHTML = `<section class="st-glass st-panel"><h2>Your money</h2><div class="st-tiles three"><div><b>${cash(E.money)}</b><small>Left</small></div><div><b class="${tone(d)}">${d ? sign(d) : "$0"}</b><small>So far</small></div><div><b>${cash(E.bet || t.min)}</b><small>A hand</small></div></div>${graph()}<p class="note">Table ${t.name}: blackjack pays ${t.good ? "3 to 2" : "6 to 5"}, the dealer ${t.R.s17 ? "stands on" : "hits"} soft 17.</p></section>`;
}
function intro() {
  const b = read(); el.innerHTML = `<section class="st-glass st-panel round"><h2>Three hours with ${cash(CASH)} <small>About 10 minutes</small></h2><ul class="goals big"><li>You choose the table and the bet, and you play fifteen hands yourself. The rounds in between pass quickly.</li><li>The casino does the rest: offers, neighbors, free drinks, good luck and bad luck. You decide what you do about it.</li><li>At the end you see what your choices cost and what was only luck.</li></ul>${b.n ? `<p class="note">${plural(b.n, "evening")} so far. In the best one, ${b.best}% of your decisions were right.</p>` : ""}<div class="st-actions"><button type="button" class="st-btn primary">Walk in</button></div></section>`; $("button", el).onclick = () => { begin(); go(); };
}
function report() {
  const d = Math.round(E.money - E.brought), c = E.cost, n = E.made.length, right = E.made.filter(m => m.g === "best").length, share = Math.round(right / n * 100), own = c.table + c.bets + c.play + c.more, b = read(), { byId } = pg(), again = [...new Set(E.made.filter(m => m.g === "mistake" && byId[m.lesson]).map(m => m.lesson))].slice(0, 5);
  const rows = [["What such an evening costs anyway", "The best table, the smallest bet, no mistakes", c.best], ["Your table", "Compared with the best one of the three", c.table], ["Bigger bets", "Everything above the smallest bet", c.bets], ["Mistakes with the cards", "In your hands, and the same ones in the rounds between them", c.play], ["Extras", "Side bets, tips and other things you said yes to", c.more]].map((r, i) => [r[0], r[1], -Math.round(r[2]), !i]).filter(r => r[3] || r[2] < 0), luck = d - rows.reduce((a, r) => a + r[2], 0);
  try { localStorage.setItem(KEY, JSON.stringify({ n: (b.n || 0) + 1, best: Math.max(b.best || 0, share) })); } catch (e) {} St.addXp(10 + Math.round(share / 10));
  el.innerHTML = `<div class="stack"><div class="ev-end"></div><section class="st-glass st-panel"><h2>Where the money went <small>on average</small></h2><div class="ev-rows">${[...rows, ["Luck", luck < 0 ? "The cards were against you" : luck ? "The cards were on your side" : "Neither good nor bad", luck], ["Your evening", "", d]].map(r => `<div><span><b>${r[0]}</b>${r[1] ? `<small>${r[1]}</small>` : ""}</span><b class="${tone(r[2])}">${r[2] ? sign(r[2]) : "$0"}</b></div>`).join("")}</div>${graph()}</section></div>`; $("#ev-side").innerHTML = again.length ? `<section class="st-glass st-panel"><h2>Look at these again</h2><div class="st-actions">${again.map(id => `<a class="st-btn glass small" href="#lesson-${id}">${esc(byId[id].title)}</a>`).join("")}</div></section>` : "";
  window.Drills.result($(".ev-end", el), { kicker: "Home again", score: d ? sign(d) : "$0", sub: `You brought ${cash(E.brought)} and take ${cash(Math.round(E.money))} home`, line: `**${right} of ${n}** decisions were the best ones. ${own < 1 ? "Your choices cost nothing extra. Everything else was luck." : `Your own choices cost about ${about(own)}. The rest was luck.`}`, actions: [["Another evening", () => { begin(); go(); el.scrollIntoView({ block: "start" }); }], ["All tables", () => { location.hash = "play"; }]] }); E = null;
}
// what the coach hears when the student asks something in the middle of the evening
function told() {
  if (!E) return 'The student is at the door of "One evening at the casino": a game of three simulated hours with $300, in which they pick a table, play fifteen hands and decide about offers, other players, drinks and bets.'; if (!E.t) return `The student plays "One evening at the casino" and has to pick one of three tables with $300 for the evening. ${E.q.tables.map(t => `Table ${t.name}: smallest bet ${cash(t.min)}, blackjack pays ${t.good ? "3 to 2" : "6 to 5"}, ${plural(t.R.decks, "deck")}, dealer ${t.R.s17 ? "stands on" : "hits"} soft 17, ${plural(t.at, "player")} there`).join(". ")}.`;
  const T = E.T, s = T && T.seats[0], play = !!$(".ev-felt", el) && s && s.hands.length, open = !!$("[data-i]:not(:disabled)", el), start = `The student plays "One evening at the casino", three simulated hours that began with ${cash(E.brought)}. It is ${time()}, they have ${cash(E.money)} left and bet ${cash(E.bet || E.t.min)} a hand. Blackjack pays ${E.t.good ? "3 to 2" : "6 to 5"} here and the dealer ${E.t.R.s17 ? "stands on" : "hits"} soft 17.`;
  return `${start} ${play ? T.phase === "over" ? `The last hand is over: ${Bd.told(R.record(T, 0))}` : `Their cards: ${s.hands.map(h => h.cards.map(B.label).join(" ")).join(" and ")}. The dealer shows ${B.UPNAME[R.up(T)]}.` : asked && $("[data-i]", el) ? `On the screen: ${asked.text.replace(/\*\*/g, "")} The answers: ${asked.options.map(o => o.label).join(" / ")}. ${open ? "They have not answered yet, so help them think and do not simply name the best answer." : "They have answered already."}` : ""}`;
}
function page() {
  const { view, room, light, back } = pg(); light("#7a1f5c", "#0e6b45");
  window.Ask.item = { kind: "evening", name: "Your evening", get text() { return told(); }, ask: ["What should I think about here?", "How much does an evening like this cost?"] }; view.innerHTML = room(`<div class="ev-head">${back("play", "Tables")}<h1>One evening at the casino</h1><span class="count" id="ev-clock"></span>${window.Sound.button()}</div><div class="play-grid full"><div id="drill"></div><aside class="stack" id="ev-side"></aside></div>`, "page-room table-room"); el = $("#drill"); go();
}
const card = () => { const b = read().best; return `<a class="tablecard" style="--accent:#7a1f5c;--accent-2:#8a6a12" href="#evening"><span class="mini-bj" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>${fan(["Qh", "Ks"])}<span class="tc-text"><b>One evening</b><small>Three hours in ten minutes: pick a table, play, keep your head</small></span>${b ? `<span class="st-pill">Best: ${b}%</span>` : ""}</a>`; };
pages.push({ re: /^evening$/, tab: "play", run: page });
window.Evening = { card, done: () => !!read().n, get now() { return E; }, get asked() { return asked; } };
})();
