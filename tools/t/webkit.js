// The school in WebKit, the engine family of Safari, iPhones and the small Mac app: every page opens, a lesson check, a drill,
// questions in a small window, rounds at the table, a told hand, the session guard, and progress that is still there after a restart.
// xvfb-run -a node webkit.js <site folder> [folder for pictures] [width x height] [part]
// On Linux it needs the packages webkit2gtk-driver and libwebkit2gtk-4.1-0. That is WebKit for Linux, so it finds engine faults, not faults of a Mac.
// On a Mac the same command, without xvfb-run, does everything in the real Safari (once before: sudo safaridriver --enable).
const { spawn } = require("child_process"), http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const [dir, out, size = "1280x900", only] = process.argv.slice(2), root = path.resolve(dir), [W, H] = size.split("x").map(Number), wait = ms => new Promise(f => setTimeout(f, ms));
const BROWSER = "/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser", TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript; charset=utf-8", ".woff2": "font/woff2", ".png": "image/png", ".txt": "text/plain" };
let bad = 0; const ok = (n, v, x) => { if (!v) bad++; console.log((v ? "ok   " : "BAD  ") + n + (v ? "" : "  " + JSON.stringify(x === undefined ? "" : x).slice(0, 700))); };
// the page as it is, with a list of its errors
const spy = "<script>window.__errs=[];addEventListener('error',e=>__errs.push(e.message+' '+(e.filename||'').split('/').pop()+':'+e.lineno));addEventListener('unhandledrejection',e=>__errs.push('promise: '+(e.reason&&(e.reason.stack||e.reason.message)||e.reason)));for(const k of ['error']){const f=console[k];console[k]=(...a)=>{__errs.push('console: '+a.join(' '));f(...a)}}</script>";
const site = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html")); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream", "cache-control": "no-store" }); r.end(f.endsWith("index.html") ? fs.readFileSync(f, "utf8").replace("<head>", "<head>" + spy) : fs.readFileSync(f)); });

(async () => {
  await new Promise(f => site.listen(0, "127.0.0.1", f)); const port = site.address().port, URL0 = `http://127.0.0.1:${port}/index.html`, dp = 20000 + process.pid % 20000;
  const home = fs.mkdtempSync(path.join(os.tmpdir(), "wk-")), env = { ...process.env, HOME: home, XDG_DATA_HOME: home + "/data", XDG_CACHE_HOME: home + "/cache", XDG_CONFIG_HOME: home + "/config", WEBKIT_DISABLE_DMABUF_RENDERER: "1", WEBKIT_DISABLE_COMPOSITING_MODE: process.env.FLAT || "", LIBGL_ALWAYS_SOFTWARE: "1", NO_AT_BRIDGE: "1", no_proxy: "127.0.0.1,localhost" };
  if (!env.WEBKIT_DISABLE_COMPOSITING_MODE) delete env.WEBKIT_DISABLE_COMPOSITING_MODE;
  const mac = process.platform === "darwin", driver = mac ? spawn("safaridriver", ["-p", String(dp)], { stdio: ["ignore", "ignore", "pipe"] }) : spawn("WebKitWebDriver", ["--port=" + dp, "--host=127.0.0.1"], { env, stdio: ["ignore", "ignore", "pipe"] }); let log = ""; driver.stderr.on("data", d => log += d); await wait(500);
  const ask = async (m, p, b) => { const r = await fetch(`http://127.0.0.1:${dp}${p}`, { method: m, ...(m === "POST" ? { body: JSON.stringify(b || {}) } : {}) }), j = await r.json(); if (!r.ok) throw new Error(j.value.error + ": " + String(j.value.message).slice(0, 500)); return j.value; };
  let S = ""; const start = async () => { const s = await ask("POST", "/session", { capabilities: { alwaysMatch: mac ? { browserName: "safari" } : { "webkitgtk:browserOptions": { binary: BROWSER, args: ["--automation"] } } } }); S = "/session/" + s.sessionId; await ask("POST", S + "/timeouts", { script: 60000, pageLoad: 30000 }); await ask("POST", S + "/window/rect", { width: W, height: H }); return s; };
  const run = (f, ...args) => ask("POST", S + "/execute/sync", { script: `return (${f}).apply(null, arguments)`, args });
  const later = (f, ...args) => ask("POST", S + "/execute/async", { script: `const done = arguments[arguments.length - 1], a = [...arguments].slice(0, -1); (${f})(...a).then(done, e => done("stopped: " + (e.stack || e)))`, args });
  const go = async h => { await run(h => { location.hash = h; }, h); await wait(90); }, open = async h => { await ask("POST", S + "/url", { url: URL0 + (h ? "#" + h : "") }); await until(() => !!document.querySelector("#view h1")); };
  const until = async (f, ms = 15000) => { const end = Date.now() + ms; while (Date.now() < end) { if (await run(f).catch(() => 0)) return true; await wait(80); } return false; };
  const shot = async n => { if (!out) return; fs.mkdirSync(out, { recursive: true }); await wait(350); fs.writeFileSync(path.join(out, n + ".png"), Buffer.from(await ask("GET", S + "/screenshot"), "base64")); };
  // a real mouse click on the first visible element that matches
  const click = async sel => { const e = await ask("POST", S + "/element", { using: "css selector", value: sel }); await ask("POST", `${S}/element/${Object.values(e)[0]}/click`); };
  const parts = {
    // somebody who presses at random, as in monkey.js: MONKEY=seconds,first number. Only when asked for by name
    async monkey() {
      const steps = require("./steps.js"), [sec, from] = (process.env.MONKEY || "60,1").split(",").map(Number), end = Date.now() + sec * 1000, real = fs.readFileSync(path.join(__dirname, "../state-real.json"), "utf8"), told = new Set(); let k = from, total = 0;
      const fresh = async old => { await open(); await run((x, old) => { localStorage.clear(); if (old) { const o = JSON.parse(x); localStorage.setItem("twenty-one-school", typeof o["twenty-one-school"] === "string" ? o["twenty-one-school"] : x); } }, real, old); await open("play"); await ask("POST", S + "/refresh"); await until(() => !!document.querySelector("#view h1")); };
      const ready = () => run(() => { window.__e = window.__errs; window.print = () => {}; });
      for (; Date.now() < end; k++) { await fresh(k % 2 === 1);
        for (let round = 0; round < 5 && Date.now() < end; round++) { let r; try { await ready(); r = await later(steps, [k * 7919 + round * 104729, 60]); } catch (e) { r = { bad: [], at: "" }; if (!/closed|unload|navigat|context|undefined is not|null is not/i.test(e.message)) r.bad.push({ what: "stopped: " + e.message.slice(0, 200), did: [] }); await open("home").catch(() => {}); }
          if (typeof r === "string") r = { bad: [{ what: r.slice(0, 400), did: [] }], at: "" }; total += 60;
          for (const x of r.bad) { const key = x.what.replace(/\d+/g, "#").slice(0, 120); if (told.has(key)) continue; told.add(key); ok(`number ${k}, round ${round}: ${x.what.slice(0, 420)}`, false, { at: x.at || r.at, did: x.did }); }
          if (round % 2) { await ask("POST", S + "/refresh"); if (!await until(() => !!document.querySelector("#view h1"))) { ok(`number ${k}, round ${round}: no page after a reload`, false); await open("home"); } } } }
      ok(`${total} random presses by ${k - from} students`, true);
    },
    async pages() {
      await open(); const v = await run(() => navigator.userAgent); console.log("     " + v); await shot("home");
      const all = await run(require("../pages.js")); let good = 0;
      for (const h of all) { await go(h); const r = await run(() => ({ h1: !!document.querySelector("#view h1"), over: document.documentElement.scrollWidth - document.documentElement.clientWidth, txt: (document.querySelector("#view").textContent.match(/undefined|NaN|\[object|\*\*/) || [])[0], errs: window.__errs.splice(0) })); if (r.h1 && r.over <= 0 && !r.txt && !r.errs.length) good++; else ok("page " + h, false, r); }
      ok(`${good} of ${all.length} pages open without a fault`, good === all.length);
      for (const h of ["courses", "play", "library-charts", "library-tools", "you", "plan", "guard", "lesson-" + await run(() => window.School.courses[2].lessons[1].id), "course-counting-cards", "class"]) { await go(h); await shot(h); }
    },
    async learn() {
      await open("lesson-" + (await (async () => { await open(); return run(() => window.School.courses[0].lessons[0].id); })())); await click("#start-check"); await wait(450); let n = 0;
      while (n < 20 && await run(() => !!document.querySelector("#check [data-i]:not(:disabled)"))) { await click("#check [data-i]:not(:disabled)"); await wait(120); n++; /* a second click within 400 ms counts as a double click */ await wait(320); if (!await run(() => { const b = document.querySelector("#check [data-next]"); if (b) b.click(); return !!b; })) break; await wait(430); }
      ok("a lesson check runs to its result", n === await run(() => window.School.courses[0].lessons[0].check.length) && await run(() => Object.keys(JSON.parse(localStorage.getItem("twenty-one-school")).lessons).length === 1), n); await shot("lesson-check");
      await go("drill-hard"); n = 0; while (n < 40 && await run(() => !!document.querySelector("#drill [data-i]:not(:disabled)"))) { await click("#drill [data-i]:not(:disabled)"); await wait(60); n++; await run(() => { const b = document.querySelector("#drill [data-next]"); if (b) b.click(); }); await wait(60); }
      ok("a drill runs to its result", await run(() => /Round over/.test(document.querySelector("#drill").textContent)), n);
      await go("you"); const code = await run(() => { document.querySelector("#p-name").value = "Test"; document.querySelector("#p-name").dispatchEvent(new Event("change", { bubbles: true })); return window.Store.exportCode(); }); ok("a progress code is made", /^TOS1\./.test(code), String(code).slice(0, 40)); await wait(200);
      ok("no errors", !(await run(() => window.__errs)).length, await run(() => window.__errs));
    },
    // every new question comes onto the screen with its answers, also in a small window (answers.js looks at more of them)
    async onto() {
      const look = require("./answers.js"), press = s => run(s => { const b = document.querySelector(s); if (b) b.click(); return !!b; }, s), lost = []; let n = 0; await ask("POST", S + "/window/rect", { width: 1000, height: 720 });
      for (const [page, where] of [["drill-hard", "#drill"], ["drill-spots", "#drill"], ["lesson-start-goal", "#check"], ["lesson-hard-stiff", "#check"]]) {
        await open(page); await wait(150); await press("#start-check"); await wait(80);
        for (let i = 0; i < 4; i++) { if (i || where === "#check") { const r = await run(look, where); n++; if (r.over > 3 || r.tall <= r.room - 12 && r.cut > 24) lost.push([page, r]); } await press(`${where} [data-i]:not(:disabled)`); await wait(80); if (!await press(`${where} [data-next]`)) break; await wait(80); } }
      ok(`each of ${n} new questions is on the screen with its answers`, n === 14 && !lost.length, lost); await shot("question"); await ask("POST", S + "/window/rect", { width: W, height: H });
    },
    async table() {
      await open("table-solo"); await click('[data-set="sound:true"]'); await wait(150); ok("the table sounds go on", await run(() => window.Sound.on && document.querySelector('[data-set="sound:true"]').getAttribute("aria-pressed") === "true"));
      const loud = await later(async () => { const c = new OfflineAudioContext(1, 48000, 48000); window.Sound.put(c, c.destination, window.Sound.hiss(c), .01, [["card", 0], ["chip", .2], ["rake", .4]]); const d = (await c.startRendering()).getChannelData(0), top = (a, b) => { let m = 0; for (let i = a * 48000; i < b * 48000; i++) m = Math.max(m, Math.abs(d[i])); return m; }; return [top(0, .15), top(.2, .35), top(.4, .8), top(.9, 1)]; }); ok("a card, a chip and the rake can be heard", Array.isArray(loud) && loud.slice(0, 3).every(x => x > .05 && x < 1) && loud[3] < .01, loud);
      let rounds = 0, moves = 0, most = 0, out = 0; const end = Date.now() + 45000;
      while (rounds < 6 && Date.now() < end) { const did = await run(() => { const q = s => [...document.querySelectorAll("#tb-dock " + s)].find(b => !b.disabled && b.offsetParent); const b = q('[data-ins="0"]') || q('[data-act="stand"]') || q('[data-go="next"]') || q('[data-go="deal"]'); if (!b) return ""; const k = b.dataset.act || b.dataset.go || "ins"; b.click(); return k; }); if (did === "next") rounds++; else if (did) moves++; await wait(did ? 460 : 90);
        const c = await run(() => { const box = document.querySelector("#table").getBoundingClientRect(), all = [...document.querySelectorAll("#table .pc")].map(c => c.getBoundingClientRect()).filter(r => r.width); return [all.length, all.filter(r => r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1).length]; }); if (c[0] > most && rounds > 1) await shot("table"); most = Math.max(most, c[0]); out += c[1]; }
      ok("six rounds at the table", rounds === 6, [rounds, moves]);
      ok("the cards lie on the table", !out && most >= 4, [out, most]);
      for (const k of ["full", "floor", "count"]) { await go("table-" + k); await wait(300); await run(() => { const b = document.querySelector('#tb-dock [data-go="deal"], #tb-dock [data-go="next"]'); if (b) b.click(); }); await wait(2600); await shot("table-" + k); }
      ok("no errors", !(await run(() => window.__errs)).length, await run(() => window.__errs));
    },
    async watch() {
      await open("watch-eights"); await wait(300); await click(".w-start"); const cap = () => run(() => { const c = document.querySelector(".w-cap"); return c ? c.textContent.trim() : ""; }); await wait(1500); const a = await cap(); ok("a told hand runs with captions", a.length > 10, a); await shot("watch"); const e = Date.now() + 25000; let moved = false; while (Date.now() < e && !moved) { await wait(400); moved = (await cap()) !== a; } ok("the captions move on by themselves", moved, a);
      await go("guard"); await wait(200); const g = await run(() => { const b = document.querySelector("#gd-go, #view [id$=-go]"); if (b) b.click(); return b ? b.id : ""; }); await wait(700); await shot("guard-on"); ok("the session guard starts", await run(() => !!localStorage.getItem("twenty-one-guard")), g);
      await go("countdown"); await wait(200); await run(() => { const b = document.querySelector("#view .st-btn.primary, #view [id$=-go]"); if (b) b.click(); }); await wait(1200); await shot("countdown"); ok("no errors", !(await run(() => window.__errs)).length, await run(() => window.__errs));
    },
    // the parts that came during the night of 25 December
    async night() {
      const js = s => run(s => { const b = document.querySelector(s); if (b) b.click(); return !!b; }, s), txt = s => run(s => (document.querySelector(s) || {}).innerText || "", s);
      await open("lab"); ok("the lab plays", await until(() => document.querySelector("#lab-out").getAttribute("aria-busy") === "false" && /You go home ahead on \d+ of 100/.test(document.querySelector("#lab-say").innerText), 25000), await txt("#lab-say")); await shot("n-lab");
      await go("sprint"); await click("#sp-go"); await wait(200); const a = await run(() => { const b = document.querySelector("#sp-box [data-a]:not(:disabled)"); if (b) b.click(); return !!b; }); ok("the sprint asks", a); await wait(300); await shot("n-sprint");
      await go("dealer"); await click("#dl-go"); ok("the dealer's shift deals", await until(() => document.querySelectorAll("#dl-table .pc").length >= 6)); await shot("n-dealer");
      await go("night"); await run(() => { [...document.querySelectorAll('[id^="bn-n"]')].slice(0, 3).forEach((i, k) => { if (i.tagName === "INPUT") { i.value = ["Ann", "Ben", "Cleo"][k]; i.dispatchEvent(new Event("input", { bubbles: true })); } }); }); await click("#bn-go"); ok("the night at home starts", await until(() => !!document.querySelector("#bn-book")), await txt("#view")); await shot("n-night");
      await go("search"); await run(() => { const i = document.querySelector("#find"); i.value = "soft 18"; i.dispatchEvent(new Event("input", { bubbles: true })); }); ok("the search finds", await until(() => /Soft 18/.test(document.querySelector("#find-list").innerText)), await txt("#find-list")); await shot("n-search");
      await go("card"); ok("the card is drawn", await until(() => { const i = document.querySelector("#pkt-img"); return i && i.naturalWidth > 600; })); const dark = await run(() => { const i = document.querySelector("#pkt-img"), c = document.createElement("canvas"); c.width = i.naturalWidth; c.height = i.naturalHeight; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data, seen = new Set(); for (let k = 0; k < d.length; k += 4004) seen.add([d[k] >> 4, d[k + 1] >> 4, d[k + 2] >> 4].join()); return seen.size; }); ok("with its colors", dark >= 5, dark); await shot("n-card");
      // a stroke with the mouse over five squares of the empty chart
      await go("paint"); await js('#paint [data-k="S"]'); await run(() => document.querySelector('#paint [data-c="16-0"]').scrollIntoView({ block: "center" })); await wait(200); const [x0, y0, x1] = await run(() => { const r = i => document.querySelector(`#paint [data-c="16-${i}"]`).getBoundingClientRect(), a = r(0), b = r(4); return [a.x + a.width / 2, a.y + a.height / 2, b.x + b.width / 2].map(Math.round); });
      await ask("POST", S + "/actions", { actions: [{ type: "pointer", id: "m", parameters: { pointerType: "mouse" }, actions: [{ type: "pointerMove", duration: 0, x: x0, y: y0 }, { type: "pointerDown", button: 0 }, ...[.25, .5, .75, 1].map(f => ({ type: "pointerMove", duration: 60, x: Math.round(x0 + (x1 - x0) * f), y: y0 })), { type: "pointerUp", button: 0 }] }] }); const got = await run(() => [...document.querySelectorAll("#paint [data-c]")].filter(b => b.textContent).map(b => b.dataset.c + b.textContent).join(" ")); ok("a stroke paints five squares", got === "16-0S 16-1S 16-2S 16-3S 16-4S", got); await shot("n-paint");
      // one evening, answered by the first button each time
      await go("evening"); let n = 0; const end = Date.now() + 40000; while (Date.now() < end && !await run(() => !!document.querySelector(".ev-rows"))) { const did = await run(() => { for (let i = 0; i < 6; i++) { const b = document.querySelector("#drill [data-next]") || document.querySelector('#drill [data-act="next"]') || document.querySelector('#drill [data-act="stand"], #drill [data-act="no"]') || document.querySelector("#drill [data-i='1']:not(:disabled)") || [...document.querySelectorAll("#drill button:not(:disabled)")].find(b => /Walk in/.test(b.textContent)); if (!b || document.querySelector(".ev-rows")) return i; b.click(); } return 6; }); n += did; if (n > 20 && n < 30) await shot("n-evening"); await wait(did < 6 ? 220 : 10); } ok("an evening runs to its report", await run(() => !!document.querySelector(".ev-rows")), n); await shot("n-report");
      ok("no errors", !(await run(() => window.__errs)).length, await run(() => window.__errs));
    },
    // certificates as pictures, and the list for a casino visit
    async cert() {
      await open("you"); await run(() => { window.Page.C.slice(0, 9).forEach((c, i) => { window.Store.s.certs[c.id] = Date.now() - i * 864e5; window.Store.s.exams[c.id] = { best: 80 + i, tries: 1 }; }); window.Store.s.name = "Cleo"; });
      for (const id of ["counting-cards", "other-games", "diploma"]) { if (id === "other-games") await run(() => { window.Store.s.certs["other-games"] = Date.now(); window.Store.s.exams["other-games"] = { best: 92, tries: 1 }; }); await go("certificate-" + id); ok("picture of " + id, await until(() => { const i = document.querySelector("#ct-img"); return i && i.naturalWidth === 2000; })); const n = await run(() => { const i = document.querySelector("#ct-img"), c = document.createElement("canvas"); c.width = i.naturalWidth; c.height = i.naturalHeight; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data, seen = new Set(); for (let k = 0; k < d.length; k += 4004) seen.add([d[k] >> 4, d[k + 1] >> 4, d[k + 2] >> 4].join()); return seen.size; }); ok("with its colors", n >= 12, n); await shot("c-" + id); }
      await run(() => document.querySelector('[data-look="true"]').click()); await wait(500); await shot("c-print"); await go("tonight"); await run(() => document.querySelector('[data-time="120"]').click()); const n = await run(() => document.querySelectorAll("#tn-list a").length); ok("the list for tonight", n === 19, n); await shot("c-tonight"); ok("no errors", !(await run(() => window.__errs)).length, await run(() => window.__errs));
    },
    // a lesson read aloud by the computer's own voice. It counts what the voice itself reports, because captions would go on without it.
    // On Linux there is no voice, so this part only runs on a Mac
    async voice() {
      if (!mac) return; await open("lesson-pair-always-never"); const names = await run(() => speechSynthesis.getVoices().filter(v => /^en/.test(v.lang)).map(v => v.name)); console.log(`     ${names.length} English voices: ${names.slice(0, 12).join(", ")}`);
      await run(() => { const S = speechSynthesis, T = window.__told = [], t0 = performance.now(), note = s => T.push(((performance.now() - t0) / 1000).toFixed(1) + " " + s), speak = S.speak.bind(S); let n = 0; S.speak = u => { const k = ++n; note(`speak ${k} ${u.voice && u.voice.name}`); for (const e of ["start", "end", "error"]) u.addEventListener(e, x => note(e + " " + k + (x.error ? " " + x.error : ""))); speak(u); }; S.addEventListener("voiceschanged", () => note(`${S.getVoices().length} voices now, kind "${window.Voice.kind}"`)); });
      if (!await run(() => !!document.querySelector("#listen"))) return ok("a button to listen", false); await click("#listen"); const told = () => run(() => window.__told), end = Date.now() + 90000; let t = []; while (Date.now() < end && !t.some(x => / end 4$/.test(x))) { await wait(500); t = await told(); }
      console.log("     " + t.join(" | ")); const now = await run(() => window.Listen.now && [window.Listen.now.i, window.Listen.now.run, window.Listen.now.note]); ok("the voice reads four passages by itself", t.some(x => / end 4$/.test(x)) && !t.some(x => / error /.test(x)) && now && now[1] && !now[2], [now, names.length]); await shot("listen");
      await run(() => { const x = document.querySelector('.ls-bar [data-ls="close"]'); if (x) x.click(); }); ok("no errors", !(await run(() => window.__errs)).length, await run(() => window.__errs));
    },
    async ask() {
      await open("home"); await click("[data-ask]"); await wait(700); const t = await run(() => { const d = document.querySelector("dialog[open]"); return d ? d.textContent.replace(/\s+/g, " ").slice(0, 300) : ""; }); ok("the coach opens", t.length > 40 && !/undefined|null/.test(t), t); await shot("ask"); ok("no errors", !(await run(() => window.__errs)).length, await run(() => window.__errs));
    }
  };
  for (let i = 0; i < 80 && !await fetch(`http://127.0.0.1:${dp}/status`).then(r => r.ok, () => false); i++) await wait(250); // the driver itself takes a while to start
  try { await start(); for (const n of Object.keys(parts)) if (only ? only.split(",").includes(n) : n !== "monkey") { console.log("-- " + n); const t = Date.now(); try { await parts[n](); } catch (e) { ok(n + " ran to its end", false, e.message); } console.log("     " + ((Date.now() - t) / 1000).toFixed(0) + " s"); } } catch (e) { ok("the browser starts", false, e.message + " " + log.slice(-400)); }
  await ask("DELETE", S).catch(() => {}); driver.kill(); site.close(); console.log(bad ? bad + " PROBLEMS" : "all good"); process.exit(bad ? 1 : 0);
})();
