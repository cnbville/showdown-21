// Every page of the school, one list for all tests. It runs in the page: await p.evaluate(require("../pages.js"))
module.exports = () => ["home", "courses", "short", "train", "library", "rules", "you", "daily", "placement", "play", "class", "live", "plan", "visits", "guard", "countdown", "notebook", "watch", "lab", "my-chart", "sprint", "deck", "dealer", "night", "search", "card", "evening", "paint", "tonight", "casino", "best-move", "best-move-A7-9", "certificate-diploma", "certificate-counting-cards", "certificate-table",
  ...window.School.watch.map(w => "watch-" + w.id), ...Object.keys(window.Tables.GAMES).map(k => "table-" + k), ...["charts", "counting", "rules", "odds", "tools", "glossary"].map(x => "library-" + x), ...window.Drills.LIST.map(d => "drill-" + d.id),
  ...window.School.courses.flatMap(c => ["course-" + c.id, "short-" + c.id, "exam-" + c.id, "decisions-" + c.id, ...c.lessons.map(l => "lesson-" + l.id)])];
// Things that open on a click, for the walk on a Mac (mac/painted.py): a name, the page, and what to press there, one after the other.
// "field := words" types something, a number waits that long, and a ? in front says that this is not always there
module.exports.opens = [
  ["word", "lesson-edge-index-plays", "button.gl"],
  ["coach", "lesson-hard-stiff", ".ask-btn"],
  ["looked-up", "home", ".ask-btn", "#ask-in := what is the house edge", ".ask .send"],
  ["rules", "lesson-hard-stiff", "[data-help]"],
  ["checked", "lesson-hard-stiff", "#start-check", "#check [data-i]"],
  ["read-out", "lesson-start-round", "?#listen"],
  ["drill", "drill-hard", "#drill [data-i]"],
  ["five", "daily", "[data-i]"],
  ["exam", "exam-blackjack-from-zero", "#go-exam", "[data-i]"],
  ["placement", "placement", "#go-place", "[data-i]"],
  ["dealt", "table-solo", "[data-go='deal']", 1500, "?[data-act='stand']", 1500],
  ["busy", "table-full", "[data-go='deal']", 3000],
  ["table-rules", "table-solo", "details.rules summary"],
  ["told", "watch-first-round", ".w-start", 3000],
  ["chart", "library-charts", "[data-cell^='hard:16:10']"],
  ["best-move", "best-move", "[data-up='6']", "[data-add='9']", "[data-add='7']"],
  ["sprint", "sprint", "#sp-go"],
  ["countdown", "countdown", "#cd-go"],
  ["evening", "evening", "main .st-btn.primary"],
  ["dealer", "dealer", "#dl-go", 3000],
  ["night", "night", "#bn-go"],
  ["visit", "visits", "#n-new"],
  ["guard", "guard", "#g-go"],
  ["lab", "lab", "[data-ask-lab='0']", 3000],
  ["found", "search", "#find := insurance"],
  ["card", "deck", ".dk-c"],
  ["certificate", "you", ".cert", 2500]
];
// the name under which the browser keeps the progress
module.exports.saved = "twenty-one-school";
