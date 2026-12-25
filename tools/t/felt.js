// node felt.js <site> [--shots=dir] [--only=table,dealer,watch] : the table with everything on it at once (five seats, split hands, long names, big chips) on many screen sizes: does anything cover something else?
const { chromium } = require("playwright"), args = process.argv.slice(2), dir = args[0], so = (args.find(a => a.startsWith("--shots=")) || "").slice(8), only = (args.find(a => a.startsWith("--only=")) || "").slice(7);
const SIZES = [[340, 700], [360, 640], [390, 664], [390, 844], [430, 932], [700, 900], [820, 1100], [1024, 768], [1280, 720], [1440, 800], [1720, 1000]];
// runs in the page: what covers something else in this table? The worst place of every kind goes into "found"
const measure = () => { window.__measure = (box, name, found) => {
  const rect = e => { if (!e) return null; const r = e.getBoundingClientRect(); return r.width && r.height ? r : null; }, all = s => [...box.querySelectorAll(s)], join = L => { const r = L.map(rect).filter(Boolean); return r.length ? { left: Math.min(...r.map(x => x.left)), right: Math.max(...r.map(x => x.right)), top: Math.min(...r.map(x => x.top)), bottom: Math.max(...r.map(x => x.bottom)) } : null; };
  const words = e => { if (!e) return null; const g = document.createRange(); g.selectNodeContents(e); const r = g.getBoundingClientRect(); return r.width ? r : null; }; const lap = (x, y) => x && y ? Math.min(Math.min(x.right, y.right) - Math.max(x.left, y.left), Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top)) : 0;
  const things = [["dealer", join(all(".bdeal .pc, .bdeal .who")), "d"], ["sign", words(box.querySelector(".bsign")), "x"], ["shoe", rect(box.querySelector(".bshoe")), "y"], ["tray", rect(box.querySelector(".btray")), "z"]];
  all(".bseat").forEach((s, i) => { const g = [...s.querySelectorAll(".bh")]; g.forEach((h, k) => things.push([`${s.classList.contains("me") ? "your" : "seat's"} hand ${k + 1} of ${g.length}`, join([...h.querySelectorAll(".pc, .ring, .bt-tot, .st-pill, .bt-bet")]), `s${i}h${k}`])); things.push(["plate", rect(s.querySelector(".bplate")), `s${i}p`]); const bet = s.querySelector(".bbet"); if (bet && !bet.hidden) things.push(["bet", rect(bet), `s${i}b`]); });
  const note = (k, n) => { if (n > 1.5 && (!found[k] || found[k][0] < n)) found[k] = [Math.round(n), name]; };
  for (let i = 0; i < things.length; i++) for (let j = i + 1; j < things.length; j++) note(things[i][0] + " / " + things[j][0], lap(things[i][1], things[j][1]));
  const f = rect(box.querySelector(".bfelt")); for (const x of things) if (x[1]) { note(x[0] + " outside the screen", Math.max(-x[1].left, x[1].right - innerWidth)); if (x[0] !== "plate") note(x[0] + " outside the table", Math.max(f.left - 6 - x[1].left, x[1].right - f.right - 6)); }
  // words cut off on the plates
  all(".bplate small").forEach(e => { if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth) note("chips cut off", 2); }); if (document.documentElement.scrollWidth > innerWidth) note("page wider than the screen", document.documentElement.scrollWidth - innerWidth);
}; };
(async () => {
  const site = await require("../serve.js")(dir), b = await chromium.launch(); let bad = 0, total = 0;
  const tell = (page, width, height, r) => { const list = Object.entries(r.found).sort((a, b) => b[1][0] - a[1][0]); if (list.length) { bad++; console.log(`${page} ${width}x${height}: ${list.map(([k, v]) => `${k} ${v[0]}px (${v[1]})`).join("; ")}`); } total += r.n; };
  const one = async ([width, height, page]) => {
    const cx = await b.newContext({ viewport: { width, height }, reducedMotion: "reduce" }), p = await cx.newPage(); await p.addInitScript(measure); await p.goto(site.url + "index.html#" + page); if (page === "dealer") return shift(p, cx, width, height); await p.waitForSelector(".table-room .bfelt"); await p.addStyleTag({ content: "*{animation:none!important;transition:none!important}" });
    const r = await p.evaluate(() => {
      const real = /^#watch/.test(location.hash), box = document.querySelector(".table-room .bfelt").parentElement, found = {}, cases = []; if (!real) window.Tables.close();
      const NAMES = ["Bartholomew", "Mona", "You", "Christopher J", "Wilhelmina"], CARDS = { two: ["9c", "7d"], bj: ["As", "Kd"], bust: ["Th", "6s", "9d"], five: ["2h", "3s", "4d", "2c", "5h"], seven: ["As", "2h", "Ad", "2c", "3s", "Ah", "4d"], pair: ["8s", "8d"], ten: ["Tc", "Ts"] };
      const hand = (cards, bet, res, o) => ({ cards, bet, done: true, dbl: false, sur: false, split: false, res: res || "", net: 0, ...o });
      // seats: how many, me: my seat, f(i): the hands of seat i
      const T = (n, f, o) => ({ rules: window.BJ.rules({}), shoe: new Array(143), seen: [], round: 7, min: 10, phase: "play", turn: null, log: [], dealer: { cards: ["6h", "Ks"], hole: true }, ...o, seats: NAMES.slice(0, n).map((name, i) => { const hands = f(i); return { name, style: "", you: i === (o && o.me != null ? o.me : Math.floor(n / 2)), chips: o && o.big ? 12345.5 : 990, bet: hands.reduce((a, h) => a + h.bet, 0) || 10, ins: o && o.ins ? 100 : 0, net: o && o.phase === "over" ? (i % 2 ? -1 : 1) * (o.big ? 1200 : 15) : 0, hands, away: false }; }) });
      const RES = ["win", "lose", "push", "bust", "blackjack", "surrender"], over = d => ({ phase: "over", dealer: { cards: d || ["6h", "Ks", "5d"], hole: false } });
      for (const n of [1, 2, 3, 5]) for (const me of [...new Set([Math.floor(n / 2), 0])]) {
        const add = (name, f, o) => cases.push([`${n} seats, you ${me}: ${name}`, T(n, f, { me, ...o }), me]);
        add("bets out", () => [], { phase: "bet", dealer: { cards: [], hole: false } }); add("two cards", () => [hand(CARDS.two, 10)], { turn: { s: me, h: 0 } }); add("five cards", () => [hand(CARDS.five, 200)], { big: 1, ins: 1 }); add("seven cards, dealer six", i => [hand(i === me ? CARDS.seven : CARDS.five, 200, i % 2 ? "lose" : "win")], { big: 1, ...over(["2h", "2s", "3d", "2c", "Ah", "8s"]) }); add("results", i => [hand([CARDS.two, CARDS.bust, CARDS.bj, CARDS.ten, CARDS.five][i], 50, RES[i])], { big: 1, ...over() });
        for (const k of [2, 3, 4]) for (const who of n > 1 ? [me, (me + 1) % n, n - 1] : [me]) for (const c of ["two", "bust", "five"]) if (c !== "five" || k < 4) { add(`seat ${who} split in ${k}, ${c}`, i => i === who ? Array.from({ length: k }, () => hand(CARDS[c], 200, "", { split: true })) : [hand(CARDS.five, 50)], { big: 1, turn: { s: who, h: k - 1 } }); add(`seat ${who} split in ${k}, ${c}, over`, i => i === who ? Array.from({ length: k }, (_, x) => hand(CARDS[c], 200, RES[x], { split: true })) : [hand(CARDS.two, 50, "surrender")], { big: 1, ...over() }); }
      }
      // two hands at once: your second seat is left of the first
      for (const [n, me] of [[2, 0], [4, 1]]) {
        const add = (name, f, o) => cases.push([`${n} seats, two of them yours: ${name}`, T(n, f, { me, ...o }), me, me + 1]), yours = i => i === me || i === me + 1;
        add("bets out", () => [], { phase: "bet", dealer: { cards: [], hole: false } }); add("two cards", () => [hand(CARDS.two, 10)], { turn: { s: me + 1, h: 0 } }); add("five cards", () => [hand(CARDS.five, 200)], { big: 1, ins: 1 }); add("seven cards, dealer six", i => [hand(yours(i) ? CARDS.seven : CARDS.five, 200, i % 2 ? "lose" : "win")], { big: 1, ...over(["2h", "2s", "3d", "2c", "Ah", "8s"]) }); add("results", i => [hand([CARDS.bj, CARDS.bust, CARDS.two, CARDS.ten][i], 50, RES[i])], { big: 1, ...over() });
        for (const k of [2, 3, 4]) for (const [who, name] of [[i => i === me, "first"], [i => i === me + 1, "second"], [yours, "both"]]) for (const c of ["two", "bust", "five"]) if (c !== "five" || k < 3) { add(`${name} split in ${k}, ${c}`, i => who(i) ? Array.from({ length: k }, () => hand(CARDS[c], 200, "", { split: true })) : [hand(CARDS.five, 50)], { big: 1, turn: { s: me, h: 0 } }); add(`${name} split in ${k}, ${c}, over`, i => who(i) ? Array.from({ length: k }, (_, x) => hand(CARDS[c], 200, RES[x], { split: true })) : [hand(CARDS.two, 50, "surrender")], { big: 1, ...over() }); }
      }
      const steps = real ? +document.querySelector(".w-bar input").max + 1 : cases.length;
      for (let c = 0; c < steps; c++) {
        let name; if (real) { const x = document.querySelector(".w-bar input"); x.value = c; x.dispatchEvent(new Event("input", { bubbles: true })); name = location.hash.slice(7) + " step " + c; } else { const [n, t, me, also] = cases[c]; name = n; box.innerHTML = window.Board.html(t, { me, also, tap: true }); }
        window.__measure(box, name, found);
        if (!real && window.__show != null && c === window.__show) break;
      }
      return { n: steps, found, names: cases.map(x => x[0]) };
    });
    tell(page, width, height, r);
    if (so) await p.screenshot({ path: `${so}/felt-${page}-${width}x${height}.png` }); await cx.close();
  };
  // a shift as the dealer in which the players have split: want says how many hands each of them has. Every settled hand gets its sign
  const shift = async (p, cx, width, height) => {
    await p.addStyleTag({ content: "*{animation:none!important;transition:none!important}" });
    const r = await p.evaluate(async () => {
      const R = window.Round, P = window.Players, deal = R.deal, sleep = t => new Promise(r => setTimeout(r, t)), $ = s => document.querySelector(s), found = {}; let n = 0, signs = 0;
      for (const want of [[1, 2, 1], [2, 2, 2], [2, 4, 1]]) {
        const eights = want.map(k => k > 1 ? "8s" : "Td"), more = want.flatMap(k => k > 1 ? [...new Array(k - 2).fill("8h"), ...["3d", "Kc", "Ad", "7h"].slice(0, k)] : []);
        R.deal = (T, bets) => deal(T, bets.map(() => 50), [...eights, "Ts", ...eights, "7c", ...more]); P.decide = T => R.legal(T).split && T.seats[T.turn.s].hands.length < want[T.turn.s] ? "split" : "stand";
        location.hash = "train"; await sleep(60); location.hash = "dealer"; await sleep(60); $("#dl-go").click();
        for (let i = 0; i < 60 && $("#dl-table"); i++) {
          window.__measure($("#dl-table"), `the players have ${want.join(", ")} hands`, found); n++; signs = Math.max(signs, document.querySelectorAll("#dl-table .st-pill").length); if (/Round 2/.test($("#dl-ask h2").textContent)) break;
          const was = $("#dl-ask").textContent, L = [...document.querySelectorAll("#dl-ask [data-i]:enabled")]; (L.length === 4 ? L[1] : L[L.length - 1]).click(); if ($("#dl-ask [data-next]")) $("#dl-ask [data-next]").click(); for (let t = 0; t < 40 && $("#dl-ask") && $("#dl-ask").textContent === was; t++) await sleep(20);
        }
      }
      if (signs < 6) found["only " + signs + " signs"] = [6, "a shift with six and more hands"]; return { n, found };
    });
    tell("dealer", width, height, r); if (so) await p.screenshot({ path: `${so}/felt-dealer-${width}x${height}.png` }); await cx.close();
  };
  const hands = await (async () => { const cx = await b.newContext(), p = await cx.newPage(); await p.goto(site.url + "index.html"); const l = await p.evaluate(() => window.School.watch.map(w => "watch-" + w.id)); await cx.close(); return l; })(), todo = ["table-full", "dealer", ...hands].filter(x => !only || only.split(",").some(o => x.startsWith(o))).flatMap(p => SIZES.map(s => [...s, p]));
  await Promise.all([1, 2, 3, 4].map(async () => { while (todo.length) await one(todo.shift()); })); console.log(bad ? bad + " pages with something covered" : `${total} tables on ${SIZES.length} sizes, nothing covered, all good`); await b.close(); site.close(); process.exit(bad ? 1 : 0);
})();
