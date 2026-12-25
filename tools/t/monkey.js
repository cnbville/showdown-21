/* A monkey in the school: presses whatever it finds, types nonsense, goes back and forth and reloads, on a computer and a phone,
   as a new student and as one with progress, alone and with a stand-in for claude.ai. It reports errors, broken text and pages that are too wide,
   together with the last things it did. The same number plays the same way again.
   node tools/t/monkey.js [seconds, 45] [first number, 1] [how many at once, 4] */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), hubOf = require("../fake-claude.js"), voice = require("../fake-voice.js");
const SEC = +process.argv[2] || 45, FROM = +process.argv[3] || 1, MANY = +process.argv[4] || 4, real = fs.readFileSync(path.join(__dirname, "../state-real.json"), "utf8");

const steps = require("./steps.js");
(async () => {
  const s = await require("../serve.js")(path.join(__dirname, "../../site")), b = await chromium.launch(), end = Date.now() + SEC * 1000; let bad = 0, total = 0, seed = FROM; const pages = new Set(), told = new Set();
  const work = async () => {
    while (Date.now() < end) {
      const k = seed++, phone = k % 2, old = k % 4 > 1, cloud = k % 3 === 0, cx = await b.newContext({ viewport: phone ? { width: 390, height: 800 } : { width: 1280, height: 860 }, reducedMotion: "reduce" }), p = await cx.newPage(), out = []; p.on("pageerror", e => out.push("error: " + e.message + (e.stack || "").split("\n").slice(1, 3).join(" ")));
      if (cloud) await hubOf({ names: { ann: "Ann", bo: "Bo" } }).attach(p, { uid: "ann", owner: true, level: "interact" });
      await p.addInitScript(([x, set]) => { window.__e = []; addEventListener("error", e => window.__e.push(e.message)); addEventListener("unhandledrejection", e => window.__e.push("promise: " + (e.reason && (e.reason.stack || e.reason.message) || e.reason))); try { if (set && !sessionStorage.getItem("m")) { const o = JSON.parse(x); localStorage.setItem("twenty-one-school", typeof o["twenty-one-school"] === "string" ? o["twenty-one-school"] : x); } sessionStorage.setItem("m", 1); } catch (e) {} }, [real, old]);
      await p.goto(s.url + "index.html"); await p.waitForSelector("h1");
      for (let round = 0; round < 6 && Date.now() < end; round++) {
        let r; try { r = await p.evaluate(steps, [k * 7919 + round * 104729, 70]); } catch (e) { if (/context was destroyed|navigat/i.test(e.message)) { await p.waitForSelector("h1").catch(() => {}); continue; } r = { bad: [{ what: "stopped: " + e.message.split("\n")[0], at: "", did: [] }], at: "" }; }
        total += 70; pages.add(r.at); r.bad.push(...out.splice(0).map(what => ({ what, at: r.at, did: [] })));
        for (const x of r.bad) { const key = x.what.replace(/\d+/g, "#").slice(0, 120); if (told.has(key)) continue; told.add(key); bad++; console.log(`BAD  number ${k}, round ${round}, ${phone ? "phone" : "desk"}${old ? ", with progress" : ""}${cloud ? ", signed in" : ""}: ${x.what.slice(0, 420)}\n     at ${x.at}\n     after ${x.did.join(" > ")}`); }
        if (round % 2) { if (/^about:/.test(p.url())) await p.goto(s.url + "index.html"); else await p.reload(); /* "back" can leave the school */ if (!await p.waitForSelector("h1", { timeout: 12000 }).then(() => 1, () => 0)) { bad++; await p.screenshot({ path: `/tmp/monkey-${k}.png` }).catch(() => {}); console.log(`BAD  number ${k}, round ${round}${phone ? ", phone" : ""}${old ? ", with progress" : ""}${cloud ? ", signed in" : ""}: no page after a reload at ${p.url()}\n     errors ${JSON.stringify(out)} ${JSON.stringify(await p.evaluate(() => [window.__e, document.querySelector("#view") && document.querySelector("#view").innerHTML.slice(0, 300), document.body.className]).catch(e => e.message.split("\n")[0]))}\n     before ${JSON.stringify(r.did || r.at)}`); break; } }
      }
      await cx.close();
    }
  };
  await Promise.all(Array.from({ length: MANY }, work)); await b.close(); s.close(); console.log(`${total} presses by ${seed - FROM} students. ${bad ? bad + " PROBLEMS" : "all good"}`); process.exit(bad ? 1 : 0);
})();
