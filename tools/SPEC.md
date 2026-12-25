# Twenty-One School content format

One course is one JSON file: `content/<course-id>.json`. The site draws it, so a course holds no HTML, CSS or JavaScript.
After every change run the validator and fix everything it reports as ERROR:

    node tools/validate.js content/<course>.json

It also prints FACTS: what a hand is worth, what every choice wins or loses on average, who wins a round. When the text says something different from a FACT, the text is wrong.
Then `node tools/build.js` writes the lessons into `site/`.

## Audience and game

A group of friends. One of them may never have played. The game is casino blackjack with the school's rules: 6 decks, the dealer stands on soft 17 and checks for blackjack, blackjack pays 3 to 2, double on any two cards and after a split, split up to 4 hands, split aces get one card each. The practice tables also offer surrender. When a lesson uses other rules, it says so.
Money is written as `$10`. Computed results are for each $100 bet, such as "costs $5.40 for each $100".

Cards are a rank and a suit: `2` to `9`, `T`, `J`, `Q`, `K`, `A` and `s`, `h`, `d`, `c`. The ten of hearts is `Th`.

## Course

```json
{
  "id": "kebab-id",                "title": "Sentence case title",
  "level": "Beginner|Intermediate|Advanced",
  "tagline": "One line, up to 60 characters",
  "about": "One or two sentences: what the student can do after this course.",
  "lessons": [ Lesson, ... ],
  "spots": [ Spot, ... ]
}
```

The course and its lessons, in order, also stand in `content/_syllabus.json`.

## Lesson

```json
{
  "id": "short-prefix-name",       "title": "Up to 44 characters",
  "summary": "One line, up to 70 characters",
  "minutes": 5,
  "goals": ["2 or 3 short lines: what the student can do after the lesson"],
  "keep": ["2 or 3 lines to remember, up to 120 characters each, for the page \"In short\""],
  "blocks": [ Block, ... ],
  "check": [ Quiz, Quiz, Quiz ]
}
```

6 to 13 blocks and 3 to 5 check questions; 70% passes. A lesson teaches one idea: a short lead that says why it matters, the idea, a worked example with real cards or numbers, something to try, then a tip or a common mistake. Every lesson has at least one widget, quiz or spot among its blocks.

## Text

Plain strings. Only `**bold**` works. Hands and dealer cards are written in words: "16 against a 10", "soft 18", "a pair of eights".
The validator knows the longest text of every field.

## Blocks

The field `t` is the type.

- `{"t":"lead","text":"..."}` the first block of every lesson
- `{"t":"p","text":"..."}` a paragraph, `{"t":"h","text":"..."}` a small heading
- `{"t":"list","items":["..."]}` 2 to 6 points
- `{"t":"steps","items":[{"title":"...","text":"..."}]}` 2 to 6 steps, only when the order is real
- `{"t":"callout","tone":"tip|warn|rule|example","title":"...","text":"..."}` warn is shown as "Common mistake", rule as "Remember"
- `{"t":"cards","cards":["Ah","Kd"],"label":"...","name":"...","total":true,"caption":"..."}` 1 to 8 cards, with their total if you like
- `{"t":"values"}` what every card counts, in three groups with their cards. The same picture as in the Library and in the rules on one page (`site/js/help.js`)
- `{"t":"hand","hero":["Ts","6h"],"up":"9d","caption":"..."}` your hand against the dealer's open card, on the felt. With `dealer` (a list) in place of `up` all cards of the dealer are open
- `{"t":"round","dealer":["9c","7h","4d"],"hero":["Ts","9h"],"result":"push","pays":"0","caption":"..."}` a finished round. `result` is win, lose, push, bust, blackjack or surrender, and the validator checks it. After a split use `hands`: a list of `{"name":"Hand 1","cards":[...],"result":"...","pays":"..."}`. `h17` when the dealer hits soft 17
- `{"t":"formula","name":"...","expr":"...","lines":["..."]}` a formula with a worked example
- `{"t":"table","head":["..."],"rows":[["..."]],"caption":"..."}` 2 to 4 columns, up to 10 rows
- `{"t":"terms","items":[{"term":"Hole card","def":"..."}]}` new words, defined the first time a course uses them. They join the glossary in `content/_glossary.json`
- `{"t":"quiz","q":"...","cards":["Ts","6h"],"up":"9d","options":["A","B"],"answer":0,"why":"..."}` 2 to 4 options, `answer` is the index of the right one. `cards`, `up`, `dealer`, `totals` and `rules` (as in a spot, for the check of the answer; the question has to say it in words) are optional
- `{"t":"spot", ...}` a graded decision, see below
- `{"t":"widget","id":"...", ...}` something to try, see the list

A question in `check` has the same fields as a quiz block, without `t`.

## Spot: a decision with grades

```json
{
  "id": "unique-id", "title": "Sixteen against a ten", "about": "hard", "difficulty": 2,
  "hero": ["Ts","6h"], "up": "Kd", "tc": 3, "bet": 10, "rules": {"ls": true},
  "line": "One line above the story, when there are no cards",
  "story": "What happened so far, in one or two sentences.",
  "options": [ {"label":"Hit","act":"hit","grade":"best","why":"..."}, {"label":"Stand","act":"stand","grade":"ok","why":"..."} ],
  "lesson": "id of the lesson it practices"
}
```

- `about`: hard, soft, pair, surrender, insurance, count, bet or table
- `act`: hit, stand, double, split, surrender, insure or no. With cards on the table every option needs one
- `tc` is the true count, `rules` only what differs from the school's rules (`s17`, `das`, `ls`, `decks`, `peek`, `bj` for the payout and others, see `DEFAULT` in `engine/bj.js`)
- 2 to 4 options, exactly one `best`. The engine decides which one it is. A choice that costs less than 3% of the bet is `ok`, everything else is a `mistake`
- Every `why` teaches: it names the reason, in one or two sentences

## Widgets

| id | fields | what the student does |
| --- | --- | --- |
| hand-total | cards | adds cards and sees the total |
| total-check | | five quick "what is it worth" questions |
| round-flow | | steps through one round |
| moves | | sees which moves a hand allows |
| dealer-play | up (1 to 10), h17 | plays the dealer's hand by the rules |
| payouts | bet | slides the bet and sees every payout |
| signals | | sees the hand signal for each move |
| strategy-chart | part (hard, soft, pair, all), rules, fixed | taps squares of the chart |
| dealer-bust | | sees how often each open card busts |
| bust-chance | total (11 to 20) | sees which ranks bust a total |
| ev | hand, hands, up | sees what each choice is worth. Hands: 16 15 12 13 11 10 9 A7 A6 A2 88 99 AA TT 22 |
| house-edge | rules | sets the rules of a table and sees the house edge |
| rule-cost | | sees what each bad rule costs |
| side-bets | | compares side bets with the main game |
| insurance | tens (percent) | slides the share of tens |
| swings | rounds, bet | sees twenty evenings of the same player |
| doubling-up | | sees why doubling after a loss fails |
| budget | money, hours, bet | plans the money for a visit |
| hi-lo, count-along, cancel, deck-eye | cards, group, pace, decks | learns to count |
| true-count | rc, decks | turns a running count into a true count |
| edge-by-count | | sees the advantage at each true count |
| counter-plan | unit, spread, money | sees the result, swings and risk of a counting plan |
| count-line | play, plays, tc | sees where a play changes. The plays are in `B.INDEX` |
| count-plays | | the list of all plays that change with the count |
| last-hand | | the last bet of a tournament |

Do not use the same widget with the same fields twice in one course.

## Told hands

`content/_watch.js` holds the twelve told hands. The short form is explained at its top. `node tools/build.js` also runs `tools/build-watch.js`, which plays every round, checks the counts and the right answers and writes `site/content/watch.js`.

## Writing rules

- Write to the student as "you". Plain, friendly, short sentences, like a good player explaining to a friend.
- No long dashes, no "not X, but Y", no filler questions, no hype, no jokes about losing money.
- Say "bust", never "break". The dealer's hidden card is the "hole card". Dealers and players are never "he" or "she".
- Beginner courses explain every new word. Later courses may use words taught earlier.
- Say when advice is a simplification or depends on the rules of the table. Use numbers that the engine or a simulation gives, never invented ones.
- Never encourage playing with money that somebody cannot afford to lose.
