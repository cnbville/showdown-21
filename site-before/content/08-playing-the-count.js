// Course 8: Playing the count
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "playing-the-count",
 "title": "Playing the count",
 "level": "Advanced",
 "tagline": "Turn the number into decisions.",
 "about": "Size your bets by the true count, know the plays that change with it, choose the right shoe and understand how rough the ride is.",
 "lessons": [
  {
   "id": "edge-bets",
   "title": "Bet with the count",
   "summary": "Small when it is bad, big when it is good",
   "minutes": 5,
   "goals": [
    "Know the bet for every true count",
    "See where a counter's money comes from",
    "Raise and lower your bet without jumps"
   ],
   "keep": [
    "Bet 1 unit up to +1, then 2 at +2, 4 at +3, 6 at +4, and 8 from +5.",
    "Raise because of the count, never because you won or lost."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Knowing the count wins nothing yet. The money comes from betting little when the house is ahead and more when you are."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Unit",
       "def": "Your smallest bet. All other bets are counted in units, so the plan works with any amount."
      },
      {
       "term": "Spread",
       "def": "The distance between your smallest and your biggest bet, such as 1 to 8."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "True count",
      "Bet in units",
      "With a $10 unit"
     ],
     "rows": [
      [
       "+1 or lower",
       "1",
       "$10"
      ],
      [
       "+2",
       "2",
       "$20"
      ],
      [
       "+3",
       "4",
       "$40"
      ],
      [
       "+4",
       "6",
       "$60"
      ],
      [
       "+5 and higher",
       "8",
       "$80"
      ]
     ],
     "caption": "The ramp of this school. The coach at the counting table grades your bets by it."
    },
    {
     "t": "p",
     "text": "At +1 you are ahead by half a percent, and with each point it gets better. Your bet follows your edge. That is all there is to it."
    },
    {
     "t": "h",
     "text": "Where the money comes from"
    },
    {
     "t": "table",
     "head": [
      "True count",
      "Rounds of 100",
      "Average result"
     ],
     "rows": [
      [
       "0 or lower, bet $10",
       "72",
       "−$6.10"
      ],
      [
       "+1, bet $10",
       "11",
       "+$0.60"
      ],
      [
       "+2 and +3, bet $20 and $40",
       "11",
       "+$3.90"
      ],
      [
       "+4 and higher, bet $60 and $80",
       "5",
       "+$11.90"
      ]
     ],
     "caption": "Computed from 14 million simulated rounds. Together about +$10 for 100 rounds."
    },
    {
     "t": "p",
     "text": "Five rounds in a hundred bring more than all the others together. In the 72 bad rounds you pay for your seat. If you bet the same amount all the time, you would lose $0.25 of every $100, even with a perfect count."
    },
    {
     "t": "widget",
     "id": "counter-plan",
     "unit": 10,
     "money": 10000
    },
    {
     "t": "spot",
     "id": "edge-try-plus-three",
     "title": "The shoe turns good",
     "about": "bet",
     "difficulty": 1,
     "line": "Unit $10, true count +3, you won the last round",
     "story": "You have bet $10 for half an hour. Now the true count is +3. What do you put in the circle?",
     "options": [
      {
       "label": "$20",
       "grade": "ok",
       "why": "You are careful and give away part of your edge. Better than nothing, but this is the moment you have waited for."
      },
      {
       "label": "$40",
       "grade": "best",
       "why": "4 units at +3. Your edge is about 1.6% now, and that is worth more money."
      },
      {
       "label": "$10, as before",
       "grade": "mistake",
       "why": "Then all the counting was for nothing. Without bigger bets you stay behind the house."
      },
      {
       "label": "$100, it is my turn now",
       "grade": "mistake",
       "why": "A 1.6% edge is small. If you overbet it, ordinary bad luck wipes you out."
      }
     ],
     "lesson": "edge-bets"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "The count decides, and nothing else",
     "text": "Raise because of the count, never because you won or lost. The hardest part is going back to $10 right after a big win, when the count has dropped."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Without big jumps",
     "text": "From $10 straight to $80 looks strange and attracts attention. The count climbs step by step most of the time, and so can your bet."
    }
   ],
   "check": [
    {
     "q": "Unit $15, true count +4. What do you bet?",
     "options": [
      "$60",
      "$90",
      "$120"
     ],
     "answer": 1,
     "why": "6 units at +4: 6 × 15 = 90."
    },
    {
     "q": "The true count is −2. What do you bet?",
     "options": [
      "Nothing, you leave",
      "One unit",
      "Half a unit"
     ],
     "answer": 1,
     "why": "The minimum. You wait for better times. Taking a break is fine too."
    },
    {
     "q": "Which rounds bring a counter the most money?",
     "options": [
      "The few at +4 and higher",
      "The many around 0",
      "Those right after the shuffle"
     ],
     "answer": 0,
     "why": "Only about 5 in 100 rounds, but with an edge of 2% and more and the biggest bets."
    },
    {
     "q": "You count perfectly and always bet $25. What is the result in the long run?",
     "options": [
      "A clear win",
      "Exactly even",
      "A small loss"
     ],
     "answer": 2,
     "why": "About 0.25% of your bets. Without a spread the bad rounds eat up the good ones."
    }
   ]
  },
  {
   "id": "edge-insurance",
   "title": "Insurance with a count",
   "summary": "The one time you say yes",
   "minutes": 5,
   "goals": [
    "Know from which count insurance is worth it",
    "Explain why it is about tens only",
    "Handle even money by the count"
   ],
   "keep": [
    "Take insurance from a true count of +3, whatever you hold. Below that you refuse.",
    "Even money is the same bet, so it has the same rule."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "In course 5 you learned to refuse insurance every time. Now comes the exception. If enough tens are left in the shoe, the bet turns good."
    },
    {
     "t": "formula",
     "name": "When does it pay?",
     "expr": "pays 2 to 1, so it needs 1 win in 3",
     "lines": [
      "Fresh shoe: 30.9% tens, you lose",
      "True count +3: about 33.5% tens, just enough",
      "True count +5: about 35% tens, a good bet"
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Insurance from +3",
     "text": "At a true count of +3 or higher you take it, below that you refuse. It does not matter which cards you hold."
    },
    {
     "t": "table",
     "head": [
      "True count",
      "Tens left",
      "Result for each $100 of insurance"
     ],
     "rows": [
      [
       "0",
       "31%",
       "−$7"
      ],
      [
       "+1",
       "32%",
       "−$4"
      ],
      [
       "+2",
       "33%",
       "−$2"
      ],
      [
       "+3",
       "33.5%",
       "about even"
      ],
      [
       "+4",
       "34%",
       "+$3"
      ],
      [
       "+6",
       "36%",
       "+$7"
      ]
     ],
     "caption": "Computed from the average mix of cards at each count."
    },
    {
     "t": "widget",
     "id": "insurance",
     "tens": 34
    },
    {
     "t": "h",
     "text": "Why this play matters most"
    },
    {
     "t": "p",
     "text": "A dealer's ace comes once in 13 rounds. And at +3 or higher you have 4 to 8 units in the circle. So the insurance is big as well. Of everything a counter plays differently from the chart, this brings the most: more than a quarter of the gain, computed with the school's ramp."
    },
    {
     "t": "p",
     "text": "Count the dealer's ace and all cards of the round before you answer. They are open, so they belong in your running count. Then divide and decide."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Even money by the count",
     "text": "You hold a blackjack, the dealer shows an ace. Below +3 you refuse and hope for the full $15. From +3 on you say \"Even money, please\". It is the same bet, so it has the same rule."
    },
    {
     "t": "spot",
     "id": "edge-try-insure-low",
     "title": "A good hand and a +1",
     "about": "insurance",
     "difficulty": 1,
     "hero": [
      "Kd",
      "Qh"
     ],
     "up": "As",
     "tc": 1,
     "bet": "$10",
     "story": "You hold 20. The dealer asks for insurance, and the true count is +1.",
     "options": [
      {
       "label": "No insurance",
       "act": "no",
       "grade": "best",
       "why": "Below +3 the bet still loses. Your 20 does not change that."
      },
      {
       "label": "Take insurance",
       "act": "insure",
       "grade": "mistake",
       "why": "+1 is good for your main bet, but there are not enough tens yet. The limit is +3."
      }
     ],
     "lesson": "edge-insurance"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "People will talk",
     "text": "Someone who always refuses and then suddenly insures a 14 gets noticed. Just say: \"I have a feeling.\" It is the best answer at every table."
    }
   ],
   "check": [
    {
     "q": "From which true count do you take insurance?",
     "options": [
      "+1",
      "+3",
      "+5"
     ],
     "answer": 1,
     "why": "Then about one third of the cards left are tens, and the bet begins to pay."
    },
    {
     "q": "True count +4. You hold a 15, the dealer shows an ace. Insurance?",
     "options": [
      "Yes",
      "No, the hand is too weak",
      "Only for half of it"
     ],
     "answer": 0,
     "why": "Your hand does not matter. The question is only how many tens are left."
    },
    {
     "q": "You have a blackjack against an ace, true count 0. Even money?",
     "options": [
      "Yes, safe is safe",
      "No",
      "Yes, because of the ace"
     ],
     "answer": 1,
     "why": "Below +3 you win more on average if you refuse: about $104 for $100, not $100."
    },
    {
     "q": "Which cards do you count before you answer?",
     "options": [
      "Only your own",
      "Only the dealer's ace",
      "Every open card of the round"
     ],
     "answer": 2,
     "why": "They are all out of the shoe. Every open ten makes the insurance a little worse."
    }
   ]
  },
  {
   "id": "edge-sixteen",
   "title": "16 against a 10",
   "summary": "The most famous close call",
   "minutes": 6,
   "goals": [
    "Play 16 against a 10 by the count",
    "Know the rule for three cards without a count",
    "Put 15 against a 10 and 16 against a 9 next to it"
   ],
   "keep": [
    "16 against a 10: stand at a true count of 0 or higher, hit below. If you may surrender, that is still best.",
    "Without a count: 16 made of three or more cards stands if there is a 4 or a 5 among them."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The chart says hit, and it is right by less than one dollar in a hundred. Such a close call tips over with a tiny change in the shoe. That is why you learn it first."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Stand at 0 or higher",
     "text": "True count 0 or more: stand. Below 0: hit. If you may surrender with your first two cards, that is still the best choice."
    },
    {
     "t": "table",
     "head": [
      "True count",
      "Hit",
      "Stand"
     ],
     "rows": [
      [
       "−3",
       "−$51",
       "−$53"
      ],
      [
       "−1",
       "−$53",
       "−$54"
      ],
      [
       "0",
       "−$54",
       "−$54"
      ],
      [
       "+2",
       "−$56",
       "−$55"
      ],
      [
       "+5",
       "−$60",
       "−$56"
      ]
     ],
     "caption": "Average result for each $100 bet, 10 and 6 against a 10."
    },
    {
     "t": "p",
     "text": "Look at the first column. The more tens are left, the more often a card busts you. Standing gets worse as well, but more slowly, because the dealer now busts a little more often too."
    },
    {
     "t": "widget",
     "id": "count-line",
     "play": "16v10",
     "plays": [
      "16v10",
      "15v10",
      "16v9"
     ],
     "tc": 0
    },
    {
     "t": "h",
     "text": "Without a count: look at your cards"
    },
    {
     "t": "p",
     "text": "Did you reach 16 with three or more cards, and is there a 4 or a 5 among them? Then stand. These small cards are the ones that would have helped you, and now they are gone. A 5, a 4 and a 7 against a 10: standing loses $54.00, hitting $54.60."
    },
    {
     "t": "hand",
     "hero": [
      "5s",
      "4h",
      "7d"
     ],
     "up": "Kc",
     "caption": "16 in three cards, with a 4 and a 5. Here even a player who does not count stands."
    },
    {
     "t": "h",
     "text": "The neighbors"
    },
    {
     "t": "list",
     "items": [
      "15 against a 10: stand from +4. Below that hit, or surrender.",
      "16 against a 9: stand from +5. That comes up very rarely.",
      "14 against a 10: always hit, or surrender from +3."
     ]
    },
    {
     "t": "spot",
     "id": "edge-try-sixteen",
     "title": "The shoe is slightly good",
     "about": "count",
     "difficulty": 1,
     "hero": [
      "9d",
      "4c",
      "3s"
     ],
     "up": "Jh",
     "tc": 1,
     "bet": "$10",
     "story": "You have drawn a 3 and hold 16. The true count is +1.",
     "options": [
      {
       "label": "Stand",
       "act": "stand",
       "grade": "best",
       "why": "At 0 or higher you stand. And with three cards there is no surrender anymore."
      },
      {
       "label": "Hit",
       "act": "hit",
       "grade": "ok",
       "why": "Very close. At +1 it costs you less than $1 of $100. At +5 it would be more than $3."
      }
     ],
     "lesson": "edge-sixteen"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Why bother?",
     "text": "This hand is the changed play you will use most, 9 times in 1,000 rounds. Each time it brings only a little. With bigger bets out it still adds up to about an eighth of all gains from changed plays."
    },
    {
     "t": "quiz",
     "q": "16 in two cards against a 10, true count +3, surrender allowed. What now?",
     "options": [
      "Stand",
      "Surrender",
      "Hit"
     ],
     "answer": 1,
     "why": "Standing would lose about $55 of $100. Giving up half costs $50."
    }
   ],
   "check": [
    {
     "q": "16 against a 10, true count −1. What do you do?",
     "options": [
      "Hit",
      "Stand",
      "Double"
     ],
     "answer": 0,
     "why": "Below 0 the shoe has more small cards, and they help your 16."
    },
    {
     "q": "Why do you stand at a high count?",
     "options": [
      "The dealer will bust for sure",
      "You cannot lose any more",
      "A card busts you more often"
     ],
     "answer": 2,
     "why": "Many tens are left. They bust your 16, and they bust the dealer a bit more often too."
    },
    {
     "q": "You hold 5, 5 and 6 against a queen. You do not count. What is best?",
     "options": [
      "Hit, as with every 16",
      "Stand, two small cards are gone",
      "Double"
     ],
     "answer": 1,
     "why": "With a 4 or a 5 in a 16 of three cards you stand. The cards you need are missing."
    },
    {
     "q": "From which count do you stand with 15 against a 10?",
     "options": [
      "0",
      "+2",
      "+4"
     ],
     "answer": 2,
     "why": "One point lower than 16, so one more card still helps you. That needs a much better shoe to tip over."
    }
   ]
  },
  {
   "id": "edge-index-plays",
   "title": "The eighteen plays that matter",
   "summary": "Small changes, learned in groups",
   "minutes": 6,
   "goals": [
    "Read an index number",
    "Learn the plays in four groups",
    "Know which ones to learn first"
   ],
   "keep": [
    "An index is the true count from which a play changes. 12 against a 3 stands from +2.",
    "Bets first, plays second. Learn insurance and 16 against a 10 before the others."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "For every close call there is a number: from this true count on, the other play is better. These numbers are called index plays. Eighteen of them bring nearly all of the gain."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Index",
       "def": "The true count at which the better play changes. At this number or higher you do one thing, below it the other."
      }
     ]
    },
    {
     "t": "p",
     "text": "Don Schlesinger picked out the most useful ones and named them the Illustrious 18. You already know the two best: insurance from +3, and standing on 16 against a 10 from 0."
    },
    {
     "t": "h",
     "text": "Many tens left: stand or double"
    },
    {
     "t": "table",
     "head": [
      "Stand",
      "From"
     ],
     "rows": [
      [
       "12 against a 3",
       "+2"
      ],
      [
       "12 against a 2",
       "+3"
      ],
      [
       "15 against a 10",
       "+4"
      ],
      [
       "16 against a 9",
       "+5"
      ]
     ]
    },
    {
     "t": "table",
     "head": [
      "Double",
      "From"
     ],
     "rows": [
      [
       "11 against an ace",
       "+1"
      ],
      [
       "9 against a 2",
       "+1"
      ],
      [
       "9 against a 7",
       "+3"
      ],
      [
       "10 against a 10 or an ace",
       "+4"
      ]
     ],
     "caption": "Below these numbers you hit, as on the chart."
    },
    {
     "t": "h",
     "text": "Few tens left: hit"
    },
    {
     "t": "p",
     "text": "At a low count the dealer busts less often, and a card is less dangerous for you. So you hit some hands that normally stand: 12 against a 4 below 0, 13 against a 2 and 12 against a 6 below −1, 13 against a 3 and 12 against a 5 below −2."
    },
    {
     "t": "widget",
     "id": "count-line",
     "play": "12v3",
     "plays": [
      "12v3",
      "12v2",
      "11vA",
      "9v2",
      "10v10",
      "12v4",
      "13v2"
     ],
     "tc": 2
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Splitting tens",
     "text": "From +4 against a 6 and from +5 against a 5 it is better to split two tens. It brings money, and it is the loudest signal a counter can send. Most professionals leave it out."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Bets first, plays second",
     "text": "With the school's ramp about three quarters of the win come from the bets, and one quarter from changed plays. Insurance and 16 against a 10 bring 40% of that quarter. Learn two plays a week, and keep the bets right."
    },
    {
     "t": "widget",
     "id": "count-plays"
    },
    {
     "t": "spot",
     "id": "edge-try-twelve",
     "title": "12 against a 3",
     "about": "count",
     "difficulty": 2,
     "hero": [
      "Jd",
      "2s"
     ],
     "up": "3c",
     "tc": 5,
     "bet": "$80",
     "story": "The chart hits this hand. The true count is +5.",
     "options": [
      {
       "label": "Hit",
       "act": "hit",
       "grade": "mistake",
       "why": "Right in a normal shoe. At +5 it costs you more than $5 of every $100."
      },
      {
       "label": "Double",
       "act": "double",
       "grade": "mistake",
       "why": "A second bet on a losing hand makes it twice as bad."
      },
      {
       "label": "Stand",
       "act": "stand",
       "grade": "best",
       "why": "From +2 you stand. A card busts you more often now, and the dealer busts more often too."
      }
     ],
     "lesson": "edge-index-plays"
    }
   ],
   "check": [
    {
     "q": "The index for 12 against a 2 is +3. The true count is +2. What do you do?",
     "options": [
      "Stand",
      "Hit",
      "Double"
     ],
     "answer": 1,
     "why": "You have not reached the number yet, so the chart is right: hit."
    },
    {
     "q": "10 against a 10, true count +5. What do you do?",
     "options": [
      "Double",
      "Hit",
      "Stand"
     ],
     "answer": 0,
     "why": "From +4 you double. Many tens are left, and one of them would give you 20."
    },
    {
     "q": "12 against a 6, true count −3. What do you do?",
     "options": [
      "Stand, a 6 is weak",
      "Double",
      "Hit"
     ],
     "answer": 2,
     "why": "Below −1 the shoe is full of small cards. The dealer busts less often, and your card is safer."
    },
    {
     "q": "What brings a counter more money?",
     "options": [
      "Knowing all index plays",
      "The right bet at the right time",
      "Splitting tens"
     ],
     "answer": 1,
     "why": "About three quarters of the win come from the bets. The plays are a nice extra."
    }
   ]
  },
  {
   "id": "edge-surrender",
   "title": "Surrender with a count",
   "summary": "The four extra ways out",
   "minutes": 6,
   "goals": [
    "Know the four surrender plays by the count",
    "Understand why they matter with big bets",
    "Go back to hitting when the count is low"
   ],
   "keep": [
    "Surrender 15 against a 10 from 0, against an ace from +1, against a 9 from +2, and 14 against a 10 from +3.",
    "Below these numbers you hit. A good count does not turn a bad hand into a good one."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "When many tens are left, a stiff hand against a strong dealer gets worse. Then giving up half becomes the best choice more often, and it comes at a time when your bet is big."
    },
    {
     "t": "table",
     "head": [
      "Your hand",
      "Surrender from",
      "Otherwise"
     ],
     "rows": [
      [
       "15 against a 10",
       "0",
       "Hit"
      ],
      [
       "15 against an ace",
       "+1",
       "Hit"
      ],
      [
       "15 against a 9",
       "+2",
       "Hit"
      ],
      [
       "14 against a 10",
       "+3",
       "Hit"
      ]
     ],
     "caption": "6 decks, dealer stands on soft 17. Known as the Fab 4, published by Don Schlesinger."
    },
    {
     "t": "p",
     "text": "16 against a 9, a 10 or an ace is surrendered at every count, as you know from the chart. The four hands here only join in when the shoe is good."
    },
    {
     "t": "widget",
     "id": "count-line",
     "play": "15v10s",
     "plays": [
      "15v10s",
      "15vA",
      "15v9",
      "14v10"
     ],
     "tc": 1
    },
    {
     "t": "formula",
     "name": "14 against a 10 at +5, $80 bet",
     "expr": "give up $40, or play on",
     "lines": [
      "Surrender: −$40",
      "Hit: −$41.70 on average",
      "Stand: −$45.10 on average"
     ]
    },
    {
     "t": "p",
     "text": "The difference is small each time. But these hands come up often: 14 and 15 against a 10 are 4 in 100 rounds. And at a high count you have up to 8 units in the circle."
    },
    {
     "t": "h",
     "text": "Below zero"
    },
    {
     "t": "p",
     "text": "The rule works in the other direction too. With 15 against a 10 the chart says surrender. If the true count is below 0, you hit instead. More small cards are left, and they are what your 15 needs."
    },
    {
     "t": "spot",
     "id": "edge-try-fourteen",
     "title": "14, big bet",
     "about": "count",
     "difficulty": 2,
     "rules": {
      "ls": true
     },
     "hero": [
      "Td",
      "4s"
     ],
     "up": "Kh",
     "tc": 5,
     "bet": "$80",
     "story": "The shoe is excellent, your biggest bet is out, and you get a 14 against a king. Surrender is allowed.",
     "options": [
      {
       "label": "Hit",
       "act": "hit",
       "grade": "ok",
       "why": "It costs $52 of $100 where surrender costs $50. Close, but the right choice is the other one."
      },
      {
       "label": "Surrender",
       "act": "surrender",
       "grade": "best",
       "why": "From +3 you give up 14 against a 10. You keep $40 for the next round, and the shoe is still good."
      },
      {
       "label": "Stand",
       "act": "stand",
       "grade": "mistake",
       "why": "At +5 standing loses $56 of $100. The dealer does not bust often enough with a 10."
      }
     ],
     "lesson": "edge-surrender"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "It feels wrong",
     "text": "You wait an hour for a good shoe, bet $80 and give up at once. That is part of the job. A good count gives you more good hands, and it does not turn a bad hand into a good one."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "If the dealer hits soft 17",
     "text": "Then 15 against an ace is surrendered from −1 already. The other three numbers stay the same."
    },
    {
     "t": "quiz",
     "q": "15 against a 9, true count +1, surrender allowed. What do you do?",
     "options": [
      "Surrender",
      "Stand",
      "Hit"
     ],
     "answer": 2,
     "why": "The index is +2. At +1 you still hit."
    }
   ],
   "check": [
    {
     "q": "15 against a 10, true count −2. What do you do?",
     "options": [
      "Surrender, as on the chart",
      "Hit",
      "Stand"
     ],
     "answer": 1,
     "why": "Below 0 hitting is a little better, because more small cards are left."
    },
    {
     "q": "Which hand do you surrender from +3?",
     "options": [
      "14 against a 10",
      "13 against a 10",
      "12 against a 10"
     ],
     "answer": 0,
     "why": "14 joins the list from +3. 13 and 12 always hit against a 10."
    },
    {
     "q": "Why are these four plays worth learning?",
     "options": [
      "They win the hand",
      "The dealer expects them",
      "They come up when your bet is big"
     ],
     "answer": 2,
     "why": "At a high count you have several units out. A small gain then counts several times."
    },
    {
     "q": "16 in two cards against a 9, true count 0, surrender allowed?",
     "options": [
      "Hit",
      "Surrender",
      "Stand"
     ],
     "answer": 1,
     "why": "That is on the chart anyway. The count changes nothing here."
    }
   ]
  },
  {
   "id": "edge-penetration",
   "title": "The shoe you play matters",
   "summary": "How deep the dealer goes",
   "minutes": 6,
   "goals": [
    "Read the cut card",
    "Know what half a deck more is worth",
    "Compare tables as a counter"
   ],
   "keep": [
    "The deeper the dealer goes into the shoe, the more a counter earns. Look for the cut card first.",
    "Five of six decks instead of four bring $15.20 an hour instead of $6.40."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Two tables, the same rules, the same limits. At one of them a counter earns more than twice as much. The difference is a piece of colored plastic: the cut card."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Cut card",
       "def": "A colored card in the shoe. When it comes out, the round is finished and the dealer shuffles."
      },
      {
       "term": "Penetration",
       "def": "The part of the shoe that is dealt before the shuffle, such as 75%."
      }
     ]
    },
    {
     "t": "p",
     "text": "Extreme counts come late in the shoe, when a few extra tens are spread over few cards. If the dealer shuffles early, you never get there. You sit through the boring part and miss the good one."
    },
    {
     "t": "table",
     "head": [
      "Dealt before the shuffle",
      "Win per 100 rounds, $10 unit",
      "One hour swings by"
     ],
     "rows": [
      [
       "4 of 6 decks",
       "$6.40",
       "$180"
      ],
      [
       "4½ of 6 decks",
       "$10.50",
       "$200"
      ],
      [
       "5 of 6 decks",
       "$15.20",
       "$220"
      ]
     ],
     "caption": "Average from 14 million simulated rounds, perfect play, bets from 1 to 8 units."
    },
    {
     "t": "widget",
     "id": "edge-by-count"
    },
    {
     "t": "h",
     "text": "How to check it"
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Watch the shuffle",
       "text": "The dealer puts the cut card in from behind. How many decks are behind it?"
      },
      {
       "title": "Judge",
       "text": "1 deck behind it is excellent, 1½ is good, 2 or more is poor."
      },
      {
       "title": "Or look at the tray",
       "text": "How high is the stack when the shuffle begins? Then you know how much was dealt."
      }
     ]
    },
    {
     "t": "h",
     "text": "What else a counter looks for"
    },
    {
     "t": "list",
     "items": [
      "Good rules: 3 to 2, dealer stands on soft 17, double after a split, surrender.",
      "Few players: more rounds an hour, and here every round counts for you.",
      "A wide range of limits, so that 8 units fit on the table.",
      "No shuffling machine."
     ]
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Watching first",
     "text": "Some counters stand behind the table, count along and sit down only when the true count is +1 or higher. That way they skip the bad rounds. Many casinos answer with a sign: \"No mid-shoe entry\"."
    },
    {
     "t": "spot",
     "id": "edge-try-shoes",
     "title": "Rules or depth?",
     "about": "table",
     "difficulty": 3,
     "line": "Both: 6 decks, 3 to 2, bets from $10 to $500",
     "story": "Table A has surrender, and the dealer shuffles when 2 decks are left. Table B has no surrender, and the dealer goes on until 1 deck is left. You count. Where do you sit?",
     "options": [
      {
       "label": "Table B",
       "grade": "best",
       "why": "Surrender is worth about 0.1% of your bets, a bit more with a count. One more deck dealt more than doubles your average win."
      },
      {
       "label": "Table A",
       "grade": "ok",
       "why": "Playable, and a good table for someone who does not count. As a counter you give away most of your win."
      },
      {
       "label": "It makes no difference",
       "grade": "mistake",
       "why": "$6 against $15 for 100 rounds, before you take the rules into account."
      }
     ],
     "lesson": "edge-penetration"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Depth beats small rules",
     "text": "For players who follow the chart the rules decide. For counters the depth of the shoe comes first."
    }
   ],
   "check": [
    {
     "q": "The dealer puts the cut card in with 2 decks behind it. 6 decks in the shoe. How much is dealt?",
     "options": [
      "2 decks",
      "4 decks",
      "6 decks"
     ],
     "answer": 1,
     "why": "Everything before the cut card: 6 − 2 = 4. For a counter that is poor."
    },
    {
     "q": "Why does a deeper shoe help a counter?",
     "options": [
      "The cards get better by themselves",
      "The dealer gets tired",
      "High true counts come more often"
     ],
     "answer": 2,
     "why": "Late in the shoe a few extra tens mean a lot per deck. Those are the rounds that pay."
    },
    {
     "q": "How does an early shuffle affect someone who does not count?",
     "options": [
      "Hardly at all",
      "It costs them a lot",
      "It doubles their chances"
     ],
     "answer": 0,
     "why": "Without a count every round is the same on average. Only a few more breaks slow the game down."
    },
    {
     "q": "What does \"No mid-shoe entry\" prevent?",
     "options": [
      "That players leave the table too early",
      "Joining only when the count is good",
      "Raising a bet in the middle of a shoe"
     ],
     "answer": 1,
     "why": "New players have to wait for the shuffle. Then nobody can skip the bad part."
    }
   ]
  },
  {
   "id": "edge-risk",
   "title": "Risk of ruin",
   "summary": "Why skill alone is not enough",
   "minutes": 6,
   "goals": [
    "Know how much money a counting plan needs",
    "Work out your unit from your money",
    "Be realistic about the long run"
   ],
   "keep": [
    "With 200 units almost half of all counters go broke. With 1,000 units it is 1 in 40.",
    "Never play with borrowed money, and never when you are tired."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You can do everything right for months and still lose. If your money runs out in that time, your edge is worth nothing. So the size of your unit matters as much as the count."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Risk of ruin",
       "def": "The chance that you lose all the money set aside for playing, although your plan wins on average."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Money in units",
      "With a $10 unit",
      "Risk of losing it all"
     ],
     "rows": [
      [
       "200",
       "$2,000",
       "48%"
      ],
      [
       "400",
       "$4,000",
       "23%"
      ],
      [
       "600",
       "$6,000",
       "11%"
      ],
      [
       "800",
       "$8,000",
       "5%"
      ],
      [
       "1,000",
       "$10,000",
       "2.5%"
      ]
     ],
     "caption": "Bets from 1 to 8 units, 4½ of 6 decks dealt, perfect play. A standard approximation."
    },
    {
     "t": "p",
     "text": "Notice the first line. With 200 units and a real edge you go broke about every second time. The edge is thin, the swings are wide, and at the wrong moment the money is gone."
    },
    {
     "t": "widget",
     "id": "counter-plan",
     "unit": 5,
     "money": 3000
    },
    {
     "t": "h",
     "text": "How long is the long run?"
    },
    {
     "t": "formula",
     "name": "Luck against skill, $10 unit",
     "expr": "70 rounds an hour",
     "lines": [
      "Average win: +$7 an hour",
      "Swing in one hour: $200 up or down",
      "Skill catches up with luck after about 740 hours"
     ]
    },
    {
     "t": "p",
     "text": "740 hours are a year with 14 hours at the table every week. And even then about 1 perfect counter in 6 is still behind. Everybody else needs patience, or a much smaller goal: having fun with a clever hobby."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Set the money aside",
       "text": "Only money that you will not need for years, whatever happens."
      },
      {
       "title": "Divide by 1,000",
       "text": "$5,000 would be a $5 unit. If the table minimum is higher, you do not have enough yet."
      },
      {
       "title": "Check now and then",
       "text": "If a quarter is gone, make the unit smaller. If your money has grown, you may raise it."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Mistakes cost more than you think",
     "text": "The edge is about 0.7% of all your bets. A few wrong counts an hour or one unlucky habit eat it up. If you play tired, you are the one with the disadvantage."
    },
    {
     "t": "spot",
     "id": "edge-try-unit",
     "title": "Big plans, small money",
     "about": "bet",
     "difficulty": 2,
     "line": "Set aside: $3,000. Bets from 1 to 8 units",
     "story": "You have trained for months and are almost without mistakes. The good tables start at $25. What do you do?",
     "options": [
      {
       "label": "Wait and practice, the unit is too big",
       "grade": "best",
       "why": "$3,000 are 120 units of $25. About 2 out of 3 perfect counters would lose everything."
      },
      {
       "label": "Start with $25, the edge will do it",
       "grade": "mistake",
       "why": "The edge is far too small for that. The most likely result is an empty account after a few weeks."
      },
      {
       "label": "Play a $5 table for practice",
       "grade": "ok",
       "why": "A fair idea. 600 units mean a risk of about 11%, and you learn how a real casino feels. Do not expect a wage."
      }
     ],
     "lesson": "edge-risk"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Never with borrowed money",
     "text": "Rent, savings for the family, a loan: none of that belongs in a plan that fails now and then even when you play perfectly."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "So why learn it?",
     "text": "Because it is one of the finest puzzles you can solve at a card table. You see the game with different eyes, and you play with full attention. For most people that is the real win."
    }
   ],
   "check": [
    {
     "q": "You have 400 units. What happens to a perfect counter with bets from 1 to 8 units?",
     "options": [
      "They cannot lose in the long run",
      "They lose everything for sure",
      "About 1 in 4 loses everything"
     ],
     "answer": 2,
     "why": "23%. A positive average does not protect you from a long bad run."
    },
    {
     "q": "You cut your unit in half. What happens to the risk of ruin?",
     "options": [
      "It drops a lot",
      "It stays the same",
      "It is cut in half exactly"
     ],
     "answer": 0,
     "why": "From 400 to 800 units the risk drops from 23% to about 5%."
    },
    {
     "q": "After 100 hours you are behind, with perfect play. What does that mean?",
     "options": [
      "The count does not work",
      "It is quite normal",
      "You need bigger bets"
     ],
     "answer": 1,
     "why": "Luck is stronger than skill for several hundred hours. Bigger bets would only raise the risk."
    },
    {
     "q": "Which money may go into such a plan?",
     "options": [
      "The holiday money, you will win it back",
      "A cheap loan",
      "Only money you can lose completely"
     ],
     "answer": 2,
     "why": "The plan can fail even if you make no mistakes."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "edge-spot-bet-two",
   "title": "The first step up",
   "about": "bet",
   "difficulty": 1,
   "line": "Unit $15. Running count +7, 3 decks left",
   "story": "Bets are open. Divide first, then decide.",
   "options": [
    {
     "label": "$15",
     "grade": "ok",
     "why": "Safe, but you leave the first good round unused."
    },
    {
     "label": "$120, because +7 is huge",
     "grade": "mistake",
     "why": "+7 is the running count. With 3 decks left it is only +2, an edge of about 1%."
    },
    {
     "label": "$30",
     "grade": "best",
     "why": "7 / 3 = 2.3, so the true count is +2. That is 2 units."
    }
   ],
   "lesson": "edge-bets"
  },
  {
   "id": "edge-spot-after-win",
   "title": "Back to one unit",
   "about": "bet",
   "difficulty": 2,
   "line": "Unit $10, true count now −1",
   "story": "You just won $160 with an $80 bet. A lot of tens and aces came out in that round. Your hands are still shaking.",
   "options": [
    {
     "label": "$80, I am on a run",
     "grade": "mistake",
     "why": "At −1 you are behind by 0.6%. A big bet would give part of the win right back."
    },
    {
     "label": "$10",
     "grade": "best",
     "why": "The count decides. The tens you were waiting for are out, and the house is ahead again."
    },
    {
     "label": "$20, to look less obvious",
     "grade": "ok",
     "why": "Some counters do this so that they are not noticed. It costs a little each time."
    }
   ],
   "lesson": "edge-bets"
  },
  {
   "id": "edge-spot-insure-five",
   "title": "16 and insurance",
   "about": "insurance",
   "difficulty": 1,
   "hero": [
    "9c",
    "7d"
   ],
   "up": "Ad",
   "tc": 5,
   "bet": "$80",
   "story": "A miserable hand with a big bet. The dealer shows an ace and asks for insurance. The true count is +5.",
   "options": [
    {
     "label": "No insurance",
     "act": "no",
     "grade": "ok",
     "why": "You give up about $1.50 on average here. It is a small slip, but it would have been the best moment for this bet."
    },
    {
     "label": "Take insurance",
     "act": "insure",
     "grade": "best",
     "why": "About 35% of the cards left are tens, and you need 33.3%. Your bad hand has nothing to do with it."
    }
   ],
   "lesson": "edge-insurance"
  },
  {
   "id": "edge-spot-sixteen-high",
   "title": "16 in a good shoe",
   "about": "count",
   "difficulty": 1,
   "hero": [
    "Tc",
    "6d"
   ],
   "up": "Qh",
   "tc": 5,
   "bet": "$80",
   "story": "No surrender at this table. The true count is +5.",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "Right below 0. Now too many tens are left, and they all bust you."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "Never double a hard 16. More money on a losing hand makes it worse."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "best",
     "why": "From 0 upwards you stand. At +5 a hit costs you $3 more for every $100."
    }
   ],
   "lesson": "edge-sixteen"
  },
  {
   "id": "edge-spot-nine-two",
   "title": "9 against a 2",
   "about": "count",
   "difficulty": 2,
   "hero": [
    "6h",
    "3c"
   ],
   "up": "2d",
   "tc": 3,
   "bet": "$40",
   "story": "The chart says hit. The true count is +3.",
   "options": [
    {
     "label": "Double",
     "act": "double",
     "grade": "best",
     "why": "From +1 you double. At +3 it brings $14 of $100, a hit $11."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "Correct in a normal shoe. Here you give away about $3 of $100."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "No card can bust 9. Standing loses money with a hand that should win."
    }
   ],
   "lesson": "edge-index-plays"
  },
  {
   "id": "edge-spot-thirteen-low",
   "title": "A shoe full of small cards",
   "about": "count",
   "difficulty": 3,
   "hero": [
    "8s",
    "5d"
   ],
   "up": "2c",
   "tc": -4,
   "bet": "$10",
   "story": "13 against a 2. Normally you stand. The true count is −4.",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "Below −1 you hit. Few tens are left, so a card rarely busts you, and the dealer busts less often."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "At −4 it costs you about $4 of $100. The dealer will finish the hand too often."
    }
   ],
   "lesson": "edge-index-plays"
  },
  {
   "id": "edge-spot-tens-split",
   "title": "Two tens and a +6",
   "about": "count",
   "difficulty": 3,
   "hero": [
    "Kd",
    "Js"
   ],
   "up": "6h",
   "tc": 6,
   "bet": "$80",
   "story": "20 against a 6, the shoe is full of tens. The pit boss is standing right behind the dealer.",
   "options": [
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "By the numbers it costs $11 of $100. Many professionals still do it, because splitting tens gives them away."
    },
    {
     "label": "Split",
     "act": "split",
     "grade": "best",
     "why": "By the numbers the best play: +$84 of $100, and standing brings +$73. But everybody will look at you."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "You have 20. Only an ace helps."
    }
   ],
   "lesson": "edge-index-plays"
  },
  {
   "id": "edge-spot-fifteen-low",
   "title": "15 with a bad count",
   "about": "count",
   "difficulty": 2,
   "rules": {
    "ls": true
   },
   "hero": [
    "9h",
    "6s"
   ],
   "up": "Kc",
   "tc": -3,
   "bet": "$10",
   "story": "On the chart you surrender this hand. The true count is −3.",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "Below 0 many small cards are left, and one of them could save your 15."
    },
    {
     "label": "Surrender",
     "act": "surrender",
     "grade": "mistake",
     "why": "Right from 0 upwards. At −3 you lose $50 of $100 where a hit loses about $46."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "The dealer busts even less often now. Standing loses $53 of $100."
    }
   ],
   "lesson": "edge-surrender"
  },
  {
   "id": "edge-spot-depth",
   "title": "Where is the cut card?",
   "about": "table",
   "difficulty": 2,
   "line": "Three tables with the same rules and 6 decks",
   "story": "You see three dealers shuffle. The cut card sits in front of the last 2½ decks at table A, 1 deck at table B and 1½ decks at table C. You count. Where do you sit?",
   "options": [
    {
     "label": "Table B",
     "grade": "best",
     "why": "5 of 6 decks are dealt. That gives you the most rounds with a high count."
    },
    {
     "label": "Table C",
     "grade": "ok",
     "why": "4½ of 6 decks are good as well. You earn about a third less than at table B."
    },
    {
     "label": "Table A",
     "grade": "mistake",
     "why": "Only 3½ decks are dealt. The dealer shuffles before the interesting part begins."
    }
   ],
   "lesson": "edge-penetration"
  },
  {
   "id": "edge-spot-losing-year",
   "title": "A year in the red",
   "about": "bet",
   "difficulty": 2,
   "line": "Bank 700 units, down from 1,000",
   "story": "After 250 hours you are 300 units behind. You check your count at home: it is right. What do you do now?",
   "options": [
    {
     "label": "Double the unit to catch up",
     "grade": "mistake",
     "why": "Then you would have 350 units, and the risk of losing everything rises to about 28%."
    },
    {
     "label": "Take a break of a few weeks",
     "grade": "ok",
     "why": "Always fine. The cards are not going anywhere, and a clear head plays better."
    },
    {
     "label": "Make the unit smaller and go on",
     "grade": "best",
     "why": "About 1 perfect counter in 16 is that far behind after 250 hours. With a smaller unit the money you have left lasts longer."
    }
   ],
   "lesson": "edge-risk"
  }
 ]
});
