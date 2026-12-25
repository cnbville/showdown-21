/* Words that something else covers, on every page: for each line of text, what is on top at its middle and near both ends? Bars that float, closed boxes and the big start button of a told hand are left out.
   node tools/t/covered.js [site folder] [1280x860,390x844] [state-real.json] */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), dir = path.resolve(process.argv[2] || path.join(__dirname, "../../site")), sizes = (process.argv[3] || "1280x860,820x1100,390x844").split(",").map(x => x.split("x").map(Number)), state = process.argv[4] ? fs.readFileSync(process.argv[4], "utf8") : "";
(async () => {
  const s = await require("../serve.js")(dir), b = await chromium.launch(); let bad = 0, lines = 0;
  await Promise.all(sizes.map(async ([w, h]) => {
    const cx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" }), p = await cx.newPage(); if (state) await cx.addInitScript(x => { if (!localStorage.getItem("twenty-one-school")) localStorage.setItem("twenty-one-school", x); }, state);
    await p.goto(s.url + "index.html#home"); await p.waitForSelector("h1"); await p.addStyleTag({ content: ".bar,.phonebar,.toast,.st-toast,#toast{position:static!important}.toast,.st-toast,#toast{display:none!important}" });
    const all = await p.evaluate(require("../pages.js"));
    for (const page of all) { await p.evaluate(x => { location.hash = x; }, page); await p.waitForTimeout(60);
      const r = await p.evaluate(async () => { const out = [], H = innerHeight, seen = new Set(); let n = 0; const max = document.documentElement.scrollHeight;
        for (let y = 0; y < max; y += H - 60) { scrollTo(0, y); await new Promise(f => requestAnimationFrame(f)); const w = document.createTreeWalker(document.querySelector("#view"), NodeFilter.SHOW_TEXT);
          for (let t; (t = w.nextNode());) { if (!t.data.trim() || seen.has(t)) continue; const e = t.parentElement, c = getComputedStyle(e); if (c.visibility === "hidden" || +c.opacity < .05 || e.closest("[aria-hidden=true],svg,.fan,.st-card,.pcard,.vh,.sr") || e.closest("details:not([open])") && !e.closest("summary") || e.closest(".back")) { seen.add(t); continue; } const g = document.createRange(); g.selectNodeContents(t); const R = [...g.getClientRects()].filter(q => q.width > 3 && q.height > 6); if (!R.length) { seen.add(t); continue; } if (R.some(q => q.top < 2 || q.bottom > H - 2)) continue; seen.add(t);
            for (const q of R) { const my = (q.top + q.bottom) / 2; let hid = 0, who = ""; let right = q.right; for (let f = e; f && f.id !== "view"; f = f.parentElement) if (getComputedStyle(f).overflowX !== "visible") right = Math.min(right, f.getBoundingClientRect().right); if (right - q.left < 8) continue; for (const x of [q.left + 3, (q.left + right) / 2, right - 3]) { if (x < 1 || x > innerWidth - 1) continue; const o = document.elementFromPoint(x, my); let f = o; while (f && !/sticky|fixed/.test(getComputedStyle(f).position)) f = f.parentElement; if (o && !f && !o.closest(".w-start") && o !== e && !e.contains(o) && !o.contains(e)) { hid++; who = o.tagName.toLowerCase() + "." + String(o.className.baseVal ?? o.className).slice(0, 40); } } n++; if (hid) { out.push([t.data.trim().slice(0, 50), who, hid]); break; } } } }
        return { out, n }; });
      lines += r.n; const o = r.out.filter(x => x); if (o.length) { bad += o.length; console.log("LOOK", w, page, o.length, JSON.stringify(o.slice(0, 3))); } }
    await cx.close(); }));
  await b.close(); s.close(); console.log(`${lines} lines of text. ${bad ? bad + " to look at" : "all good"}`); process.exit(bad ? 1 : 0);
})();
