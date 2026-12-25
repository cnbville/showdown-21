// Turns content/*.json into site/content/*.js in syllabus order, lists them in index.html and builds the hands to watch.
const fs = require("fs"), path = require("path"), signs = require("./signs.js"), root = path.join(__dirname, ".."), C = path.join(root, "content"), out = path.join(root, "site", "content");
const order = JSON.parse(fs.readFileSync(path.join(C, "_syllabus.json"))).courses.map(c => c.id).filter(id => fs.existsSync(path.join(C, id + ".json"))); fs.mkdirSync(out, { recursive: true });
fs.copyFileSync(path.join(root, "engine", "bj.js"), path.join(root, "site", "js", "bj.js"));
const files = [], terms = new Map();
JSON.parse(fs.readFileSync(path.join(C, "_glossary.json"))).terms.forEach(t => terms.set(t.term.toLowerCase(), { term: t.term, def: signs(t.def), tag: t.tag }));
const known = t => terms.has(t.toLowerCase()) || terms.has(t.toLowerCase().replace(/\s*\(.*?\)/, "")) || [...terms.keys()].some(k => k.replace(/\s*\(.*?\)/, "") === t.toLowerCase());
order.forEach((id, i) => {
  const c = signs(JSON.parse(fs.readFileSync(path.join(C, id + ".json")))), name = `${String(i + 1).padStart(2, "0")}-${id}.js`;
  c.lessons.forEach(l => l.blocks.filter(b => b.t === "terms").forEach(b => b.items.forEach(t => { if (!known(t.term)) { terms.set(t.term.toLowerCase(), { term: t.term, def: t.def }); console.log("a word only a lesson explains:", t.term); } })));
  fs.writeFileSync(path.join(out, name), `// Course ${i + 1}: ${c.title}\n(window.School = window.School || { courses: [], glossary: [] }).courses.push(${JSON.stringify(c, null, 1)});\n`); files.push(name);
});
fs.writeFileSync(path.join(out, "glossary.js"), `(window.School = window.School || { courses: [], glossary: [] }).glossary = ${JSON.stringify([...terms.values()].sort((a, b) => a.term.localeCompare(b.term)), null, 1)};\n`); files.push("glossary.js", "watch.js", "edges.js");
// the house edge of the usual tables: 1 to 8 decks with every mix of the four rules a sign names, the European ones, and those of the tool "What each rule costs"
const B = require("../engine/bj.js"), E = {}, put = r => { r = B.rules(r); E[B.edgeKey(r)] = B.edge(r); }, both = [true, false];
for (const s17 of both) for (const das of both) for (const ls of both) { for (const decks of [1, 2, 4, 6, 8]) for (const bj of [1.5, 1.2]) put({ decks, bj, s17, das, ls }); for (const decks of [6, 8]) put({ decks, s17, das, ls, peek: false }); } put({ ls: true, dbl: "10-11" });
for (const dbl of ["9-11", "10-11"]) for (const s17 of both) for (const das of both) for (const peek of both) put({ s17, das, peek, dbl });
fs.writeFileSync(path.join(out, "edges.js"), `// House edges that the engine worked out when the school was built\nwindow.BJ.known(${JSON.stringify(E, null, 1)});\n`);
const extra = fs.readdirSync(out).filter(f => !files.includes(f)); if (extra.length) console.log("not used any more, please delete:", extra.join(" "));
const p = path.join(root, "site", "index.html"); let h = fs.readFileSync(p, "utf8");
h = h.replace(/<!-- courses -->[\s\S]*?(?=<script src="js\/)/, `<!-- courses -->\n${files.map(f => `<script src="content/${f}"></script>`).join("\n")}\n`); fs.writeFileSync(p, h);
console.log(files.join(" "), terms.size, "words");
require("./build-watch.js");
