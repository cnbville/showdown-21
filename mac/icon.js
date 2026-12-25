// node icon.js <out folder>: the app icon in every size, then twenty-one.icns
const { chromium } = require("playwright"), path = require("path"), { execFileSync } = require("child_process");
(async () => { const out = process.argv[2], b = await chromium.launch(), files = [];
  for (const n of [1024, 512, 256, 128, 48, 32, 16]) { const p = await b.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 }); await p.goto("file://" + path.join(__dirname, "icon.html")); await p.evaluate(() => document.fonts.ready);
    if (n < 1024) { const big = await p.screenshot({ omitBackground: true }); await p.setViewportSize({ width: n, height: n }); await p.setContent(`<style>html,body{margin:0;background:transparent}img{display:block;width:${n}px;height:${n}px}</style><img src="data:image/png;base64,${big.toString("base64")}">`); await p.waitForTimeout(60); }
    const f = `${out}/icon_${n}.png`; await p.screenshot({ path: f, omitBackground: true }); files.push(f); await p.close(); }
  await b.close(); execFileSync("png2icns", [`${out}/twenty-one.icns`, ...files], { stdio: "inherit" }); })();
