/* Training drills. A drill makes questions; run() plays a round of them and shows the score. */
(function () {
"use strict";
const P = window.BJ, C = window.Coach, { $, $$, esc, md, num, plural, capital, cards, hand, felt, totalOf, icon, say, nameAnswers } = window.UI;
const pickFrom = (a, r) => a[Math.floor(r() * a.length)];
const shuffled = (a, r) => P.shuffle(a.slice(), r);
const sg = n => n > 0 ? "+" + num(n) : n < 0 ? "\u2212" + num(-n) : "0";

// four numbers with the right one in a random place: wrong ones come from below and above it
function around(right, below, above, r) {
  const lo = shuffled([...new Set(below)].filter(x => x < right), r), hi = shuffled([...new Set(above)].filter(x => x > right), r);
  const n = Math.min(lo.length, Math.max(3 - hi.length, Math.floor(r() * 4))), L = [...lo.slice(0, n), right, ...hi.slice(0, 3 - n)].sort((a, b) => a - b);
  return { list: L, at: L.indexOf(right) };
}
const suit = (r, k) => "shdc"[(Math.floor(r() * 4) + (k || 0)) % 4], cardOf = (v, r, k) => (v === 1 ? "A" : v === 10 ? pickFrom(["T", "J", "Q", "K"], r) : String(v)) + suit(r, k);

/* ---------- question makers: each returns {q, art, options, answer, why, artAfter} ---------- */
const SCHOOL = P.rules({ ls: true }), PLAIN = P.rules({ ls: false }), SIGN = r => `<p class="drill-sign">${plural(r.decks, "deck")} \u00b7 dealer ${r.s17 ? "stands on" : "hits"} soft 17 \u00b7 ${r.ls ? "surrender allowed" : "no surrender"}${r.dbl === "any" ? "" : ` \u00b7 double only ${r.dbl === "9-11" ? "9 to 11" : "10 and 11"}`}${r.das ? "" : " \u00b7 no double after a split"}${r.peek ? "" : " \u00b7 second card last"}</p>`;
// one hand against one dealer card, answered by the chart
function decision(r, h, up, rules, acts, tc) {
  const can = { hit: true, stand: true, double: P.canDouble(h, rules, false), split: P.isPair(h), surrender: rules.ls && h.length === 2 }, A = C.advise(h, up, rules, can, tc), u = cardOf(up, r);
  return { q: tc == null ? `${capital(P.describe(h))} against ${P.UPNAME[up]}. What do you do?` : `The true count is **${sg(tc)}**. ${capital(P.describe(h))} against ${P.UPNAME[up]}: what do you do?`, art: SIGN(rules) + felt({ up: u, hero: h, rules, fresh: true }), options: acts.map(a => P.ACTNAME[a]), answer: acts.indexOf(A.act), cols: acts.length === 3 ? 3 : 0, why: A.why, A, same: `${P.describe(h)} ${up} ${tc}`, cell: tc == null ? P.square(h, up, rules, can) : null };
}
// the easy cells of the chart come up less often than the ones people get wrong
const tough = (A, r) => { const v = Object.values(A.v).sort((a, b) => b - a), gap = v[0] - v[1]; return gap < .25 || r() < .3; };
const again = (r, mk) => { for (let i = 0; i < 40; i++) { const x = mk(); if (x && x.answer >= 0 && tough(x.A, r)) return x; } return mk(); };
const hardOf = (t, r) => { for (;;) { const a = 2 + Math.floor(r() * 9), b = t - a; if (b < 2 || b > 10 || a === b) continue; return [cardOf(a, r), cardOf(b, r, 1)]; } };
// cards for a square of the chart, named as in bj.js: "16-10", "A7-6", "88-1". A stiff total is sometimes made of three cards
function handFor(key, r) {
  const row = key.split("-")[0], pair = row === "AA" ? 1 : row === "TT" ? 10 : row !== "11" && row[0] === row[1] ? +row[0] : 0; if (pair) return [cardOf(pair, r), cardOf(pair, r, 1)]; if (row[0] === "A") return [cardOf(1, r), cardOf(+row[1], r, 1)];
  const t = row === "17" ? pickFrom([17, 17, 17, 18, 19], r) : row === "8" ? pickFrom([5, 6, 7, 8, 8], r) : +row; if (t > 11 && t < 17 && r() < .3) for (;;) { const a = 2 + Math.floor(r() * 4), b = 2 + Math.floor(r() * 4), c = t - a - b; if (c > 1 && c < 11) return [cardOf(a, r), cardOf(b, r, 1), cardOf(c, r, 2)]; } return hardOf(t, r);
}
const SAID = ["", "This square comes back soon.", "Right once more in a row, and this square is solid.", "This square of your chart is solid now."];
const squareQ = (key, r) => { const h = handFor(key, r), x = decision(r, h, +key.split("-")[1], PLAIN, P.isPair(h) ? ["split", "hit", "stand", "double"] : ["hit", "stand", "double"]); return { ...x, cell: key, after: () => `<p class="note">${SAID[window.MyChart.level(key)]}</p>` }; };
// three tables of one casino, for "Pick a table". PACE: rounds an hour by the number of players who are there already
const PACE = [200, 135, 100, 80, 70, 60, 50], hourly = x => { const h = Math.max(1, Math.round(x * 2)) / 2; return "$" + (h % 1 ? h.toFixed(2) : h); };
const signs = (L, best) => `<div class="pk-signs">${L.map(t => `<div class="pk-sign ${t === best ? "on" : ""}"><b>Table ${t.name}</b><span class="eq">$${t.min}</span><small>smallest bet</small><ul><li>Blackjack pays ${t.good ? "3 to 2" : "6 to 5"}</li><li>Dealer ${t.R.s17 ? "stands on all 17s" : "hits soft 17"}</li><li>${plural(t.R.decks, "deck")}</li><li>${t.R.das ? "Double after a split" : "No double after a split"}</li><li>${t.R.ls ? "Surrender" : "No surrender"}</li></ul><small>${t.at ? `${plural(t.at, "player")} there` : "Nobody there yet"}</small>${best !== undefined ? `<em>${hourly(t.cost)} an hour</em>` : ""}</div>`).join("")}</div>`;
/* "The better hand": what each of two hands is worth when it is played well, and why one of them is worth more */
const usd = v => { const x = Math.round(v * 100); return (x < 0 ? "\u2212" : x ? "+" : "") + "$" + Math.abs(x); };
function reasonFor(a, b) { // a is worth more than b: { h, act, s: score }
  const t = a.s.t, less = t < b.s.t, start = s => less ? "The smaller total, but " + s : capital(s), safe = "one more card cannot bust it";
  if (a.act === "split") return start("the pair turns into two hands with a better start."); if (a.act === "stand") return t < 17 ? "You leave this one alone and hope for a bust, and you can do the same with the other." : t === 17 ? "A 17 is finished, and it ties with a dealer's 17." : `${a.s.soft ? "A soft" : t === 18 ? "An" : "A"} ${t} is finished, and it already beats many of the dealer's results.`;
  if (a.act === "double") return start(safe + ", and you may put out a second bet."); if (a.s.soft) return start(`the ace can count 1 or 11, so ${safe}.`);
  return t < 12 ? start(`${safe}${t > 7 ? `, and a ten makes it ${t + 10}` : ""}.`) : less ? `Both have to draw, and fewer cards bust the ${t}.` : "Neither is good, but this one starts closer to 21.";
}
/* "Table talk": a meaning, and the word for it. Words that mean nearly the same are never offered together, and a topic joins when its course has begun */
const TWINS = ["21|Twenty-one|Blackjack|Natural", "Cage|Cashier", "Betting circle|Box|Wager", "Face card|Paint|Ten-value card|High card", "House|Dealer|Bank", "Edge|House edge|Advantage player", "Expected value|EV", "Back-counting|Wonging", "Cover|Camouflage", "Back-off|Barred|Heat", "Variance|Swing|Standard deviation", "Table minimum|Limit|Unit", "Chart|Basic strategy|Strategy card", "Index|Index play", "Press|Progression|Martingale", "Hard hand|Stiff hand", "Shuffle|Shuffle up|Cut", "Count|Running count|True count|Card counting|Hi-Lo", "Wager|Action", "Third base|Last to act", "Free Bet|Blackjack Switch|Push on 22", "Surrender|Early surrender", "Surrender|Late surrender", "Double|Soft double", "Split|Resplit|Resplit aces (RSA)", "Side bet|Insurance|Perfect Pairs|21+3", "Self-exclusion|Block list", "Ramp|Spread", "Buy-in|Bankroll"].map(x => x.split("|"));
const TOPIC = { strategy: "hard-stiff", rules: "rules-dealer-seventeen", math: "odds-chance", counting: "count-running", tournament: "pro-tournaments" }, plainWord = t => t.replace(/ \(.*/, "");
// things you do, people, and everything else: the wrong words are of the same sort as the right one
const sort = g => /^To /.test(g.def) ? 1 : /^[^.]*\b(person|somebody|player) (who|with)\b/i.test(g.def) ? 2 : 0;
const named = (t, text) => new RegExp("(^|[^a-z0-9])" + plainWord(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(e?s)?($|[^a-z0-9])", "i").test(text);
function wordQ(term, r) {
  const G = window.School.glossary, g = G.find(x => x.term === term); if (!g) return null; const said = g.def.match(/[^.!?]+[.!?]+/g) || [g.def], clean = said.filter(s => !named(term, s)).join("").trim(); if (!clean) return null; // the word itself would give it away
  const fits = x => x.term !== term && x.term !== "EV" && !named(x.term, clean) && !TWINS.some(t => t.includes(term) && t.includes(x.term)), all = shuffled(G.filter(fits), r).map(x => [(sort(x) === sort(g) ? 0 : 2) + (x.tag === g.tag ? 0 : 1), x]).sort((a, b) => a[0] - b[0]), L = []; for (const [, x] of all) if (L.length < 3 && !L.includes(x) && !L.some(y => TWINS.some(t => t.includes(x.term) && t.includes(y.term)))) L.push(x);
  const o = shuffled([g, ...L], r), art = w => `<div class="felt saying">${w ? `<b>${esc(term)}</b>` : ""}<p>${esc(w ? g.def : clean)}</p></div>`;
  return { q: "What is the word for this?", art: art(false), artAfter: art(true), options: o.map(x => x.term), answer: o.indexOf(g), why: `The word is **${term}**.`, after: (ok, i) => ok || !o[i] ? "" : `<p class="note"><b>${esc(o[i].term)}:</b> ${esc(o[i].def)}</p>`, same: term, key: "word:" + term };
}
const make = {
  better(r) {
    for (;;) {
      const up = pickFrom(P.UPS, r), L = [0, 1].map(() => { const k = r(), v = 1 + Math.floor(r() * 10), h = k < .22 ? [cardOf(1, r), cardOf(2 + Math.floor(r() * 8), r, 1)] : k < .4 ? [cardOf(v, r), cardOf(v, r, 1)] : hardOf(5 + Math.floor(r() * 15), r); return { h, s: P.score(h) }; }), name = L.map(x => P.describe(x.h)); if (name[0] === name[1]) continue;
      L.forEach(x => { const A = C.advise(x.h, up, PLAIN); x.act = A.act; x.v = A.v[A.act]; }); const i = L[0].v > L[1].v ? 0 : 1, a = L[i], b = L[1 - i], gap = a.v - b.v, trap = a.s.t < b.s.t; if (gap < .07 || gap > (trap ? .8 : .45) || !trap && r() < .7 || trap && a.act === "stand") continue;
      const u = cardOf(up, r), two = L.map(x => x.h), line = (x, k) => `<li${k === i ? ' class="on"' : ""}><b>Hand ${"AB"[k]}</b><span>${capital(name[k])}: ${P.ACTNAME[x.act].toLowerCase()}</span><em>${usd(x.v)}</em></li>`;
      return { q: `The dealer shows ${P.UPNAME[up]}. Which hand would you rather have?`, art: SIGN(PLAIN) + felt({ up: u, rules: PLAIN, two, fresh: true }), artAfter: SIGN(PLAIN) + felt({ up: u, rules: PLAIN, two, on: i }), options: ["Hand A", "Hand B"], answer: i, why: `**Hand ${"AB"[i]}.** ${reasonFor(a, b)}`, after: `<ul class="worth">${L.map(line).join("")}</ul><p class="note">The best play for each hand, and what it brings on average for every $100 you bet.</p>`, same: name.join(" ") + up, L, up };
    }
  },
  other: r => window.Other.question(r),
  words(r) { const G = window.School.glossary.filter(g => g.term !== "EV" && (!TOPIC[g.tag] || window.Store.s.lessons[TOPIC[g.tag]])); for (;;) { const q = wordQ(pickFrom(G, r).term, r); if (q) return q; } },
  hard: r => again(r, () => { const t = pickFrom([8, 9, 9, 10, 10, 11, 11, 12, 12, 12, 13, 14, 15, 16, 16, 17], r), up = pickFrom(P.UPS, r), h = t > 11 && t < 17 && r() < .3 ? [cardOf(2, r), cardOf(4, r, 1), cardOf(t - 6 > 10 ? 10 : t - 6, r, 2)] : hardOf(t, r); return P.score(h).t === t && !P.score(h).soft ? decision(r, h, up, PLAIN, ["hit", "stand", "double"]) : null; }),
  soft: r => again(r, () => decision(r, [cardOf(1, r), cardOf(pickFrom([2, 3, 4, 5, 6, 6, 7, 7, 7, 7, 8, 9], r), r, 1)], pickFrom(P.UPS, r), PLAIN, ["hit", "stand", "double"])),
  pairs: r => again(r, () => { const v = pickFrom([1, 2, 3, 4, 4, 5, 6, 6, 7, 7, 8, 8, 9, 9, 9, 10], r); return decision(r, [cardOf(v, r), cardOf(v, r, 1)], pickFrom(P.UPS, r), PLAIN, ["split", "hit", "stand", "double"]); }),
  mixed: r => again(r, () => { const k = r(), up = pickFrom(P.UPS, r); if (k < .2) return { ...decision(r, [cardOf(1, r), cardOf(2 + Math.floor(r() * 8), r, 1)], up, SCHOOL, ["hit", "stand", "double", "surrender"]) }; if (k < .45) { const v = 1 + Math.floor(r() * 10); return decision(r, [cardOf(v, r), cardOf(v, r, 1)], up, SCHOOL, ["split", "hit", "stand", "double"]); } return decision(r, hardOf(pickFrom([8, 9, 10, 11, 12, 13, 14, 15, 15, 16, 16, 17], r), r), k > .8 ? pickFrom([9, 10, 1], r) : up, SCHOOL, ["hit", "stand", "double", "surrender"]); }),
  squares: r => squareQ(pickFrom(window.MyChart.SQUARES, r).key, r),
  // your own casino: mostly the squares that its rules change, and now and then one beside them that stays the same
  casino(r) {
    const own = window.Casino, { hot, near } = own.practice(), R = own.rules(), change = !near.length || r() < .65, key = pickFrom(change ? hot : near, r), h = handFor(key, r), up = +key.split("-")[1], old = P.ACTNAME[P.basic(h, up, null, { double: h.length === 2, split: P.isPair(h), surrender: false }).act], x = decision(r, h, up, R, [...(P.isPair(h) ? ["split"] : []), "hit", "stand", "double", ...(R.ls && h.length === 2 ? ["surrender"] : [])]);
    return { ...x, after: () => `<p class="note">${x.options[x.answer] === old ? "This one is the same as in the lessons." : `In the lessons, with other rules: <b>${old.toLowerCase()}</b>.`}</p>` };
  },
  totals(r) {
    for (;;) {
      const n = pickFrom([2, 2, 3, 3, 4, 5], r), h = P.newShoe(1, r).slice(0, n), aces = h.filter(c => P.val(c) === 1).length, s = P.score(h); if (s.bj && r() < .7 || s.t > 26 || n > 2 && s.t < 11 || !aces && r() < .6) continue;
      const right = totalOf(h), L = new Set([right]), more = s.bj ? ["Soft 11", "20", "Soft 20"] : s.bust ? [`${s.t - 10}`, `Bust, ${s.t + 1}`, `${s.t - 1}`] : s.soft ? [String(s.t), `Soft ${s.t - 1}`, `Soft ${Math.min(21, s.t + 1)}`, String(s.t - 10)] : aces ? [`Soft ${s.t}`, `Bust, ${s.t + 10}`, String(s.t + 1)] : [String(s.t + 1), String(s.t - 1), String(s.t + 2)];
      more.forEach(x => { if (L.size < 4) L.add(x); }); const o = shuffled([...L], r);
      return { q: "What is this hand worth?", art: `<div class="felt"><div class="hand big">${cards(h, { size: "lg", fresh: true })}</div></div>`, options: o, answer: o.indexOf(right), why: s.bj ? "An ace and a ten-value card as the first two cards are **blackjack**." : s.bust ? `Every ace counts 1 here and the hand still makes ${s.t}. That is a **bust**.` : s.soft ? `The ace counts 11 and the hand stays at 21 or less, so it is **soft ${s.t}**.` : aces ? `With an ace as 11 it would be ${s.t + 10}, too much. So the ace counts 1: **${s.t}**.` : `Just add: **${s.t}**. Tens and faces count 10.` };
    }
  },
  dealer(r) {
    for (;;) {
      const s17 = r() < .5, d = P.newShoe(1, r), n = pickFrom([2, 2, 3, 4], r), h = d.slice(0, n), s = P.score(h); if (s.bust || s.bj || s.t < 12 || s.t > 19) continue; let on = true; for (let k = 2; k < n; k++) { const b = P.score(h.slice(0, k)); if (b.t > 17 || b.t === 17 && !(b.soft && !s17)) on = false; } if (!on || s.t > 17 && r() < .5) continue; if (!(s.soft && s.t === 17) && r() < .55) continue;
      const draws = s.t < 17 || s.t === 17 && s.soft && !s17;
      return { q: "What does the dealer do now?", art: `<p class="drill-sign">Sign on the table: dealer ${s17 ? "stands on all 17s" : "hits soft 17"}</p>${felt({ dealer: h, fresh: true, totals: false })}`, artAfter: `<p class="drill-sign">Sign on the table: dealer ${s17 ? "stands on all 17s" : "hits soft 17"}</p>${felt({ dealer: h })}`, options: ["Takes a card", "Stands"], answer: draws ? 0 : 1, why: s.t < 17 ? `The dealer has ${s.soft ? "soft " : ""}${s.t}. Under 17 the dealer must always draw.` : s.t === 17 && s.soft ? `This is **soft 17**, the one hand where the sign matters. Here the dealer ${s17 ? "stands" : "draws"}.` : `The dealer has ${s.soft ? "soft " : ""}${s.t}. ${s.t === 17 ? "Hard 17 always stands" : "From 18 up the dealer always stands"}.` };
    }
  },
  payouts(r) {
    const bet = pickFrom([10, 20, 30, 40, 50], r), k = pickFrom(["bj", "bj", "bj65", "win", "double", "push", "ins", "sur", "bjins"], r);
    const X = { bj: [`You bet ${bet} and get a blackjack. The table pays 3 to 2 and the dealer has no blackjack. What do you win?`, bet * 1.5, `3 to 2 means 1.5 times your bet: 1.5 \u00d7 ${bet} = **${bet * 1.5}**. Your own ${bet} comes back too.`], bj65: [`You bet ${bet} and get a blackjack at a table that pays **6 to 5**. What do you win?`, bet * 1.2, `6 to 5 means 1.2 times your bet: 1.2 \u00d7 ${bet} = **${bet * 1.2}**. At a 3 to 2 table it would be ${bet * 1.5}.`], win: [`You bet ${bet} and stand on 19. The dealer busts. What do you win?`, bet, `A normal win pays 1 to 1: **${bet}** for your ${bet}.`], double: [`You bet ${bet}, double, and win. What do you win?`, bet * 2, `Doubling puts another ${bet} out. A win pays 1 to 1 on all of it: **${bet * 2}**.`], push: [`You bet ${bet} and have 20. The dealer has 20 too. What do you win?`, 0, `The same total is a **push**. Your ${bet} comes back and nothing is won or lost.`], ins: [`You bet ${bet} and take insurance for ${bet / 2}. The dealer has blackjack, you have 19. What is your result?`, 0, `You lose your ${bet}. Insurance pays 2 to 1 on ${bet / 2}, which is ${bet}. Together that is **0**.`], sur: [`You bet ${bet} and surrender your 16. What is your result?`, -bet / 2, `Surrender gives up half: **\u2212${bet / 2}**. The other half comes back.`], bjins: [`You bet ${bet} and take insurance for ${bet / 2}. The dealer has no blackjack, and later your 20 beats 18. What is your result?`, bet / 2, `The main bet wins ${bet}. The insurance bet of ${bet / 2} is lost. Together **+${bet / 2}**.`] }[k];
    const { list: L, at } = around(X[1], [0, -bet / 2, -bet, bet, bet / 2, bet * 1.2, bet * 1.5], [bet / 2, bet, bet * 1.2, bet * 1.5, bet * 2, bet * 2.5, bet * 3], r); return { q: X[0], art: `<div class="felt"><div class="potrow"><span><small>Your bet</small><b>${bet}</b></span></div></div>`, options: L.map(x => sg(x)), answer: at, why: X[2], same: k + bet };
  },
  // the right table pays 3 to 2, its smallest bet fits the money, and an hour there costs the least. Now and then there is none
  pick(r, money) {
    for (;;) {
      const cash = money || pickFrom([150, 300, 300, 450, 600], r), L = ["A", "B", "C"].map(name => {
        const decks = pickFrom([1, 2, 6, 6, 6, 8, 8], r), poor = decks === 1 || r() < .3, R = P.rules({ decks, bj: poor ? 1.2 : 1.5, s17: !poor && r() < .5, das: r() < .75, ls: !poor && r() < .3 }), min = pickFrom(poor ? [5, 5, 10, 15] : [5, 10, 10, 15, 15, 25, 50], r), at = Math.floor(r() * 7);
        return { name, R, min, at, pace: PACE[at], good: !poor, fits: cash >= min * 30, cost: -P.edge(R) * min * PACE[at] };
      }), ok = L.filter(t => t.good && t.fits).sort((a, b) => a.cost - b.cost), best = ok[0] || null, cheap = L.filter(t => !t.good && t.fits);
      // only clear cases: the next table costs a third more, and a 6 to 5 table is never the cheaper one
      if (best ? ok[1] && (ok[1].cost < best.cost * 1.35 || ok[1].cost - best.cost < 1) || cheap.some(t => t.cost < best.cost * 1.2) || ok.length === 1 && r() < .4 : !cheap.length || cheap.length === 3 || r() < .5) continue;
      const against = t => {
        if (!t.good) return `${t.name} pays 6 to 5${t.fits && best ? `, and that makes it ${hourly(t.cost)} an hour` : ""}`; if (!t.fits) return `${t.name} needs $${t.min} a bet, and $${cash} is only ${Math.floor(cash / t.min)} of those`;
        return `${t.name} costs ${hourly(t.cost)}, because ${[[t.min / best.min, "its smallest bet is higher"], [PACE[t.at] / PACE[best.at], "the rounds go by faster with fewer players"], [P.edge(t.R) / P.edge(best.R), "its rules are worse"]].sort((a, b) => b[0] - a[0])[0][1]}`;
      }, rest = L.filter(t => t !== best).map(against).join(". ");
      return { q: `You have **$${cash}** for the evening. Where do you sit down?`, art: signs(L), artAfter: signs(L, best), options: ["Table A", "Table B", "Table C", "None of these"], answer: best ? L.indexOf(best) : 3, why: best ? `**Table ${best.name}** pays 3 to 2, fits your money and costs about ${hourly(best.cost)} an hour. ${rest}.` : `**None of these.** ${rest}. Come back when it is quieter: the smallest bets often go down then.`, tables: L, best };
    }
  },
  count(r) {
    const n = pickFrom([5, 6, 7, 8, 9, 10], r), h = P.newShoe(6, r).slice(0, n), rc = P.running(h), { list: L, at } = around(rc, [rc - 1, rc - 2, rc - 3], [rc + 1, rc + 2, rc + 3], r), art = `<div class="felt"><div class="hand many-cards">${cards(h, { fresh: true })}</div></div>`;
    return { q: "What is the running count of these cards?", art, options: L.map(sg), answer: at, why: `${h.map(c => `${P.label(c)}: ${sg(P.tag(c))}`).join(", ")}. Together **${sg(rc)}**. Look for pairs that cancel out, such as a 5 and a king.` };
  },
  decks(r) {
    const all = pickFrom([6, 6, 8], r), out = Math.round((.5 + r() * (all - 1.5)) * 2) / 2, left = all - out, { list: L, at } = around(left, [left - .5, left - 1, left - 1.5].filter(x => x > 0), [left + .5, left + 1, left + 1.5].filter(x => x < all), r), art = on => `<div class="felt"><div class="trayrow solo">${window.Widgets.tray(out, all, on)}</div></div>`;
    return { q: `The shoe holds ${all} decks. This is the discard tray. How many decks are left to deal?`, art: art(false), artAfter: art(true), options: L.map(num), answer: at, why: `${plural(out, "deck")} lie in the tray: ${all} \u2212 ${num(out)} = **${num(left)}**. The tray is as high as all ${all} decks together.` };
  },
  tc(r) {
    const d = pickFrom([1, 1.5, 2, 2.5, 3, 3.5, 4, 5], r), rc = pickFrom([-9, -6, -5, -4, -3, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15], r), x = P.trueCount(rc, d), { list: L, at } = around(x, [x - 1, x - 2, x - 3], [x + 1, x + 2, x + 3], r);
    return { q: "What is the true count?", art: `<div class="felt"><div class="potrow"><span><small>Running count</small><b>${sg(rc)}</b></span><span><small>Decks left</small><b>${num(d)}</b></span></div></div>`, options: L.map(sg), answer: at, why: `${sg(rc)} divided by ${num(d)} is ${sg(rc / d)}. Rounded down that is **${sg(x)}**.${rc < 0 && rc % d ? " Down means away from zero for a minus number." : ""}` };
  },
  index(r) {
    const d = pickFrom(P.INDEX, r), tc = d.idx + pickFrom([-2, -1, -1, 0, 0, 1, 2], r); if (d.key === "ins") { const yes = P.insureNow(tc); return { q: `The dealer shows an ace and the true count is **${sg(tc)}**. Insurance?`, art: felt({ up: cardOf(1, r), hero: hardOf(17, r), fresh: true }), options: ["Take insurance", "No insurance"], answer: yes ? 0 : 1, why: `Insurance pays from a true count of **+3**. ${yes ? "Now more than one hole card in three is a ten." : "Below that, fewer than one hole card in three is a ten."}` }; }
    const h = d.key === "TT" ? [cardOf(10, r), cardOf(10, r, 1)] : hardOf(+d.key, r), rules = d.ls ? SCHOOL : PLAIN, x = decision(r, h, d.up, rules, [], tc), two = [...new Set([d.act, d.below, x.A.act])], o = two.length < 3 && r() < .5 ? [...two].reverse() : two; return { ...x, options: o.map(a => P.ACTNAME[a]), answer: o.indexOf(x.A.act), cols: o.length === 3 ? 3 : 0 };
  },
  bets(r) {
    const unit = pickFrom([5, 10, 10, 25], r), d = pickFrom([1.5, 2, 2, 3, 4], r), tc = pickFrom([-1, 0, 1, 2, 2, 3, 3, 4, 4, 5, 6], r), rc = Math.round(tc * d + (d > 1.5 && tc !== 0 ? Math.floor(r() * d) * .99 : 0)), x = P.trueCount(rc, d), b = C.units(x) * unit, L = [...new Set([b, unit, unit * 2, unit * 4, unit * 6, unit * 8])], o = [b, ...shuffled(L.slice(1), r)].slice(0, 4).sort((a, c) => a - c);
    return { q: `Your unit is ${unit}. How much do you bet on the next hand?`, art: `<div class="felt"><div class="potrow"><span><small>Running count</small><b>${sg(rc)}</b></span><span><small>Decks left</small><b>${num(d)}</b></span></div></div>`, options: o.map(String), answer: o.indexOf(b), why: `${sg(rc)} / ${num(d)} gives a true count of **${sg(x)}**. ${x < 1 ? "Below +1 the house is ahead: one unit" : x === 1 ? "At +1 you are only just ahead: one unit" : `At ${sg(x)} the course bets ${plural(C.units(x), "unit")}`}, so **${b}**.` };
  }
};

// "from" is the lesson that teaches what a drill asks, "when" says if there is anything to ask
const LIST = [
  { id: "spots", title: "Decisions", sub: "Real situations from the courses. Every choice is graded.", art: ["Ad", "Kd"], color: "#a71930", n: 8, from: "start-first-hands" },
  { id: "review", title: "Review mistakes", sub: "Questions you missed come back until they stick.", art: ["Kc", "Ks"], color: "#5b2a86", n: 10 },
  { id: "totals", title: "Add it up", sub: "Soft, hard or bust? Read the hand at a glance.", art: ["Ah", "6d"], color: "#8a6a12", n: 10, from: "start-soft-hard" },
  { id: "dealer", title: "Dealer's turn", sub: "Draw or stand? The dealer has no choice.", art: ["Td", "7c"], color: "#155e75", n: 10, from: "start-dealer" },
  { id: "payouts", title: "What does it pay?", sub: "Blackjack, doubles, insurance, pushes.", art: ["As", "Jh"], color: "#7a1f5c", n: 8, from: "start-payouts" },
  { id: "hard", title: "Hard hands", sub: "Hit, stand or double without an ace.", art: ["Ts", "6h"], color: "#b45309", n: 10, from: "hard-double" },
  { id: "soft", title: "Soft hands", sub: "The ace gives you a second chance.", art: ["Ac", "7d"], color: "#0f766e", n: 10, from: "soft-eighteen" },
  { id: "pairs", title: "Split or not", sub: "Two cards the same, one decision.", art: ["8h", "8s"], color: "#1f4fbf", n: 10, from: "pair-nines" },
  { id: "mixed", title: "The whole chart", sub: "Every kind of hand, the hard cells first.", art: ["9c", "9d", "7s"], color: "#0e6b45", n: 15, from: "pair-chart" },
  { id: "squares", title: "Weak squares", sub: "Twelve squares of the chart, the ones you miss first.", art: ["Td", "6c"], color: "#2450a8", n: 12, from: "hard-double" },
  { id: "casino", title: "Your casino's chart", sub: "The hands you play in another way at your own table.", art: ["Ah", "8s"], color: "#7a1f5c", n: 10, from: "rules-dealer-seventeen", when: () => window.Casino.practice().hot.length > 0 },
  { id: "better", title: "The better hand", sub: "Two hands, one dealer card. Which one is worth more?", art: ["6h", "5d"], color: "#0e6b45", n: 8, from: "odds-expected-value" },
  { id: "words", title: "Table talk", sub: "What is the word for it? The language of the table.", art: ["Qs", "Jh"], color: "#4a3a8a", n: 10, from: "casino-table" },
  { id: "pick", title: "Pick a table", sub: "Read three signs and find the best seat.", art: ["6s", "5h"], color: "#155e75", n: 6, from: "rules-pick-table" },
  { id: "other", title: "Other games", sub: "Spanish 21, Free Bet, Switch and Double Exposure: what changes?", art: ["7s", "8s"], color: "#155e75", n: 10, from: "other-spanish" },
  { id: "count", title: "Running count", sub: "A handful of cards, one number.", art: ["5s", "Kh", "3d"], color: "#0f766e", n: 10, from: "count-running" },
  { id: "decks", title: "Read the tray", sub: "How many decks are still to come?", art: ["2c", "9h"], color: "#3f4b63", n: 10, from: "count-decks" },
  { id: "tc", title: "True count", sub: "Divide, round down, done.", art: ["6c", "4h"], color: "#1f3a8a", n: 10, from: "count-true" },
  { id: "index", title: "Plays by the count", sub: "When does the chart change?", art: ["Th", "6s"], color: "#7c2d12", n: 10, from: "edge-index-plays" },
  { id: "bets", title: "Size the bet", sub: "From the count to the chips.", art: ["Qc", "Ks"], color: "#a71930", n: 8, from: "edge-bets" }
];
const spots = () => window.School.courses.flatMap(c => (c.spots || []).map(s => ({ ...s, course: c.id })));

// the keyboard goes on at the first answer
const first = root => { const f = $("[data-i]", root); if (f) f.focus({ preventScroll: true }); };
// ask one generated question
function ask(el, id, q, o) {
  el.classList.add("st-glass", "st-panel", "drill");
  el.innerHTML = `${o.head}<div class="art">${q.art || ""}</div><p class="q">${md(q.q)}</p><div class="opts ${q.cols === 3 ? "three" : q.options.length === 2 ? "two" : ""}">${q.options.map((x, i) => `<button type="button" class="st-btn glass" data-i="${i}">${esc(x)}</button>`).join("")}</div><div class="after" aria-live="polite"></div>`; nameAnswers(el);
  $$("[data-i]", el).forEach(b => b.onclick = () => {
    const i = +b.dataset.i, ok = i === q.answer; $$("[data-i]", el).forEach(x => { x.disabled = true; x.classList.add(+x.dataset.i === q.answer ? "right" : x === b ? "wrong" : "rest"); });
    if (q.artAfter) $(".art", el).innerHTML = q.artAfter; if (!o.replay) { if (q.cell) window.Store.square(q.cell, ok); if (q.key && !ok) window.Store.missed(q.key); window.Store.answer(id, ok); } o.done(ok);
    $(".after", el).innerHTML = `<div class="feedback"><p><b>${ok ? "Right." : "Not this time."}</b> ${md(q.why)}</p>${typeof q.after === "function" ? q.after(ok, i) : q.after || ""}</div><div class="st-actions"><button type="button" class="st-btn primary" data-next>${o.nextLabel}</button></div>`; window.Lesson.words($(".after", el));
    const n = $("[data-next]", el); n.onclick = o.next; n.focus({ preventScroll: true }); n.scrollIntoView({ block: "nearest" });
  });
}
// items: functions (el, opts) that show one question and report done(points 0..1). so far: { marks, mark } to pick up a round that was left
function round(root, title, items, finish, soFar) {
  const marks = soFar ? soFar.marks : [], inside = root.contains(document.activeElement); let i = marks.length; if (i >= items.length) return finish(marks);
  root.innerHTML = `<div class="stack round"><div class="roundbar"><span class="marks" role="img"></span><span class="count"></span></div><div class="slot"></div></div>`;
  const bar = () => { const m = $(".marks", root); m.innerHTML = items.map((_, k) => `<i class="${k < marks.length ? (marks[k] === 1 ? "y" : marks[k] ? "h" : "n") : k === i ? "on" : ""}"></i>`).join(""); m.setAttribute("aria-label", `Question ${i + 1} of ${items.length}`); $(".count", root).textContent = `${Math.min(i + 1, items.length)} / ${items.length}`; };
  const step = () => { bar(); const s = $(".slot", root); s.className = "slot"; s.innerHTML = ""; const box = document.createElement("section"); s.append(box); items[i](box, { head: "", nextLabel: i + 1 < items.length ? "Next" : "See your score", done: p => { marks.push(p === true ? 1 : p === false ? 0 : p); if (soFar) soFar.mark(marks[marks.length - 1]); bar(); }, next: () => { i++; if (i < items.length) { step(); first(root); root.scrollIntoView({ block: "start" }); } else finish(marks); } }); };
  step(); if (inside) first(root);
}
const result = (root, o) => {
  root.innerHTML = `<div class="st-moment inline"><div class="st-reveal"><span class="st-kicker">${esc(o.kicker)}</span><span class="st-outline net">${o.score}</span><span class="st-reveal-sub">${esc(o.sub)}</span>${o.line ? `<div class="st-verdict"><span>${md(o.line)}</span></div>` : ""}${o.list && o.list.length ? `<ul class="again">${o.list.map(x => `<li>${md(x)}</li>`).join("")}</ul>` : ""}${o.keep ? `<div class="keeps"><b>Remember</b>${o.keep.map(x => `<p>${md(x)}</p>`).join("")}</div>` : ""}<div class="st-actions">${o.actions.map((a, i) => `<button type="button" class="st-btn ${i ? "glass" : "primary"}" data-a="${i}">${esc(a[0])}</button>`).join("")}</div>${window.Plan.line()}</div></div>`;
  $$("[data-a]", root).forEach(b => b.onclick = o.actions[+b.dataset.a][1]); $("[data-a]", root).focus({ preventScroll: true }); root.scrollIntoView({ block: "start" });
  say([o.kicker, String(o.score).replace("/", " out of "), o.sub, o.line, ...(o.list || []), ...(o.keep ? ["Remember", ...o.keep] : [])].filter(Boolean).join(". "));
};
const genItem = (id, r, asked) => (el, o) => { let q, k = 0; do q = make[id](r); while (q.same && asked && asked.has(q.same) && ++k < 30); if (asked) asked.add(q.same); ask(el, id, q, o); }; // asked: what this round had already
const spotItem = s => (el, o) => window.Lesson.spot(el, s, { ...o, head: " ", done: g => { if (!o.replay) window.Store.answer("spots", g === "best", g === "best" ? 5 : g === "ok" ? 2 : 0); o.done(g === "best" ? 1 : g === "ok" ? .5 : 0); } });
const quizItem = (q, after) => (el, o) => window.Lesson.quiz(el, q, { head: " ", nextLabel: o.nextLabel, next: o.next, done: ok => { after(ok); o.done(ok); } });
const keyed = l => l.check.map((q, i) => ({ q, key: l.id + ":" + i }));
// every graded decision in the school by id, including the ones inside lessons
let spotIx = null;
const spotById = id => { if (!spotIx) { spotIx = new Map(spots().map(s => [s.id, s])); window.School.courses.forEach(c => c.lessons.forEach(l => l.blocks.forEach(b => { if (b.t === "spot" && !spotIx.has(b.id)) spotIx.set(b.id, b); }))); } return spotIx.get(id); };
// a remembered mistake is "lesson:question", "spot:id" or "word:the word"
function missedItem(key) {
  const i = key.lastIndexOf(":"), a = key.slice(0, i), b = key.slice(i + 1), done = ok => { window.Store.reviewed(key, ok); window.Store.answer("review", ok, ok ? 4 : 0); };
  if (a === "word") { const q = wordQ(b, Math.random); return q && ((el, o) => ask(el, "review", { ...q, key: "" }, { ...o, done: ok => { window.Store.reviewed(key, ok); o.done(ok); } })); }
  if (a === "spot") { const s = spotById(b); return s && ((el, o) => window.Lesson.spot(el, s, { ...o, head: " ", done: g => { done(g !== "mistake"); o.done(g === "best" ? 1 : g === "ok" ? .5 : 0); } })); }
  const l = window.School.courses.flatMap(c => c.lessons).find(x => x.id === a), q = l && l.check[+b]; return q && quizItem(q, done);
}
// a question that is no longer in the school does not wait for a review
window.Store.known = key => !!missedItem(key);
const total = m => m.reduce((a, b) => a + b, 0), praise = f => f >= .9 ? "Excellent. This one is becoming automatic." : f >= .7 ? "Good round. A few more and it will feel easy." : f >= .5 ? "You are getting there. Read the reasons and go again." : "This one needs practice. The matching lesson will help.";

function run(root, id, opts) {
  opts = opts || {}; const L = LIST.find(x => x.id === id);
  if (id === "review") {
    const items = window.Store.due().map(missedItem).filter(Boolean).slice(0, L.n), wait = window.Store.waiting();
    if (!items.length) { root.innerHTML = `<section class="st-glass st-panel round"><h2>Nothing to review today</h2><p class="note">${wait ? `${plural(wait, "question")} will come back in a few days.` : "When you miss a question in a lesson check, an exam or a decision, it waits for you here."} Get one right three times, a few days apart, and it is gone.</p><div class="st-actions"><a class="st-btn primary" href="#drill-spots">Play decisions</a></div></section>`; return; }
    return round(root, L.title, items, m => { const left = window.Store.due().map(missedItem).filter(Boolean).length; result(root, { kicker: "Review over", score: num(total(m)), sub: `out of ${m.length}`, line: left ? `${plural(left, "question")} still waiting today.` : "That is everything for today. The ones you missed come back tomorrow.", actions: [...(left ? [["Keep going", () => run(root, id, opts)]] : []), ...(opts.exam ? [["Back to the exam", () => { location.hash = "exam-" + opts.exam; }]] : []), ["All drills", () => { location.hash = "train"; }]] }); });
  }
  if (id === "spots") {
    const S = window.Store.s.spots; let all = spots().filter(s => !opts.course || s.course === opts.course); const w = s => !S[s.id] ? 0 : S[s.id].g === "mistake" ? 1 : S[s.id].g === "ok" ? 2 : 3;
    // from the courses you have reached: new ones first, then the ones you got wrong. After that, new ones from the next courses in order
    const ix = new Map(window.School.courses.map((c, i) => [c.id, i])), rank = s => ix.get(s.course) < (opts.reach || 99) ? w(s) : 2.5 + ix.get(s.course) / 100 + w(s) / 1000;
    all = shuffled(all, Math.random).sort((a, b) => rank(a) - rank(b) || a.difficulty - b.difficulty).slice(0, L.n);
    if (!all.length) { root.innerHTML = '<p class="note">No decisions here yet.</p>'; return; }
    return round(root, L.title, all.map(spotItem), m => result(root, { kicker: "Round over", score: num(total(m)), sub: `out of ${m.length}`, line: praise(total(m) / m.length), actions: [["Another round", () => run(root, id, opts)], ["All drills", () => { location.hash = "train"; }]] }));
  }
  if (id === "casino" && !L.when()) { const set = window.Casino.own(); root.innerHTML = `<section class="st-glass st-panel round"><h2>Nothing to practice here${set ? "" : " yet"}</h2><p class="note">${set ? "Your casino plays by the same chart as the lessons." : "First set the rules of the place you go to. This drill then asks the hands that you have to play in another way there."}</p><div class="st-actions"><a class="st-btn primary" href="#${set ? "drill-mixed" : "casino"}">${set ? "Practice the whole chart" : "Set the rules"}</a></div></section>`; return; }
  if (id === "squares") {
    const M = window.MyChart, was = M.count().solid, items = M.pick(L.n).map(k => (el, o) => ask(el, id, squareQ(k, Math.random), o));
    return round(root, L.title, items, m => { const c = M.count(), up = c.solid - was; result(root, { kicker: "Round over", score: num(total(m)), sub: `out of ${m.length}`, line: `${up > 0 ? `**${up} more ${up === 1 ? "square" : "squares"}** solid now. ` : ""}${c.solid} of ${c.all} squares of your chart are solid.`, actions: [["Another round", () => run(root, id, opts)], ["Your chart", () => { location.hash = "my-chart"; }]] }); });
  }
  const asked = new Set(); round(root, L.title, Array.from({ length: L.n }, () => genItem(id, Math.random, asked)), m => result(root, { kicker: "Round over", score: num(total(m)), sub: `out of ${m.length}`, line: praise(total(m) / m.length), actions: [["Another round", () => run(root, id, opts)], ["All drills", () => { location.hash = "train"; }]] }));
}
// a course exam: eight questions spread over the lessons and four decisions, different each time
function exam(root, c, finish) {
  const pool = shuffled(c.lessons, Math.random).map(l => shuffled(keyed(l), Math.random)), qs = [], sp = shuffled(c.spots || [], Math.random).slice(0, 4), items = [];
  for (let k = 0; k < 6 && qs.length < 8; k++) for (const p of pool) if (p[k] && qs.length < 8) qs.push(p[k]);
  qs.forEach((x, i) => { items.push(quizItem(x.q, ok => { if (!ok) window.Store.missed(x.key); })); if (i % 2 && sp.length) items.push(spotItem(sp.pop())); }); sp.forEach(s => items.push(spotItem(s)));
  round(root, "Final exam", items, m => finish(total(m), m.length));
}
// find a starting course: up to three questions per course, stop at the first course with two misses
function placement(root, courses, finish) {
  let k = 0, asked = 0;
  const course = () => {
    const c = courses[k], qs = shuffled(c.lessons, Math.random).slice(0, 3).map(l => pickFrom(l.check, Math.random)); let i = 0, right = 0;
    const step = () => {
      const inside = root.contains(document.activeElement);
      root.innerHTML = `<div class="stack round"><div class="roundbar"><span class="marks" role="img" aria-label="Course ${k + 1} of ${courses.length}">${courses.map((_, x) => `<i class="${x < k ? "y" : x === k ? "on" : ""}"></i>`).join("")}</span><span class="count">Question ${asked + 1}</span></div><section></section></div>`;
      window.Lesson.quiz($("section", root), qs[i], { head: " ", nextLabel: "Next", done: ok => { asked++; if (ok) right++; }, next: () => { i++; if (i - right >= 2) return finish(k, asked); if (right >= 2) { k++; return k < courses.length ? course() : finish(courses.length, asked); } step(); root.scrollIntoView({ block: "start" }); } });
      if (inside) first(root);
    };
    step();
  };
  course(); root.scrollIntoView({ block: "start" });
}
// the same five questions for everyone on a given date
function daily(root) {
  const key = window.Store.dayKey(), r = P.seeded(Number(key.replace(/-/g, "")) * 7 + 3), early = window.School.courses.slice(0, 5).map(c => c.id), two = shuffled(spots().filter(s => s.difficulty < 3 && early.includes(s.course)), r).slice(0, 2), kinds = shuffled(["totals", "dealer", "payouts", "hard", "soft", "pairs"], r).slice(0, 3), replay = window.Store.s.daily[key] != null;
  // build every question up front so the order of answers cannot change them
  const gen = kinds.map(k => [k, make[k](r)]), q = k => (el, o) => ask(el, gen[k][0], gen[k][1], { ...o, replay }), d = k => two[k] ? [(el, o) => spotItem(two[k])(el, { ...o, replay })] : [], items = [q(0), ...d(0), q(1), ...d(1), q(2)];
  round(root, "Today's five", items, m => { const t = total(m), counts = window.Store.daily(key, t); result(root, { kicker: "Today's five", score: num(t), sub: `out of ${m.length}`, line: counts ? `${praise(t / m.length)} Your first score of the day counts. New questions tomorrow.` : `Your score for today stays at **${num(window.Store.s.daily[key])}**. New questions tomorrow.`, actions: [["More drills", () => { location.hash = "train"; }], ["Home", () => { location.hash = "home"; }]] }); }, replay ? null : { marks: window.Store.begun(key), mark: p => window.Store.mark(key, p) });
}
window.Drills = { LIST, make, run, daily, exam, placement, result, spots, spotById, handFor, cardOf };
})();
