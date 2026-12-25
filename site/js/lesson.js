/* Turns course data into lesson pages: content blocks, decision spots and the end-of-lesson check. */
(function () {
"use strict";
const P = window.BJ, { $, $$, esc, md, hand, felt, totalOf, gradePill, nameAnswers } = window.UI;

const RES = { win: ["good", "You win"], blackjack: ["good", "Blackjack"], push: ["gold", "Push"], lose: ["", "You lose"], bust: ["", "You bust"], surrender: ["", "Half back"] };
const made = b => { const t = P.score(b.hero); return `You have <b>${esc(P.isPair(b.hero) ? `${P.describe(b.hero)}, ${t.soft ? "soft" : "hard"} ${t.t}` : P.describe(b.hero))}</b>`; };
const handBlock = b => felt({ up: b.dealer ? null : b.up, dealer: b.dealer, hero: b.hero, made: b.dealer ? "" : made(b) });
// a finished round: your hand or hands, the dealer's hand, and what it pays
function roundBlock(b) {
  const L = b.hands || [{ cards: b.hero, result: b.result, pays: b.pays }];
  return `<div class="show"><div class="rowlab"><span class="st-label">Dealer <b>${totalOf(b.dealer)}</b></span>${hand(b.dealer)}</div><div class="players">${L.map((h, i) => { const w = h.result === "win" || h.result === "blackjack"; return `<div class="player ${w ? "win" : ""}"><span class="st-label">${esc(h.name || (L.length > 1 ? `Hand ${i + 1}` : "You"))} <b>${totalOf(h.cards, L.length > 1)}</b></span>${hand(h.cards)}<span class="st-pill ${RES[h.result][0]}">${RES[h.result][1]}</span>${h.pays ? `<span class="made">${esc(h.pays)}</span>` : ""}</div>`; }).join("")}</div></div>`;
}
const cap = c => c ? `<p class="note">${md(c)}</p>` : "";
const TONE = { tip: ["good", "Tip"], warn: ["gold", "Common mistake"], rule: ["", "Remember"], example: ["", "Example"] };

// each block returns markup; interactive ones are filled in by mountBlocks
function block(b, i) {
  switch (b.t) {
    case "lead": return `<p class="lead">${md(b.text)}</p>`;
    case "p": return `<p class="body">${md(b.text)}</p>`;
    case "h": return `<h2 class="sub">${md(b.text)}</h2>`;
    case "list": return `<ul class="body">${b.items.map(x => `<li>${md(x)}</li>`).join("")}</ul>`;
    case "steps": return `<ol class="numbered">${b.items.map((x, k) => `<li><span class="st-outline" aria-hidden="true">${k + 1}</span><div><h3>${md(x.title)}</h3><p>${md(x.text)}</p></div></li>`).join("")}</ol>`;
    case "callout": return `<div class="st-glass callout"><span class="st-pill ${TONE[b.tone][0]}">${TONE[b.tone][1]}</span><h3>${md(b.title)}</h3><p>${md(b.text)}</p></div>`;
    case "cards": return `<figure class="cardrow">${b.label ? `<span class="st-label">${esc(b.label)}</span>` : ""}${hand(b.cards)}${b.name ? `<b>${esc(b.name)}</b>` : b.total ? `<b>${totalOf(b.cards)}</b>` : ""}${cap(b.caption)}</figure>`;
    case "hand": return `<figure>${handBlock(b)}${cap(b.caption)}</figure>`;
    case "round": return `<figure class="st-glass st-panel">${roundBlock(b)}${cap(b.caption)}</figure>`;
    case "formula": return `<div class="st-glass formula"><span class="st-label">${esc(b.name)}</span><p class="expr">${md(b.expr)}</p><ol>${b.lines.map(x => `<li>${md(x)}</li>`).join("")}</ol></div>`;
    case "table": return `<figure><div class="st-table"><table><thead><tr>${b.head.map(x => `<th>${md(x)}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(x => `<td>${md(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${cap(b.caption)}</figure>`;
    case "terms": return `<dl class="terms">${b.items.map(x => `<div><dt>${esc(x.term)}</dt><dd>${md(x.def)}</dd></div>`).join("")}</dl>`;
    case "values": return window.Help.values();
    case "quiz": case "spot": case "widget": return `<section class="mount" data-b="${i}"></section>`;
  }
  return "";
}
// Words that the glossary knows open their meaning when tapped: bold ones always, others the first time a lesson uses them.
// Words with an everyday meaning ("your turn", "set a limit") only count when they are bold.
const EVERYDAY = new Set("21 action back bank barred bet blackjack blank box burn bust button cage cancel chart chip color count cover cut dealer deck double draw edge even hand hard heat hit house insurance leak limit marker natural pair paint pass pay payout peek pit press push rail ramp resplit round session shoe shuffle side soft split spread stand stiff surrender swing table tag unit up upcard wager".split(" ")), MOST = 7;
let known = null, finder = null;
function glossary() {
  if (known) return known; known = new Map();
  (window.School.glossary || []).forEach(g => { const t = g.term.toLowerCase(); [t, t.replace(/\s*\(.*?\)/, ""), ...(t.match(/\((.+?)\)/) || []).slice(1)].forEach(k => { if (k && !known.has(k)) known.set(k, g); }); });
  return known;
}
const lookUp = s => { const G = glossary(); s = s.toLowerCase().trim().replace(/[.,:;!?]+$/, ""); return [s, s.replace(/s$/, ""), s.replace(/es$/, ""), s.replace(/ies$/, "y")].map(k => G.get(k)).find(Boolean); };
function link(text, g, soft) {
  const x = document.createElement("button"); x.type = "button"; x.className = soft ? "gl soft" : "gl"; x.textContent = text; x.onclick = () => window.UI.meaning(x, g); return x;
}
// links the first use of each known word in these passages; "seen" holds the words that need no link any more
function softLinks(parts, seen, left, skip) {
  if (!finder) finder = new RegExp("(^|[^\\w-])(" + [...glossary().keys()].filter(k => !EVERYDAY.has(k)).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(e?s)?(?![\\w-])", "i");
  for (const part of parts) {
    const walk = document.createTreeWalker(part, NodeFilter.SHOW_TEXT), nodes = []; while (walk.nextNode()) if (!walk.currentNode.parentElement.closest("button")) nodes.push(walk.currentNode);
    for (let node of nodes) for (let from = 0; left && node;) {
      const m = finder.exec(node.data.slice(from)); if (!m) break;
      const at = from + m.index + m[1].length, text = m[2] + (m[3] || ""), g = lookUp(text), short = g && /^[A-Z]{2,4}$/.test(g.term);
      from = at + text.length;
      if (!g || seen.has(g) || (short && !text.startsWith(g.term)) || skip(g)) continue;
      seen.add(g); left--; const rest = node.splitText(at); node = rest.splitText(text.length); rest.replaceWith(link(text, g, true)); from = 0;
    }
  }
}
// a button is a box of its own, and a line may break between a word and the full stop behind it. So the word and its signs stay together in one piece
function together(root) {
  const is = x => x && x.nodeType === 3; $$("button.gl", root).forEach(b => {
    const p = b.previousSibling, n = b.nextSibling, open = is(p) && /[(["'\u2018\u201c]+$/.exec(p.data), end = is(n) && /^[.,:;!?)\]"'\u2019\u201d]+/.exec(n.data); if (!open && !end || b.parentElement.className === "gl-one") return;
    const s = document.createElement("span"); s.className = "gl-one"; b.before(s); if (open) { p.data = p.data.slice(0, open.index); s.append(open[0]); } s.append(b); if (end) { n.data = n.data.slice(end[0].length); s.append(end[0]); }
  });
}
// later courses take the words of the first two as known
const skipFor = basics => g => !basics && g.tag === "basics";
// the same in questions and answers, for words a student may not have met yet
const words = el => { softLinks($$(".feedback p, .story", el), new Set(), 3, skipFor(!Object.keys(window.Store.s.certs).length)); together(el); };
function linkWords(root, blocks, basics) {
  // no links for words that this very lesson explains
  const seen = new Set(blocks.filter(b => b.t === "terms").flatMap(b => b.items.map(x => lookUp(x.term))).filter(Boolean));
  $$(".lead b, .body b, .numbered p b, .callout p b, .note b", root).forEach(b => {
    if (b.closest(".mount, .show")) return; const g = lookUp(b.textContent); if (!g || seen.has(g)) return; seen.add(g);
    b.replaceWith(link(b.textContent, g));
  });
  softLinks($$(".lead, p.body, ul.body li, .numbered p, .callout p, figure > .note", root).filter(x => !x.closest(".mount, .show")), seen, MOST, skipFor(basics)); together(root);
}
function mountBlocks(root, blocks, basics) {
  linkWords(root, blocks, basics);
  $$(".mount", root).forEach(el => { const b = blocks[+el.dataset.b]; if (b.t === "widget") window.Widgets.mount(el, b.id, b); else if (b.t === "quiz") quiz(el, b); else spot(el, b); });
}

/* ---------- one question ---------- */
const quizArt = q => q.up || q.dealer ? felt({ up: q.up, dealer: q.dealer, hero: q.cards, rules: q.rules, totals: q.totals !== false }) : q.cards ? hand(q.cards) : "";
function quiz(el, q, opts) {
  opts = opts || {};
  el.classList.add("st-glass", "st-panel");
  el.innerHTML = `${opts.head || '<h2>Quick question</h2>'}${quizArt(q)}<p class="q">${md(q.q)}</p><div class="opts list">${q.options.map((o, i) => `<button type="button" class="st-btn glass" data-i="${i}"><span>${md(o)}</span></button>`).join("")}</div><div class="after" aria-live="polite"></div>`; nameAnswers(el);
  $$("[data-i]", el).forEach(b => b.onclick = () => {
    const i = +b.dataset.i, ok = i === q.answer;
    $$("[data-i]", el).forEach(x => { x.disabled = true; x.classList.add(+x.dataset.i === q.answer ? "right" : x === b ? "wrong" : "rest"); });
    $(".after", el).innerHTML = `<div class="feedback"><p><b>${ok ? "Right." : "Not quite."}</b> ${md(q.why)}</p></div>${opts.next ? `<div class="st-actions"><button type="button" class="st-btn primary" data-next>${opts.nextLabel || "Next"}</button></div>` : ""}`; words($(".after", el));
    if (opts.done) opts.done(ok);
    if (opts.next) { const n = $("[data-next]", el); n.onclick = opts.next; n.focus({ preventScroll: true }); n.scrollIntoView({ block: "nearest" }); }
  });
}

/* ---------- a decision with graded answers ---------- */
const seatline = s => { const r = P.rules(s.rules); return [`Dealer shows ${P.UPNAME[P.val(s.up)]}`, s.tc == null ? "" : `true count ${s.tc > 0 ? "+" : s.tc < 0 ? "\u2212" : ""}${Math.abs(s.tc)}`, `${r.decks} decks, dealer ${r.s17 ? "stands on" : "hits"} soft 17`, r.peek ? "" : "second card last", r.ls ? "surrender allowed" : ""].filter(Boolean).join(" \u00b7 "); };
// other games of 21: a decision there says which game it is. Their plays come from other.js, not from the normal engine
const GAME = { spanish: "Spanish 21", free: "Free Bet", swap: "Blackjack Switch", open: "Double Exposure, both dealer cards are open" }, gameline = s => [GAME[s.game], s.up ? `dealer shows ${P.UPNAME[P.val(s.up)]}` : "", "dealer hits soft 17"].filter(Boolean).join(" \u00b7 ");
const ABOUT = { hard: "Hard hand", soft: "Soft hand", pair: "Pair", surrender: "Surrender", insurance: "Insurance", count: "With the count", bet: "Bet size", table: "At the table" };
function spot(el, s, opts) {
  opts = opts || {}; const most = Math.max(...s.options.map(o => o.label.length));
  el.classList.add("st-glass", "st-panel");
  el.innerHTML = `${opts.head || `<h2>Your decision <small>${ABOUT[s.about] || ""}</small></h2>`}
    <div class="spot-top"><h3${opts.head ? ' aria-level="2"' : ""}>${esc(s.title)}</h3><p class="seatline">${opts.head && s.about ? ABOUT[s.about] + " \u00b7 " : ""}${s.line ? esc(s.line) : s.game ? gameline(s) : s.up ? seatline(s) : ""}</p></div>
    ${s.hero ? felt({ up: s.up, dealer: s.dealer, hero: s.hero, rules: s.rules, bet: s.bet ? `Your bet ${esc(s.bet)}` : null }) : ""}
    <p class="q story">${md(s.story)}</p>
    <div class="opts ${most > 14 ? "wide" : s.options.length === 3 ? "three" : ""}">${s.options.map((o, i) => `<button type="button" class="st-btn glass" data-i="${i}">${esc(o.label)}</button>`).join("")}</div><div class="after" aria-live="polite"></div>`; words(el); nameAnswers(el);
  $$("[data-i]", el).forEach(b => b.onclick = () => {
    const i = +b.dataset.i, g = s.options[i].grade, order = s.options.map((o, k) => k).sort((x, y) => (y === i) - (x === i));
    $$("[data-i]", el).forEach(x => { x.disabled = true; const gg = s.options[+x.dataset.i].grade; x.classList.add(gg === "best" ? "right" : x === b ? (gg === "ok" ? "fine" : "wrong") : "rest"); });
    $(".after", el).innerHTML = `<div class="feedback verdicts">${order.map(k => `<div class="${k === i ? "yours" : ""}">${gradePill(s.options[k].grade)}<p><b>${esc(s.options[k].label)}${k === i ? " (your choice)" : ""}.</b> ${md(s.options[k].why)}</p></div>`).join("")}</div>${opts.next ? `<div class="st-actions"><button type="button" class="st-btn primary" data-next>${opts.nextLabel || "Next"}</button></div>` : ""}`;
    words($(".after", el)); window.Store.spot(s.id, g); if (g === "mistake") window.Store.missed("spot:" + s.id);
    if (opts.done) opts.done(g);
    if (opts.next) { const n = $("[data-next]", el); n.onclick = opts.next; n.focus({ preventScroll: true }); n.scrollIntoView({ block: "nearest" }); }
  });
}

/* ---------- end-of-lesson check ---------- */
function check(el, lesson, onDone) {
  const Q = lesson.check; let i = 0, right = 0; const marks = [], missed = [];
  const dots = () => `<span class="marks" aria-hidden="true">${Q.map((_, k) => `<i class="${k < marks.length ? (marks[k] ? "y" : "n") : k === i ? "on" : ""}"></i>`).join("")}</span>`;
  const show = () => quiz(el, Q[i], { head: `<h2>Lesson check <small>Question ${i + 1} of ${Q.length}</small></h2>${dots()}`, nextLabel: i + 1 < Q.length ? "Next question" : "See my result", done: ok => { marks.push(ok); if (ok) right++; else { missed.push(`Question ${i + 1}: ${Q[i].q} **${Q[i].options[Q[i].answer].replace(/\*\*/g, "")}**`); window.Store.missed(lesson.id + ":" + i); } const m = $(".marks", el); if (m) m.outerHTML = dots(); }, next: () => { i++; if (i < Q.length) { show(); const f = $("[data-i]", el); if (f) f.focus({ preventScroll: true }); window.UI.onto(el.parentNode); } else onDone(Math.round(right / Q.length * 100), right, Q.length, missed); } });
  show();
}
window.Lesson = { block, mountBlocks, quiz, spot, check, words, ABOUT, seatline };
})();
