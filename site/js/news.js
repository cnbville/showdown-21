/* New in the school: a row of cards on the home page until it is put away. Something new gets a card at the top, under the version it comes with (the
   number in the file VERSION). Whoever has put the row away sees only the cards of later versions. */
(function () {
"use strict";
const { esc, fan } = window.UI, KEY = "twenty-one-news";
const NEW = [["1.2", [
  ["rules", "The rules on one page", "The goal, the cards, your moves and what it pays. The button Rules opens it anywhere", "#0e6b45", ["As", "Kh"]]
]], ["1.1", [
  ["class", "An evening together", "Name a day and a time, and your friends say if they come", "#1f3a5f", ["Qd", "Kc"]],
  ["watch-late-card", "The dealer's late card", "Six new hands to watch: a European table, surrender, a betting system, a tournament", "#7a1f5c", ["7c", "4h"]],
  ["table-test", "Table test", "Thirty hands without a coach. With 90% right the certificate is yours", "#1f3a8a", ["Tc", "6d"]],
  ["table-solo", "Two hands at once", "At the practice table, with a new lesson about what it costs. See the table settings", "#0e6b45", ["8s", "Ah"]],
  ["short", "In short", "What to remember from every lesson of a course, on one page", "#1f4fbf", ["Jc", "9h"]],
  ["drill-better", "The better hand", "An 11 or an 18 against a 6? Often the smaller total is worth more", "#0e6b45", ["6h", "5d"]],
  ["drill-words", "Table talk", "What is the word for it? Learn the language of the table", "#4a3a8a", ["Qs", "Jh"]],
  ["best-move", "Check a hand", "Put in the cards and see the best move, the reason, and the price of every other choice", "#1f3a8a", ["Td", "6s"]],
  ["casino", "Your casino", "Set its rules once. The charts, the strategy card and a table follow them", "#7a1f5c", ["Kh", "5s"]],
  ["tonight", "Going to a casino tonight?", "What to learn in the time you have left, and what to take along", "#b45309", ["Kh", "9h"]],
  ["lesson-casino-europe", "In a European casino", "A new lesson: what you need at the door, and why the dealer has one card", "#7a1f5c", ["8s", "Ah"]],
  ["certificate-diploma", "Diploma", "Certificates are pictures now, with your name, to print or to send", "#0e6b45", ["As", "Kh"]],
  ["evening", "One evening", "Three hours in ten minutes: pick a table, play, keep your head", "#7a1f5c", ["Qh", "Ks"]],
  ["course-other-games", "Other games of 21", "A new course with a drill: Spanish 21, Free Bet, Switch and Double Exposure", "#155e75", ["7s", "8s"]],
  ["lesson-pro-history", "The people who beat the game", "A new lesson: from four soldiers to a $15 million winner", "#3f4b63", ["Ac", "Js"]],
  ["lab", "The lab", "Play thousands of evenings in a second and see what a habit costs", "#1f4fbf", ["Td", "6c"]],
  ["my-chart", "Your chart", "The strategy chart fills in with every hand you play", "#0e6b45", ["As", "7d"]],
  ["sprint", "60-second sprint", "As many right moves as you can in one minute, alone or as a duel with a friend", "#b4381a", ["8h", "8c"]],
  ["paint", "Paint the chart", "Fill in an empty strategy chart from memory", "#7c2d12", ["5s", "5h"]],
  ["deck", "Your deck", "52 cards to earn, one for every goal you reach", "#a71930", ["Ah", "2h"]],
  ["drill-pick", "Pick a table", "Three signs, one evening. Which seat costs you the least?", "#b45309", ["Jh", "Ac"]],
  ["dealer", "Be the dealer", "Draw by the house rules, then settle every bet", "#1f3a8a", ["Qd", "9s"]],
  ["night", "Blackjack night", "For an evening at home with real cards. This page keeps the chips", "#4a3a8a", ["Js", "Jd"]],
  ["card", "Strategy card", "The chart for your table as a picture to take along", "#0f766e", ["Kc", "5d"]],
  ["search", "Search", "One word, and every lesson, hand and tool that has it", "#1f3a5f", ["Kd", "2c"]]
]]];
const seen = () => { try { return localStorage.getItem(KEY) || ""; } catch (e) { return ""; } }, later = (a, b) => a.localeCompare(b, "en", { numeric: true }) > 0;
// a card only leads to something that is there
const there = h => { const m = h.match(/^(course|lesson|drill)-(.+)$/); return !m ? window.PAGES.some(p => p.re.test(h)) : m[1] === "course" ? !!window.Page.courseById[m[2]] : m[1] === "lesson" ? !!window.Page.byId[m[2]] : window.Drills.LIST.some(d => d.id === m[2]); };
const shelf = () => {
  const at = seen(), L = NEW.filter(([v]) => later(v, at)).flatMap(([, cards]) => cards).filter(x => there(x[0])); if (!L.length) return "";
  return window.Page.shelf("New in the school", '<button type="button" class="linkish" id="news-off">Put away</button>', L.map(([h, t, s, color, art]) => `<a class="drillcard" style="--accent:${color}" href="#${h}">${fan(art)}<span class="dc-text"><b>${esc(t)}</b><small>${esc(s)}</small></span><span class="st-pill">New</span></a>`).join(""), "rail-news");
};
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("#news-off"); if (!b) return; try { localStorage.setItem(KEY, NEW[0][0]); } catch (x) {} const s = b.closest(".st-shelf"); if (s) s.remove(); });
window.News = { shelf };
})();
