/* Certificates and the diploma as pictures: dark for a screen, white for the printer. The strategy card (card.js) saves them. */
(function () {
"use strict";
const { $, $$, esc, num, plural, toast } = window.UI, St = window.Store, B = window.BJ, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
const W = 2000, H = 1414; // a sheet of paper on its side
let paper = false, sheet = null; // the look, and the last picture
const has = c => !!St.s.certs[c.id], best = c => (St.s.exams[c.id] || { best: 75 }).best, stages = () => pg().C.filter(c => c.level !== "Extra"), whole = () => stages().every(has);
const day = t => new Date(t || Date.now()).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }), average = L => Math.round(L.reduce((a, c) => a + best(c), 0) / L.length);
const face = () => getComputedStyle(document.body).fontFamily;

// a playing card with its middle at x, y
function pc(g, c, x, y, w, turn) {
  const h = w * 1.4, lab = c[0] === "T" ? "10" : c[0], sym = B.SYM[c[1]]; g.save(); g.translate(x, y); g.rotate(turn);
  g.shadowColor = `rgba(0,0,0,${paper ? .28 : .55})`; g.shadowBlur = w * .28; g.shadowOffsetY = w * .12; g.fillStyle = "#fbfaf6"; g.beginPath(); if (g.roundRect) g.roundRect(-w / 2, -h / 2, w, h, w * .12); else g.rect(-w / 2, -h / 2, w, h); g.fill(); g.shadowColor = "transparent";
  g.fillStyle = "hd".includes(c[1]) ? "#cf1f3b" : "#15171c"; g.textAlign = "center"; g.textBaseline = "middle";
  g.save(); g.translate(-w * .32, -h * .355); g.scale(lab.length > 1 ? .66 : .8, 1); g.font = `800 ${w * .36}px ${face()}`; g.fillText(lab, 0, 0); g.restore(); g.font = `400 ${w * .23}px ${face()}`; g.fillText(sym, -w * .32, -h * .17); g.font = `400 ${w * .62}px ${face()}`; g.fillText(sym, w * .15, h * .22); g.restore();
}
// what stands on the sheet. id: a course, "table" for the table test, or "diploma"
function about(id) {
  if (id === "table") { const t = St.s.test, G = window.Tables.GAMES.test; return { kicker: "Certificate", mark: String(G.test), color: G.color, color2: G.color2, art: G.art, did: "has passed the table test", title: G.sub, line: `${t.best}% right decisions on ${day(t.at)}`, foot: t.best >= window.Test.TOP ? "Passed with distinction" : "Hard hands, soft hands, pairs and insurance" }; }
  if (id !== "diploma") { const c = pg().courseById[id]; return { kicker: "Certificate", mark: String(c.n), color: c.color, color2: c.color2, art: c.art, did: "has finished the course", title: c.title, line: `Final exam passed with ${best(c)}% on ${day(St.s.certs[c.id])}`, foot: `${plural(c.lessons.length, "lesson")}, ${c.level === "Extra" ? "an extra course" : c.level.toLowerCase() + " level"}` }; }
  const L = stages(); return { kicker: "Diploma", mark: "21", color: "#0e6b45", color2: "#a71930", art: ["As", "Kh"], did: `has passed all ${["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"][L.length] || L.length} exams of the school`, title: "Blackjack, from zero to counting", list: L.map(c => [c.title, best(c)]), line: `${average(L)}% on average, finished on ${day(Math.max(...L.map(c => St.s.certs[c.id] || 0)))}`, foot: "" };
}
function paint(id) {
  const o = about(id), cv = document.createElement("canvas"), g = cv.getContext("2d", window.UI.PICTURE), F = face(), m = 120, ink = paper ? "#0b1016" : "#ffffff", soft = paper ? "#4a525c" : "#b9c1cc", faint = paper ? "#c9cfd6" : "rgba(255,255,255,.3)"; cv.width = W; cv.height = H;
  const font = (w, s) => { g.font = `${w} ${s}px ${F}`; }, wide = (s, w, size) => { font(w, size); return g.measureText(s).width; };
  const text = (s, x, y, size, w, color, at) => { font(w, size); g.fillStyle = color; g.textAlign = at || "left"; g.fillText(s, x, y); }, fit = (s, x, y, size, w, color, max) => { const z = Math.min(size, size * max / wide(s, w, size)); text(s, x, y, z, w, color); return z; };
  g.fillStyle = paper ? "#ffffff" : "#07090c"; g.fillRect(0, 0, W, H); g.textBaseline = "alphabetic";
  // the light of the course: two glows on the dark sheet, a frame on the white one
  if (paper) { g.strokeStyle = o.color; g.lineWidth = 10; g.strokeRect(44, 44, W - 88, H - 88); g.lineWidth = 2; g.strokeRect(64, 64, W - 128, H - 128); }
  else [[o.color, W * .12, H * .1, W * .62], [o.color2, W * .92, H * .95, W * .55]].forEach(([c, x, y, r]) => { const l = g.createRadialGradient(x, y, 0, x, y, r); l.addColorStop(0, c); l.addColorStop(1, "rgba(7,9,12,0)"); g.globalAlpha = .85; g.fillStyle = l; g.fillRect(0, 0, W, H); g.globalAlpha = 1; });
  // the large number behind the cards, as on the pages of the courses
  g.save(); g.translate(W - m + 8, 716); g.scale(.72, 1); font(900, 640); g.textAlign = "right"; g.lineWidth = 5; g.strokeStyle = paper ? o.color : "rgba(255,255,255,.34)"; if (paper) g.globalAlpha = .4; g.strokeText(o.mark, 0, 0); g.restore();
  const n = o.art.length, cw = n > 2 ? 230 : 270, mid = W - m - (n > 2 ? 330 : 290); o.art.forEach((c, i) => { const k = i - (n - 1) / 2; pc(g, c, mid + k * cw * .62, 900 + Math.abs(k) * 26, cw, k * .2); });
  text("Twenty-One School", m, 180, 44, 800, ink); text(o.kicker, W - m, 180, 44, 700, soft, "right");
  const L = 1190, near = o.mark.length > 1 ? 1110 : L, name = (St.s.name || "").trim(); // the room for text beside the cards, and beside a wide number
  if (name) fit(name, m, 460, 150, 800, ink, near); else { g.fillStyle = faint; g.fillRect(m, 462, 980, 3); } // a line to write on
  text(o.did, m, 550, 44, 500, soft);
  // the title in one or two lines
  const words = o.title.split(" "), cut = wide(o.title, 800, 116) <= near ? [o.title] : words.map((_, i) => [words.slice(0, i).join(" "), words.slice(i).join(" ")]).slice(1).sort((a, b) => Math.max(...a.map(s => wide(s, 800, 116))) - Math.max(...b.map(s => wide(s, 800, 116))))[0], size = Math.min(116, 116 * near / Math.max(...cut.map(s => wide(s, 800, 116)))); let y = 560;
  cut.forEach(s => { y += size * 1.04; text(s, m, y, size, 800, ink); });
  if (o.list) { y += 44; const rows = Math.ceil(o.list.length / 2), col = L / 2; o.list.forEach(([t, p], i) => { const x = m + Math.floor(i / rows) * col, v = y + 52 + i % rows * 54; font(500, 32); text(t, x, v, Math.min(32, 32 * (col - 130) / g.measureText(t).width), 500, ink); text(p + "%", x + col - 40, v, 32, 700, soft, "right"); }); y += rows * 54 + 20; }
  text(o.line, m, Math.max(y + 100, 1130), 44, 700, ink); if (o.foot) text(o.foot, m, Math.max(y + 100, 1130) + 62, 36, 500, soft);
  return cv;
}
const label = id => { const o = about(id); return `${o.kicker}: ${St.s.name || "no name yet"} ${o.did} ${id === "diploma" ? "" : o.title}. ${o.line}.`; };
async function show(id) { try { await Promise.all([400, 500, 700, 800, 900].map(w => document.fonts.load(`${w} 40px ${face()}`))); } catch (e) {} const im = $("#ct-img"); if (!im || im.dataset.id !== id) return; sheet = paint(id); im.src = sheet.toDataURL("image/png"); im.alt = label(id); }

function page(m) {
  const { view, room, light, back, courseById } = pg(), id = m[1], c = courseById[id], X = id === "table" && window.Tables.GAMES.test, D = id === "diploma"; if (!c && !X && !D) return pg().go("you"); const L = stages(), left = L.filter(x => !has(x));
  light(D ? "#0e6b45" : (c || X).color, D ? "#a71930" : (c || X).color2); const head = `<div class="crumbs">${back("you", "You")}</div><header class="page-head"><h1>${D ? "Diploma" : "Certificate"}</h1><p>${D ? "For everybody who has passed the exams of all nine courses." : esc((c || X).title)}</p></header>`.replace("all nine courses", `courses 1 to ${L.length}`);
  if (D ? left.length : X ? !window.Test.passed() : !has(c)) {
    view.innerHTML = room(head + (D ? `<section class="st-glass st-panel"><h2>${L.length - left.length} of ${L.length} exams passed</h2><p class="note">The diploma is a picture with your name and your results. These exams are still open. You can take each of them at any time, also without the lessons.</p><div class="st-rows">${left.map(x => `<a class="st-row lesson-row" href="#exam-${x.id}"><span class="st-row-num">${x.n}</span><span class="state"></span><span><b>${esc(x.title)}</b><small>Final exam</small></span><span class="st-row-col">${St.s.exams[x.id] ? `<b>${best(x)}%</b> best` : "Open"}</span></a>`).join("")}</div></section>` : X ? `<section class="st-glass st-panel"><h2>Not earned yet</h2><p class="note">Play ${X.test} hands without a coach. With ${window.Test.PASS}% right decisions your certificate appears here.${St.s.test.n ? ` Your best so far: ${St.s.test.best}%.` : ""}</p><div class="st-actions"><a class="st-btn primary" href="#table-test">Take the test</a></div></section>` : `<section class="st-glass st-panel"><h2>Not earned yet</h2><p class="note">Pass the final exam of this course, and your certificate appears here.</p><div class="st-actions"><a class="st-btn primary" href="#exam-${c.id}">Take the exam</a><a class="st-btn glass" href="#course-${c.id}">Go to the course</a></div></section>`), "page-room narrow"); return;
  }
  const looks = [[false, "Dark"], [true, "For the printer"]];
  view.innerHTML = room(`${head}<div class="pkt wide"><img id="ct-img" data-id="${id}" width="${W}" height="${H}" alt=""><section class="st-glass st-panel"><h2>On the picture</h2><div class="stack"><label class="field" for="ct-name"><span>Name</span><input type="text" id="ct-name" maxlength="40" autocomplete="off" value="${esc(St.s.name)}"></label><div class="choice"><span>Look</span><div class="st-chips wrap" role="group" aria-label="Look">${looks.map(([v, t]) => `<button type="button" data-look="${v}" aria-pressed="${v === paper}">${t}</button>`).join("")}</div></div></div><div class="st-actions" id="ct-save"></div><p class="note">Without a name there is a line to write on.${D ? "" : ` <a href="#certificate-diploma">${left.length ? `${plural(left.length, "exam")} to go until the diploma` : "Your diploma is ready too"}</a>`}</p></section></div>`, "page-room"); show(id);
  let t = 0; const name = $("#ct-name"); name.oninput = () => { clearTimeout(t); t = setTimeout(() => { St.name(name.value); show(id); }, 250); }; name.onchange = () => { clearTimeout(t); St.name(name.value); show(id); };
  $$("[data-look]", view).forEach(b => b.onclick = () => { paper = b.dataset.look === "true"; $$("[data-look]", view).forEach(x => x.setAttribute("aria-pressed", x === b)); show(id); });
  window.Card.files.then(how => { const b = $("#ct-save"); if (!b || !how) return; b.innerHTML = '<button type="button" class="st-btn primary">Save the picture</button>'; b.firstChild.onclick = async () => { clearTimeout(t); St.name(name.value); sheet = paint(id); window.Card.keep(sheet, `twenty-one-school-${D ? "diploma" : X ? "table-test" : "course-" + c.n}${paper ? "-print" : ""}.png`, how); }; });
}
// the row under the certificates on the page You
const row = () => { const L = stages(), n = L.filter(has).length; return n ? `<a class="courserow wide" href="#certificate-diploma"><span class="cr-text"><b>${n === L.length ? "Your diploma" : "The diploma"}</b><small>${n === L.length ? "All exams passed. A picture with your name and your results." : `${n} of ${L.length} exams passed. All of them together bring you the diploma.`}</small></span><span class="st-btn glass">Open</span></a>` : ""; };
pages.push({ re: /^certificate-([a-z-]+)$/, tab: "you", run: page });
window.Cert = { paint, whole, row, about, look(v) { paper = v; } };
})();
