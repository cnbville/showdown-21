// Every page with scroll bars that take room (Windows, or a Mac with a mouse): nothing may reach past the edge.
// node tools/t/bars.js site 1280x800 [state-real.json]
const { chromium } = require("playwright"), serve = require("../serve.js"), fs = require("fs");
const [W, H] = process.argv[3].split("x").map(Number), state = process.argv[4] ? fs.readFileSync(process.argv[4], "utf8") : "";
(async () => {
  const site = await serve(process.argv[2]), b = await chromium.launch({ ignoreDefaultArgs: ["--hide-scrollbars"] }), cx = await b.newContext({ viewport: { width: W, height: H }, reducedMotion: "reduce" }), p = await cx.newPage(); if (state) await cx.addInitScript(s => { try { if (!localStorage.getItem("twenty-one-school")) localStorage.setItem("twenty-one-school", s); } catch (e) {} }, state);
  await p.goto(site.url + "index.html"); await p.waitForSelector("h1");
  const all = await p.evaluate(() => ["home", "courses", "short", "train", "library", "rules", "you", "daily", "placement", "play", "class", "live", "plan", "visits", "guard", "countdown", "notebook", "watch", "lab", "my-chart", "sprint", "deck", "dealer", "night", "search", "card", "evening", "paint", "tonight", "casino", "best-move", "best-move-A7-9", "certificate-diploma", "certificate-counting-cards", "certificate-table", ...window.School.watch.slice(0, 3).map(w => "watch-" + w.id), ...Object.keys(window.Tables.GAMES).map(k => "table-" + k), ...["charts", "counting", "rules", "odds", "tools", "glossary"].map(x => "library-" + x), ...window.Drills.LIST.map(d => "drill-" + d.id), ...window.School.courses.flatMap(c => ["course-" + c.id, "short-" + c.id, "exam-" + c.id, "decisions-" + c.id, ...c.lessons.map(l => "lesson-" + l.id)])]);
  let good = 0; for (const h of all) {
    await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(60);
    const r = await p.evaluate(() => { const de = document.documentElement, over = de.scrollWidth - de.clientWidth, bar = innerWidth - de.clientWidth; if (over <= 0) return { over, bar }; const w = de.clientWidth, who = [...document.querySelectorAll("body *")].filter(e => e.getBoundingClientRect().right > w + .5).map(e => e.tagName.toLowerCase() + "." + (e.className.baseVal === undefined ? e.className : e.className.baseVal) + " " + Math.round(e.getBoundingClientRect().right - w)); scrollTo(500, 0); const moves = scrollX; scrollTo(0, 0); return { over, bar, moves, who: who.slice(0, 7) }; });
    if (r.over <= 0) good++; else console.log("BAD ", h, JSON.stringify(r));
  }
  console.log(good === all.length ? "all good" : "BAD ", `${good} of ${all.length} pages`); await b.close(); process.exit(good === all.length ? 0 : 1);
})();
