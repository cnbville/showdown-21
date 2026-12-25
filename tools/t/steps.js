/* The presses of the monkey (monkey.js and webkit.js monkey). Runs in the page, which keeps its errors in window.__e. */
// runs in the page: n steps with a random row of its own
const steps = async ([seed, n]) => {
  let x = seed; const rnd = () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }, pick = a => a[Math.floor(rnd() * a.length)], did = window.__did = window.__did || [], bad = [];
  const seen = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden"; }, name = e => `${e.tagName.toLowerCase()}${e.id ? "#" + e.id : ""} "${(e.getAttribute("aria-label") || e.textContent || e.name || "").trim().replace(/\s+/g, " ").slice(0, 34)}"`;
  const WORDS = ["", "Mia", "0", "-5", "3.7", "1e9", "100", "16 vs 10", "<b>x</b>", "\u{1F0A1}\u{1F642}", "soft 18", "A".repeat(300), "' OR 1=1", "tip", "   "];
  const tell = what => { const k = what + " @" + location.hash; if (!bad.some(b => b.what === what)) bad.push({ what, at: location.hash, did: did.slice(-9) }); return k; };
  for (let i = 0; i < n; i++) {
    const open = document.querySelector("dialog[open]") || document.querySelector(".st-moment.fixed"), root = open || document, r = rnd();
    let L = [...root.querySelectorAll('a[href^="#"], button:not(:disabled), summary, input:not(:disabled), select, textarea, [tabindex="0"]')].filter(seen); if (!open && r < .8) { const V = L.filter(e => e.closest("#view")); if (V.length) L = V; }
    if (!L.length) { did.push("nothing to press"); location.hash = "home"; await new Promise(r => setTimeout(r, 60)); continue; } const e = pick(L), t = e.type;
    if (r > .985) { did.push("back"); history.back(); } else if (r > .975) { did.push("forward"); history.forward(); }
    else if (/^(INPUT|TEXTAREA)$/.test(e.tagName) && !/^(checkbox|radio|button|submit)$/.test(t)) { const v = t === "range" ? String(+e.min + rnd() * (e.max - e.min)) : t === "date" ? pick(["2026-12-24", "", "1999-01-01"]) : t === "number" ? pick(["", "0", "-5", "3.7", "1000000000", "100", "25"]) : pick(WORDS).slice(0, e.maxLength > 0 ? e.maxLength : 400); did.push(`type ${name(e)} = ${v.slice(0, 24)}`); try { e.value = v; } catch (x) {} e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true })); }
    else { did.push(name(e)); e.click(); }
    await new Promise(r => setTimeout(r, rnd() < .1 ? 260 : 14)); if (did.length > 60) did.splice(0, 30);
    window.__e.splice(0).forEach(m => tell("error: " + m)); const v = document.querySelector("#view"), txt = document.body.innerText, m = txt.match(/.{0,50}(\bundefined\b|\bNaN\b|\[object |\bInfinity\b).{0,40}/); if (m) tell("text: " + m[0].replace(/\s+/g, " "));
    if (!v.querySelector("h1")) tell("a page without a title"); const w = document.documentElement.scrollWidth - innerWidth; if (w > 1) { const o = [...document.querySelectorAll("#view *")].filter(q => { const b = q.getBoundingClientRect(); return b.right > innerWidth + 1 && b.width && !q.closest(".st-rail, .st-chips"); }).slice(0, 2).map(q => q.className || q.tagName); tell(`too wide by ${w}: ${o.join(", ")}`); }
  }
  return { bad, at: location.hash };
};
module.exports = steps;
