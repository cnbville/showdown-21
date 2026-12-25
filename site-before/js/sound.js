/* Quiet sounds for the tables: a card on the felt, a chip on another chip, chips that are raked in. The browser makes them itself, there is no sound file.
   They are off until somebody switches them on, and the choice is kept in this browser. */
(function () {
"use strict";
const { icon } = window.UI, Bd = window.Board, KEY = "twenty-one-sound", Ctx = window.AudioContext || window.webkitAudioContext;
let on = false, ctx = null, out = null, noise = null; try { on = localStorage.getItem(KEY) === "on"; } catch (e) {}
const near = (x, by) => x * (1 + (Math.random() * 2 - 1) * by); // no two chips sound the same

/* ---------- what the sounds are made of. c: the audio context, o: where they go, n: a second of noise, t: when ---------- */
function hiss(c) { const b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }
// something slides: noise that gets darker
function slide(c, o, n, t, from, to, long, loud, up) {
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = n; f.type = "bandpass"; f.Q.value = .8; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + long);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(loud, t + up); g.gain.exponentialRampToValueAtTime(.0001, t + long); s.connect(f); f.connect(g); g.connect(o); s.start(t, Math.random() * .7); s.stop(t + long + .02);
}
// something hard rings for a moment
function ring(c, o, t, hz, loud, long) { const s = c.createOscillator(), g = c.createGain(); s.frequency.value = hz; g.gain.setValueAtTime(loud, t); g.gain.exponentialRampToValueAtTime(.0001, t + long); s.connect(g); g.connect(o); s.start(t); s.stop(t + long + .01); }
const MAKE = {
  // it slides over the felt and lands with a soft tap
  card(c, o, n, t) { slide(c, o, n, t, near(4200, .1), near(1700, .1), .1, near(.5, .15), .01); ring(c, o, t + .06, near(170, .08), .16, .05); },
  // clay on clay: three short tones that do not belong together
  chip(c, o, n, t) { const k = near(1, .06), v = near(1, .25); ring(c, o, t, 2750 * k, .1 * v, .05); ring(c, o, t, 4310 * k, .075 * v, .04); ring(c, o, t, 6890 * k, .045 * v, .028); slide(c, o, n, t, 5200, 3600, .018, .16 * v, .002); },
  // the dealer takes the chips away
  rake(c, o, n, t) { slide(c, o, n, t, 900, 520, .26, .3, .07); for (let i = 0; i < 3; i++) MAKE.chip(c, o, n, t + .05 + i * near(.06, .3)); }
};
const some = (k, n, gap, from) => Array.from({ length: n }, (_, i) => [k, from + i * near(gap, .2)]);
// the end of a round: the dealer rakes the chips in, or pushes some over to you
const END = { lose: t => [["rake", t]], push: t => some("chip", 1, 0, t), win: t => some("chip", 4, .062, t), blackjack: t => some("chip", 7, .062, t) };

/* ---------- what has changed at a table since its last picture, as a list of sounds with their times in seconds ---------- */
// a picture of a table for the ear: its round, the cards on it, what your seats have bet, and whether the round is over
const look = (T, seats) => { const M = seats.map(i => T.seats[i]).filter(Boolean); return { round: T.round, cards: Bd.places(T).length + (T.dealer.hole ? 1 : 0), hole: !!T.dealer.hole, bet: M.reduce((a, s) => a + s.ins + s.hands.reduce((x, h) => x + h.bet, 0), 0), over: T.phase === "over" && M.some(s => s.hands.length), net: M.reduce((a, s) => a + (s.net || 0), 0), nat: M.some(s => s.hands.some(h => h.res === "blackjack")) }; };
function changes(a, b) {
  if (a.round !== b.round || b.cards < a.cards) a = { cards: 0, bet: 0, over: false }; const L = []; let t = 0;
  if (b.bet > a.bet) { L.push(...some("chip", 2, .07, t)); t += .16; }
  const n = Math.min(8, b.cards - a.cards + (a.hole && !b.hole ? 1 : 0)); // a card that is turned over makes a sound as well
  if (n > 0) { L.push(...some("card", n, .085, t)); t += n * .085 + .12; }
  if (b.over && !a.over) L.push(...END[b.net < 0 ? "lose" : !b.net ? "push" : b.nat ? "blackjack" : "win"](t)); return L;
}

/* ---------- playing them ---------- */
// browsers allow sound only after a click, so everything starts with the first sound that is wanted
function ready() {
  if (!on || !Ctx) return null;
  try { if (!ctx) { ctx = new Ctx(); out = ctx.createGain(); out.gain.value = .8; out.connect(ctx.destination); noise = hiss(ctx); } if (ctx.state !== "running") ctx.resume().catch(() => {}); return ctx; } catch (e) { return null; }
}
const put = (c, o, n, t, L) => L.forEach(([k, d]) => MAKE[k](c, o, n, t + d));
function play(L) { if (!L.length || document.hidden) return; const c = ready(); if (c) try { put(c, out, noise, c.currentTime + .01, L); } catch (e) {} }
// the pages call this with every picture of a table. seats: which ones are yours. start: a table is opened, and what lies on it makes no sound
const seen = {};
function start(name, T, seats) { seen[name] = T ? look(T, seats) : { round: -1, cards: 0, bet: 0, over: false }; }
function table(name, T, seats) { const a = seen[name], b = seen[name] = look(T, seats); if (on && a) play(changes(a, b)); }
const result = res => { if (on) play(END[res](0)); };
function turn(v) { on = v; try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (e) {} if (on) play([...some("chip", 2, .07, 0), ...some("card", 2, .09, .2)]); }

// the button in the head of a table
const button = () => Ctx ? `<button type="button" class="st-icon-btn sm tb-sound" data-sound aria-pressed="${on}" aria-label="Table sounds">${icon(on ? "sound" : "mute")}</button>` : "";
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-sound]"); if (!b) return; turn(!on); document.querySelectorAll("[data-sound]").forEach(x => { x.setAttribute("aria-pressed", on); x.innerHTML = icon(on ? "sound" : "mute"); }); window.UI.toast(on ? "Table sounds are on" : "Table sounds are off"); });
window.Sound = { table, start, result, button, turn, changes, look, put, hiss, can: !!Ctx, get on() { return on; } };
})();
