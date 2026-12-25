// node words.js <site folder>: lists the words each lesson links to the glossary, with the sentence around them, and checks that they open
const { chromium } = require("playwright"); const dir = process.argv[2];
(async () => {
  const site = await require("../serve.js")(dir), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 900 } }), errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto(site.url); await p.waitForSelector("h1");
  const ids = await p.evaluate(() => window.School.courses.flatMap(c => c.lessons.map(l => l.id))); let n = 0, none = [];
  for (const id of ids) {
    await p.evaluate(h => { location.hash = h; }, "lesson-" + id); await p.waitForTimeout(25);
    const got = await p.evaluate(() => [...document.querySelectorAll(".gl")].map(x => { const t = x.closest("p, li").textContent, i = Math.max(0, t.indexOf(x.textContent) - 26); return `${x.classList.contains("soft") ? "" : "*"}${x.textContent} <${t.slice(i, i + 70).replace(/\s+/g, " ")}>`; }));
    n += got.length; if (!got.length) none.push(id); console.log(`${id}: ${got.join(" | ")}`);
    const first = await p.$(".gl.soft"); if (first) { await first.click(); if (!(await p.isVisible(".meaning"))) errs.push(id + ": meaning does not open"); await p.keyboard.press("Escape"); }
  }
  // a full stop, a comma or a quotation mark never stands alone on the next line. These phone widths had one
  let signs = 0; for (const w of [332, 344, 350, 368, 386, 398, 404]) { await p.setViewportSize({ width: w, height: 780 }); for (const id of ids) {
    await p.evaluate(h => { location.hash = h; }, "lesson-" + id); const r = await p.evaluate(() => { let n = 0; const out = [], at = (t, i) => { const g = document.createRange(); g.setStart(t, i); g.setEnd(t, i + 1); return g.getBoundingClientRect(); }; document.querySelectorAll("#view button.gl").forEach(b => { const k = b.getBoundingClientRect(), a = b.previousSibling, z = b.nextSibling; if (z && z.nodeType === 3 && /^[.,:;!?)"\u201d]/.test(z.data)) { n++; if (at(z, 0).top > k.bottom - 6) out.push(b.textContent + z.data.slice(0, 3)); } if (a && a.nodeType === 3 && /[("\u201c]$/.test(a.data)) { n++; if (at(a, a.data.length - 1).bottom < k.top + 6) out.push(a.data.slice(-3) + b.textContent); } }); return [n, out]; }); signs += r[0]; r[1].forEach(x => errs.push(`${id} at ${w}: ${x}`)); } }
  console.log(`${n} words in ${ids.length} lessons, ${signs} signs beside them; none in: ${none.join(", ") || "-"}`, errs.length ? errs : "clean"); await b.close(); site.close(); process.exit(errs.length ? 1 : 0);
})();
