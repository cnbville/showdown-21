// node split.js <site> : after a split, an ace with a ten is a plain 21 that pays 1 to 1. Nothing may call it a blackjack, and a dealt one still has to be called that
const { chromium } = require("playwright"), dir = process.argv[2];
(async () => {
  const site = await require("../serve.js")(dir), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 900 } }), errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto(site.url); await p.waitForSelector("h1");
  const r = await p.evaluate(() => {
    const R = window.Round, Bd = window.Board, B = window.BJ, out = {}, text = h => { const d = document.createElement("div"); d.innerHTML = h; return d.textContent.replace(/\s+/g, " ").trim(); };
    const round = cards => { const T = R.create({ rules: B.rules({}), seats: [{ name: "You", you: true, chips: 1000 }], min: 10, pen: .75 }); R.deal(T, [10], cards); return T; }, finish = T => { while (T.phase === "dealer") R.dealerStep(T); return T; };
    // two aces against a 6: split, a ten on each
    let T = round(["As", "6h", "Ah", "Tc", "Ks", "Qd", "Tc"]); out.first = T.seats[0].hands[0].cards.join(" "); if (T.phase === "ins") R.insure(T, [0]); out.split = R.act(T, "split") !== false; out.hands = T.seats[0].hands.map(h => h.cards.join(" ")); finish(T); out.phase = T.phase; out.net = T.seats[0].net;
    out.felt = text(Bd.html(T, { me: 0 })); const rec = R.record(T, 0); out.review = text(Bd.review(rec, null)); out.told = Bd.told(rec);
    // a dealt blackjack
    T = round(["As", "6h", "Kh", "Tc", "5s", "Qd"]); finish(T); out.net2 = T.seats[0].net; out.felt2 = text(Bd.html(T, { me: 0 })); out.review2 = text(Bd.review(R.record(T, 0), null)); return out;
  });
  const bad = []; const ok = (c, t) => { if (!c) bad.push(t); };
  ok(r.hands.length === 2, "the aces were not split"); ok(!/blackjack/i.test(r.felt.replace(/Blackjack pays/g, "")), "table: " + r.felt.slice(0, 300)); ok((r.felt.match(/21Win/g) || []).length === 2, "table without 21"); ok(!/blackjack/i.test(r.review), "review: " + r.review.slice(0, 300)); ok(!/blackjack/i.test(r.told), "told: " + r.told);
  ok(r.net2 === 15, "a dealt blackjack brings " + r.net2); ok(/Blackjack/.test(r.felt2.replace(/Blackjack pays/g, "")), "table, dealt: " + r.felt2.slice(0, 300)); ok(/Blackjack/.test(r.review2), "review, dealt: " + r.review2.slice(0, 200));
  console.log(JSON.stringify({ hands: r.hands, net: r.net, felt: r.felt.slice(0, 160), told: r.told })); console.log(bad.length || errs.length ? "BAD\n" + bad.concat(errs).join("\n") : "split hands: all good"); await b.close(); site.close && site.close(); process.exit(bad.length || errs.length ? 1 : 0);
})();
