/* Luck or skill: what a result at the table is made of. The odds of the game take their part of every bet, every mistake costs a little, and the rest is luck.
   The table (table.js) measures all three for each round, in bets of the smallest size. Here they are put into a picture and into words. */
(function () {
"use strict";
const St = window.Store, { md, num, plural } = window.UI, signed = window.Board.signed;
// one round lands about so many bets away from its average (standard deviation, measured in the tests of the lab)
const SWING = 1.15, one = x => Math.round(x * 10) / 10;
// x: n rounds, net the result, odds what perfect play brings on average, cost what the mistakes cost, bet the sum of the bets, sq the sum of their squares
const parts = x => { const luck = x.net - x.odds + x.cost, sd = SWING * Math.sqrt(x.sq); return { ...x, luck, sd, z: sd ? luck / sd : 0 }; };
const row = (label, v, top, on) => `<div class="vbar two ${on ? "on" : ""}"><span>${label}</span><span class="t"><i class="${v < 0 ? "neg" : ""}" style="${v < 0 ? "right" : "left"}:50%;width:${Math.min(50, Math.abs(v) / top * 50).toFixed(1)}%"></i></span><b>${one(v) ? signed(one(v)) : "0"}</b></div>`;
// the chance that luck alone goes at least z normal swings to one side (Abramowitz and Stegun 26.2.17)
const tail = z => { const t = 1 / (1 + .2316419 * z); return Math.exp(-z * z / 2) / 2.5066 * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); };
const often = (z, what) => { const n = 1 / tail(z); return n >= 100 ? `Fewer than 1 ${what} in 100 goes` : `About 1 ${what} in ${n < 10 ? Math.round(n) : n < 40 ? Math.round(n / 5) * 5 : Math.round(n / 10) * 10} goes`; };
const bets = x => { const v = num(Math.abs(one(x))); return `${v} ${v === "1" ? "bet" : "bets"}`; }, share = x => (x.bet ? x.cost / x.bet * 100 : 0).toFixed(1) + "%";
function words(x, what) {
  const p = parts(x), z = Math.abs(p.z), good = p.luck > 0, luck = z < .25 ? "Luck hardly played a part." : `Luck ${good ? "brought you" : "took"} **${bets(p.luck)}**. ${z <= 1 ? `Over ${plural(p.n, "round")}, ${bets(p.sd)} either way is a normal swing.` : `${often(z, what)} this ${good ? "well" : "badly"}.`}`;
  return `${luck} ${p.cost < .05 ? "Your decisions cost nothing worth counting." : `Your mistakes cost **${bets(p.cost)}**, ${share(p)} of what you bet. That is the part you can change.`}`;
}
function bars(x) { const p = parts(x), rows = [["Odds of the game", p.odds], ["Your mistakes", -p.cost], ["Luck", p.luck]], top = Math.max(1, Math.abs(p.net), ...rows.map(r => Math.abs(r[1]))); return `<div class="vbars sk-bars">${rows.map(([t, v]) => row(t, v, top)).join("")}${row("Your result", p.net, top, true)}</div>`; }
const ODDS = "The odds of the game are what perfect play brings on average with the same bets.";
// after a session: x as above
const session = x => x && x.n ? `<section class="st-glass st-panel sk-panel"><h2>Luck or skill? <small>in bets, ${plural(x.n, "round")}</small></h2>${bars(x)}<p class="note">${md(words(x, "session"))} ${ODDS}</p></section>` : "";
// everything measured so far, and how the cost of the mistakes went down week by week
const total = () => { const t = St.s.table; return { n: t.k, net: t.res, odds: t.odds, cost: t.cost, bet: t.bet, sq: t.sq }; };
function weeks() {
  const L = Object.entries(St.s.skill).filter(([, w]) => w[0] >= 5).sort((a, b) => a[0] < b[0] ? -1 : 1).slice(-8); if (L.length < 2) return ""; const v = L.map(([k, w]) => [k, w[1] ? w[2] / w[1] * 100 : 0]), top = Math.max(1, ...v.map(x => x[1])), now = window.Tables.weekOf().key, name = k => { const [, m, d] = window.Plan.monday(k).split("-").map(Number); return k === now ? "This week" : new Date(2000, m - 1, d).toLocaleDateString("en-GB", { day: "numeric", month: "short" }); };
  return `<h3 class="sk-h">What your mistakes cost, for each 100 you bet</h3><div class="vbars sk-bars">${v.map(([k, x]) => `<div class="vbar ${k === now ? "on" : ""}"><span>${name(k)}</span><span class="t"><i style="width:${Math.max(1, x / top * 100).toFixed(1)}%"></i></span><b>${x.toFixed(1)}</b></div>`).join("")}</div>`;
}
function board() { const x = total(); return x.n < 10 ? "" : `<section class="stack"><h2 class="sub">Luck or skill?</h2><div class="pair"><div class="stack tight">${bars(x)}</div><div class="stack tight"><p class="note">Your ${plural(x.n, "round")} so far, in bets. ${md(words(x, "run"))} ${ODDS}</p>${weeks()}</div></div></section>`; }
window.Skill = { session, board, parts, words, total };
})();
