/* Ask the coach: questions to Claude, who works with the school's own calculator, charts, lessons and table coach.
   Where Claude is not available (the Mac app, or signed out) the question is looked up in the lessons and the word list. */
(function () {
"use strict";
const { $, $$, esc, icon, say } = window.UI, P = window.BJ, Co = window.Coach, St = window.Store;
let sample = null, state = "wait", box = null, talk = [], about = null, ctrl = null, follow = true;
const ready = (async () => { try { sample = window.claude && window.claude.use ? await window.claude.use("sample") : null; } catch (e) { sample = null; } state = sample ? "on" : "off"; if (box) frame(); return sample; })();

/* ---------- the school as an index ---------- */
const STOP = new Set("to at if in is of on or be by do go my me we an as so no up am the and for you your are what when how why who does did with that this from can could should would have has had not but its it's was were will than then them they there about into out over use mean means blackjack hand hands play player players explain tell give more".split(" "));
let shelf = null;
const plainText = x => typeof x === "string" ? x : Array.isArray(x) ? x.map(plainText).join(" ") : x && typeof x === "object" ? Object.entries(x).filter(([k]) => !["t", "id", "w", "g", "grade", "tone", "act", "cards", "hero", "dealer", "up", "result", "rules", "part"].includes(k)).map(([, v]) => plainText(v)).join(" ") : "";
const words = t => (t.toLowerCase().match(/[a-z0-9][a-z0-9'-]*/g) || []).filter(w => w.length > 1 && !STOP.has(w)), stem = w => w.replace(/(ing|ed|es|s)$/, "") || w;
function index() { return shelf || (shelf = window.School.courses.flatMap(c => c.lessons.map(l => ({ id: l.id, title: l.title, course: c.title, sum: l.summary || "", parts: [plainText(l.goals), ...l.blocks.map(plainText)].map(t => t.replace(/\*\*/g, "")).filter(t => t.length > 30) })))); }
function search(q, n) {
  const w = [...new Set(words(q).map(stem))]; if (!w.length) return { lessons: [], terms: [] }; const has = (t, x) => new RegExp("(^|[^a-z0-9])" + x.replace(/[^a-z0-9]/g, "\\$&"), "i").test(t);
  const lessons = index().map(l => { let s = 0, top = 0, best = ""; w.forEach(x => { if (has(l.title, x)) s += 7; if (has(l.sum, x)) s += 3; }); l.parts.forEach(t => { const k = w.filter(x => has(t, x)).length; if (k > top || k === top && k && t.length < best.length && t.length > 120) { top = k; best = t; } if (k) s += Math.min(1, .35 * k); }); return { id: l.id, title: l.title, course: l.course, summary: l.sum, text: best, s: s + top * 2.5 }; }).filter(l => l.s > (w.length > 1 ? 3 : 2)).sort((a, b) => b.s - a.s).slice(0, n || 4);
  const low = q.toLowerCase(), terms = window.School.glossary.map(g => { const t = g.term.toLowerCase(), k = words(t).map(stem); return { ...g, s: low.includes(t) ? 10 + t.length : k.length && k.every(x => w.includes(x)) ? 6 : 0 }; }).filter(g => g.s).sort((a, b) => b.s - a.s).slice(0, 3);
  return { lessons, terms };
}

/* ---------- the tools Claude can call ---------- */
// cards by rank alone are enough in blackjack: "A 7", "10 6", "Ah 7d" and "ace, 7" all work
const RANK = { ace: "A", king: "K", queen: "Q", jack: "J", ten: "T", nine: "9", eight: "8", seven: "7", six: "6", five: "5", four: "4", three: "3", two: "2" };
function cardsOf(text, min, max) {
  const t = String(text || "").toLowerCase().replace(/ace|king|queen|jack|ten|nine|eight|seven|six|five|four|three|two/g, x => " " + RANK[x] + " ").replace(/10/g, "T").replace(/[\u2660\u2665\u2666\u2663\uFE0E\uFE0F]/g, " "), list = (t.match(/(^|[^a-z0-9])([2-9tjqka])[shdc]?(?=$|[^a-z0-9])/gi) || []).map((x, i) => x.replace(/[^2-9tjqka]/gi, "")[0].toUpperCase() + "shdc"[i % 4]);
  if (list.length < min || list.length > max) throw new Error(`${min === max ? min : `${min} to ${max}`} ${max === 1 ? "card is" : "cards are"} needed, written with spaces, like "A 7" or "10 6"`); return list;
}
const rulesOf = i => P.rules({ decks: [1, 2, 4, 6, 8].includes(i.decks) ? i.decks : 6, s17: i.dealer_hits_soft_17 !== true, das: i.double_after_split !== false, ls: i.surrender !== false, peek: i.dealer_takes_second_card_last !== true, ...(["9-11", "10-11"].includes(i.double_only_on) ? { dbl: i.double_only_on } : {}), ...(i.blackjack_pays_6_to_5 ? { bj: 1.2 } : {}) });
const per = v => (v >= 0 ? "+" : "\u2212") + (Math.abs(v) * 100).toFixed(1) + "% of the bet", share = (x, d) => (x * 100).toFixed(d == null ? 1 : d) + "%";
function decide(i) {
  const h = cardsOf(i.hand, 2, 9), u = cardsOf(i.dealer, 1, 1)[0], up = P.val(u), r = rulesOf(i), s = P.score(h), tc = Number.isFinite(i.true_count) ? Math.floor(i.true_count) : undefined, x = i.after_split === true; if (s.bust) throw new Error(`these cards make ${s.t}, which is a bust`); if (s.bj && !x) return { you_hold: "blackjack", advice: "Nothing to decide: it wins at once unless the dealer has blackjack too." };
  const two = h.length === 2, can = { hit: true, stand: true, double: two && P.canDouble(h, r, x), split: P.isPair(h), surrender: r.ls && two && !x, afterSplit: x }, A = Co.advise(h, up, r, can, tc);
  const grades = {}; for (const a in A.v) grades[P.ACTNAME[a].toLowerCase()] = { average_result: per(A.v[a]), grade: Co.grade(h, up, r, can, a, tc).grade };
  return { you_hold: P.describe(h), dealer_shows: P.UPNAME[up], best_move: P.ACTNAME[A.act].toLowerCase(), reason: A.why, options: grades, rules: `${r.decks} decks, dealer ${r.s17 ? "stands on" : "hits"} soft 17, surrender ${r.ls ? "allowed" : "not allowed"}${r.peek ? "" : ", dealer takes the second card last"}`, ...(tc == null ? {} : { true_count: tc, changed_by_the_count: !!A.dev }) };
}
function dealerOdds(i) { const up = P.val(cardsOf(i.dealer, 1, 1)[0]), r = rulesOf(i), d = P.dealer(up, Number.isFinite(i.true_count) ? P.mix(Math.floor(i.true_count)) : P.FULL, r).d, out = {}; for (const k of [17, 18, 19, 20, 21, "bust"]) out[k] = share(d[k] || 0); return { dealer_shows: P.UPNAME[up], ends_with: out, note: "When the dealer has already checked for blackjack and does not have it" }; }
function house(i) { const r = rulesOf(i), e = P.edge(r); return { player_result: (e >= 0 ? "+" : "\u2212") + (Math.abs(e) * 100).toFixed(2) + "% of the first bet", means: `about ${(Math.abs(e) * 100).toFixed(2)} lost for every 100 bet, with basic strategy`, rules: `${r.decks} decks, dealer ${r.s17 ? "stands on" : "hits"} soft 17, double after split ${r.das ? "yes" : "no"}, late surrender ${r.ls ? "yes" : "no"}, blackjack pays ${r.bj === 1.2 ? "6 to 5" : "3 to 2"}${r.peek ? "" : ", dealer takes the second card last"}` }; }
function counting(i) { if (!Number.isFinite(i.running_count) || !(i.decks_left > 0)) throw new Error("running_count and decks_left are needed"); const tc = P.trueCount(i.running_count, i.decks_left); return { true_count: tc, sum: `${i.running_count} / ${i.decks_left}, rounded down`, bet_units: Co.units(tc), take_insurance: P.insureNow(tc), edge: `about ${Co.ahead(tc)}% of the bet for the player` }; }
// thousands of evenings in the lab, for questions about betting systems and about how long money lasts
function evenings(i) {
  const L = window.Lab, pick = (list, x) => list.some(y => y[0] === x) ? x : list[0][0], n = (x, lo, hi, or) => Number.isFinite(x) ? Math.max(lo, Math.min(hi, x)) : or, unit = n(i.bet, 1, 1e4, 10), usd = x => `${x < 0 ? "\u2212" : ""}$${Math.abs(Math.round(x)).toLocaleString("en-US")}`;
  const o = { play: pick(L.PLAY, i.play), bet: pick(L.BETS, i.betting), unit, max: n(i.highest_bet, unit, 1e6, unit * 50), bank: n(i.money, unit, 1e7, unit * 30), hours: n(i.hours, .5, 24, 4), goal: n(i.stop_when_ahead_by, 0, 1e7, 0), rules: rulesOf(i) }, s = L.create(o); for (let k = 0; k < 8 && s.n < 20000; k++) s.run(150); const x = s.stats();
  return { evenings_played: x.n, end_ahead: share(x.up, 0), go_broke: share(x.broke, 0), average_evening: usd(x.mean), a_good_evening_brings: usd(x.win), a_bad_evening_costs: usd(x.loss), bet_in_total: usd(x.staked), lost_for_each_100_bet: `$${(-x.rate * 100).toFixed(2)}`, settings: `${usd(o.unit)} a unit, ${usd(o.bank)} to start, ${o.hours} hours, highest bet ${usd(o.max)}${o.goal ? `, goes home when ${usd(o.goal)} ahead` : ""}` };
}
const text = d => ({ type: "string", description: d }), num = d => ({ type: "number", description: d }), yes = d => ({ type: "boolean", description: d }), form = (props, need) => ({ type: "object", properties: props, required: need });
const RULE = { decks: num("Decks in the shoe: 1, 2, 4, 6 or 8. Usually 6"), dealer_hits_soft_17: yes("True when the dealer hits soft 17. The school's table stands"), double_after_split: yes("Usually true"), surrender: yes("Late surrender allowed. True at the school's table"), blackjack_pays_6_to_5: yes("True only at a 6 to 5 table"), dealer_takes_second_card_last: yes("True at most tables in Europe, where the dealer has no second card until the players are done"), double_only_on: text("Only when the table limits doubling: 9-11 or 10-11") };
const TOOLS = [
  { name: "decision", description: "What the school's coach would do with a hand, what every option is worth on average, and why. Use it whenever somebody asks how to play certain cards.", inputSchema: form({ hand: text('All cards of the hand so far, with spaces, such as "10 6", "A 7" or "8 8"'), dealer: text('The dealer\'s open card, such as "10" or "A"'), true_count: num("Only when the student counts cards: the true count"), after_split: yes("True when this hand came from a split"), ...RULE }, ["hand", "dealer"]), execute: decide },
  { name: "dealer_odds", description: "How often the dealer ends with 17, 18, 19, 20, 21 or busts, for one open card.", inputSchema: form({ dealer: text("The dealer's open card"), true_count: num("Only when counting"), dealer_hits_soft_17: RULE.dealer_hits_soft_17 }, ["dealer"]), execute: dealerOdds },
  { name: "house_edge", description: "The long-run result of basic strategy under a set of table rules. Use it to compare tables.", inputSchema: form(RULE, []), execute: house },
  { name: "true_count", description: "Turns a Hi-Lo running count into a true count, with the bet and the insurance decision that follow.", inputSchema: form({ running_count: num("The running count"), decks_left: num("Decks that are still to be dealt, in halves, such as 3.5") }, ["running_count", "decks_left"]), execute: counting },
  { name: "evenings", description: "Plays thousands of evenings in the school's lab and says how they end. Use it for every question about betting systems, winning goals, or how long money lasts.", inputSchema: form({ betting: text("flat (always the same), chase (double after a loss), press (double after a win), ladder (1, 3, 2, 6 units), step (one unit more after a loss) or count (by the true count)"), play: text("book (basic strategy), careful (never risks a bust), copy (like the dealer), hunch (by feeling) or count (basic strategy and the count)"), bet: num("The smallest bet in dollars. Usually 10"), money: num("What they bring, in dollars"), hours: num("Hours at the table"), highest_bet: num("The highest bet the table allows"), stop_when_ahead_by: num("Goes home when ahead by this much. 0 for never"), ...RULE }, ["betting"]), execute: evenings },
  { name: "search_school", description: "Finds lessons and word explanations of the school on a subject. Returns lesson ids for links.", inputSchema: form({ query: text("A few key words, such as 'splitting eights'") }, ["query"]), execute: i => { const r = search(String(i.query), 4); return { lessons: r.lessons.map(l => ({ id: l.id, title: l.title, course: l.course, text: l.text.slice(0, 420) })), words: r.terms.map(g => ({ term: g.term, meaning: g.def })) }; } }
];

const RULES = `You are the coach of Twenty-One School, a private online blackjack school for a group of friends. Many of them started from zero. You answer questions about blackjack in casinos and at home.

How you answer:
- Start with the answer, then the reason. Two to five short sentences unless they ask for more. Write the way a good teacher talks at the table: plain, warm, concrete. No headings, no lists, no Markdown, no emojis.
- Explain a blackjack word the first time you use it if a beginner may not know it.
- Name hands the way players do: hard 16, soft 18, a pair of eights, against a 10.
- Never work out chances, average results, house edges or counts in your head. Call the tools and use their numbers. If a tool fails, say that you are estimating.
- When somebody asks how to play certain cards, call the decision tool first. It is the school's own coach. Explain its advice in your own words. When two options are close, say so.
- When a lesson covers the question, find it with search_school and end the answer with its id in double square brackets, such as [[hard-stiff]]. Two at most. The page turns them into links. Never invent an id.
- Unless they say otherwise, assume the school's table: 6 decks, the dealer stands on soft 17 and checks for blackjack, double after split, late surrender, blackjack pays 3 to 2. If something is missing, take the usual case and say so instead of asking back.
- Answer in the language of the question.
- Chips are worth nothing here. Be honest that basic strategy makes blackjack cheap, not profitable, and that counting is slow, swingy and unwelcome in casinos. Never promise winnings and never suggest betting more to win money back.
- Counting in the head is a skill you may teach. Do not help with devices, apps used at the table, marked cards or signals that cheat a casino.
- If somebody writes about losing money they need, winning it back, hiding their play or not being able to stop, leave strategy aside, be kind and direct, and tell them that free and confidential help for gambling problems exists where they live.

What the lessons teach. Stay with it:
- Basic strategy first, by the chart, every hand. Hunches, the last hand and the other players change nothing.
- Never take insurance or even money without counting. Side bets cost far more than the main game.
- Never play a table that pays 6 to 5 when a 3 to 2 table is there.
- Counting is Hi-Lo: 2 to 6 are +1, 7 to 9 are 0, tens, faces and aces are -1. The true count is the running count divided by the decks left, rounded down.
- With a true count of +1 or less bet one unit, at +2 two, at +3 four, at +4 six, at +5 and more eight.
- Set the money, the time and the bet before the visit, and leave when one of them is used up.

Parts of the school you may point to by name: the lab on the Play page plays thousands of evenings with any way to bet. Your chart on the You page shows which of the 280 squares of the strategy chart are solid. The 60-second sprint is among the drills. The report after a session splits the result into the odds of the game, mistakes and luck. Your deck collects 52 cards for things worth doing. "One evening" on the Play page is three hours at a casino in ten minutes, with offers and temptations. "Paint the chart", opened from Your chart, is an empty strategy chart to fill in from memory. The strategy card in the library is a picture for any rules. "Going to a casino tonight?" on the Play page makes a list of lessons for the time that is left, with things to take along. "Your casino", opened from the strategy charts, keeps the rules of the place they go to: the charts, the strategy card, a practice table and a drill then follow them. "Check a hand", among the calculators, shows the best move for any cards, with the reason and the price of every other choice. Certificates and the diploma on the You page can be saved as pictures. At the practice tables they can play two hands at once: the setting is called "Your hands". The same settings switch on quiet card and chip sounds. "In short", opened from every course page, has the main points of every lesson on one page, to read, to listen to or to say from memory. The magnifying glass at the top searches the whole school. The table test on the Play page is thirty hands without a coach; with 90% right decisions they pass and get a certificate, and it can use the rules of their casino. On the Class page somebody can plan an evening together: a day, a time, and who comes. After a sprint they can challenge their friends: a duel gives everybody the same hands in the same order.

Your tools and the plays above are for normal blackjack. Course 10 teaches four other games: Spanish 21, Free Bet, Blackjack Switch and Double Exposure. The drill "Other games" asks about them. Their best plays and house edges are different, so for them use only what search_school finds, and say so when it has no answer.`;

/* ---------- what the question is about ---------- */
// the page the student is on, unless a button said something more exact
const BUSY = ["What should I think about here?", "Why does the coach say that?", "How strong is the dealer here?"];
function here() {
  const h = location.hash.slice(1), pg = window.Page, m = h.match(/^lesson-(.+)$/); if (m && pg.byId[m[1]]) { const l = pg.byId[m[1]], x = index().find(y => y.id === l.id); return { kind: "lesson", name: `Lesson: ${l.title}`, text: `The student is reading the lesson "${l.title}" (id ${l.id}). Its text:\n${x.parts.join("\n").slice(0, 5200)}`, ask: ["Explain this in other words", "Give me one more example", "Ask me a question about this lesson"] }; }
  const I = Ask.item; if (!I) return null; if (/^table-/.test(h)) return { ...I, name: I.name, get text() { return I.text; }, ask: I.kind === "session" ? ["What should I work on?", "Which mistake cost the most?"] : I.kind === "still" ? ["When do I see my result?", "Which subjects should I look at afterwards?"] : BUSY };
  if (/^(hand|watch|best-move)-|^(evening|best-move)$/.test(h)) return { ...I, get text() { return I.text; }, ask: I.ask || ["Was there a better way to play this?", "What is the one thing to remember?"] }; return null;
}
function progress() { const s = St.s, pg = window.Page, done = pg.LESSONS.filter(l => pg.knows(l.id)).length, next = pg.nextStep(), rows = window.Tables ? window.Tables.topicRows(s.table.topics).filter(r => r.n >= 5) : []; return `About the student: ${done} of ${pg.LESSONS.length} lessons passed${next && next.l ? `, next lesson "${next.l.title}" (${next.l.id})` : ""}. ${s.table.hands} rounds played at the table${rows.length ? `; weakest subjects there: ${rows.slice(0, 2).map(r => `${r.name} ${Math.round(r.share * 100)}%`).join(", ")}` : ""}.${window.Casino.own() ? ` The casino they go to${s.casino.name ? ` is called "${s.casino.name}" and` : ""} has these rules: ${window.Casino.words(window.Casino.own()).join(", ")}. Use them when the question is about a visit there.` : ""}`; }
const GENERAL = ["Why should I hit 16 against a 10?", "Is insurance ever worth it?", "How much money should I bring to a casino?", "What should I learn next?"];

/* ---------- the window ---------- */
function open(ctx, first) {
  if (window.Watch) window.Watch.hold();
  about = ctx || here(); if (!box) build(); const key = about ? about.name : ""; if (box.key !== key && talk.length) talk.push({ role: "mark", text: key || "Back to general questions" }); box.key = key; frame(); if (!box.open) box.showModal(); if (first && state !== "off") send(first); else $("#ask-in", box).focus({ preventScroll: true });
}
function build() {
  box = document.createElement("dialog"); box.className = "ask"; box.setAttribute("aria-labelledby", "ask-t");
  box.innerHTML = `<div class="ask-in"><header><h2 id="ask-t">Ask the coach</h2><button type="button" class="st-icon-btn sm" data-x aria-label="Close">${icon("x")}</button></header><div class="ask-about"></div><div class="ask-log" tabindex="0" aria-label="Conversation"></div><div class="ask-foot"><div class="st-chips wrap"></div><form><textarea id="ask-in" rows="1" maxlength="1200" aria-label="Your question" placeholder="Ask anything about blackjack"></textarea><button type="submit" class="st-icon-btn send" aria-label="Send">${icon("send")}</button></form><p class="note"></p></div></div>`;
  document.body.append(box); $("[data-x]", box).onclick = () => box.close(); box.addEventListener("click", e => { if (e.target === box) box.close(); }); box.addEventListener("close", () => { if (ctrl) ctrl.abort(); });
  const t = $("#ask-in", box), fit = () => { t.style.height = "auto"; t.style.height = Math.min(140, t.scrollHeight) + "px"; }; t.oninput = fit; t.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("form", box).requestSubmit(); } }; $("form", box).onsubmit = e => { e.preventDefault(); if (ctrl) return ctrl.abort(); const v = t.value.trim(); if (v) { t.value = ""; fit(); send(v); } };
  const log = $(".ask-log", box); log.addEventListener("scroll", () => { follow = log.scrollHeight - log.scrollTop - log.clientHeight < 60; }, { passive: true });
}
function frame() {
  if (!box) return; const off = state === "off", chips = $(".st-chips", box), list = off ? [] : talk.some(t => t.role === "user" && t.about === (about ? about.name : "")) ? [] : about && about.ask || GENERAL;
  $(".ask-about", box).innerHTML = about ? `<span class="st-pill">About</span><b></b>` : ""; if (about) $(".ask-about b", box).textContent = about.name;
  chips.innerHTML = ""; list.forEach(q => { const b = document.createElement("button"); b.type = "button"; b.textContent = q; b.onclick = () => send(q); chips.append(b); }); chips.hidden = !list.length;
  $(".note", box).textContent = off ? "In the online school, Claude answers your questions. Here the coach looks them up in the lessons and the word list." : "Claude answers, and can be wrong. Numbers come from the school's own calculator."; paint();
}
const lessonLink = id => { const l = window.Page.byId[id]; if (!l) return null; const a = document.createElement("a"); a.className = "ask-lesson"; a.href = "#lesson-" + id; a.innerHTML = `<small>Lesson</small><b></b>${icon("right")}`; $("b", a).textContent = l.title; a.onclick = () => box.close(); return a; };
// text only: paragraphs, red suits, and links to lessons that exist
function write(el, t, done) {
  el.textContent = ""; const ids = [...new Set([...t.matchAll(/\[\[([a-z0-9-]+)\]\]/g)].map(m => m[1]))]; t = t.replace(/\s*\[\[[^\]]*\]\]/g, "").replace(done ? /$^/ : /\s*\[\[?[^\]]*$/, "").replace(/\*\*|__|^#+ /gm, "");
  t.split(/\n+/).map(x => x.trim()).filter(Boolean).forEach(line => { const p = document.createElement("p"); line.split(/((?:10|[2-9TJQKA])?[♥♦]\uFE0F?)/).forEach((s, k) => { if (k % 2) { const i = document.createElement("span"); i.className = "redsuit"; i.textContent = s; p.append(i); } else p.append(s); }); el.append(p); }); if (done) ids.map(lessonLink).filter(Boolean).slice(0, 3).forEach(a => el.append(a));
}
function paint() {
  const log = $(".ask-log", box); if (!talk.length) { log.innerHTML = `<div class="ask-hello"><span class="st-outline" aria-hidden="true">?</span><p>${state === "off" ? "Type a word or a question, and you get the lessons that answer it." : about ? "Ask about this, or anything else you wonder about." : "Ask about a hand, a rule, a word, or what to do next time."}</p><button type="button" class="st-btn glass small" data-help>The rules on one page</button></div>`; return; }
  log.innerHTML = ""; talk.forEach(m => { const d = document.createElement("div"); d.className = "msg " + m.role + (m.bad ? " bad" : ""); if (m.role === "mark") d.textContent = m.text; else if (m.role === "user") d.textContent = m.text; else if (m.found) d.append(m.found()); else if (!m.text) { d.innerHTML = `<p class="think"><i></i><i></i><i></i><span></span></p>`; $("span", d).textContent = m.doing || "Thinking"; } else write(d, m.text, m.done); if (m.end) { const n = document.createElement("p"); n.className = "note"; n.textContent = m.end; d.append(n); } log.append(d); }); if (follow) log.scrollTop = log.scrollHeight;
}
const WHY = { rate_limited: "Too many questions at once. Wait a minute, then ask again.", session_expired: "You are signed out. Reload the page and sign in to go on.", refused: "The coach cannot answer that one. Try asking in another way.", empty_completion: "No answer came back. Try asking in another way.", overloaded: "The coach is busy right now. Try again in a minute." }, OFF = /^(not_granted|sampling_disabled|not_declared|capability_)/, DOING = { decision: "Playing the hand out", dealer_odds: "Dealing for the dealer", house_edge: "Working out the edge", true_count: "Counting", evenings: "Playing a few thousand evenings", search_school: "Looking through the lessons" };
// without Claude: what the school has on the subject
function lookUp(q, note) {
  const r = search(q, 4); return { role: "assistant", done: true, found() { const f = document.createDocumentFragment(), p = document.createElement("p"); p.textContent = note || (r.lessons.length || r.terms.length ? "This is what the school has on it:" : "Nothing found. Try another word, such as insurance, soft hands or splitting."); f.append(p); r.terms.forEach(g => { const x = document.createElement("p"), b = document.createElement("b"); b.textContent = g.term + ": "; x.append(b, g.def); f.append(x); }); r.lessons.forEach(l => { const a = lessonLink(l.id); if (a) f.append(a); }); return f; } };
}
async function send(q) {
  if (ctrl) return; const key = about ? about.name : ""; follow = true; talk.push({ role: "user", text: q, about: key }); if (state === "wait") { const m = { role: "assistant", text: "", doing: "Calling the coach" }; talk.push(m); frame(); await Promise.race([ready, new Promise(r => setTimeout(r, 7000))]); talk.pop(); }
  if (!sample) { talk.push(lookUp(q, state === "wait" ? "The coach is not reachable at the moment. This is what the school has on it:" : "")); return frame(); }
  // the conversation so far: rules and subject first, the newest turns after them
  const m = { role: "assistant", text: "" }, past = []; talk.forEach(x => { if (x.role === "user") past.push({ role: "user", content: x.text }); else if (x.role === "assistant" && x.text && past.length && past[past.length - 1].role === "user") past.push({ role: "assistant", content: x.text }); }); let turns = []; past.forEach(t => { if (turns.length && turns[turns.length - 1].role === t.role) turns[turns.length - 1] = { role: t.role, content: turns[turns.length - 1].content + "\n\n" + t.content }; else turns.push(t); }); turns = turns.slice(-11); if (turns[0].role !== "user") turns.shift();
  const subject = about ? about.now ? about.now() : about.text : "", intro = `${RULES}\n\n${progress()}${subject ? `\n\nWhat the student is looking at now:\n${subject}` : ""}\n\nThe conversation starts here.\n\n`; turns[0] = { role: "user", content: intro + turns[0].content };
  talk.push(m); ctrl = new AbortController(); const btn = $(".send", box), mine = ctrl; btn.innerHTML = icon("pause"); btn.classList.add("stop"); btn.setAttribute("aria-label", "Stop"); frame();
  const tools = TOOLS.map(t => ({ ...t, execute: i => { m.doing = DOING[t.name]; if (!m.text) paint(); return t.execute(i || {}); } }));
  try { let can = true; try { const l = await sample.limits(); can = !l || l.tools !== false; } catch (e) {} const r = await sample(turns, { signal: ctrl.signal, cache: false, ...(can ? { tools } : {}), onText: ({ text }) => { m.text = text; paint(); } }); m.text = r.text || m.text; m.done = true; if (r.truncated) m.end = "The answer was cut short. Ask to go on."; say(m.text.replace(/\[\[.*?\]\]/g, "")); }
  catch (e) {
    const c = e && e.code || "", stopped = mine.signal.aborted; if (e && e.text) m.text = e.text; m.done = true;
    if (stopped) { if (m.text) m.end = "Stopped."; else talk.splice(talk.indexOf(m), 1); } else if (OFF.test(c)) { state = "off"; sample = null; talk.splice(talk.indexOf(m), 1, lookUp(q, "The coach cannot be reached in this view. This is what the school has on it:")); } else { m.bad = true; const t = WHY[c] || "The answer did not come through. Ask again in a moment."; if (m.text) m.end = t; else m.text = t; }
  }
  ctrl = null; btn.innerHTML = icon("send"); btn.classList.remove("stop"); btn.setAttribute("aria-label", "Send"); frame();
}

document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-ask]"); if (!b) return; e.preventDefault(); open(null, b.dataset.ask || ""); });
const Ask = window.Ask = { open, search, TOOLS, item: null, get state() { return state; }, ready };
})();
