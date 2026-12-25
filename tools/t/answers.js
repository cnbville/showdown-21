/* Somebody answers question after question: does the next one come onto the screen with all its answers, or do they have to scroll for them every time?
   Drills, decisions, the shift as the dealer, the evening, an exam, the starting point and the checks of lessons, on a small phone and in the smallest window of the Mac app.
   A question that fits has to be there as a whole. One that is too tall begins with its picture, close to the bar at the top.
   node tools/t/answers.js [site folder] [390x664,984x614] [--seed=2: other questions] */
const fs = require("fs"), path = require("path"), args = process.argv.slice(2).filter(x => !x.startsWith("--")), dir = path.resolve(args[0] || path.join(__dirname, "../../site")), sizes = (args[1] || "390x664,984x614").split(",");
const seed = +((process.argv.find(x => x.startsWith("--seed=")) || "=1").split("=")[1]), student = fs.readFileSync(path.join(__dirname, "../state-real.json"), "utf8"), N = 4;
const PAGES = ["drill-hard", "drill-soft", "drill-mixed", "drill-index", "drill-other", "drill-decks", "drill-squares", "drill-pick", "drill-spots", "decisions-blackjack-from-zero", "daily", "dealer", "evening", "exam-soft-hands-and-pairs", "placement", "lesson-start-goal", "lesson-hard-stiff", "lesson-pair-why", "lesson-rules-insurance"];
// runs in the page: where the question stands. cut: how much of its answers is below the edge, over: how much of the question is behind the bar at the top
const look = where => {
  const one = document.querySelector(`${where} [data-i]:not(:disabled)`), box = one && one.closest("section"); if (!box) return null;
  const at = e => e.getBoundingClientRect(), phone = document.querySelector(".phonebar"), low = phone.offsetHeight ? at(phone).top : innerHeight, high = at(document.querySelector(".bar")).bottom;
  const top = Math.min(...[...box.querySelectorAll(".art, .felt, .q")].filter(e => at(e).height).map(e => at(e).top)), end = Math.max(...[...box.querySelectorAll("[data-i]")].map(e => at(e).bottom));
  return { text: box.querySelector(".q").textContent.trim().slice(0, 60), cut: Math.round(end - low), over: Math.round(high - top), tall: Math.round(end - top), room: Math.round(low - high) };
};
module.exports = look; // webkit.js uses it in Safari, on a Mac without Playwright
if (require.main === module) (async () => {
  const s = await require("../serve.js")(dir), b = await require("playwright").chromium.launch(), jobs = sizes.flatMap(z => PAGES.map(p => [z, p])), bad = []; let n = 0, tall = 0;
  await Promise.all([1, 2, 3, 4].map(async () => { while (jobs.length) {
    const [z, page] = jobs.shift(), [width, height] = z.split("x").map(Number), where = page.startsWith("lesson-") ? "#check" : "#drill", cx = await b.newContext({ viewport: { width, height }, reducedMotion: "reduce", hasTouch: width < 900 }), p = await cx.newPage(); p.setDefaultTimeout(5000);
    await cx.addInitScript(([x, y]) => { if (!localStorage.getItem("twenty-one-school")) localStorage.setItem("twenty-one-school", x); Math.random = () => (y = (y * 1664525 + 1013904223) >>> 0) / 4294967296; }, [student, seed * 7919 + PAGES.indexOf(page)]);
    await p.goto(s.url + "index.html#home"); await p.waitForSelector("h1"); await p.waitForTimeout(300); await p.evaluate(x => { const m = document.querySelector(".st-moment.fixed"); if (m) [...m.querySelectorAll("button")].pop().click(); location.hash = x; }, page); await p.waitForTimeout(350);
    // the first question of a page that was just opened does not count: there the title is in view
    const press = async sel => { const e = p.locator(sel); if (!await e.count()) return false; await e.first().click(); await p.waitForTimeout(430); return true; }; let fresh = await press(page === "evening" ? "#drill .st-btn.primary" : "#go-exam, #go-place, #dl-go, #start-check"), k = 0;
    for (let i = 0; i < N + 2 && k < N; i++) {
      const r = await p.evaluate(look, where); if (!r) break;
      if (fresh) { n++; k++; const fits = r.tall <= r.room - 12; if (!fits) tall++;
        const what = r.over > 3 ? `${r.over} px of it are behind the bar at the top` : fits && r.cut > 24 ? `${r.cut} px of its answers are below the edge` : !fits && r.over < -100 ? `it begins ${-r.over} px below the bar` : ""; if (what) bad.push(`${z} ${page}: "${r.text}" ${fits ? "fits" : "is too tall"} (${r.tall} of ${r.room} px), but ${what}`); }
      await press(`${where} [data-i]:not(:disabled)`); if (!await press(`${where} [data-next]`)) await p.waitForTimeout(350); fresh = true;
    }
    await cx.close(); } }));
  await b.close(); s.close(); bad.forEach(x => console.log("LOOK", x)); console.log(`${n} new questions, ${tall} too tall for the screen. ${bad.length ? bad.length + " to look at" : "all good"}`); process.exit(bad.length ? 1 : 0);
})();
