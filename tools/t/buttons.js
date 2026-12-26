// Can the text on every button be read, and does it look the way its component asks for? Every button, chip, tab and link of every page is looked at as it is, under the pointer,
// pressed, with the keyboard on it, chosen the other way round and switched off, in the dark and in the light look. On the pages that change it also presses a few buttons first.
// node tools/t/buttons.js site [--press=5: that many presses on each of these pages] [--go=regex: other pages to press on] [--only=regex] [--limit=4.5]
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), serve = require("../serve.js"), PAGES = require("../pages.js"), { press, GO } = require("./boxes.js"), student = fs.readFileSync(path.join(__dirname, "../state-real.json"), "utf8");
const args = process.argv.slice(2), opt = k => (args.find(a => a.startsWith(`--${k}=`)) || "").split("=").slice(1).join("="), PRESS = opt("press") === "" ? 5 : +opt("press"), only = new RegExp(opt("only") || "."), LIMIT = +opt("limit") || 4.5;
// :hover and the others cannot be switched on from a script. The style sheets are served with a class next to each of them, which weighs the same
const asClass = css => css.replace(/(?<!hover):hover\b/g, ":is(:hover,.t-hover)").replace(/:active\b/g, ":is(:active,.t-active)").replace(/:focus-visible\b/g, ":is(:focus-visible,.t-focus)").replace(/:focus(?!-)\b/g, ":is(:focus,.t-focus)").replace(/:disabled\b/g, ":is(:disabled,.t-off)");

const look = limit => {
  const cv = window.__cv = window.__cv || document.createElement("canvas").getContext("2d", { willReadFrequently: true }), known = window.__known = window.__known || {}, html = document.documentElement, was = html.getAttribute("data-theme"), out = [];
  const rgba = s => known[s] || (cv.clearRect(0, 0, 1, 1), cv.fillStyle = s, cv.fillRect(0, 0, 1, 1), known[s] = [...cv.getImageData(0, 0, 1, 1).data].map((v, i) => i < 3 ? v : v / 255)), over = (a, b) => { const o = a[3] + b[3] * (1 - a[3]); return o ? [0, 1, 2].map(i => (a[i] * a[3] + b[i] * b[3] * (1 - a[3])) / o).concat(o) : [0, 0, 0, 0]; };
  const light = c => { const f = c.slice(0, 3).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; }, contrast = (a, b) => { const x = light(a), y = light(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  // the color that is on the screen at e: everything behind it, from the inside out, with the see-through of every box around it. null: a picture lies behind it
  const seen = (e, ink) => { let c = ink || [0, 0, 0, 0]; for (let x = e; x && x.nodeType === 1; x = x.parentElement) { const s = getComputedStyle(x); c = over(c, rgba(s.backgroundColor)); c[3] *= +s.opacity; if (c[3] > .98) return c; if (x.matches(".st-hero")) return over(c, rgba(s.getPropertyValue("--ground").trim())); if (s.backgroundImage !== "none" && x !== document.body && x !== html && (ink ? ink[4] : c[3]) < .5) return null; } return over(c, rgba(getComputedStyle(html).getPropertyValue("--ground").trim())); };
  const name = e => { const p = []; for (let x = e; x && x.nodeType === 1 && p.length < 4 && x.id !== "view"; x = x.parentElement) p.push(x.tagName.toLowerCase() + (x.id ? "#" + x.id : "") + (typeof x.className === "string" ? x.className.trim().split(/\s+/).filter(k => k && !/^t-/.test(k)).map(k => "." + k).join("") : "") + ["pressed", "selected", "current", "expanded"].map(k => x.hasAttribute("aria-" + k) && x.getAttribute("aria-" + k) !== "false" ? `[${k}]` : "").join("") + (x.disabled ? "[off]" : "")); return p.join(" < ").replace(/\d+/g, "#"); };
  const all = [...document.querySelectorAll("button, a[href], summary, select, [role=button]")].filter(e => e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && e.getBoundingClientRect().width > 1), B = all.filter(e => e.tagName === "BUTTON");
  // what has a color of its own in a button: its texts and its small drawings
  const inks = e => [e, ...e.querySelectorAll("*")].filter(x => !x.closest(".pc, .sr") && (x.tagName.toLowerCase() === "svg" ? x.getBoundingClientRect().width < 33 : !x.closest("svg") && (x.tagName === "SELECT" || [...x.childNodes].some(n => n.nodeType === 3 && n.data.trim()))) && x.checkVisibility() && x.getBoundingClientRect().width > 1), L = all.map(e => [e, inks(e)]);
  // while it changes: a text that is dark at once on a surface that still fades to white cannot be read for a moment. The fades are stopped after 16, 45, 90 and 135 ms
  const between = (theme, what, turn) => {
    const before = new Map(L.flatMap(([, I]) => I.map(x => [x, read(x)]))); html.classList.add("t-moves"); const back = turn(), A = document.getAnimations().filter(a => /^(background-)?color$/.test(a.transitionProperty) && !a.effect.pseudoElement), on = new Set(A.map(a => a.effect.target)), M = L.filter(([e]) => [...on].some(x => x.contains(e) || e.contains(x))), low = new Map();
    const at = ms => { for (const a of A) { a.pause(); a.currentTime = Math.min(ms, a.effect.getComputedTiming().endTime); } }, after = (at(9999), new Map(M.flatMap(([, I]) => I.map(x => [x, read(x)]))));
    for (const ms of [16, 45, 90, 135]) { at(ms); for (const [e, I] of M) for (const x of I) { const r = read(x), ends = [before.get(x), after.get(x)]; if (!r || !ends[0] || !ends[1]) continue; n++; if (r.c < Math.min(3, .8 * Math.min(...ends.map(q => q.c))) && !(low.has(x) && low.get(x).c <= r.c)) low.set(x, { e, c: r.c, what: `${colors(r)} after ${ms} ms` }); } }
    html.classList.remove("t-moves"); back(); for (const [x, q] of low) say("cannot be read for a moment", `${theme} ${what}`, q.e, x, q.what, q.c);
  };
  const flip = () => { const done = []; for (const e of all) for (const k of ["aria-pressed", "aria-selected", "aria-checked", "aria-expanded"]) if (e.hasAttribute(k)) done.push([e, k, e.getAttribute(k)]); for (const p of new Set(all.filter(e => e.hasAttribute("aria-current")).map(e => e.parentElement))) for (const e of p.children) if (all.includes(e)) done.push([e, "aria-current", e.getAttribute("aria-current")]); for (const [e, k, v] of done) if (k === "aria-current" && v !== null) e.removeAttribute(k); else e.setAttribute(k, v === "true" ? "false" : "true"); return () => { for (const [e, k, v] of done) v === null ? e.removeAttribute(k) : e.setAttribute(k, v); }; };
  // the contrast of a text or a sign as it is on the screen now. null: nothing to see, or a picture lies behind it
  const read = x => { const s = getComputedStyle(x), svg = x.tagName.toLowerCase() === "svg", ink = rgba(svg ? (s.stroke !== "none" ? s.stroke : s.fill === "none" ? s.color : s.fill) : s.color).slice(); if (ink[3] < .05) return null; const ground = seen(x); ink[4] = ground ? ground[3] : 0; const text = seen(x, ink); return ground && text ? { s, svg, text, ground, c: contrast(text, ground) } : null; };
  const colors = r => `contrast ${r.c.toFixed(1)}, ${r.text.slice(0, 3).map(Math.round)} on ${r.ground.slice(0, 3).map(Math.round)}`;
  const say = (kind, state, e, x, what, c = 0) => out.push({ k: `${kind} | ${name(x)}`, state, what, c, t: (e.getAttribute("aria-label") || e.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40) });
  let n = 0;
  // no frosted glass: a Mac with macOS 15.2 draws the blur behind a glass button as a solid white surface, and its light text is gone
  for (const e of document.querySelectorAll("*")) for (const part of ["", "::before", "::after"]) { const s = getComputedStyle(e, part); if ((s.backdropFilter || "none") !== "none") say("blurs what lies behind it" + part, "", e, e, s.backdropFilter); if (!part && s.scrollbarWidth === "none") say("hides its bar in two ways", "", e, e, "a Mac with macOS 15.2 leaves a stub of it in the corner"); }
  for (const theme of ["dark", "light"]) {
    theme === "dark" ? html.removeAttribute("data-theme") : html.setAttribute("data-theme", theme);
    for (const other of [false, true]) {
      const back = other ? flip() : null; if (other && !document.querySelector("[aria-pressed], [aria-selected], [aria-checked], [aria-expanded], [aria-current]")) break;
      for (const st of [[], ["hover"], ["hover", "active"], ["focus"], ["hover", "focus"], ["off"], ["off", "hover"]]) {
        const off = st[0] === "off", K = st.map(x => "t-" + x), M = off ? L.filter(([e]) => e.tagName === "BUTTON" && !e.matches('[aria-pressed="true"], .watch-room:not(.begun) .w-bar *')) : L, state = [theme, other && "the other way round", ...st].filter(Boolean).join(" "); for (const [e] of M) e.classList.add(...K);
        for (const [e, I] of M) for (const x of I) {
          const r = read(x); if (!r) continue; n++; const { s, svg, c } = r, size = parseFloat(s.fontSize), big = size >= 24 || size >= 18.66 && +s.fontWeight >= 700, dim = (off || e.disabled) && !e.matches(".primary") || e.matches(".rest"); // pale on purpose: a glass button that is switched off, and the answers nobody chose. A white one becomes a grey one with light text
          if (c < (dim ? 2 : svg || big ? 3 : limit)) say("hard to read", state, e, x, colors(r), c);
          if (!svg && !/^"?Archivo/.test(s.fontFamily)) say("other type", state, e, x, s.fontFamily.slice(0, 30));
        }
        // text that is enlarged gets blurry on a Mac: there the finished picture of the button is made larger. Cards may grow, their text is large
        for (const [e] of M) if (e.matches(".st-btn, .st-icon-btn, .st-chips *, .st-tabs *")) { const m = getComputedStyle(e).transform; if (m !== "none" && !/^matrix\(1, 0, 0, 1,/.test(m)) say("enlarged", state, e, e, m); }
        for (const [e] of M) e.classList.remove(...K);
      }
      if (back) back();
    }
    const put = (E, k, on) => () => { for (const e of E) e.classList.toggle(k, on); return () => { for (const e of E) e.classList.remove(k); }; }, open = B.filter(e => !e.disabled), Q = B.filter(e => e.matches(".opts .st-btn"));
    between(theme, "as it is chosen", flip); between(theme, "as it is switched off", put(open, "t-off", true)); put(open, "t-off", true)(); between(theme, "as it is switched on again", put(open, "t-off", false));
    for (const k of ["right", "fine", "wrong"]) between(theme, `as the answer is ${k}`, put(Q, k, true));
  }
  was === null ? html.removeAttribute("data-theme") : html.setAttribute("data-theme", was);
  // the base sheet resets color and type of every button (.st button), and that weighs more than a single class: whatever a class asks for and does not get
  const LOOK = ["color", "fontSize", "fontWeight", "fontStretch", "fontStyle", "lineHeight", "letterSpacing", "fontVariantNumeric"], type = e => { const s = getComputedStyle(e); return LOOK.map(k => s[k]); }, now = B.map(type);
  for (const sheet of document.styleSheets) for (const [i, r] of [...sheet.cssRules].entries()) if (r.selectorText === ".st button") { const text = r.cssText; sheet.deleteRule(i); sheet.insertRule(text.replace(".st button", ":where(.st button)"), i); B.forEach((e, j) => type(e).forEach((v, k) => { if (v !== now[j][k]) say("not what its class asks for", "", e, e, `${LOOK[k]} is ${now[j][k]}, asked for ${v}`); })); sheet.deleteRule(i); sheet.insertRule(text, i); }
  return { n, out };
};

if (require.main === module) (async () => {
  const site = await serve(args[0] || "site"), b = await chromium.launch(), bad = {}; let n = 0, looks = 0;
  const open = async () => {
    const c = await b.newContext({ viewport: { width: 1280, height: 860 } }), p = await c.newPage(); p.setDefaultTimeout(8000);
    await c.route("**/*.css", async r => { const a = await r.fetch(); await r.fulfill({ response: a, body: asClass(await a.text()) + "\n:root:not(.t-moves) *,:root:not(.t-moves) *::before,:root:not(.t-moves) *::after{transition:none!important}*,*::before,*::after{animation:none!important}" }); });
    await c.addInitScript(([k, x]) => { try { localStorage.setItem(k, x); } catch (e) {} }, [PAGES.saved, student]); await p.goto(site.url + "index.html"); await p.waitForSelector("h1"); await p.waitForTimeout(400); return p;
  };
  const first = await open(), list = (await first.evaluate(PAGES)).filter(x => only.test(x)), jobs = list.map(page => [page, 0]); if (PRESS) for (const page of list) if (new RegExp(opt("go") || GO + "|^(table-|drill-|placement|daily|class)").test(page)) jobs.unshift([page, PRESS]);
  await Promise.all([first, null, null, null].map(async p => {
    p = p || await open();
    while (jobs.length) {
      const [page, times] = jobs.shift(); let last = "";
      const check = async () => { const r = await p.evaluate(look, LIMIT); n += r.n; looks++; for (const x of r.out) { const q = bad[x.k] = bad[x.k] || { n: 0, c: 99, states: new Set() }; q.n++; q.states.add(x.state); if (x.c < q.c) Object.assign(q, { c: x.c, what: x.what, at: page + last, t: x.t }); } };
      try { await p.evaluate(x => { location.hash = "home"; location.hash = x; }, page); await p.waitForTimeout(130); if (!times) await check(); for (let i = 1; i <= times; i++) { last = ` after "${await p.evaluate(press, [1, i])}"`; await p.waitForTimeout(450); await check(); } }
      catch (e) { bad[`ERROR ${String(e.message).slice(0, 160)}`] = { n: 1, what: "", at: page + last, t: "", states: new Set() }; await p.context().close(); p = await open(); }
    }
  }));
  await b.close(); site.close(); const L = Object.entries(bad).sort((a, z) => z[1].n - a[1].n); for (const [k, v] of L) { const S = [...v.states].filter(Boolean); console.log(`${v.n}x ${k}\n     ${v.what}  "${v.t}" on ${v.at}${S.length ? `\n     ${S.slice(0, 6).join(", ")}${S.length > 6 ? ` and ${S.length - 6} more` : ""}` : ""}`); }
  console.log(`${list.length} pages, ${looks} looks, ${n} texts and signs on buttons in all states: ${L.length ? L.length + " faults" : "all can be read"}`); process.exit(L.length || !looks ? 1 : 0);
})();
