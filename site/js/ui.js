/* Shared drawing helpers: text, playing cards, icons, toast. */
(function () {
"use strict";
const P = window.BJ;
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// course text supports **bold** and nothing else
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const pct = (x, d) => (x * 100).toFixed(d == null ? 0 : d) + "%";
const num = x => String(Math.round(x * 100) / 100);
const capital = s => s.charAt(0).toUpperCase() + s.slice(1);
const plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + "s"}`;

/* ---------- playing cards ---------- */
function card(c, cls, tag) {
  cls = cls || "";
  if (c === "back") return `<span class="pc back ${cls}" role="img" aria-label="Face-down card"></span>`;
  if (!c) return `<span class="pc slot ${cls}" aria-hidden="true"></span>`;
  const s = c[1], lab = c[0] === "T" ? "10" : c[0], red = s === "h" || s === "d" ? "red" : "";
  const inner = `<span class="pc-i"><b>${lab}</b><i>${P.SYM[s]}</i></span><span class="pc-c">${P.SYM[s]}</span>`;
  if (tag) return `<button type="button" class="pc ${red} ${cls}" data-card="${c}" aria-label="${P.cardName(c)}">${inner}</button>`;
  return `<span class="pc ${red} ${cls}" role="img" aria-label="${P.cardName(c)}">${inner}</span>`;
}
// opts: size, hl (cards that play; the rest dim), fresh (true, a Set of cards, or a test by card and place: these cards deal in)
function cards(list, opts) {
  opts = opts || {};
  return list.map((c, i) => {
    let cls = opts.size || "";
    if (opts.hl && c && c !== "back") cls += opts.hl.includes(c) ? " hl" : " dim";
    if (opts.fresh && (opts.fresh === true || (typeof opts.fresh === "function" ? opts.fresh(c, i) : opts.fresh.has(c)))) cls += " deal";
    return card(c, cls);
  }).join("");
}
function slots(list, n, opts) { const a = list.slice(); while (a.length < n) a.push(null); return cards(a, opts); }
const hand = (list, opts) => `<div class="hand ${opts && opts.cls || ""}">${cards(list, opts)}</div>`;
// a held fan of cards, used as artwork
function fan(list, cls) {
  const m = (list.length - 1) / 2;
  return `<span class="fan ${cls || ""}" style="--n:${list.length}" aria-hidden="true">${list.map((c, i) => `<span class="fan-c" style="--k:${i - m}">${card(c)}</span>`).join("")}</span>`;
}
// the total next to a hand: "Soft 18", "Blackjack", "Bust, 24"
const totalOf = (list, split) => { const c = list.filter(x => x && x !== "back"), t = P.score(c); return t.bj ? split ? "21" : "Blackjack" : t.bust ? `Bust, ${t.t}` : (t.soft ? "Soft " : "") + t.t; };
// the felt: the dealer's cards on top, yours below. o: dealer, up (only one dealer card is known), hero, two (two hands to compare, on: the one that lights up), dealerName, heroName, bet, made, fresh, totals
function felt(o) {
  const one = !!(!o.dealer && o.up && o.rules && o.rules.peek === false), dealer = o.dealer || (o.up ? [o.up, one ? null : "back"] : null), shown = !one && dealer && dealer.every(c => c !== "back"); // one: the dealer takes the second card last, so its place is still empty
  return `<div class="felt ${o.cls || ""}">
    ${dealer ? `<span class="who">${esc(o.dealerName || "Dealer")}${shown && o.totals !== false ? ` <b>${totalOf(dealer)}</b>` : ""}</span><div class="hand">${cards(dealer, { fresh: o.fresh })}</div>` : ""}
    ${o.bet != null ? `<span class="pot"><span class="chip"></span>${o.bet}</span>` : ""}
    ${o.hero ? `<div class="hand">${cards(o.hero, { fresh: o.fresh, size: "lg" })}</div><span class="who">${esc(o.heroName || "Your hand")}${o.totals !== false ? ` <b>${totalOf(o.hero)}</b>` : ""}</span>` : ""}
    ${o.two ? `<div class="duo">${o.two.map((h, i) => `<div${o.on === i ? ' class="on"' : ""}><div class="hand">${cards(h, { fresh: o.fresh })}</div><span class="who">Hand ${"AB"[i]} <b>${totalOf(h)}</b></span></div>`).join("")}</div>` : ""}
    ${o.made ? `<span class="made">${o.made}</span>` : ""}
  </div>`;
}

/* ---------- icons ---------- */
const PATH = {
  play: '<path fill="currentColor" d="M8 5v14l11-7z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>',
  home: '<path fill="currentColor" stroke="none" d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
  book: '<path fill="currentColor" stroke="none" d="M4 4.5A1.5 1.5 0 0 1 5.5 3H11v17H5.5A1.5 1.5 0 0 1 4 18.5zM13 3h5.5A1.5 1.5 0 0 1 20 4.5v14a1.5 1.5 0 0 1-1.5 1.5H13z"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>',
  chart: '<path fill="currentColor" stroke="none" d="M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z"/>',
  person: '<path fill="currentColor" stroke="none" d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm-8.5 9c.6-4.3 4-7 8.5-7s7.900 2.700 8.500 7z"/>',
  flame: '<path fill="currentColor" stroke="none" d="M12.500 2c.6 3.600 5.500 5.700 5.500 11.300A6.200 6.200 0 0 1 12 20a6.200 6.200 0 0 1-6-6.500c0-2.800 1.600-4.300 2.600-6 .5 1.300 1 2 1.900 2.500C10.300 7 11 4.300 12.500 2z"/>',
  pause: '<path fill="currentColor" stroke="none" d="M7 5h4v14H7zm6 0h4v14h-4z"/>', first: '<path d="M18 5l-7 7 7 7M7 5v14"/>',
  chat: '<path fill="currentColor" stroke="none" d="M5 4h14a2.500 2.500 0 0 1 2.500 2.500v8A2.500 2.500 0 0 1 19 17h-7l-5 4v-4H5a2.500 2.500 0 0 1-2.500-2.500v-8A2.500 2.500 0 0 1 5 4z"/>',
  cards: '<path fill="currentColor" stroke="none" d="M4.200 6.300l7-2a1.500 1.500 0 0 1 1.800 1l3.300 11.500a1.500 1.500 0 0 1-1 1.800l-7 2a1.500 1.500 0 0 1-1.900-1L3.200 8.200a1.500 1.500 0 0 1 1-1.900zM15 4.500h3.500A1.500 1.500 0 0 1 20 6v11a1.500 1.500 0 0 1-1.500 1.500h-.6L15 8z"/>',
  people: '<path fill="currentColor" stroke="none" d="M8.500 11.500a3.700 3.700 0 1 0 0-7.400 3.700 3.700 0 0 0 0 7.400zm7.500 0a3.200 3.200 0 1 0-1.400-6.100 5.300 5.300 0 0 1-.5 5.500c.6.400 1.200.6 1.900.6zM1.500 20c.4-3.700 3.300-6.300 7-6.300s6.600 2.600 7 6.300zm15.700 0h5.300c-.4-3.300-2.900-5.700-6.300-5.800-.4 0-.8 0-1.100.1 1.200 1.400 2 3.400 2.100 5.700z"/>',
  sound: '<path fill="currentColor" stroke="none" d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>', mute: '<path fill="currentColor" stroke="none" d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path d="M16 9.500l5 5m0-5l-5 5"/>',
  send: '<path fill="currentColor" stroke="none" d="M3.500 20.500l18-8.500-18-8.500 2 7 8 1.500-8 1.500z"/>', plus: '<path d="M12 5v14M5 12h14"/>', trash: '<path d="M5 7h14M10 7V4.500h4V7m-7.500 0l1 12.500h9l1-12.500"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATH[n] || ""}</svg>`;

/* ---------- toast ---------- */
let toastTimer = 0;
function toast(msg) {
  const el = $("#toast"); el.innerHTML = `<span class="st-toast"></span>`; el.firstChild.textContent = msg;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.innerHTML = ""; }, 2600);
}
// a message that can wait for the one on the screen
const toastLater = msg => { if ($("#toast").firstChild) setTimeout(() => toastLater(msg), 500); else toast(msg); };
/* ---------- a press first, then a new drawing ---------- */
// who types into a field and then presses a button leaves the field with that press. If the page is drawn again at this moment, the button under the finger is replaced
// and the click never comes. So a drawing that nobody asked for with a click waits until the press is over, 0.7 seconds at most
let pressing = false, waiting = [], limit = 0;
const flush = () => { pressing = false; clearTimeout(limit); const L = waiting; waiting = []; L.forEach(f => f()); }, settle = f => { if (!pressing) return f(); if (!waiting.includes(f)) waiting.push(f); };
["pointerdown", "mousedown"].forEach(t => addEventListener(t, () => { pressing = true; clearTimeout(limit); limit = setTimeout(flush, 700); }, true)); ["pointerup", "mouseup", "pointercancel"].forEach(t => addEventListener(t, () => setTimeout(flush, 0), true));
/* ---------- tap twice ---------- */
// a button that takes something away asks for a second tap within four seconds. The first tap belongs to the thing and not to the button: when something of a friend
// arrives in between, the page draws a new button, and that one still knows. A double click is one tap
let armed = "", since = 0, calm = 0;
const rest = () => { clearTimeout(calm); armed = ""; $$("[data-twice]").forEach(b => { b.textContent = b.dataset.twice; }); };
const twice = (b, thing, ask, then) => {
  b.dataset.twice = b.textContent; if (armed === thing) b.textContent = ask;
  b.onclick = e => {
    if (armed === thing) { if (e.timeStamp - since < 500) return; rest(); then(); return; }
    rest(); armed = thing; since = e.timeStamp; b.textContent = ask; calm = setTimeout(rest, 4000);
  };
};
/* ---------- the next question ---------- */
// it comes onto the screen with its answers. If it is too tall for that, its heading slides under the bar at the top, but nothing of what it asks about (school.css has the measures)
const onto = root => { root.scrollIntoView({ block: "start" }); const a = $("[data-i]", root), q = a && a.closest("section"); if (q) q.scrollIntoView({ block: "nearest" }); };
/* ---------- for screen readers ---------- */
// spoken after a part of the page was redrawn; card signs become words
const say = text => { const el = $("#say"); el.textContent = ""; setTimeout(() => { el.textContent = String(text).replace(/\*\*/g, "").replace(/(10|[2-9JQKA])([\u2660\u2665\u2666\u2663])\uFE0E?/g, (m, r, s) => P.cardName((r === "10" ? "T" : r) + "shdc"["\u2660\u2665\u2666\u2663".indexOf(s)])); }, 80); };
// the answers are a group named after the cards and the question, so both are read on the way in
let partId = 0;
const nameAnswers = el => { const o = $(".opts", el); o.setAttribute("role", "group"); o.setAttribute("aria-labelledby", $$(":scope > :is(.art,.spot-top,.felt,.hand,.q)", el).map(x => x.id = "part-" + ++partId).join(" ")); };
/* ---------- the meaning of a word, next to the word ---------- */
let tip = null;
function closeTip(focus) { if (!tip) return; const t = tip; tip = null; t.el.remove(); t.at.removeAttribute("aria-expanded"); document.removeEventListener("pointerdown", t.out, true); document.removeEventListener("keydown", t.key, true); if (focus) t.at.focus({ preventScroll: true }); }
function meaning(at, g) {
  const again = tip && tip.at === at; closeTip(); if (again) return;
  const el = document.createElement("div"), r = at.getBoundingClientRect(), w = Math.min(320, innerWidth - 32); el.className = "meaning";
  el.style.cssText = `width:${w}px;left:${Math.max(16, Math.min(innerWidth - w - 16, r.left - 12)) + scrollX}px;top:${r.bottom + scrollY + 10}px`; document.body.append(el);
  const b = document.createElement("b"), p = document.createElement("p"); b.textContent = g.term; p.innerHTML = md(g.def); el.append(b, p); at.setAttribute("aria-expanded", "true"); if (!g.quiet) say(`${g.term}: ${g.def}`);
  // above the word when there is no room below it
  const h = el.offsetHeight, over = r.top - h - 10; if (r.bottom + 10 + h > innerHeight - $(".phonebar").offsetHeight && over > 8) el.style.top = over + scrollY + "px";
  tip = { el, at, out: e => { if (!el.contains(e.target) && e.target !== at) closeTip(); }, key: e => { if (e.key === "Escape") closeTip(true); } };
  document.addEventListener("pointerdown", tip.out, true); document.addEventListener("keydown", tip.key, true);
}
const meter = (label, frac, right) => `<div class="st-meter"><span>${esc(label)}</span><span class="t"><i style="width:${Math.round(frac * 100)}%"></i></span><b>${right}</b></div>`;
const GRADE = { best: ["good", "Best play"], ok: ["gold", "Close"], mistake: ["miss", "Mistake"] };
const gradePill = g => `<span class="st-pill ${GRADE[g][0]}">${GRADE[g][1]}</span>`;

// a friend's face: the picture from their account, and their initials until it is there or when there is none
const initials = n => n === "A friend" ? "" : n.replace(/ \(you\)$/, "").trim().split(/\s+/).slice(0, 2).map(w => [...w][0] || "").join("").toUpperCase();
function setFace(el, name, url) { if (!el || el.dataset.shown === name + url) return; el.dataset.shown = name + url; el.textContent = initials(name || ""); if (!url) return; const im = new Image(); im.alt = ""; im.onerror = () => im.remove(); im.src = url; el.append(im); }

/* ---------- the screen stays on while a clock or a table runs ---------- */
// not every place lets a page do that, and claude.ai does not: then stayOn.works is false and the page asks for it in words
const held = new Set(); let lock = null, asking = false;
async function stayOn(who, on) {
  if (who) held[on ? "add" : "delete"](who); const want = held.size > 0 && !document.hidden; if (!stayOn.works || asking || want === !!lock) return stayOn.works; asking = true;
  try { if (want) { const l = lock = await navigator.wakeLock.request("screen"); l.addEventListener("release", () => { if (lock === l) lock = null; }); } else { const l = lock; lock = null; await l.release(); } } catch (e) { lock = null; if (!document.hidden) stayOn.works = false; }
  asking = false; return held.size > 0 === want || document.hidden ? stayOn.works : stayOn();
}
stayOn.works = !!navigator.wakeLock && !(document.featurePolicy && !document.featurePolicy.allowsFeature("screen-wake-lock"));
document.addEventListener("visibilitychange", () => { if (!document.hidden) stayOn(); });

// an explanation has its own box on the page. When that box is out of sight (a phone, a long chart), the text also opens next to the thing that was tapped
const beside = (box, at, term, def) => { const r = box.getBoundingClientRect(); if (r.top > innerHeight - 150 || r.bottom < 120) meaning(at, { term, def, quiet: true }); else closeTip(); };
// where the school meets online: named in online.js, or kept on this device after the person has put it in. Any text with the link in it will do, also the whole message of a friend
const online = {
  link() { let kept = ""; try { kept = localStorage.getItem("twenty-one-online") || ""; } catch (e) {} return window.ONLINE || online.find(kept); },
  find: t => (String(t).match(/https:\/\/claude\.ai\/[\w\/.?=&%#-]*[\w\/]/) || [""])[0],
  keep(t) { const l = online.find(t); try { if (l) localStorage.setItem("twenty-one-online", l); else localStorage.removeItem("twenty-one-online"); } catch (e) {} return !!l; }
};
// copies a text. Where that is not allowed, the text stands selected in its field and can be copied by hand
async function copy(text, field, done) { try { await navigator.clipboard.writeText(text); toast(done); } catch (e) { const t = $(field); if (!t) return; /* the page was left in the meantime */ t.value = text; t.focus(); t.select(); let did = false; try { did = document.execCommand("copy"); } catch (x) {} toast(did ? done : "Copy the selected text"); } }

// pictures to save or to print are drawn in memory: without a graphics chip, or when it is busy, Safari hands back an empty picture otherwise
const PICTURE = { willReadFrequently: true };
// Cards in two stacks side by side, cut where both come out about as long. Not with CSS columns: Safari and the Mac app leave glass cards in the second column empty
function stacks(el) {
  const all = [...el.children], high = all.map(x => x.offsetHeight), sum = high.reduce((a, b) => a + b, 0); let cut = 1, best = Infinity, up = 0;
  high.slice(0, -1).forEach((h, i) => { up += h; const longer = Math.max(up, sum - up); if (longer < best) { best = longer; cut = i + 1; } });
  el.append(...[all.slice(0, cut), all.slice(cut)].map(list => { const d = document.createElement("div"); d.className = "stack"; d.append(...list); return d; }));
}

// school.css draws the sliders, and the light part of a line has to know how far its knob is (--at, from 0 to 1). A script that moves a slider says so with along
const along = i => i.style.setProperty("--at", i.max - i.min ? (i.value - i.min) / (i.max - i.min) : 1);
document.addEventListener("input", e => { if (e.target.type === "range") along(e.target); }, true);
window.UI = { online, stacks, along, PICTURE, copy, settle, twice, onto, stayOn, $, $$, esc, md, pct, num, plural, capital, card, cards, slots, hand, fan, felt, totalOf, icon, toast, toastLater, say, nameAnswers, meter, gradePill, meaning, beside, closeTip, setFace };
})();
