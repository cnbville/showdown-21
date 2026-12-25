// Course 3: Playing hard hands
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "basic-strategy-hard",
 "title": "Playing hard hands",
 "level": "Beginner",
 "tagline": "The decisions you face most often.",
 "about": "Learn when to hit, stand, double or give up half while no ace helps you, and why the dealer's open card decides so much.",
 "lessons": [
  {
   "id": "hard-why-strategy",
   "title": "Why a chart works",
   "summary": "One best choice for every hand",
   "minutes": 5,
   "goals": [
    "Know where the strategy chart comes from",
    "Read a chart with its five letters",
    "Judge a choice by its odds and not by its result"
   ],
   "keep": [
    "For every hand there is one best choice against every dealer card. The chart collects them.",
    "Judge a choice by its odds, never by how one hand ended."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "For every hand you can hold and every card the dealer can show, one choice does best in the long run. People have worked it out. You only have to learn the answers."
    },
    {
     "t": "p",
     "text": "Roger Baldwin and three colleagues published the first correct strategy in 1956. Since then computers have checked it again and again. This school has done it too: its engine compares every choice for every hand, and with 6 decks it gives the same answers as the published chart."
    },
    {
     "t": "formula",
     "name": "One hand, two choices",
     "expr": "16 against a 6, for each $100 you bet",
     "lines": [
      "Stand: you lose $16 on average",
      "Hit: you lose $43 on average",
      "The difference is $27, for a single decision"
     ]
    },
    {
     "t": "p",
     "text": "Both choices lose, because 16 is a bad hand. The chart cannot change that. It finds the choice that loses least with bad hands and wins most with good ones."
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "16",
     "up": 6,
     "hands": [
      "16",
      "12",
      "11"
     ]
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Find your hand on the left",
       "text": "Hard hands, soft hands and pairs have a part of their own."
      },
      {
       "title": "Find the dealer's open card on top",
       "text": "From 2 to ace. Jack, queen and king are under 10."
      },
      {
       "title": "Read the letter",
       "text": "H is hit, S is stand, D is double, P is split and R is surrender."
      }
     ]
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Basic strategy",
       "def": "The best choice for every hand when you know only your cards and the dealer's open card."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Judging a choice by its result",
     "text": "You hit 16 against a 10, as the chart says, and bust. The choice was right, the card was unlucky. If you change your play after every bad result, you end up playing by mood."
    },
    {
     "t": "quiz",
     "q": "You followed the chart and lost five hands in a row. What does that tell you?",
     "options": [
      "The chart does not fit this table",
      "Nothing, short runs of bad luck are normal",
      "You should do the opposite now"
     ],
     "answer": 1,
     "why": "You lose a bit more than half of the hands that are not a push, even with perfect play. Five losses in a row come up again and again."
    },
    {
     "t": "p",
     "text": "The chart in this course is made for 4 to 8 decks, the usual game. With 1 or 2 decks a few squares are different, but the mistakes are tiny."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Learn the reasons too",
     "text": "You can learn the chart by heart in a few days. If you also know why a square says hit, you will still remember it next year. The next lessons go through it piece by piece."
    }
   ],
   "check": [
    {
     "q": "What does the chart promise you?",
     "options": [
      "You win every session",
      "The choice with the best average for each hand",
      "You win more than half of your hands"
     ],
     "answer": 1,
     "why": "It cannot beat bad cards. It makes sure that you never pay more than necessary."
    },
    {
     "q": "Which two things do you need to use the chart?",
     "options": [
      "Your hand and the dealer's open card",
      "Your hand and your bet",
      "The dealer's open card and the last round"
     ],
     "answer": 0,
     "why": "The size of your bet and the earlier rounds change nothing."
    },
    {
     "q": "16 against a 6: standing loses $16 of $100, hitting loses $43. What do you do?",
     "options": [
      "Hit, because 16 is a bad hand",
      "Stand, because it loses less",
      "It makes no difference"
     ],
     "answer": 1,
     "why": "Sometimes the best choice is the smaller loss. That is most of what the chart does with weak hands."
    },
    {
     "q": "What does the letter P stand for on the chart?",
     "options": [
      "Push",
      "Pass",
      "Split"
     ],
     "answer": 2,
     "why": "P is for a pair that you split. S was already taken by stand."
    }
   ]
  },
  {
   "id": "hard-dealer-cards",
   "title": "Weak and strong dealers",
   "summary": "What the open card tells you",
   "minutes": 5,
   "goals": [
    "Know the weak and the strong dealer cards",
    "Know roughly how often the dealer busts",
    "Use the thought of a hidden ten"
   ],
   "keep": [
    "2 to 6 are weak: the dealer busts 35 to 42 times in 100. With 7 to ace it is only 17 to 26 times.",
    "Look at the dealer's card first, then add up your own hand."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The dealer's open card tells you how the round will probably go. One line is enough to start with: 2 to 6 is weak, 7 to ace is strong."
    },
    {
     "t": "widget",
     "id": "dealer-bust"
    },
    {
     "t": "table",
     "head": [
      "Dealer shows",
      "Busts",
      "Reaches 17 to 21"
     ],
     "rows": [
      [
       "2",
       "35%",
       "65%"
      ],
      [
       "3",
       "37%",
       "63%"
      ],
      [
       "4",
       "39%",
       "61%"
      ],
      [
       "5",
       "42%",
       "58%"
      ],
      [
       "6",
       "42%",
       "58%"
      ],
      [
       "7",
       "26%",
       "74%"
      ],
      [
       "8",
       "24%",
       "76%"
      ],
      [
       "9",
       "23%",
       "77%"
      ],
      [
       "10",
       "23%",
       "77%"
      ],
      [
       "Ace",
       "17%",
       "83%"
      ]
     ],
     "caption": "Computed for 6 decks, dealer stands on soft 17. For a 10 and an ace: after the dealer has checked and has no blackjack."
    },
    {
     "t": "h",
     "text": "Why 5 and 6 are so weak"
    },
    {
     "t": "p",
     "text": "With a ten underneath, a 5 becomes 15 and a 6 becomes 16. The dealer then has to draw and often busts. A 7 with a ten is already a finished 17. That is why the numbers fall so sharply between 6 and 7."
    },
    {
     "t": "round",
     "dealer": [
      "6s",
      "Th",
      "8c"
     ],
     "hero": [
      "Ts",
      "2d"
     ],
     "result": "win",
     "pays": "+$10",
     "caption": "The dealer had 16 and had to draw. The 8 makes 24. Your 12 wins without a single extra card."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Think of a ten",
     "text": "Imagine that the hidden card is a ten. A 6 becomes 16, a 9 becomes 19. A ten is the most likely value, so this picture explains most of the chart. It is a simplification: about 7 times in 10 the hidden card is something else."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Less than half",
     "text": "Even with the weakest card the dealer reaches a finished hand 58 times in 100. A weak card is good for you. It is never a promise."
    },
    {
     "t": "quiz",
     "q": "Which open card do you like to see most, if you hold a bad hand?",
     "options": [
      "A 10",
      "A 7",
      "A 5"
     ],
     "answer": 2,
     "why": "With a 5 the dealer busts about 42 times in 100. With a 7 it is 26, with a 10 only 23."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Being afraid of a 2",
     "text": "Many players treat a 2 like a strong card. The dealer busts with it 35 times in 100, much more often than with a 7. It is the strongest of the weak cards, and that will matter for one hand: your 12."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Look before you count",
     "text": "Look at the dealer's card first, then add up your own hand. Weak card: let the dealer struggle. Strong card: you will have to do something."
    }
   ],
   "check": [
    {
     "q": "Which group of cards is weak for the dealer?",
     "options": [
      "2 to 6",
      "7 to 9",
      "10 and ace"
     ],
     "answer": 0,
     "why": "With 2 to 6 the dealer busts between 35 and 42 times in 100."
    },
    {
     "q": "How often does the dealer bust with a 6?",
     "options": [
      "About 1 time in 4",
      "A bit more than 4 times in 10",
      "More than half the time"
     ],
     "answer": 1,
     "why": "42%. Even the best card for you leaves the dealer with a finished hand most of the time."
    },
    {
     "q": "Why is a 7 so much better for the dealer than a 6?",
     "options": [
      "The dealer may choose with a 7",
      "A 7 pays more",
      "A ten underneath makes 17, and the dealer is done"
     ],
     "answer": 2,
     "why": "A 6 with a ten is 16 and has to draw. A 7 with a ten is finished."
    },
    {
     "q": "Which open card busts least often?",
     "options": [
      "10",
      "Ace",
      "9"
     ],
     "answer": 1,
     "why": "An ace is flexible, so the dealer busts only 17 times in 100."
    }
   ]
  },
  {
   "id": "hard-stiff",
   "title": "Stiff hands: 12 to 16",
   "summary": "The hands you will see most",
   "minutes": 5,
   "goals": [
    "Know when to stand and when to hit with 12 to 16",
    "Know how often a card busts you",
    "Stop fearing 16 against a 7"
   ],
   "keep": [
    "12 to 16: stand against 2 to 6, hit against 7, 8, 9, 10 and ace. Only 12 has two exceptions.",
    "16 against a 7 is a hit. Standing feels safer and costs more."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A hard hand from 12 to 16 is called stiff. It is too low to win on its own, and one card can ruin it. Almost 4 of 10 starting hands are like that, so this lesson pays off every evening."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "The rule for stiff hands",
     "text": "Stand against 2 to 6. Hit against 7, 8, 9, 10 and ace. Only 12 has two exceptions, and they come in the next lesson."
    },
    {
     "t": "widget",
     "id": "bust-chance",
     "total": 16
    },
    {
     "t": "h",
     "text": "Against a weak card"
    },
    {
     "t": "p",
     "text": "The dealer has to draw and busts up to 42 times in 100. If you stay in the round, you win all of these. If you hit first, you may bust before it happens. So let the dealer go first."
    },
    {
     "t": "h",
     "text": "Against a strong card"
    },
    {
     "t": "p",
     "text": "Now the dealer busts only about 1 time in 4 or less. In all other cases there will be 17 or more on the other side, and your stiff hand loses. Hitting is risky, but it is the only way to get a real total."
    },
    {
     "t": "table",
     "head": [
      "Against a 7",
      "Stand",
      "Hit"
     ],
     "rows": [
      [
       "12",
       "−$48",
       "−$21"
      ],
      [
       "13",
       "−$48",
       "−$27"
      ],
      [
       "14",
       "−$48",
       "−$33"
      ],
      [
       "15",
       "−$48",
       "−$37"
      ],
      [
       "16",
       "−$48",
       "−$41"
      ]
     ],
     "caption": "Average result for each $100 bet, 6 decks. Standing costs the same with all of them, because any stiff hand wins only if the dealer busts."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Freezing with 16 against a 7",
     "text": "It feels safer to stand. A player who stands on every stiff hand against 7 to ace loses about $3.50 more of every $100 bet. That is about ten times the price of the whole game with good play."
    },
    {
     "t": "spot",
     "id": "hard-try-thirteen",
     "title": "Thirteen against an 8",
     "about": "hard",
     "difficulty": 1,
     "hero": [
      "9h",
      "4c"
     ],
     "up": "8d",
     "bet": "$10",
     "story": "You hold 13. Five of the 13 ranks bust you. The dealer shows an 8.",
     "options": [
      {
       "label": "Stand",
       "act": "stand",
       "grade": "mistake",
       "why": "You would lose about 3 rounds in 4. The fear of busting costs you $19 of every $100."
      },
      {
       "label": "Hit",
       "act": "hit",
       "grade": "best",
       "why": "Eight ranks leave you in the round, and 4 to 8 give you 17 to 21. The dealer busts less than 1 time in 4 here."
      },
      {
       "label": "Double",
       "act": "double",
       "grade": "mistake",
       "why": "One card, double the money, against a strong card. Doubling is for hands that are ahead."
      }
     ],
     "lesson": "hard-stiff"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Bust or lose, it costs the same",
     "text": "A bust hurts more than a quiet loss, because you did it yourself. Your money sees no difference. Choose the way that loses less often."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "One sentence to keep",
     "text": "Weak dealer, I wait. Strong dealer, I draw. Go on until you have 17 or more."
    }
   ],
   "check": [
    {
     "q": "What do you do?",
     "cards": [
      "Tc",
      "6h"
     ],
     "up": "5s",
     "options": [
      "Stand",
      "Hit",
      "Double"
     ],
     "answer": 0,
     "why": "Weak card, stiff hand: let the dealer draw. With a 5 the dealer busts 42 times in 100."
    },
    {
     "q": "What do you do?",
     "cards": [
      "8c",
      "6d"
     ],
     "up": "9h",
     "options": [
      "Stand",
      "Double",
      "Hit"
     ],
     "answer": 2,
     "why": "Against a 7 or higher you hit every stiff hand."
    },
    {
     "q": "You hit 13 against a 10 and now hold 15. What next?",
     "cards": [
      "Td",
      "3s",
      "2h"
     ],
     "up": "Kc",
     "options": [
      "Stand, one card is enough",
      "Hit again",
      "Surrender"
     ],
     "answer": 1,
     "why": "15 is still stiff, and the dealer's card is still strong. Go on until you have 17."
    },
    {
     "q": "Why does standing cost the same with 12 and with 16 against a 7?",
     "options": [
      "The dealer always has 17",
      "The casino pays both the same",
      "Both win only when the dealer busts"
     ],
     "answer": 2,
     "why": "The dealer never stops below 17. So 12, 13, 14, 15 and 16 are all the same total when you stand."
    }
   ]
  },
  {
   "id": "hard-twelve",
   "title": "The odd 12",
   "summary": "Two squares that break the rule",
   "minutes": 5,
   "goals": [
    "Play 12 correctly against every card",
    "Explain why 12 differs from 13",
    "Know which squares are close"
   ],
   "keep": [
    "12: hit against 2 and 3, stand against 4, 5 and 6, hit against 7 and higher.",
    "A hit busts a 12 only 31 times in 100. That small risk is worth a card."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "12 is the mildest of the stiff hands. Only a ten can bust it, and that changes two squares of the chart."
    },
    {
     "t": "formula",
     "name": "What one card does to a 12",
     "expr": "13 ranks, all equally likely",
     "lines": [
      "10, jack, queen, king: bust, 4 ranks",
      "5 to 9: you have 17 to 21, 5 ranks",
      "Ace to 4: still stiff, 4 ranks"
     ]
    },
    {
     "t": "p",
     "text": "So a hit busts you 31 times in 100. With 13 it is 38, and with 16 it is 62. The small risk makes it worth taking a card against the two strongest of the weak cards."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "12 in one line",
     "text": "Hit against 2 and 3. Stand against 4, 5 and 6. Hit against 7 and higher."
    },
    {
     "t": "table",
     "head": [
      "Dealer shows",
      "Stand",
      "Hit",
      "Best"
     ],
     "rows": [
      [
       "2",
       "−$29.50",
       "−$25.20",
       "Hit"
      ],
      [
       "3",
       "−$25.50",
       "−$23.30",
       "Hit"
      ],
      [
       "4",
       "−$21.10",
       "−$21.10",
       "A tie, the chart says stand"
      ],
      [
       "5",
       "−$16.40",
       "−$19.00",
       "Stand"
      ],
      [
       "6",
       "−$15.40",
       "−$17.00",
       "Stand"
      ]
     ],
     "caption": "Average result for each $100 bet, 6 decks."
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "12",
     "up": 3,
     "hands": [
      "12",
      "13"
     ]
    },
    {
     "t": "p",
     "text": "The numbers are close together. If you mix up a 3 and a 4, it costs you next to nothing. Against a 7 it is different: there a hit saves more than $25 of every $100 compared with standing."
    },
    {
     "t": "hand",
     "hero": [
      "8c",
      "4s"
     ],
     "up": "2h",
     "caption": "12 against a 2. The dealer busts 35 times in 100, and a hit busts you 31 times in 100. Take a card."
    },
    {
     "t": "spot",
     "id": "hard-try-twelve",
     "title": "The dealer shows a 4",
     "about": "hard",
     "difficulty": 2,
     "hero": [
      "Th",
      "2s"
     ],
     "up": "4d",
     "bet": "$10",
     "story": "You have 12. The dealer shows a 4, and you remember that 12 is special.",
     "options": [
      {
       "label": "Hit",
       "act": "hit",
       "grade": "ok",
       "why": "The average is almost exactly the same. If you do it by mistake, forget about it."
      },
      {
       "label": "Double",
       "act": "double",
       "grade": "mistake",
       "why": "It doubles the money on a hand that loses more often than it wins."
      },
      {
       "label": "Stand",
       "act": "stand",
       "grade": "best",
       "why": "4, 5 and 6 are weak enough. With a 4 the dealer busts 39 times in 100."
      }
     ],
     "lesson": "hard-twelve"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "A pair of 6s",
     "text": "Two 6s are also a 12, but you may split them. Against 2 to 6 that is better than hitting or standing. The next course explains it."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "A picture for your memory",
     "text": "The 2 and the 3 are only half weak. Against a half weak card a 12 takes one more look, and 13 to 16 stay where they are."
    }
   ],
   "check": [
    {
     "q": "What do you do?",
     "cards": [
      "9d",
      "3c"
     ],
     "up": "3h",
     "options": [
      "Stand",
      "Hit",
      "Double"
     ],
     "answer": 1,
     "why": "12 against a 2 or a 3 is the exception: take a card."
    },
    {
     "q": "What do you do?",
     "cards": [
      "Kc",
      "2d"
     ],
     "up": "5h",
     "options": [
      "Hit",
      "Double",
      "Stand"
     ],
     "answer": 2,
     "why": "Against 4, 5 and 6 you stand with 12."
    },
    {
     "q": "Which ranks bust a 12?",
     "options": [
      "Only 10, jack, queen and king",
      "Every card above 8",
      "Only the king"
     ],
     "answer": 0,
     "why": "12 + 9 = 21 still fits. Only the ten-value cards are too much."
    },
    {
     "q": "What do you do with 13 against a 2?",
     "cards": [
      "Js",
      "3d"
     ],
     "up": "2c",
     "options": [
      "Hit, like 12",
      "Stand",
      "Surrender"
     ],
     "answer": 1,
     "why": "The exception is only for 12. From 13 on you stand against every weak card."
    }
   ]
  },
  {
   "id": "hard-seventeen",
   "title": "17 and up",
   "summary": "Always stand, even when it hurts",
   "minutes": 5,
   "goals": [
    "Know why hard 17 never takes a card",
    "Know how good 17, 18, 19 and 20 really are",
    "Accept a weak hand without a wild move"
   ],
   "keep": [
    "Always stand on hard 17 and more, even against a 10.",
    "17 beats nothing but a bust, and 18 is only average. Take the loss when it comes."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "With a hard 17 or more you always stand. That does not mean that 17 is a good hand. It only means that every other choice is worse."
    },
    {
     "t": "formula",
     "name": "Why nobody hits a hard 17",
     "expr": "9 of 13 ranks bust it: 69%",
     "lines": [
      "Ace, 2, 3 and 4 improve it: 4 ranks",
      "5 and higher bust it: 9 ranks",
      "17 against a 10: stand loses $42 of $100, hit loses $58"
     ]
    },
    {
     "t": "table",
     "head": [
      "Your total",
      "Against a 6",
      "Against a 10"
     ],
     "rows": [
      [
       "17",
       "+$1",
       "−$42"
      ],
      [
       "18",
       "+$28",
       "−$18"
      ],
      [
       "19",
       "+$50",
       "+$7"
      ],
      [
       "20",
       "+$70",
       "+$56"
      ]
     ],
     "caption": "Average result for each $100 bet when you stand, 6 decks. For the 10: after the dealer has checked for blackjack."
    },
    {
     "t": "p",
     "text": "Look at the 17. It beats nothing but a bust, because the dealer never stops below 17. The best it can do on its own is a push. Against a 10 it is one of the hands that lose most."
    },
    {
     "t": "h",
     "text": "18 is only average"
    },
    {
     "t": "p",
     "text": "Many players are happy with 18. Against a 9, a 10 or an ace it loses more often than it wins. You still stand, because 10 of 13 ranks would bust you. Take the loss when it comes and do not be surprised."
    },
    {
     "t": "round",
     "dealer": [
      "Ts",
      "9d"
     ],
     "hero": [
      "Jh",
      "8c"
     ],
     "result": "lose",
     "pays": "−$10",
     "caption": "18 against 19. Nothing went wrong here. You played it right, and the dealer had the better cards."
    },
    {
     "t": "spot",
     "id": "hard-try-seventeen",
     "title": "17 against a 9",
     "about": "hard",
     "difficulty": 1,
     "hero": [
      "9c",
      "8d"
     ],
     "up": "9h",
     "bet": "$10",
     "story": "The dealer probably has 19. Your 17 looks lost. Do you try something?",
     "options": [
      {
       "label": "Stand",
       "act": "stand",
       "grade": "best",
       "why": "You lose $42 of $100 on average, and that is the smallest loss there is. The dealer still busts 23 times in 100."
      },
      {
       "label": "Hit",
       "act": "hit",
       "grade": "mistake",
       "why": "Only an ace, 2, 3 or 4 helps. The loss grows from $42 to $55 of every $100."
      },
      {
       "label": "Double",
       "act": "double",
       "grade": "mistake",
       "why": "Twice the money and a 69% chance to bust at once."
      }
     ],
     "lesson": "hard-seventeen"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Trying to rescue a hand",
     "text": "Some hands are behind before you make your first decision. A wild move does not turn them around. The money is made with good hands, and there you will need your chips."
    },
    {
     "t": "quiz",
     "q": "Why do you stand on 17 against a 10, although you will often lose?",
     "options": [
      "17 usually wins",
      "The dealer busts half of the time",
      "Hitting loses even more"
     ],
     "answer": 2,
     "why": "Both choices lose on average. Standing loses about $42 of $100, hitting about $58."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Soft hands are different",
     "text": "All of this is about hard hands. An ace and a 6 are also 17, but that hand should never stand. You will see why in the next course."
    }
   ],
   "check": [
    {
     "q": "What do you do?",
     "cards": [
      "Qd",
      "7h"
     ],
     "up": "As",
     "options": [
      "Stand",
      "Hit",
      "Double"
     ],
     "answer": 0,
     "why": "Hard 17 always stands. 9 of 13 ranks would bust you."
    },
    {
     "q": "Which totals can your 17 beat?",
     "options": [
      "All totals of 16 or less",
      "None, it only wins when the dealer busts",
      "All totals up to 18, except blackjack"
     ],
     "answer": 1,
     "why": "The dealer never stops with less than 17. So 17 wins only against a bust and pushes against another 17."
    },
    {
     "q": "What do you do?",
     "cards": [
      "Th",
      "8s"
     ],
     "up": "Td",
     "options": [
      "Hit",
      "Double",
      "Stand"
     ],
     "answer": 2,
     "why": "18 loses more often than it wins against a 10. Hitting would make it much worse."
    },
    {
     "q": "Which of these is really a strong hand?",
     "options": [
      "17",
      "18",
      "20"
     ],
     "answer": 2,
     "why": "20 wins on average against every dealer card. 18 does so only against 2 to 8, and 17 only against a 6."
    }
   ]
  },
  {
   "id": "hard-double",
   "title": "When to double",
   "summary": "More money at the right moment",
   "minutes": 5,
   "goals": [
    "Know when to double 9, 10 and 11",
    "Explain why doubling earns money",
    "Know when a plain hit is better"
   ],
   "keep": [
    "Double 11 against 2 to 10, 10 against 2 to 9, and 9 against 3 to 6.",
    "Of the three special moves this one is worth the most. Always add the full amount."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "When you double, you raise your bet after you have seen your cards and the dealer's. You do it when you are the favorite. This move earns back much of what the casino takes elsewhere."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Three lines for hard hands",
     "text": "Double 11 against 2 to 10. Double 10 against 2 to 9. Double 9 against 3 to 6."
    },
    {
     "t": "p",
     "text": "Why these hands? Nearly a third of all cards are tens. They turn 11 into 21, 10 into 20 and 9 into 19. And no single card can bust you."
    },
    {
     "t": "table",
     "head": [
      "Against a 6",
      "Hit",
      "Double"
     ],
     "rows": [
      [
       "9",
       "+$21",
       "+$34"
      ],
      [
       "10",
       "+$30",
       "+$59"
      ],
      [
       "11",
       "+$34",
       "+$68"
      ]
     ],
     "caption": "Average win for each $100 of your first bet, 6 decks."
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "11",
     "up": 6,
     "hands": [
      "11",
      "10",
      "9"
     ]
    },
    {
     "t": "h",
     "text": "Where doubling stops"
    },
    {
     "t": "p",
     "text": "You get only one card, and sometimes it is a 2. Against a strong dealer you want to be able to draw again. So 10 against a 10 or an ace is a plain hit, and so is 9 against a 7 or higher. 11 against an ace is a hit when the dealer stands on soft 17. At a table where the dealer hits soft 17, you double it."
    },
    {
     "t": "round",
     "dealer": [
      "6s",
      "Tc",
      "5d"
     ],
     "hero": [
      "7c",
      "4d",
      "2h"
     ],
     "result": "lose",
     "pays": "−$20, doubled",
     "caption": "It can go wrong. You double 11 against a 6, get a 2 and have to stop with 13. Over many hands the same decision wins $68 for every $100."
    },
    {
     "t": "spot",
     "id": "hard-try-ten",
     "title": "Ten against a 9",
     "about": "hard",
     "difficulty": 2,
     "hero": [
      "6h",
      "4c"
     ],
     "up": "9s",
     "bet": "$10",
     "story": "You hold 10. The dealer's 9 is a strong card. Is that enough for a second bet?",
     "options": [
      {
       "label": "Stand",
       "act": "stand",
       "grade": "mistake",
       "why": "10 can only win if the dealer busts. You would throw the hand away."
      },
      {
       "label": "Hit",
       "act": "hit",
       "grade": "mistake",
       "why": "A hit wins too, only less. You give away about $3 of every $100."
      },
      {
       "label": "Double",
       "act": "double",
       "grade": "best",
       "why": "Yes. It wins $15 of every $100, a plain hit wins $12. You are ahead against everything up to a 9."
      }
     ],
     "lesson": "hard-double"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "What doubling is worth",
     "text": "Someone who plays everything else by the chart and never doubles has a house edge of about 1.7%. With doubling it is about 0.3%. Of the three special moves, this one is worth the most."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Doubling for less",
     "text": "Some tables let you add a smaller amount than your first bet. If doubling is right, more money is better, so always add the full amount. If you do not want to risk it, your first bet was too high."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "9 against a 2",
     "text": "It is almost a tie, and with 6 decks the chart says hit. If you forget this one square, nothing bad happens. Forgetting to double 11 is expensive."
    }
   ],
   "check": [
    {
     "q": "What do you do?",
     "cards": [
      "8d",
      "3h"
     ],
     "up": "Tc",
     "options": [
      "Hit",
      "Double",
      "Stand"
     ],
     "answer": 1,
     "why": "11 against a 10 is a double. You are still ahead, because the dealer has checked and has no blackjack."
    },
    {
     "q": "What do you do?",
     "cards": [
      "7s",
      "3d"
     ],
     "up": "Qh",
     "options": [
      "Hit",
      "Double",
      "Stand"
     ],
     "answer": 0,
     "why": "10 against a 10: both have the same start. You want to keep the right to draw again."
    },
    {
     "q": "What do you do?",
     "cards": [
      "5d",
      "4h"
     ],
     "up": "4c",
     "options": [
      "Stand",
      "Hit",
      "Double"
     ],
     "answer": 2,
     "why": "9 against 3, 4, 5 and 6 is a double."
    },
    {
     "q": "Why do you never double 12?",
     "options": [
      "One card can bust it, most others leave it weak",
      "The casino does not allow it with 12",
      "It pays less than a normal win"
     ],
     "answer": 0,
     "why": "12 to 16 are behind against every card. You never raise a bet on a hand that is behind."
    }
   ]
  },
  {
   "id": "hard-surrender",
   "title": "Giving up half",
   "summary": "When losing half is the best deal",
   "minutes": 5,
   "goals": [
    "Know the four hands to surrender",
    "Know when a hand is bad enough",
    "Say it at the right moment"
   ],
   "keep": [
    "Give up 16 against a 9, a 10 and an ace, and 15 against a 10. Play everything else.",
    "You can surrender only as your very first decision."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Some hands lose so often that giving up half of the bet is the cheapest way out. Not every table offers it. Where it exists, four squares of the chart change."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "The four squares",
     "text": "Surrender 16 against a 9, a 10 and an ace. Surrender 15 against a 10. Play everything else."
    },
    {
     "t": "formula",
     "name": "When is a hand bad enough?",
     "expr": "when you would lose more than half your bet on average",
     "lines": [
      "16 against a 10, hit: you lose $53.50 of $100",
      "Surrender: you lose exactly $50",
      "You save $3.50 each time"
     ]
    },
    {
     "t": "table",
     "head": [
      "Hand",
      "Hit loses",
      "Surrender saves"
     ],
     "rows": [
      [
       "16 against a 9",
       "$50.50",
       "$0.50"
      ],
      [
       "16 against a 10",
       "$53.50",
       "$3.50"
      ],
      [
       "16 against an ace",
       "$51.50",
       "$1.50"
      ],
      [
       "15 against a 10",
       "$50.40",
       "$0.40"
      ]
     ],
     "caption": "For each $100 bet, 6 decks, dealer stands on soft 17."
    },
    {
     "t": "p",
     "text": "These are small amounts, and the hands are not that frequent. All together surrender is worth about 7 cents for every $100 you bet. It costs you nothing to use it, so use it, but do not choose a table because of it."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Late surrender",
       "def": "You may give up after the dealer has checked for blackjack. This is the usual form."
      },
      {
       "term": "Early surrender",
       "def": "You may give up before the dealer checks. It is much better for you, and very rare."
      }
     ]
    },
    {
     "t": "p",
     "text": "Surrender must be your first decision. Once you have taken a card, it is too late. Say the word clearly, because there is no signal that works everywhere."
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "16",
     "up": 10,
     "hands": [
      "16",
      "15"
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Surrendering every ugly hand",
     "text": "15 or 16 against a 7 or 8 feels just as hopeless. But a hit loses only $37 to $45 of $100 there. Surrender would cost you $50, so take the card."
    },
    {
     "t": "hand",
     "hero": [
      "8c",
      "8d"
     ],
     "up": "Th",
     "caption": "Two 8s are also a 16, but do not give them up. Split, they lose $47.60 of $100. That is a little better than half."
    },
    {
     "t": "spot",
     "id": "hard-try-surrender",
     "title": "Fifteen against a 10",
     "about": "surrender",
     "difficulty": 2,
     "rules": {
      "ls": true
     },
     "hero": [
      "Tc",
      "5h"
     ],
     "up": "Kd",
     "bet": "$20",
     "story": "The dealer has checked and has no blackjack. This table offers surrender.",
     "options": [
      {
       "label": "Hit",
       "act": "hit",
       "grade": "ok",
       "why": "It loses $50.40 of $100, only a hair more. A small slip."
      },
      {
       "label": "Surrender",
       "act": "surrender",
       "grade": "best",
       "why": "You lose $10 for sure. Every other choice loses a bit more than $10 on average."
      },
      {
       "label": "Stand",
       "act": "stand",
       "grade": "mistake",
       "why": "15 wins only when the dealer busts, 23 times in 100. You lose about $54 of $100."
      }
     ],
     "lesson": "hard-surrender"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "When the dealer hits soft 17",
     "text": "At such a table you also surrender 15 and 17 against an ace, and a pair of 8s against an ace. The chart in the library shows it when you switch the rule."
    }
   ],
   "check": [
    {
     "q": "What do you do at a table with surrender?",
     "cards": [
      "9h",
      "7s"
     ],
     "up": "Jd",
     "options": [
      "Hit",
      "Surrender",
      "Stand"
     ],
     "answer": 1,
     "why": "16 against a 10 is the classic. You save $3.50 of every $100."
    },
    {
     "q": "What do you do at a table with surrender?",
     "cards": [
      "Tc",
      "6s"
     ],
     "up": "7d",
     "options": [
      "Surrender",
      "Stand",
      "Hit"
     ],
     "answer": 2,
     "why": "Against a 7 a hit loses $41 of $100. Surrender would cost $50."
    },
    {
     "q": "You took a card and now have 16 against a 10. May you surrender?",
     "cards": [
      "5h",
      "4s",
      "7d"
     ],
     "up": "Ts",
     "options": [
      "No, only as the first decision",
      "Yes, at any time",
      "Yes, if you have not doubled"
     ],
     "answer": 0,
     "why": "Surrender is only possible with your first two cards. Now you can hit or stand."
    },
    {
     "q": "Why do you not surrender a pair of 8s against a 10?",
     "options": [
      "It is not allowed with pairs",
      "Splitting loses a little less than half",
      "8s usually win"
     ],
     "answer": 1,
     "why": "Split 8s lose about $47.60 of $100 against a 10. Surrender costs $50."
    }
   ]
  },
  {
   "id": "hard-chart",
   "title": "The hard chart",
   "summary": "All hard hands in one picture",
   "minutes": 6,
   "goals": [
    "Read the hard chart in blocks",
    "Decide in the right order",
    "Know what to do with three or more cards"
   ],
   "keep": [
    "With three or more cards, double and surrender are gone. Take a card instead.",
    "If a square surprises you, play it anyway and look it up later."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You know all the parts now. Here they are in one picture: 10 rows, 10 columns, and only a handful of blocks to remember."
    },
    {
     "t": "widget",
     "id": "strategy-chart",
     "part": "hard"
    },
    {
     "t": "list",
     "items": [
      "17 and more: stand, always.",
      "13 to 16: stand against 2 to 6, hit against the rest.",
      "12: the same, but hit against 2 and 3.",
      "11, 10 and 9: double, as long as the dealer's card is not too strong.",
      "8 and less: hit.",
      "Surrender 16 against a 9, a 10 and an ace, and 15 against a 10."
     ]
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Surrender?",
       "text": "Only with 15 and 16, only as the first decision, only if the table offers it."
      },
      {
       "title": "Double?",
       "text": "Only with 9, 10 and 11."
      },
      {
       "title": "Hit or stand?",
       "text": "Everything else. Look at the dealer: weak or strong?"
      }
     ]
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "When you already have three cards",
     "text": "Doubling and surrender are gone. If the square says double, take a card. If it says surrender, hit as well. So 11 made of 5, 4 and 2 against a 6 is a plain hit."
    },
    {
     "t": "quiz",
     "q": "What does the chart say?",
     "cards": [
      "9c",
      "5h"
     ],
     "up": "2d",
     "options": [
      "Hit",
      "Stand",
      "Surrender"
     ],
     "answer": 1,
     "why": "13 to 16 against 2 to 6: stand. This block is the largest part of the chart."
    },
    {
     "t": "quiz",
     "q": "Now with three cards. What do you do?",
     "cards": [
      "5c",
      "4d",
      "2h"
     ],
     "up": "8s",
     "options": [
      "Hit",
      "Double",
      "Stand"
     ],
     "answer": 0,
     "why": "11 against an 8 would be a double. With three cards you cannot double any more, so take a card. Nothing can bust you."
    },
    {
     "t": "h",
     "text": "How to get it into your head"
    },
    {
     "t": "p",
     "text": "Do not learn 100 squares. Learn the borders between the blocks: between 6 and 7 for the stiff hands, 2 and 3 for the 12, 9, 10 and ace for the doubles. The drill \"Hard hands\" asks you ten at a time. A few minutes a day are better than an hour on Sunday."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Changing your mind at the table",
     "text": "The worst moment to discuss the chart with yourself is after three lost hands. If a square surprises you, play it anyway and look it up later. The library shows the reason for every square."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Say it aloud",
     "text": "\"Fourteen against ten: hit.\" Hearing yourself helps, and at the table you will recognize the sentence. When you can do 20 hands without a pause, go on to the next course."
    }
   ],
   "check": [
    {
     "q": "What do you do?",
     "cards": [
      "7d",
      "6s"
     ],
     "up": "4h",
     "options": [
      "Hit",
      "Stand",
      "Double"
     ],
     "answer": 1,
     "why": "A stiff hand against a weak card."
    },
    {
     "q": "What do you do?",
     "cards": [
      "8h",
      "2c"
     ],
     "up": "7s",
     "options": [
      "Double",
      "Hit",
      "Stand"
     ],
     "answer": 0,
     "why": "10 against 2 to 9 is a double."
    },
    {
     "q": "What do you do?",
     "cards": [
      "6c",
      "3d"
     ],
     "up": "7h",
     "options": [
      "Stand",
      "Double",
      "Hit"
     ],
     "answer": 2,
     "why": "9 is a double only against 3 to 6. Against a 7 you hit."
    },
    {
     "q": "What do you do?",
     "cards": [
      "Tc",
      "2h"
     ],
     "up": "2s",
     "options": [
      "Stand",
      "Hit",
      "Double"
     ],
     "answer": 1,
     "why": "12 against a 2 is one of the two exceptions."
    },
    {
     "q": "The square says surrender, but your table does not offer it. What do you do with 16 against a 10?",
     "cards": [
      "Tc",
      "6h"
     ],
     "up": "Ks",
     "options": [
      "Stand",
      "Double",
      "Hit"
     ],
     "answer": 2,
     "why": "If surrender is not possible, hit. That holds for all four squares."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "hard-spot-fourteen-nine",
   "title": "Fourteen against a 9",
   "about": "hard",
   "difficulty": 1,
   "hero": [
    "Td",
    "4h"
   ],
   "up": "9c",
   "bet": "$10",
   "story": "No surrender at this table. The dealer's 9 looks strong, and 6 of the 13 ranks bust you.",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "Both choices lose, and this one loses less: $43 of $100 against $54."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "The dealer busts only 23 times in 100. In all other cases 14 loses."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "Never add money to a stiff hand."
    }
   ],
   "lesson": "hard-stiff"
  },
  {
   "id": "hard-spot-twelve-three",
   "title": "Twelve against a 3",
   "about": "hard",
   "difficulty": 2,
   "hero": [
    "Ts",
    "2c"
   ],
   "up": "3d",
   "bet": "$10",
   "story": "A 3 is a weak card. The two players before you both stood on their stiff hands.",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "12 is the exception against 2 and 3. Only a ten busts you, and five ranks give you 17 to 21."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "ok",
     "why": "Close. It costs about $2 of every $100. With 13 or more it would be right."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "Twice the money on a hand that is behind."
    }
   ],
   "lesson": "hard-twelve"
  },
  {
   "id": "hard-spot-twelve-six",
   "title": "Twelve against a 6",
   "about": "hard",
   "difficulty": 1,
   "hero": [
    "9s",
    "3h"
   ],
   "up": "6d",
   "bet": "$10",
   "story": "You remember that 12 is special. Does that matter here?",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "ok",
     "why": "A small mistake of about $2 per $100. A ten would bust you while the dealer is in trouble."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "A weak dealer is a good reason to double strong hands. 12 is not one of them."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "best",
     "why": "The exception is only for 2 and 3. Against a 6 the dealer busts 42 times in 100, so wait."
    }
   ],
   "lesson": "hard-twelve"
  },
  {
   "id": "hard-spot-seventeen-ace",
   "title": "Seventeen against an ace",
   "about": "hard",
   "difficulty": 1,
   "hero": [
    "Th",
    "7c"
   ],
   "up": "Ad",
   "bet": "$10",
   "story": "The dealer has checked: no blackjack. Your 17 still does not look good.",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "9 of 13 ranks bust you. The loss grows from $48 to $56 of every $100."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "best",
     "why": "You lose often here, whatever you do. Standing loses least."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "The most expensive way to lose this hand."
    }
   ],
   "lesson": "hard-seventeen"
  },
  {
   "id": "hard-spot-ten-ten",
   "title": "Ten against a 10",
   "about": "hard",
   "difficulty": 2,
   "hero": [
    "6s",
    "4d"
   ],
   "up": "Tc",
   "bet": "$20",
   "story": "A 10 is a good start. You have a second bet in your hand already.",
   "options": [
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "You would get one card only, against a dealer who starts just as strong. The small win turns into a small loss."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "You are a small favorite, and with a hit you may draw again if the first card is low."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "10 beats nothing. No card can bust you, so take one."
    }
   ],
   "lesson": "hard-double"
  },
  {
   "id": "hard-spot-nine-four",
   "title": "Nine against a 4",
   "about": "hard",
   "difficulty": 1,
   "hero": [
    "5h",
    "4c"
   ],
   "up": "4s",
   "bet": "$10",
   "story": "9 is not much. But the dealer shows a 4.",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "It wins $14 of $100 on average. Doubling wins $20."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "9 can only win by a bust, and you can improve without risk."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "best",
     "why": "9 is a double against 3, 4, 5 and 6. The dealer busts 39 times in 100, and every ten gives you 19."
    }
   ],
   "lesson": "hard-double"
  },
  {
   "id": "hard-spot-sixteen-surrender",
   "title": "The worst hand there is",
   "about": "surrender",
   "difficulty": 1,
   "rules": {
    "ls": true
   },
   "hero": [
    "9d",
    "7h"
   ],
   "up": "Td",
   "bet": "$20",
   "story": "16 against a 10. The dealer has no blackjack, and the sign says that surrender is allowed.",
   "options": [
    {
     "label": "Surrender",
     "act": "surrender",
     "grade": "best",
     "why": "Half is gone, half is safe. No other choice loses less with this hand."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "It loses $54 of $100. The dealer has to bust to save you."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "Without surrender this would be right. Here it costs $3.50 more of every $100."
    }
   ],
   "lesson": "hard-surrender"
  },
  {
   "id": "hard-spot-fifteen-nine",
   "title": "Fifteen against a 9",
   "about": "surrender",
   "difficulty": 2,
   "rules": {
    "ls": true
   },
   "hero": [
    "Ts",
    "5c"
   ],
   "up": "9h",
   "bet": "$20",
   "story": "Surrender is allowed. 15 against a strong card, that sounds like a case for it.",
   "options": [
    {
     "label": "Surrender",
     "act": "surrender",
     "grade": "ok",
     "why": "Close. You lose $50 of $100 for sure, and a hit would lose $47."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "About $54 of $100 lost. The dealer busts only 23 times in 100."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "15 is only given up against a 10. Here a hit still loses a bit less than half."
    }
   ],
   "lesson": "hard-surrender"
  },
  {
   "id": "hard-spot-three-cards",
   "title": "Fifteen with three cards",
   "about": "hard",
   "difficulty": 1,
   "hero": [
    "5s",
    "4h",
    "6c"
   ],
   "up": "7d",
   "bet": "$10",
   "story": "You started with 9, took a card and now hold 15. The dealer still shows a 7.",
   "options": [
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "One card was not enough. Standing on 15 costs $10 more of every $100."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "Nothing has changed: a stiff hand against a strong card takes another one, until you have 17."
    }
   ],
   "lesson": "hard-stiff"
  },
  {
   "id": "hard-spot-eleven-ten",
   "title": "Eleven against a 10",
   "about": "hard",
   "difficulty": 2,
   "hero": [
    "7h",
    "4d"
   ],
   "up": "Js",
   "bet": "$20",
   "story": "The dealer has checked the hidden card and has no blackjack. You hold 11.",
   "options": [
    {
     "label": "Double",
     "act": "double",
     "grade": "best",
     "why": "The dealer cannot have blackjack any more. Nearly one card in three gives you 21, and you are clearly ahead."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "Good, but too careful. You win $12 of $100, and a double wins $18."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "11 cannot bust with one card. Always take at least one."
    }
   ],
   "lesson": "hard-double"
  }
 ]
});
