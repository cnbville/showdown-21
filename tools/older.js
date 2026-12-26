// Every test in the Safari of October 2024 instead of Chrome: PLAYWRIGHT=<folder of playwright 1.48.2> NODE_OPTIONS="--require $PWD/tools/older.js" node tools/t/flow.js site
const M = require("module"), load = M._load, kind = process.env.AS || "webkit"; let old;
const keep = o => { const { permissions, ...rest } = o || {}; return rest; };
const browser = b => new Proxy(b, { get: (t, k) => k === "newContext" || k === "newPage" ? o => t[k](keep(o)) : typeof t[k] === "function" ? t[k].bind(t) : t[k] });
M._load = function (name, ...a) { if (name !== "playwright") return load.call(this, name, ...a); old = old || load.call(this, process.env.PLAYWRIGHT, ...a); return { devices: old.devices, webkit: old.webkit, chromium: { launch: async () => browser(await old[kind].launch()) } }; };
