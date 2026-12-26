/* The strategy card: basic strategy for the rules of your table as one picture, to print or to keep on the phone. */
(function () {
"use strict";
const B = window.BJ, Wd = window.Widgets, { $, $$, toast } = window.UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page, KEY = "twenty-one-card", SHOWN = ["s17", "das", "ls", "dbl", "peek"];
let r = null, paper = true, sheet = null, from = ""; // the rules, the kind of card, the last picture, and the rules of your casino when it was drawn
function load() { let x = null; try { x = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} x = x && typeof x === "object" ? x : {}; r = B.rules({ ls: false }); SHOWN.forEach(k => { if (typeof x[k] === "boolean" || k === "dbl" && /^(any|9-11|10-11)$/.test(x[k])) r[k] = x[k]; }); paper = x.paper !== false; const c = window.Casino.own(); if (c) r = { ...c }; }
const signs = () => ["4 to 8 decks", `dealer ${r.s17 ? "stands on" : "hits"} soft 17`, ...(r.dbl === "any" ? [] : [`double only ${r.dbl === "9-11" ? "9 to 11" : "10 and 11"}`]), `${r.das ? "" : "no "}double after a split`, `${r.ls ? "" : "no "}surrender`, ...(r.peek ? [] : ["dealer's second card last"])].join(", ");
// the colors of the charts in the school
const inks = () => Object.fromEntries([..."hsdpr"].map(k => { const i = document.createElement("i"); i.className = "k-" + k; document.body.append(i); const s = getComputedStyle(i), c = s.getPropertyValue("--k").trim() || s.backgroundColor; i.remove(); return [k, c]; }));

// draws the card: black on white for the printer (10.5 by 14.8 cm at 300 dots an inch), or dark in the shape of a phone
function paint() {
  const cv = document.createElement("canvas"), W = cv.width = 1240, H = cv.height = paper ? 1754 : 2640, g = cv.getContext("2d", window.UI.PICTURE), c = B.chart(r), K = inks(), face = getComputedStyle(document.body).fontFamily, ink = paper ? "#0b1016" : "#fff", soft = paper ? "#4a525c" : "#c3cad3", m = paper ? 58 : 70;
  const text = (s, x, y, size, weight, color, at) => { g.font = `${weight} ${size}px ${face}`; g.fillStyle = color; g.textAlign = at || "left"; g.fillText(s, x, y); }, fit = (s, x, y, size, weight, color) => { g.font = `${weight} ${size}px ${face}`; text(s, x, y, Math.min(size, size * (W - 2 * m) / g.measureText(s).width), weight, color); };
  const tile = (k, x, y, w, h) => { g.globalAlpha = paper ? k === "h" ? .14 : .36 : 1; g.fillStyle = K[k]; g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, 9); else g.rect(x, y, w, h); g.fill(); g.globalAlpha = 1; };
  g.fillStyle = paper ? "#fff" : "#0b1016"; g.fillRect(0, 0, W, H); g.textBaseline = "middle"; const top = m + (paper ? 0 : 90); text("Basic strategy", m, top + 36, 76, 800, ink); fit(signs(), m, top + 108, 34, 500, soft);
  // at the bottom: the letters, and what to remember. A phone shows the card much smaller than paper does, so there everything is larger and takes two rows
  const notes = [r.ls ? "Where you may not surrender: hit 15 and 16, stand with 17, split 8s." : "", "Never take insurance. Dealer's card on top, your hand on the left."].filter(Boolean), line = paper ? 42 : 58, tall = paper ? 48 : 66, foot = 34 + notes.length * line + (paper ? tall + 24 : 2 * (tall + 22));
  const from = top + 150, u = (H - from - foot - m) / 32, side = 178, col = (W - 2 * m - side) / 10; let y = from;
  ["hard", "soft", "pair"].forEach(part => {
    text({ hard: "Hard", soft: "Soft", pair: "Pairs" }[part], m, y + u / 2, u * .66, 800, ink); B.UPS.forEach((v, i) => text(B.upLabel(v), m + side + col * (i + .5), y + u / 2, u * .62, 700, soft, "center")); y += u;
    c[part].forEach(row => { g.font = `700 ${u * .62}px ${face}`; text(row.name, m, y + u / 2, u * .62 * Math.min(1, (side - 16) / g.measureText(row.name).width), 700, ink); row.cells.forEach((code, i) => { const x = m + side + col * i; tile(code[0].toLowerCase(), x + 2, y + 2, col - 4, u - 4); text(code === "Ds" ? "Ds" : code[0], x + col / 2, y + u / 2 + 1, u * .6, 800, ink, "center"); }); y += u; }); y += u * .5;
  });
  const L = [["h", "H", "hit"], ["s", "S", "stand"], ["d", "D", "double, else hit"], ["d", "Ds", "double, else stand"], ["p", "P", "split"], ...(r.ls ? [["r", "R", "surrender"]] : [])]; y = H - foot - m + 34;
  (paper ? [L] : [L.slice(0, 3), L.slice(3)]).forEach(row => {
    const size = tall * .63, w = tall * 1.08; g.font = `500 ${size}px ${face}`; const z = Math.min(1, (W - 2 * m) / row.reduce((n, l) => n + w + size * 1.13 + g.measureText(l[2]).width, -size * .8)), s = size * z; let x = m;
    row.forEach(([k, a, name]) => { tile(k, x, y, w * z, tall); text(a, x + w * z / 2, y + tall / 2 + 1, s, 800, ink, "center"); text(name, x + w * z + s / 3, y + tall / 2 + 1, s, 500, ink); x += w * z + s * 1.13 + g.measureText(name).width; }); y += tall + 22;
  });
  notes.forEach((n, i) => fit(n, m, H - m - line * (notes.length - 1 - i) - line / 2 + 8, paper ? 31 : 42, 500, soft)); return cv;
}
async function show() { try { await Promise.all([500, 700, 800].map(w => document.fonts.load(`${w} 40px ${getComputedStyle(document.body).fontFamily}`))); } catch (e) {} const im = $("#pkt-img"); if (!im) return; sheet = paint(); im.src = sheet.toDataURL("image/png"); im.alt = `Strategy card with hard hands, soft hands and pairs against every card of the dealer: ${signs()}`; }
// claude.ai hands files out through its own window. The Mac app has a door for them, because its web engine does not save files by itself: it asks where the picture should go and answers through Paper.kept. Everywhere else the page can do it alone
const door = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.keep;
window.Paper = { kept: how => { if (how !== "declined") toast(how === "kept" ? "Picture saved" : "The picture was not saved"); } };
const files = window.claude && window.claude.use ? window.claude.use("downloads").catch(() => null) : Promise.resolve("own");
// not toBlob: that waits until the browser has nothing else to do, a second on a quiet computer and more than six on a busy one
const png = picture => { const t = atob(picture.toDataURL("image/png").split(",")[1]), b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); return new Blob([b], { type: "image/png" }); };
async function keep(picture, filename, how) {
  if (how === "own" && door) return door.postMessage({ name: filename, data: picture.toDataURL("image/png").split(",")[1] });
  const data = png(picture);
  if (how !== "own") { try { await how.save({ filename, data }); toast("Picture saved"); } catch (e) { toast("The picture was not saved"); } return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(data); a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function settings() {
  const box = $("#pkt-set"), kinds = [[true, "For the printer"], [false, "For the phone"]], again = q => { try { localStorage.setItem(KEY, JSON.stringify({ ...Object.fromEntries(SHOWN.map(k => [k, r[k]])), paper })); } catch (e) {} settings(); show(); const b = $(q, box); if (b) b.focus({ preventScroll: true }); };
  box.innerHTML = `${Wd.ruleRows(r, Wd.RULES.filter(x => SHOWN.includes(x[0])))}<div class="choice"><span>Made for</span><div class="st-chips wrap" role="group" aria-label="Made for">${kinds.map(([v, t]) => `<button type="button" data-kind="${v}" aria-pressed="${v === paper}">${t}</button>`).join("")}</div></div>`;
  $$("[data-rule]", box).forEach(b => b.onclick = () => { const { rule, val } = b.dataset; r = { ...r, [rule]: Wd.parse(rule, val) }; again(`[data-rule="${rule}"][data-val="${val}"]`); }); $$("[data-kind]", box).forEach(b => b.onclick = () => { paper = b.dataset.kind === "true"; again(`[data-kind="${paper}"]`); });
}
function page() {
  const { view, room, light, back } = pg(), now = JSON.stringify(window.Casino.own()); if (!r || now !== from) { load(); from = now; } light("#1f4fbf", "#0e6b45");
  view.innerHTML = room(`<div class="crumbs">${back("library-charts", "Strategy charts")}</div><header class="page-head"><h1>Strategy card</h1><p>Basic strategy for the rules of your table, on one page.</p></header>
    <div class="pkt"><img id="pkt-img" alt="Strategy card"><section class="st-glass st-panel"><h2>Your table</h2>${window.Casino.line()}<div class="stack" id="pkt-set"></div><div class="st-actions" id="pkt-save"></div><p class="note">Most casinos let you use a printed card at the table, but ask the dealer first. A phone usually has to stay in your pocket there.</p></section></div>`, "page-room"); settings(); show();
  files.then(how => { const b = $("#pkt-save"); if (!b || !how) return; b.innerHTML = '<button type="button" class="st-btn primary">Save the picture</button>'; b.firstChild.onclick = () => keep(sheet, `blackjack-strategy-${paper ? "print" : "phone"}.png`, how); });
}
const link = () => '<a class="courserow wide" href="#card"><span class="cr-text"><b>Strategy card</b><small>The chart for your rules on one page, to print or to keep on your phone.</small></span><span class="st-btn glass">Open</span></a>';
pages.push({ re: /^card$/, tab: "library", run: page });
window.Card = { link, paint, files, keep };
})();
