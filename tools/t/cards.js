/* The small cards with a title and two playing cards (news, drills): does a line of the title run over the white cards, where nobody can read it?
   node tools/t/cards.js [site folder] */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), dir = path.resolve(process.argv[2] || path.join(__dirname, "../../site"));
(async () => {
  const s = await require("../serve.js")(dir), b = await chromium.launch(), real = fs.readFileSync(path.join(__dirname, "../state-real.json"), "utf8"); let bad = 0, n = 0; const seen = new Set();
  for (const [w, h] of [[1720, 1000], [1280, 860], [1024, 768], [820, 1100], [390, 844], [340, 700]]) for (const old of [false, true]) {
    const cx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" }), p = await cx.newPage(); if (old) await cx.addInitScript(x => { if (!localStorage.getItem("twenty-one-school")) localStorage.setItem("twenty-one-school", x); }, real);
    for (const page of ["home", "train", "play"]) { await p.goto(s.url + "index.html#" + page); await p.waitForSelector("h1"); await p.waitForTimeout(150);
      const r = await p.evaluate(() => [...document.querySelectorAll(".drillcard")].map(c => { const t = c.querySelector(".dc-text b"); if (!t) return null; const g = document.createRange(); g.selectNodeContents(t); const L = [...g.getClientRects()], P = [...c.querySelectorAll(".fan > *")].map(x => x.getBoundingClientRect()); let over = 0; for (const a of L) for (const q of P) { const x = Math.min(a.right, q.right) - Math.max(a.left, q.left), y = Math.min(a.bottom - 4, q.bottom - 2) - Math.max(a.top + 4, q.top); if (x > 2 && y > over) over = y; } return { t: t.textContent, over: Math.round(over), cut: t.scrollWidth > t.clientWidth + 1 }; }).filter(Boolean));
      for (const c of r) { n++; const key = w + page + c.t; if ((c.over > 3 || c.cut) && !seen.has(key)) { seen.add(key); bad++; console.log("BAD", w, page, JSON.stringify(c)); } } }
    await cx.close(); }
  await b.close(); s.close(); console.log(`${n} cards looked at. ${bad ? bad + " PROBLEMS" : "all good"}`); process.exit(bad ? 1 : 0);
})();
