#!/usr/bin/env node
// Checks course files against SPEC.md, plays every hand in them through the engine and prints computed facts. Exit code 1 when there are errors.
// node tools/validate.js [--quiet] content/<course>.json …
const fs = require("fs"), path = require("path"), site = path.join(__dirname, "..", "site", "js");
const B = require(path.join(site, "bj.js")), C = require(path.join(site, "coach.js"));
const quiet = process.argv.includes("--quiet"), files = process.argv.slice(2).filter(f => f !== "--quiet");
if (!files.length) { console.error("usage: node validate.js [--quiet] <course.json> [more.json]"); process.exit(2); }
const EV = ["16", "15", "12", "13", "11", "10", "9", "A7", "A6", "A2", "88", "99", "AA", "TT", "22"], RULES = Object.keys(B.DEFAULT);
const WIDGETS = {
  "switch-hands": [], "open-dealer": [],
  "hand-total": ["cards"], "total-check": [], "round-flow": [], "moves": [], "dealer-play": ["up", "h17"], "payouts": ["bet"], "signals": [],
  "strategy-chart": ["part", "rules", "fixed"], "dealer-bust": [], "bust-chance": ["total"], "ev": ["hand", "hands", "up"],
  "house-edge": ["rules"], "rule-cost": [], "side-bets": [], "insurance": ["tens"], "swings": ["rounds", "bet"], "doubling-up": [], "budget": ["money", "hours", "bet"],
  "hi-lo": [], "count-along": ["cards", "group", "pace"], "cancel": [], "deck-eye": ["decks"], "true-count": ["rc", "decks"], "edge-by-count": [], "counter-plan": ["unit", "spread", "money"],
  "count-line": ["play", "plays", "tc"], "count-plays": [], "last-hand": []
};
const BLOCKS = {
  lead: ["text"], p: ["text"], h: ["text"], list: ["items"], steps: ["items"], callout: ["tone", "title", "text"],
  cards: ["label", "cards", "name", "total", "caption"], hand: ["hero", "up", "dealer", "caption"], round: ["dealer", "hero", "result", "pays", "hands", "h17", "caption"],
  formula: ["name", "expr", "lines"], values: [], table: ["head", "rows", "caption"], terms: ["items"], quiz: ["q", "cards", "up", "dealer", "totals", "rules", "options", "answer", "why"], spot: null, widget: null
};
const SPOT = ["id", "title", "about", "difficulty", "game", "rules", "hero", "up", "dealer", "tc", "bet", "line", "story", "options", "lesson"];
const ABOUT = ["hard", "soft", "pair", "surrender", "insurance", "count", "bet", "table"], ACTS = ["hit", "stand", "double", "split", "surrender", "insure", "no"];
const pct = x => (x * 100).toFixed(1) + "%", ev = x => (x > 0 ? "+" : "") + (x * 100).toFixed(1), show = a => a.map(B.label).join(" ");
const evs = v => Object.entries(v).sort((a, b) => b[1] - a[1]).map(([a, x]) => `${a} ${ev(x)}`).join(", ");
let failed = false;

for (const f of files) {
  const errs = [], warns = [], facts = [], ids = []; let c;
  try { c = JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { console.log(`${f}\n  ERROR not valid JSON: ${e.message}`); failed = true; continue; }
  const E = (w, m) => errs.push(`${w}: ${m}`), W = (w, m) => warns.push(`${w}: ${m}`), F = (w, m) => facts.push(`${w}: ${m}`);
  const text = (w, v, max, req = true) => {
    if (v == null) { if (req) E(w, "missing text"); return; }
    if (typeof v !== "string" || !v.trim()) return E(w, "must be a non-empty string");
    if (v.length > max) E(w, `too long (${v.length} > ${max} characters)`);
    if (/<\/?[a-z]/i.test(v)) E(w, "contains HTML");
    if (/\u2014|\u2013/.test(v)) E(w, "contains a long dash");
    if (/[\u2660-\u2667]/.test(v)) E(w, "contains a suit symbol");
    if (/\p{Extended_Pictographic}/u.test(v)) E(w, "contains an emoji");
    if (/(^|[^*])\*([^*]|$)|__|`|\]\(/.test(v)) E(w, "only **bold** markup is supported");
    if ((v.match(/\*\*/g) || []).length % 2) E(w, "unbalanced ** markers");
    if (/\b(poker|showdown school|river|flop|preflop)\b/i.test(v)) W(w, "a word from the poker school");
    if (/\b(he|she|his|her|him|hers)\b/i.test(v)) W(w, "a player or dealer with he or she");
    if (/\bnot (just|only|simply|merely)\b|\bisn't (just|about)\b|, but rather\b/i.test(v)) W(w, 'a "not X, but Y" sentence');
    if (/\b(breaks?|breaking) (with|at) \d/i.test(v)) W(w, 'say "bust"');
    const long = v.split(/(?<=[.!?:])\s+/).filter(s => s.split(/\s+/).length > 28); if (long.length) W(w, `a sentence of ${Math.max(...long.map(s => s.split(/\s+/).length))} words`);
  };
  const keys = (w, o, allowed) => { for (const k of Object.keys(o)) if (!allowed.includes(k)) E(w, `unknown field "${k}"`); };
  const cards = (w, list, min, max) => {
    if (!Array.isArray(list)) { E(w, "must be a list of cards"); return false; }
    let ok = true; for (const x of list) if (!B.isCard(x)) { E(w, `"${x}" is not a card. Use rank 2-9 T J Q K A plus suit s h d c, like "Th"`); ok = false; }
    if (list.length < min || list.length > max) { E(w, `has ${list.length} cards, needs ${min} to ${max}`); ok = false; } return ok;
  };
  const upcard = (w, u) => { if (typeof u !== "string" || !B.isCard(u)) { E(w, `up must be one card, like "Td"`); return false; } return true; };
  const rulesOf = (w, r) => { if (r) keys(w + ".rules", r, RULES); return B.rules(r); };
  // what the engine would do with a hand
  const best = (h, up, r, tc) => { const L = { hit: true, stand: true, double: h.length === 2 && B.canDouble(h, r, false), split: B.isPair(h), surrender: r.ls && h.length === 2 }; return C.advise(h, B.val(up), r, L, tc); };
  const alive = h => { const s = B.score(h); return !s.bust && !s.bj && !(s.hard && s.t === 21); };
  const quiz = (w, q) => {
    keys(w, q, BLOCKS.quiz.concat("t")); text(w + ".q", q.q, 320); text(w + ".why", q.why, 420);
    if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 4) return E(w, "needs 2 to 4 options");
    q.options.forEach((o, i) => text(`${w}.options[${i}]`, o, 90));
    if (new Set(q.options.map(o => String(o).trim().toLowerCase())).size !== q.options.length) E(w, "two options are the same");
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) return E(w, "answer must be the index of an option");
    const lens = q.options.map(o => o.length); if (q.options.length > 2 && lens[q.answer] > 1.7 * Math.max(...lens.filter((_, i) => i !== q.answer)) && lens[q.answer] > 30) W(w, "the right answer is much longer than the others");
    if (q.dealer) { if (cards(w + ".dealer", q.dealer, 1, 8)) F(w, `dealer ${show(q.dealer)} is ${B.describe(q.dealer)}. Marked: "${q.options[q.answer]}"`); }
    if (q.up && !upcard(w, q.up)) return;
    if (q.cards && cards(w + ".cards", q.cards, 1, 12)) {
      const marked = q.options[q.answer], say = B.describe(q.cards);
      if (q.up && q.cards.length > 1 && alive(q.cards)) { const r = { ...rulesOf(w, q.rules), ls: q.options.some(o => /surrender/i.test(o)) }, A = best(q.cards, q.up, r); F(w, `${show(q.cards)} (${say}) against ${B.upLabel(B.val(q.up))}: engine says ${A.act}. ${evs(A.v)}. Marked: "${marked}"`);
        const M = ["hit", "stand", "double", "split", "surrender"].filter(a => new RegExp(`^${a}\\b`, "i").test(marked)); if (M.length && M[0] !== A.act && !/count|\+/.test(q.q)) E(w, `marked ${M[0]}, the engine says ${A.act}`);
      } else if (q.cards.length > 1) F(w, `${show(q.cards)} is ${say}, Hi-Lo ${B.running(q.cards)}. Marked: "${marked}"`);
    }
  };
  const spot = (w, s) => {
    keys(w, s, SPOT.concat("t")); if (!s.id) E(w, "missing id"); else ids.push([s.id, w]);
    text(w + ".title", s.title, 60); text(w + ".story", s.story, 420); text(w + ".line", s.line, 90, false);
    if (!ABOUT.includes(s.about)) E(w, "about must be one of " + ABOUT.join(", ")); if (![1, 2, 3].includes(s.difficulty)) E(w, "difficulty must be 1, 2 or 3");
    const r = rulesOf(w, s.rules), h = s.hero && cards(w + ".hero", s.hero, 2, 8), u = s.up && upcard(w, s.up); if (s.up && !s.hero) E(w, "up without hero"); if (s.dealer) { cards(w + ".dealer", s.dealer, 2, 2); if (s.game !== "open" || s.up) E(w, "both dealer cards only at Double Exposure, and then no up"); }
    if (s.game && (!["spanish", "free", "swap", "open"].includes(s.game) || s.about !== "table" || s.options.some(o => o.act))) E(w, "another game: about table, and no act, because the engine only knows normal blackjack (tools/t/other.js checks these)");
    if (s.tc != null && (!Number.isInteger(s.tc) || Math.abs(s.tc) > 12)) E(w, "tc must be a whole number"); if (!s.up && !s.dealer && !s.line) W(w, "no cards and no line above the story");
    if (!Array.isArray(s.options) || s.options.length < 2 || s.options.length > 4) return E(w, "needs 2 to 4 options");
    s.options.forEach((o, i) => { const x = `${w}.options[${i}]`; keys(x, o, ["label", "act", "grade", "why"]); text(x + ".label", o.label, 40); text(x + ".why", o.why, 420); if (!["best", "ok", "mistake"].includes(o.grade)) E(x, "grade must be best, ok or mistake"); if (o.act != null && !ACTS.includes(o.act)) E(x, "act must be one of " + ACTS.join(", ")); });
    const top = s.options.filter(o => o.grade === "best"); if (top.length !== 1) return E(w, "needs exactly one best option");
    const tally = s.about === "count" && s.options.every(o => !o.act); // asks for the count, so the answers are numbers and not moves
    if (h && u && alive(s.hero) && !tally && !["insurance", "bet", "table"].includes(s.about)) {
      const A = best(s.hero, s.up, r, s.tc); F(w, `${show(s.hero)} (${B.describe(s.hero)}) against ${B.upLabel(B.val(s.up))}${s.tc == null ? "" : `, true count ${s.tc}`}: engine says ${A.act}. ${evs(A.v)}`);
      if (s.options.some(o => !o.act)) E(w, "every option needs an act"); else { if (top[0].act !== A.act) E(w, `best is ${top[0].act}, the engine says ${A.act}`);
        s.options.forEach(o => { if (!(o.act in A.v)) return E(w, `${o.act} is not possible here`); if (o.grade !== "best") { const near = A.v[A.act] - A.v[o.act] < C.CLOSE; if (near !== (o.grade === "ok")) W(w, `${o.act} is marked ${o.grade}, it costs ${ev(A.v[A.act] - A.v[o.act])}% of the bet`); } }); }
      if (r.ls && s.hero.length === 2 && !s.options.some(o => o.act === "surrender") && A.act === "surrender") E(w, "surrender is best and not offered");
    }
    if (s.about === "insurance") { const yes = s.tc != null && B.insureNow(s.tc); if (top[0].act !== (yes ? "insure" : "no")) E(w, `insurance at ${s.tc == null ? "no count" : "true count " + s.tc} should be ${yes ? "insure" : "no"}`); }
  };
  const widget = (w, b) => {
    const spec = WIDGETS[b.id]; if (!spec) return E(w, `unknown widget "${b.id}"`); keys(w, b, spec.concat("t", "id"));
    const num = (k, lo, hi) => { if (b[k] != null && !(typeof b[k] === "number" && b[k] >= lo && b[k] <= hi)) E(w, `${k} must be a number from ${lo} to ${hi}`); };
    if (b.rules) rulesOf(w, b.rules);
    if (b.id === "hand-total" && b.cards) cards(w, b.cards, 0, 8); if (b.id === "dealer-play") num("up", 1, 10); if (b.id === "payouts") num("bet", 1, 500); if (b.id === "bust-chance") num("total", 11, 20);
    if (b.id === "strategy-chart" && b.part && !["hard", "soft", "pair", "all"].includes(b.part)) E(w, "part must be hard, soft, pair or all");
    if (b.id === "ev") { num("up", 1, 10); for (const k of [].concat(b.hand || [], b.hands || [])) if (!EV.includes(k)) E(w, `hand "${k}" is not one of ${EV.join(" ")}`); if (b.hand && b.hands && !b.hands.includes(b.hand)) E(w, "hand is not among hands"); }
    if (b.id === "count-line") for (const k of [].concat(b.play || [], b.plays || [])) if (!B.INDEX.some(d => d.id === k)) E(w, `play "${k}" is not one of ${B.INDEX.map(d => d.id).join(" ")}`);
    if (b.id === "true-count") { num("rc", -20, 20); num("decks", .5, 8); } if (b.id === "count-along") { num("cards", 4, 52); num("group", 1, 4); num("pace", 200, 3000); }
    if (b.id === "swings") { num("rounds", 10, 2000); num("bet", 1, 500); } if (b.id === "budget") { num("money", 10, 5000); num("hours", .5, 12); num("bet", 1, 200); }
  };
  const settle = (w, h, d, h17) => {
    const s = B.score(h.cards), D = B.score(d), split = h.name && /hand/i.test(h.name), nat = s.bj && !split;
    const want = h.result === "surrender" ? "surrender" : s.bust ? "bust" : nat ? D.bj ? "push" : "blackjack" : D.bj ? "lose" : D.bust || s.t > D.t ? "win" : s.t === D.t ? "push" : "lose";
    if (h.result !== want) E(w, `says "${h.result}", the cards say "${want}" (${s.t} against ${D.bj ? "blackjack" : D.t})`);
    if (h.result === "surrender" && h.cards.length !== 2) E(w, "surrender needs exactly two cards"); return s.bust || nat || want === "surrender";
  };
  const round = (w, b) => {
    text(w + ".caption", b.caption, 360, false); if (!cards(w + ".dealer", b.dealer, 1, 9)) return; const L = b.hands || [{ cards: b.hero, result: b.result, pays: b.pays }]; if (b.hands && (b.hero || b.result || b.pays)) E(w, "use hands or hero, never both");
    const over = L.map((h, i) => { const x = `${w}.hands[${i}]`; keys(x, h, ["name", "cards", "result", "pays"]); text(x + ".name", h.name, 24, false); text(x + ".pays", h.pays, 60, false); return cards(x, h.cards, 2, 9) ? settle(x, h, b.dealer, b.h17) : true; });
    // the dealer plays by the rules: draws below 17, stops from there
    const D = B.score(b.dealer); for (let i = 2; i < b.dealer.length; i++) { const s = B.score(b.dealer.slice(0, i)); if (s.t > 17 || s.t === 17 && !(s.soft && b.h17)) E(w, `the dealer already had ${s.t} with ${show(b.dealer.slice(0, i))}`); }
    if (!over.every(Boolean) && (D.t < 17 || b.h17 && D.t === 17 && D.soft)) E(w, `the dealer stops with ${D.t}`); F(w, `dealer ${show(b.dealer)} ${D.bj ? "blackjack" : D.bust ? "busts with " + D.t : D.t}; ${L.map(h => `${show(h.cards || [])} ${h.cards ? B.score(h.cards).t : ""} ${h.result} ${h.pays || ""}`).join(" | ")}`);
  };
  const block = (w, b) => {
    if (!b || typeof b !== "object") return E(w, "block must be an object"); const spec = BLOCKS[b.t]; if (spec === undefined) return E(w, `unknown block type "${b.t}"`); if (spec) keys(w, b, spec.concat("t"));
    const items = (n, a, z, fn) => { if (!Array.isArray(b.items) || b.items.length < a || b.items.length > z) E(w, `needs ${a} to ${z} ${n}`); else b.items.forEach((x, i) => fn(`${w}.items[${i}]`, x)); };
    switch (b.t) {
      case "lead": text(w, b.text, 280); break;
      case "p": text(w, b.text, 520); break;
      case "h": text(w, b.text, 60); break;
      case "list": items("items", 2, 6, (x, v) => text(x, v, 260)); break;
      case "steps": items("steps", 2, 6, (x, v) => { keys(x, v, ["title", "text"]); text(x + ".title", v.title, 60); text(x + ".text", v.text, 320); }); break;
      case "callout": if (!["tip", "warn", "rule", "example"].includes(b.tone)) E(w, "tone must be tip, warn, rule or example"); text(w + ".title", b.title, 70); text(w + ".text", b.text, 480); break;
      case "cards": if (cards(w, b.cards, 1, 8)) F(w, `${show(b.cards)} is ${b.cards.length > 1 ? B.describe(b.cards) : B.cardName(b.cards[0])}, Hi-Lo ${B.running(b.cards)}${b.name ? `. Called "${b.name}"` : ""}`); text(w + ".name", b.name, 60, false); text(w + ".caption", b.caption, 260, false); text(w + ".label", b.label, 60, false); break;
      case "hand": if (cards(w, b.hero, 2, 8)) { if (b.dealer) { if (cards(w, b.dealer, 1, 8)) F(w, `${B.describe(b.hero)} against ${B.describe(b.dealer)}`); } else if (upcard(w, b.up) && alive(b.hero)) { const A = best(b.hero, b.up, B.rules({ ls: true })); F(w, `${show(b.hero)} (${B.describe(b.hero)}) against ${B.upLabel(B.val(b.up))}: engine says ${A.act}. ${evs(A.v)}`); } } text(w + ".caption", b.caption, 320, false); break;
      case "round": round(w, b); break;
      case "formula": text(w + ".name", b.name, 60); text(w + ".expr", b.expr, 140); if (!Array.isArray(b.lines) || !b.lines.length || b.lines.length > 6) E(w, "needs 1 to 6 lines"); else b.lines.forEach((x, i) => text(`${w}.lines[${i}]`, x, 180)); break;
      case "table":
        if (!Array.isArray(b.head) || b.head.length < 2 || b.head.length > 4) { E(w, "head needs 2 to 4 columns"); break; } if (!Array.isArray(b.rows) || !b.rows.length || b.rows.length > 10) { E(w, "needs 1 to 10 rows"); break; }
        b.head.forEach((x, i) => text(`${w}.head[${i}]`, x, 40)); b.rows.forEach((r, i) => { if (!Array.isArray(r) || r.length !== b.head.length) E(`${w}.rows[${i}]`, "wrong number of cells"); else r.forEach((x, j) => text(`${w}.rows[${i}][${j}]`, x, 120)); }); text(w + ".caption", b.caption, 260, false); break;
      case "terms": items("terms", 1, 6, (x, v) => { keys(x, v, ["term", "def"]); text(x + ".term", v.term, 40); text(x + ".def", v.def, 280); }); break;
      case "quiz": quiz(w, b); break; case "spot": spot(w, b); break; case "widget": widget(w, b); break;
    }
  };

  if (Array.isArray(c.terms)) {
    const seen = new Set(); c.terms.forEach((x, i) => { keys(`terms[${i}]`, x, ["term", "def", "tag"]); text(`terms[${i}].term`, x.term, 40); text(`terms[${i}].def`, x.def, 280); const k = String(x.term).toLowerCase(); if (seen.has(k)) E(`terms[${i}]`, `"${x.term}" is listed twice`); seen.add(k); }); F("glossary", `${c.terms.length} terms`);
  } else {
    keys("course", c, ["id", "title", "level", "tagline", "about", "lessons", "spots"]); if (!/^[a-z0-9-]+$/.test(c.id || "")) E("course", "id must be kebab-case");
    text("course.title", c.title, 40); text("course.tagline", c.tagline, 60); text("course.about", c.about, 260); if (!["Beginner", "Intermediate", "Advanced", "Extra"].includes(c.level)) E("course", "level must be Beginner, Intermediate, Advanced or Extra");
    const plan = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "content", "_syllabus.json"), "utf8")).courses.find(x => x.id === c.id); if (!plan) E("course", "is not in _syllabus.json"); else { const want = plan.lessons.map(l => l.id || l).join(" "), got = (c.lessons || []).map(l => l.id).join(" "); if (want !== got) E("course", `lessons differ from the syllabus.\n    want ${want}\n    got  ${got}`); }
    const used = {}; if (!Array.isArray(c.lessons) || !c.lessons.length) E("course", "has no lessons");
    (c.lessons || []).forEach((l, i) => {
      const w = `lesson ${i + 1} (${l.id})`; keys(w, l, ["id", "title", "summary", "minutes", "goals", "keep", "blocks", "check"]); if (!/^[a-z0-9-]+$/.test(l.id || "")) E(w, "id must be kebab-case"); else ids.push([l.id, w]);
      text(w + " title", l.title, 44); text(w + " summary", l.summary, 70); if (!(l.minutes >= 1 && l.minutes <= 15)) E(w, "minutes must be 1 to 15");
      if (!Array.isArray(l.goals) || l.goals.length < 2 || l.goals.length > 3) E(w, "needs 2 or 3 goals"); else l.goals.forEach((g, k) => text(`${w} goals[${k}]`, g, 110));
      if (!Array.isArray(l.keep) || l.keep.length < 2 || l.keep.length > 3) E(w, "needs 2 or 3 lines to keep"); else l.keep.forEach((g, k) => text(`${w} keep[${k}]`, g, 120));
      const bl = l.blocks || []; const most = c.level === "Extra" ? 16 : 13 /* one lesson for a whole game */; if (bl.length < 6 || bl.length > most) E(w, `has ${bl.length} blocks, needs 6 to ${most}`); if (bl[0] && bl[0].t !== "lead") E(w, "the first block must be a lead");
      if (!bl.some(b => ["widget", "quiz", "spot"].includes(b.t))) E(w, "needs an interactive block");
      if (!bl.some(b => ["cards", "hand", "round", "formula", "spot", "table", "values"].includes(b.t) || (b.t === "widget" && Object.keys(b).length > 2) || (b.t === "quiz" && b.cards) || (b.t === "callout" && b.tone === "example"))) W(w, "has no cards or worked numbers");
      bl.forEach((b, k) => { block(`${w} blocks[${k}] ${b && b.t}`, b); if (b && b.t === "widget") { const key = JSON.stringify(b); used[key] = (used[key] || 0) + 1; if (used[key] > 1) W(w, `widget ${b.id} is used twice with the same props`); } });
      if (!Array.isArray(l.check) || l.check.length < 3 || l.check.length > 5) E(w, "check needs 3 to 5 questions"); else l.check.forEach((q, k) => quiz(`${w} check[${k}]`, q));
      // reading time: 200 words a minute, 20 seconds for a question, 45 for something to try
      const words = JSON.stringify([bl, l.check]).replace(/"(t|id|cards|hero|up|dealer|answer|act|grade)":("[^"]*"|\[[^\]]*\]|\d+)/g, "").split(/\s+/).length, mins = Math.round(words / 200 + (l.check || []).length / 3 + bl.filter(b => ["widget", "quiz", "spot"].includes(b.t)).length * .75); if (Math.abs(mins - l.minutes) > 1) W(w, `minutes says ${l.minutes}, reading takes about ${mins}`);
    });
    (c.spots || []).forEach((s, i) => spot(`spots[${i}] (${s.id})`, s)); const own = new Set((c.lessons || []).map(l => l.id)); (c.spots || []).forEach((s, i) => { if (!s.lesson || !own.has(s.lesson)) E(`spots[${i}] (${s.id})`, `lesson "${s.lesson}" is not in this course`); });
    if ((c.spots || []).length < 8) W("course", `has ${(c.spots || []).length} spots, 8 to 10 are planned`); const seen = {}; ids.forEach(([id, w]) => { if (seen[id]) E(w, `id "${id}" is already used by ${seen[id]}`); seen[id] = w; });
    // right answers should not sit in the same place all the time
    const place = (n, L) => { const by = {}; L.forEach(a => { by[a] = (by[a] || 0) + 1; }); const [k, m] = Object.entries(by).sort((a, b) => b[1] - a[1])[0] || [0, 0]; if (L.length > 6 && m / L.length > .5) W("course", `${m} of ${L.length} ${n} are option ${+k + 1}. Mix the positions`); };
    place("check answers", (c.lessons || []).flatMap(l => (l.check || []).map(q => q.answer))); place("best choices in spots", (c.spots || []).map(s => (s.options || []).findIndex(o => o.grade === "best")));
  }
  console.log(`${path.basename(f)}: ${errs.length} errors, ${warns.length} warnings`); errs.forEach(x => console.log("  ERROR " + x)); warns.forEach(x => console.log("  WARN  " + x)); if (!quiet) facts.forEach(x => console.log("  FACT  " + x)); if (errs.length) failed = true;
}
process.exit(failed ? 1 : 0);
