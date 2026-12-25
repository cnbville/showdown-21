// Every page of the school, one list for all tests. It runs in the page: await p.evaluate(require("../pages.js"))
module.exports = () => ["home", "courses", "short", "train", "library", "rules", "you", "daily", "placement", "play", "class", "live", "plan", "visits", "guard", "countdown", "notebook", "watch", "lab", "my-chart", "sprint", "deck", "dealer", "night", "search", "card", "evening", "paint", "tonight", "casino", "best-move", "best-move-A7-9", "certificate-diploma", "certificate-counting-cards", "certificate-table",
  ...window.School.watch.map(w => "watch-" + w.id), ...Object.keys(window.Tables.GAMES).map(k => "table-" + k), ...["charts", "counting", "rules", "odds", "tools", "glossary"].map(x => "library-" + x), ...window.Drills.LIST.map(d => "drill-" + d.id),
  ...window.School.courses.flatMap(c => ["course-" + c.id, "short-" + c.id, "exam-" + c.id, "decisions-" + c.id, ...c.lessons.map(l => "lesson-" + l.id)])];
// the name under which the browser keeps the progress
module.exports.saved = "twenty-one-school";
