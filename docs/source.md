# How the school is made

What every folder and file does, the rules the school plays by, how to change a lesson, the tests, and where the facts come from. To get the app, see the [front page](../README.md).

In numbers: 10 courses, 75 lessons, 156 graded situations (60 inside lessons, 96 to practice), 20 drills and a 60-second sprint, exams with certificates and a diploma, a placement test, strategy charts, calculators and a glossary of 152 words. Tables of eight kinds against the dealer, alone or with computer players, a coach who grades every move, a table test without the coach, questions to Claude, 18 told hands with a voice, a weekly plan, a log of casino visits and a session guard. The class shares hands and votes, plays a weekly challenge, a live table and duels, and plans evenings. The look follows the Showtime design system (`site/showtime.css` is its stylesheet, unchanged).

It is a plain static site. There is no framework and no build tool to install. "Twenty-One School" is a working name.

## Folders

| Folder | What is in it |
| --- | --- |
| `site/` | The finished site: open `index.html` in a browser, or publish the folder |
| `content/` | The lessons as JSON, one file per course, plus the glossary, the syllabus and the told hands (`_watch.js`) |
| `engine/` | The blackjack engine (exact odds, charts, index plays). Copied into `site/js/` |
| `tools/` | Format description (`SPEC.md`), checks, build step and tests |
| `mac/` | The Mac app that updates itself, see [mac/README.md](../mac/README.md) |
| `.github/workflows/` | What GitHub does with a push: `release.yml` tests, builds and releases, `arrives.yml` looks after every release whether an installed app takes it, `painted.yml` walks through every page on a Mac after every release and looks whether each text is on the screen, with the newest web engine and with an older one, and asks the older one whether it knows every style rule, `macs.yml` tries the app on four kinds of Mac, `safari.yml` opens every page in the real Safari |

## What is where in `site/js/`

| File | What it does |
| --- | --- |
| `bj.js` | Exact odds for every hand and set of rules, charts, house edge, counting plays. Always the same as `engine/bj.js` |
| `ui.js`, `store.js` | Cards, icons, messages, keeping the screen on; progress and notebook, on the device and on claude.ai |
| `online.js` | The address of the online school. Empty here, see "Online version" |
| `update.js` | The page's side of the updates in the Mac app. Has to be the first script of the page. Does nothing in a browser |
| `round.js`, `players.js`, `coach.js` | The rules of a round, the computer players, the grades and reasons for each move |
| `board.js`, `table.js`, `lobby.js` | The drawn table and the review of a round, the practice tables with their reports and two hands at once, the Play page |
| `test.js`, `sound.js` | The table test (30 picked hands, 90% to pass); quiet card and chip sounds, off until somebody switches them on |
| `lesson.js`, `drills.js`, `widgets.js` | Lessons, drills and exams, calculators and charts |
| `help.js` | The rules on one page (`#rules`). Every button with `data-help` opens them on top of the page somebody is on. Also draws what the cards count |
| `listen.js`, `short.js` | A lesson read aloud; a course "In short", from the field `keep` of every lesson |
| `lab.js` | The lab: plays thousands of evenings with any way to play and to bet. `create()` is the simulator and also runs in Node |
| `mychart.js`, `paint.js` | Your chart: the 280 squares of the strategy chart that fill in with right answers; an empty chart to fill in from memory |
| `sprint.js`, `duel.js` | 60 seconds against the clock; the same hands for a friend |
| `skill.js` | Luck or skill: splits a result at the table into the odds of the game, mistakes and luck |
| `deck.js` | Your deck: 52 cards to earn for lessons, rounds, the chart, counting and good habits |
| `casino.js`, `best.js`, `card.js` | "Your casino": its rules, set once; "Check a hand"; the strategy card as a picture |
| `cert.js` | Certificates and the diploma as pictures |
| `evening.js`, `dealer.js`, `night.js`, `tonight.js` | One evening at the casino in ten minutes; a shift as the dealer; a chip keeper for a night at home; "Going to a casino tonight?" |
| `other.js` | Course 10: Spanish 21, Free Bet, Switch and Double Exposure worked out with an endless shoe, their tools and their drill |
| `class.js`, `meet.js`, `live.js` | Shared hands, votes and the weekly challenge; evenings together; the table with friends |
| `ask.js`, `voice.js`, `watch.js` | Questions to Claude, the voice, the told hands |
| `plan.js`, `guard.js` | Weekly plan and casino visits; session guard and deck countdown |
| `search.js`, `news.js`, `desk.js` | Search over the whole school; "New in the school" on the home page (new cards on top, under the version they come with); installing the online school as an app |
| `app.js` | Pages, navigation, Home, Courses, Library, You |

`content/edges.js` holds house edges that are worked out beforehand, so that pages with many rules open at once.

## Rules the school plays by

- The lessons use 6 decks, dealer stands on soft 17, double on any two cards and after a split, no surrender, blackjack pays 3 to 2. The practice tables add surrender. Every calculator and chart can be switched to other rules, also to the European one where the dealer takes the second card last.
- Nothing is used before it is explained. The first lesson starts with what every card counts. At the table the buttons say what they do until somebody has passed the lesson about them or played 20 rounds.
- Every figure in a lesson is computed by the engine or named with its source. `tools/validate.js` plays every hand in the texts and stops when a number is wrong. For course 10 `tools/t/other.js` does it.
- A move that costs less than 3% of the bet is shown as "Close", anything worse is a mistake.
- Counting is Hi-Lo: rounded down true count, 1 to 8 units, the 18 best known index plays, 4 for surrender, insurance from +3.
- The diploma needs the exams of courses 1 to 9. Course 10 is an extra.
- The lessons never promise winnings. Limits and help numbers are part of the courses.

## Two habits of the code

- Whatever redraws a page without a click of the person (a field that was left, data from friends, a timer) goes through `UI.settle(f)`. It waits until a press that has begun is over. Without it the press is lost, because the button is gone before the finger is up.
- Whatever draws the next question calls `UI.onto(root)` afterwards. It puts the question under the bar at the top, and moves it up a little further if its answers would be below the edge. `scroll-padding` on `html` already leaves room for the bars, so nothing else needs a `scroll-margin` for them.
- A second click within 0.4 seconds is swallowed in drills, lesson checks and at the table, so that a double click does not answer the next question. Tests wait 430 ms before a click that must count.

## What `store.js` keeps for these parts

- `cells`: for each square of the chart, such as `16-10`: asked, right, right in a row, day of the last answer. Filled by drills, the sprint and the tables, but not by moves made with the coach's help or in the last two rounds of a tournament.
- `table.k, res, odds, cost, bet, sq`: rounds measured, their result, what perfect play brings on average, what the mistakes cost, the bets and their squares, all in bets of the smallest size. `skill`: rounds, bets and cost of mistakes by week, the last 40 weeks.
- `sprint`: best score, how many, when. `test`: best table test, how many, when it was passed. `cards`: the cards of the deck with the time they were earned. `casino`: name and rules of your casino.
- Questions that come back: `lesson:number` for questions of a lesson, `word:<term>` for words of the glossary.
- Only on the device, in `localStorage`: `twenty-one-sound` (table sounds), `twenty-one-news` (the row of new things was put away), `twenty-one-online` (the link of the online school, put in on the Class page of an app), the night at home and the session guard.
- Progress saved by an older version loads without these fields. Two devices are put together square by square (the one with more answers counts), week by week, and card by card.

What friends share is in the documents of the person who wrote it: `posts/<id>` holds hands (`p`), evenings (`m`) and duels (`d`), `votes/<id>` holds votes (`v`), comments (`c`), answers to evenings (`m`) and results of duels (`d`), `weekly/<id>` the challenge. Whatever comes from others is checked field by field and shown as text. All three change through `edit` in `class.js`: an edit is a function that is done again on everything that arrives, until its sign in `e` comes back, so nothing is lost on a slow connection. It has to give the same result every time, so new ids and times are made before it. `friends.js late` tries this.

## Change a lesson

1. Edit `content/<course>.json`. The format is described in `tools/SPEC.md`. Every lesson also has `keep`, its main points for the page "In short".
2. `node tools/validate.js content/<course>.json` checks it and prints the computed facts.
3. `node tools/build.js` writes the lessons into `site/`. The told hands are written and checked by the same step (`node tools/build-watch.js -v` prints every step next to the cards).

## Tests

The browser tests need Playwright with Chromium (`npm install`, then `npx playwright install chromium`).

- `npm test` checks every lesson and runs a few quick tests, in about a minute.
- `npm run check` runs everything, in about ten minutes on four cores. Do this before a push.

Every test also runs alone:

```
node tools/check-chart.js                         # the chart against the engine, 96 sets of rules
node tools/sim.js 4 basic                         # millions of simulated rounds against the computed house edge (also: count, styles)
node tools/t/other.js                             # course 10 against its own calculation
node tools/t/lab.js                               # the lab against the engine and against slow rounds with the table rules (parts: edge, style, round, speed, odds)
node tools/t/skill.js 150                         # luck or skill: over many rounds the luck has to come out at nothing
node tools/t/gen.js 400                           # every drill, 400 questions each, against a second calculation
node tools/t/flow.js site                         # every page and every path through the school (add a part to run it alone)
node tools/t/more.js                              # the lab, your chart, the sprint, the deck, luck or skill, old progress, two devices (parts in the file)
node tools/t/extra.js                             # listening, the dealer, the night at home, search, pictures, "Your casino", the table test, sounds, lost clicks, the rules on one page, the way to the online school (parts in the file)
node tools/t/evening.js                           # whole evenings at the casino, random and perfect ones
node tools/t/table.js                             # whole sessions at all tables
node tools/t/two.js 60 desk                       # two hands at once, the books checked after every click
node tools/t/felt.js site --only=table            # nothing covers anything at the table, on eleven screen sizes (also: --only=dealer, --only=watch)
node tools/t/friends.js site class                # made-up friends: shared hands, votes, the challenge (also: late, live, slow, away, meet, duel)
node tools/t/ask.js site                          # the coach, with a stand-in for Claude
node tools/t/watch.js site                        # the told hands, with and without a voice
node tools/t/plan.js site week                    # weekly plan and casino visits (also: plans, edges, visits, guard, count, awake, light)
node tools/t/sync.js site                         # progress on several devices
node tools/t/words.js site                        # words in lessons that open their meaning, and no full stop alone on the next line
node tools/t/split.js site                        # split hands in every place that shows them
node tools/t/desk.js site                         # installing as an app, with a stand-in for the Claude app
node tools/t/update.js site                       # the updates in the Mac app, with a stand-in for the app
node tools/t/monkey.js 45 1 4                     # presses whatever it finds, for 45 seconds, four students at once
node tools/t/cards.js                             # does a title run over the playing cards on a small card, on six screen sizes?
node tools/t/covered.js                           # words that something else covers, on every page, on three screen sizes
node tools/t/bars.js site 1280x800                # every page with scroll bars that take room: nothing may reach past the edge
node tools/t/boxes.js site phone narrow window     # every page: texts that touch each other, are cut off or stand outside their card (also: desk, air, tablet, small)
node tools/t/boxes.js site phone --press=14        # the same look after every press of a button, on the pages that change while somebody goes on (--seed=2: other cards)
node tools/t/buttons.js site                      # every button, chip and link at rest, under the pointer, pressed, with the keyboard on it, chosen and switched off, in the dark and the light look: can its text be read, also in the moments in between, has it the type it asks for, does it stand still?
node tools/t/rules.js site                        # does the browser know every style rule? It leaves out what it does not know, without a word. PLAYWRIGHT=<folder of playwright 1.48.2> … rules.js site webkit asks the Safari of October 2024
node tools/t/answers.js site                      # question after question: is each new one on the screen with all its answers, on a small phone and in a small window? (--seed=2: other questions)
tools/older.sh xvfb-run -a node tools/t/webkit.js site     # the same as the next line, in the WebKit of December 2024, the time of macOS 15.2 (tools/older.sh 2.44 …: spring 2024, 2.40 …: August 2023, the time of macOS 13)
xvfb-run -a python3 tools/walk.py <folder> 1/3    # the walk of mac/painted.py through every page and everything that opens on a click, in the WebKit of this computer: is each text on the screen? The pictures are in the folder. With tools/older.sh in front it is an older one. Three parts side by side take eight minutes. Needs the Python of the system (python3-gi, python3-pil, python3-numpy)
xvfb-run -a node tools/t/webkit.js site           # the school in WebKit, the engine family of Safari and iPhones (parts: pages, learn, onto, table, watch, ask, night, cert; MONKEY=95,1 … webkit.js site '' 1280x900 monkey presses at random there). On a Mac the same command drives the real Safari
```

On 25 December 2026 all pages and the most important paths were tried in Safari 27 on macOS 26, on a Mac at GitHub (`safari.yml`).

All these tests ask the page. They do not see what only a real Mac draws wrong. `mac/painted.py` looks at the screen of a Mac instead. Ten rules come from what was found there and in older engines:

- No CSS columns around glass cards, because the second column stays empty. `UI.stacks` makes two plain stacks.
- No large blur. It ends in a hard edge. The soft lights of a room are painted instead (`.st-room > i` in `site/school.css`).
- No button grows with its text. A Mac enlarges the finished picture of the button: the text gets soft and jumps. Under the pointer only the white surface grows (`.st-btn.primary::before` in `site/school.css`). A `box-shadow` around it leaves a thin line on a Mac.
- What turns white turns white at once. If the surface fades, dark text is lost on it for a tenth of a second: on every button that gets chosen or switched on again, and in the bar at the top with every new page. Only glass buttons fade, under the pointer.
- No frosted glass, so no `backdrop-filter` anywhere. On a MacBook with macOS 15.2 the glass buttons came out solid white, and their light text was gone. No Mac at GitHub shows it, not even with a web engine of that time, so `buttons.js` looks for the blur itself. WebKit bug 282581, repaired in November 2024, describes a fault like it. The see-through fills stay, and `site/school.css` switches the blur off for everything that `site/showtime.css` brings along. What has the page passing behind it, like the bars, is closed.
- A rolling row hides its bar in one way only. With `scrollbar-width:none` and `::-webkit-scrollbar` together an engine from the time of macOS 15.2 leaves a small grey stub in the corner.
- A line under a text gets its kind and its color in steps of their own: `text-decoration-line`, `text-decoration-style`, `text-decoration-color`. Safari did not know `text-decoration:underline dotted` for long and left out the whole rule, so nobody saw which words open their meaning. `rules.js` finds every rule that an engine does not know.
- The school draws its sliders itself (`.st input[type="range"]` in `site/school.css`). A Mac of 2024 has a nearly black line there, also on a dark page. The light part of the line needs to know how far the knob is, so a script that moves a slider calls `UI.along`.
- No color that gets mixed has a channel of exactly 255 or 0, besides white and black. A WebKit of spring 2024 never comes to an end when it mixes the gold `#ffd60a`, and the page freezes. `--gold` and `--live` are one step away from that in `site/school.css`.
- A `::backdrop` gets its color written out, not as a variable. Before macOS 14.4 it knows no variables: the page behind an open window stays bright there. `rules.js` finds this one and the one before.

The Macs at GitHub are set to "Reduce motion", so `mac/test.py` never sees the normal movement of the school. `mac/painted.py` takes the rules for it out of its copy and walks with the normal movement. Two of the rules, about growing and about turning white, were found in films of single buttons made the same way.

A new page goes into `tools/pages.js`. The tests that open every page take the list from there. Something new that opens on a click goes into the second list there, for the walk on a Mac.

`tools/all.sh 3 <folder> "name|command" ...` runs several side by side.

## Online version

The school is also a claude.ai artifact, always at the same address. It is private: the owner invites people. Its address is not in this source, because the source is public. To update it, publish every changed file of `site/` under its own path, with one exception: `js/online.js` is empty here and holds the address there, so never put this one online over that one.

A push to `main` updates everybody's Mac app within minutes, but not the online school. Both show the same `site/`, so a fix is done when both have it.

The page declares these capabilities. They are already set and stay set when files change:

- `db`: for each of `class`, `posts`, `votes`, `weekly`, `tables` and `live` the two rules `{"path":"X","read":"view","write":"owner"}` and `{"path":"X/{self}","write":"interact"}`. Everybody in the class reads, each person writes only their own document. Progress is at `data/users/<id>/progress` and the notebook at `data/users/<id>/notebook`, which only that student can read.
- `user` with the scope `profile`: names and pictures in the class.
- `sample`: questions to Claude. Each person allows it once, and it counts toward their own Claude usage.
- `tts`: the voice of lessons and told hands. It exists only in Chrome and in the Claude app on a computer; everywhere else the device's own voice or the captions do it.
- `downloads`: saving the strategy card, certificates and the diploma as pictures.
- `desktop`: installing the page as an app from the Claude app on a computer.

Without them the school still works and keeps progress in the browser. To save online and to play with the others, a friend has to be invited as an editor. The device that opens a live table deals the cards, and somebody else can take over when it goes silent.

On 24 December 2026 sharing a hand, saving and the class were tested in the claude.ai viewer as owner, invited friend and view-only visitor (the `artifact-emulator` skill of Claude; it does not know `desktop` and has no voice).

Not tried at all: an iPhone, a real screen reader, real answers from Claude and the real voice, how the table sounds really sound, several real accounts at one live table, in a duel or planning an evening, and installing the page as an app in the real Claude app.

## Where the outside facts come from

Everything about odds is computed. These facts are not, and they can change:

- Counting is legal in the US and the UK, casinos may still send counters away, the Uston case, Thorp, Dubner, the 18 index plays: Wikipedia, "Card counting". The year of the Uston decision (1982) and the origin of the four surrender plays are from memory.
- The people who beat the game: Wikipedia, "Four Horsemen of the Apocalypse (blackjack)", "Al Francesco", "MIT Blackjack Team" and "Don Johnson (gambler)"; the exhibit on Edward Thorp of the UC Irvine Libraries; EverybodyWiki, "Harvey Dubner"; boingboing.net and dmarron.com on "The Man Who Broke Atlantic City".
- Devices at the table are a crime in Nevada: NRS 465.075. Casino rules in Bavaria: BaySpielBO § 5 and § 9 (gesetze-bayern.de).
- 6 to 5 tables on the Las Vegas Strip, 69% in 2022: Vegas Advantage, through easy.vegas. Rounds per hour: Kilby, through Wizard of Odds and thegww.com.
- Two hands at once: casinos ask for a higher minimum on the second box, lasvegasadvisor.com (question of the day, 31 March 2021). Cost and swings are the school's own simulation, 3.6 million rounds.
- Rules of Spanish 21, Free Bet, Switch and Double Exposure: their pages at wizardofodds.com. The numbers in the lessons are the school's own.
- Casinos in Europe: rule book of Holland Casino, July 2026 (https://a.storyblok.com/f/339257/x/b87128e9f6/gamerules.pdf); Berlin law on casinos, also about tips (https://berlin.de/sen/inneres/buerger-und-staat/weitere-themen/gluecksspielaufsicht/spielbankengesetz_berlin.pdf); Baden-Baden: age, clothes and prices (https://baden-baden.com/en/sightseeing/casino-baden-baden and a page of schwarzwaldportal.com); Berlin: age and clothes (https://www.visitberlin.de/en/node/15586).
- German blackjack rules: dewiki.de. Tournament advice and the best seats: lasvegasadvisor.com.
- Help: US 1-800-697-3738 (ncpgambling.org), UK 0808 8020 133 (gamcare.org.uk), Germany 0800 1 37 27 00, Mon to Thu 10 to 22, Fri to Sun 10 to 18 (evz.de); the German block list OASIS (ghacks.net).
