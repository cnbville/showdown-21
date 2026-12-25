/* A lesson read aloud. The voice goes through the text of the page, the passage it is at is marked and kept in sight, and at a question it waits for the answer.
   The words come from the page itself, so a new or changed lesson needs nothing extra. */
(function () {
"use strict";
const B = window.BJ, V = window.Voice, { $, $$, icon, toast } = window.UI, pg = () => window.Page;
const PARTS = ".lead, p.body, h2.sub, ul.body > li, .numbered > li, .callout, .formula, .values, figure, .terms > div, section.mount";

/* ---------- from the page to words that a voice can say ---------- */
const text = el => el ? el.textContent.replace(/\s+/g, " ").trim() : "", join = a => a.filter(Boolean).map(s => /[.!?:]$/.test(s) ? s : s + ".").join(" ");
const FACE = { J: "jack", Q: "queen", K: "king" }, SIGNS = [
  [/(10|[2-9JQKA])([\u2660\u2665\u2666\u2663])\uFE0E?/g, (m, r, s) => B.cardName((r === "10" ? "T" : r) + "shdc"["\u2660\u2665\u2666\u2663".indexOf(s)]).toLowerCase()],
  [/(\d)\+(?=[\s,.;:)]|$)/g, "$1 or more"], [/\+(?=[\s\d$.])/g, " plus "], [/\u2212/g, " minus "], [/\u00b1/g, " plus or minus "], [/\u00d7/g, " times "], [/\u00f7/g, " divided by "], [/\s=\s/g, " equals "],
  [/(\d)\u00bd/g, "$1 and a half"], [/\u00bd/g, "half"], [/(\d)\u2013(?=\d)/g, "$1 to "], [/\s\u00b7\s/g, ", "], [/\bHi-Lo\b/g, "High Low"],
  [/\b[JQK]\b/g, x => FACE[x]], [/\bA(?=, (?:A\b|\d|jack|queen|king))/g, "ace"], [/(\d|ace|jack|queen|king), A\b/g, "$1, ace"], [/\s+/g, " "]
];
const speech = s => SIGNS.reduce((t, [a, b]) => t.replace(a, b), s).trim();
// what a part of the page says. A question is asked, a table or a picture is told by the line below it, and a tool says nothing
function words(el, blocks) {
  const b = el.matches(".mount") ? blocks[+el.dataset.b] : null, q = b && text($(".q", el));
  if (b) return q && (b.t === "quiz" || b.t === "spot") ? join([b.t === "quiz" ? "A question for you" : "Your decision", b.t === "spot" ? b.title : "", q]) : "";
  const inner = el.matches(".numbered > li") ? ["h3", "p"] : el.matches(".callout") ? [".st-pill", "h3", "p"] : el.matches(".formula") ? [".st-label", ".expr", "li"] : el.matches(".values") ? [".v-text"] : el.matches("figure") ? [":scope > .note"] : el.matches(".terms > div") ? ["dt", "dd"] : null;
  return join(inner ? inner.flatMap(x => $$(x, el).map(text)) : [text(el)]);
}
function collect(root, blocks) {
  let head = ""; return $$(PARTS, root).flatMap(el => { if (el.parentElement.closest(".mount")) return []; if (el.matches("h2.sub")) head = text(el); const s = words(el, blocks); return s ? [{ el, head, ask: el.matches(".mount"), text: speech(s) }] : []; });
}

/* ---------- reading ---------- */
let L = null, off = () => {}; // L: the reading on this page. off: stops watching the voice for the page before
const open = x => !!$("[data-i]:not(:disabled)", x.el); // a question without an answer yet
function start(l, root) {
  const list = collect(root, l.blocks); if (!list.length) return; if (V.button && !V.sounds) V.toggle();
  const bar = document.createElement("section"); bar.className = "ls-bar"; bar.setAttribute("aria-label", "Lesson read aloud");
  bar.innerHTML = `<button type="button" class="st-icon-btn ls-play" data-ls="play"></button><button type="button" class="st-icon-btn" data-ls="prev" aria-label="One passage back">${icon("left")}</button><button type="button" class="st-icon-btn" data-ls="next" aria-label="One passage forward">${icon("right")}</button><button type="button" class="ls-at" data-ls="find"><b></b><small></small></button><button type="button" class="st-btn glass small" data-ls="rate"></button><span class="w-slot" hidden></span><button type="button" class="st-icon-btn" data-ls="close" aria-label="Stop reading">${icon("x")}</button><span class="pbar" aria-hidden="true"><i></i></span>`;
  $("#listen").hidden = true; pg().view.append(bar); L = { l, root, list, bar, i: 0, on: null, run: false, waits: false, held: false, follow: true, note: "", soon: 0 };
  const DO = { play, prev: () => jump(-1), next: () => jump(1), find() { L.follow = true; sight(L.list[L.i].el); draw(); }, rate: () => V.setRate(V.RATES[(V.RATES.indexOf(V.rate) + 1) % V.RATES.length]), close };
  $$("[data-ls]", bar).forEach(b => b.onclick = () => DO[b.dataset.ls]()); V.slot($(".w-slot", bar)); window.addEventListener("wheel", loose, { passive: true }); window.addEventListener("touchmove", loose, { passive: true }); read(0); $(".ls-play", bar).focus({ preventScroll: true });
}
// reads from passage n to the next open question. extra: the verdict on the question n, said first
function read(n, extra) {
  const p = L, lines = extra ? [{ i: n, text: extra }] : []; p.soon = 0;
  for (let k = extra ? n + 1 : n; k < p.list.length; k++) { const x = p.list[k]; if (x.ask && !open(x)) continue; lines.push({ i: k, text: x.text, ask: x.ask }); if (x.ask) break; }
  if (!lines.length) return done(); p.run = true; p.waits = p.held = false; p.note = "";
  V.read(lines.map(x => x.text), {
    line(k) { if (L === p) { p.i = lines[k].i; mark(); } }, halt() { if (L === p) { p.run = false; p.held = true; draw(); } },
    end() { if (L !== p) return; if (!lines[lines.length - 1].ask) return done(); p.run = false; p.waits = true; draw(); },
    quiet(t) { if (L !== p) return; V.stop(); p.run = p.held = false; p.note = /^The microphone/.test(t) ? "The microphone is in use. Press play when it is free" : /break/.test(t) ? "The voice needs a short break. Press play in a minute" : "The voice did not come through. Press play to try again"; draw(); }
  }); draw();
}
function play() {
  const p = L; if (p.run) { p.run = false; if (p.soon) { clearTimeout(p.soon); p.soon = 0; } else { p.held = true; V.pause(); } return draw(); }
  p.follow = true; if (p.held) { p.held = false; p.run = true; p.note = ""; V.resume(); mark(); } else read(p.waits ? p.i + 1 : p.i);
}
function jump(d) {
  const p = L, go = p.run || p.waits; let n = p.i + d; while (p.list[n] && p.list[n].ask && !open(p.list[n])) n += d; if (n >= p.list.length) return done(); if (n < 0) n = 0;
  clearTimeout(p.soon); V.stop(); p.i = n; p.held = p.waits = false; p.run = go; p.note = ""; p.follow = true; mark(); p.soon = go ? setTimeout(() => { if (L === p) read(n); }, 350) : 0;
}
function mark() { const p = L, el = p.list[p.i].el; if (p.on !== el) { if (p.on) p.on.classList.remove("hear"); p.on = el; el.classList.add("hear"); } if (p.follow) sight(el); draw(); }
// moves the page only when the passage is out of sight
function sight(el) { const r = el.getBoundingClientRect(), top = (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 84) + 8, low = innerHeight - L.bar.offsetHeight - 36; if (r.top >= top && r.bottom <= low) return; window.scrollTo({ top: scrollY + r.top - (r.height > low - top ? top : top + (low - top - r.height) / 3), behavior: pg().glide() }); }
// whoever scrolls away by hand is left alone until they ask for the passage again
function loose(e) { if (L && L.follow && !L.bar.contains(e.target)) { L.follow = false; draw(); } }
function draw() {
  const p = L; if (!p) return; const b = p.bar, x = p.list[p.i], go = $(".ls-play", b), r = $('[data-ls="rate"]', b);
  if (go.dataset.on !== String(p.run)) { go.dataset.on = p.run; go.innerHTML = icon(p.run ? "pause" : "play"); } go.setAttribute("aria-label", p.run ? "Pause" : p.waits ? "Go on without an answer" : "Go on reading");
  $(".ls-at b", b).textContent = p.waits ? "Your turn" : `${p.i + 1} of ${p.list.length}`; $(".ls-at small", b).textContent = p.note || (V.drawn && !V.sounds ? "Turn on the sound with the round button" : p.waits ? "Answer it, and the lesson goes on" : p.follow ? x.head || p.l.title : "Back to this passage");
  $(".pbar i", b).style.width = (p.i + 1) / p.list.length * 100 + "%"; r.textContent = V.rate + "\u00d7"; r.setAttribute("aria-label", `Speed ${V.rate}. Change`);
}
function done() { const p = L, box = $("#check"), b = $("#start-check"); close(); if (!box || !p.root.isConnected) return; box.scrollIntoView({ block: "center", behavior: pg().glide() }); if (b) b.focus({ preventScroll: true }); toast(b ? "That was the lesson. Now the check." : "That was the lesson"); }
function close() {
  const p = L; if (!p) return; L = null; clearTimeout(p.soon); V.stop(); V.slot(null); window.removeEventListener("wheel", loose); window.removeEventListener("touchmove", loose); if (p.on) p.on.classList.remove("hear");
  const had = p.bar.contains(document.activeElement), b = $("#listen"); p.bar.remove(); if (b) { b.hidden = false; if (had) b.focus({ preventScroll: true }); }
}
// for every lesson page: the button is there as soon as there is a voice, and only then
function mount(l) {
  off(); const view = pg().view, head = $(".lesson-head", view), root = $(".blocks", view), put = () => {
    if (!head.isConnected) return; const old = $("#listen", head); if (!V.kind) { if (L) { close(); toast("No voice here any more, so the reading stops"); } if (old) old.remove(); return; } if (L) draw(); if (old) return;
    const b = document.createElement("button"), n = collect(root, l.blocks).reduce((a, x) => a + x.text.split(" ").length, 0); b.type = "button"; b.id = "listen"; b.className = "st-btn glass small ls-go"; b.innerHTML = `${icon("sound")}Listen <small>${Math.max(1, Math.round(n / 150))} min</small>`; b.onclick = () => start(l, root); head.append(b);
  }; off = V.watch(put); put();
}
// after an answer: what it was worth, and the best play where that was another one
function verdict(el) { const all = $$(".verdicts > div", el); if (!all.length) return text($(".feedback p", el)); const mine = all.find(x => x.classList.contains("yours")), best = all.find(x => $(".st-pill.good", x)); return join([...new Set([mine, best])].filter(Boolean).flatMap(x => [text($(".st-pill", x)), text($("p", x))])); }
document.addEventListener("click", e => {
  const p = L, t = e.target; if (!p || !t.closest) return; if (t.closest("#start-check")) return close(); if (p.run && t.closest("[data-ask]")) return play();
  const b = t.closest(".mount [data-i]"), x = p.list[p.i]; if (b && x.ask && x.el.contains(b) && (p.run || p.waits)) { clearTimeout(p.soon); read(p.i, speech(verdict(x.el))); }
});
document.addEventListener("keydown", e => {
  if (!L || e.metaKey || e.ctrlKey || e.altKey || e.repeat || $("dialog[open]") || e.target.closest && e.target.closest("button,a,input,textarea,select,summary,[role='slider']")) return;
  const f = { " ": play, k: play, ArrowRight: () => jump(1), ArrowLeft: () => jump(-1) }[e.key]; if (f) { e.preventDefault(); f(); }
});
window.Listen = { mount, close, collect, speech, get now() { return L; } };
})();
