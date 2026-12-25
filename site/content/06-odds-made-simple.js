// Course 6: Odds made simple
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "odds-made-simple",
 "title": "Odds made simple",
 "level": "Intermediate",
 "tagline": "The numbers behind every choice.",
 "about": "Work out simple chances at the table, read what a choice is worth on average, and understand luck, betting systems and how long your money lasts.",
 "lessons": [
  {
   "id": "odds-chance",
   "title": "Chances from 13 ranks",
   "summary": "Count, divide, done",
   "minutes": 6,
   "goals": [
    "Read simple chances off the 13 ranks",
    "Know your chance of busting",
    "Multiply when two things must happen"
   ],
   "keep": [
    "There are 13 ranks, and 4 of them count 10. Count the ranks you want and divide by 13.",
    "Your total minus 8 is the number of ranks that bust you. With 16 that is 8 of 13."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You need no calculator at the table. The deck has 13 ranks, and almost every chance in blackjack can be counted on them."
    },
    {
     "t": "formula",
     "name": "Count and divide",
     "expr": "ranks that fit / 13",
     "lines": [
      "A card worth ten (10, J, Q, K): 4 of 13 = 31%",
      "An ace: 1 of 13 = 8%",
      "A 7, 8 or 9: 3 of 13 = 23%",
      "A 2 to 6: 5 of 13 = 38%"
     ]
    },
    {
     "t": "h",
     "text": "Will the next card bust you?"
    },
    {
     "t": "p",
     "text": "Take a hard 15. A 7 or anything higher is too much: 7, 8, 9, 10, jack, queen and king. That is 7 of 13 ranks, 54%. The other 6 keep you in the game."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "The shortcut",
     "text": "Your total minus 8 is the number of ranks that bust you. 12 gives 4 of 13, 14 gives 6 of 13, 16 gives 8 of 13. It works for every hard total from 12 to 20."
    },
    {
     "t": "widget",
     "id": "bust-chance",
     "total": 15
    },
    {
     "t": "h",
     "text": "Two things in a row"
    },
    {
     "t": "p",
     "text": "If two things must both happen, multiply. If one or the other is enough, add. A blackjack needs both: an ace and a ten. They can come in either order, so you add the two ways."
    },
    {
     "t": "formula",
     "name": "How often you get a blackjack",
     "expr": "ace, then ten + ten, then ace",
     "lines": [
      "1/13 × 4/13 = 4 of 169",
      "4/13 × 1/13 = 4 of 169",
      "Together 8 of 169 = 4.7%, once in 21 rounds"
     ]
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "How exact is this?",
     "text": "The cards on the table are missing from the shoe, so the true numbers move a little. You hold a 10 and a 6 against a 10: 30.4% of the other cards are tens, where the 13 ranks say 30.8%. For your decisions that is close enough."
    },
    {
     "t": "spot",
     "id": "odds-try-half",
     "title": "\"It is a coin flip\"",
     "about": "hard",
     "difficulty": 1,
     "hero": [
      "8c",
      "5h"
     ],
     "up": "Kd",
     "bet": "$10",
     "story": "You have 13 against a king. Your friend says: \"I would stay. Half of all cards bust you.\" What do you do?",
     "options": [
      {
       "label": "Stand, the risk is too high",
       "act": "stand",
       "grade": "mistake",
       "why": "The dealer busts only 23% of the time with a 10. In all other cases your 13 loses without a fight."
      },
      {
       "label": "Hit, only 5 of 13 cards bust me",
       "act": "hit",
       "grade": "best",
       "why": "13 minus 8 is 5, so 38% bust you. You lose $43 of $100 with a hit and $54 if you stand."
      }
     ],
     "lesson": "odds-chance"
    },
    {
     "t": "quiz",
     "q": "You double 11. How often do you end with 20 or 21?",
     "options": [
      "4 of 13, 31%",
      "5 of 13, 38%",
      "8 of 13, 62%"
     ],
     "answer": 1,
     "why": "A ten makes 21 and a 9 makes 20. That is 4 + 1 = 5 of 13 ranks."
    }
   ],
   "check": [
    {
     "q": "How often is the next card worth ten?",
     "options": [
      "Half of the time",
      "About 31% of the time",
      "About 8% of the time"
     ],
     "answer": 1,
     "why": "10, jack, queen and king: 4 of 13 ranks."
    },
    {
     "q": "You hold hard 16 and take a card. How often do you bust?",
     "options": [
      "8 of 13 times",
      "6 of 13 times",
      "10 of 13 times"
     ],
     "answer": 0,
     "why": "16 minus 8 is 8. Every card from 6 to king is too much."
    },
    {
     "q": "What is the chance that your first two cards are both worth ten?",
     "options": [
      "31%",
      "62%",
      "About 9%"
     ],
     "answer": 2,
     "why": "4/13 × 4/13 = 16 of 169, a little over 9%. Both must happen, so you multiply."
    },
    {
     "q": "Why are the real chances slightly different from the 13 ranks?",
     "options": [
      "The dealer removes some cards",
      "Cards on the table are missing from the shoe",
      "Red cards come more often"
     ],
     "answer": 1,
     "why": "With six decks the difference is tiny. It becomes interesting when you count cards."
    }
   ]
  },
  {
   "id": "odds-dealer-bust",
   "title": "When the dealer busts",
   "summary": "Why a 6 is worth so much to you",
   "minutes": 6,
   "goals": [
    "Know the bust rate for weak and strong cards",
    "Turn a bust rate into the value of standing",
    "Stop assuming a ten in the hole"
   ],
   "keep": [
    "With 2 to 6 the dealer busts about 4 times in 10, with 7 to ace about 2 times in 10, or a little more.",
    "The hidden card is a ten only 31 times in 100."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The dealer must draw to 17 and has no say in it. So for every open card you can know beforehand how often it ends in a bust."
    },
    {
     "t": "widget",
     "id": "dealer-bust"
    },
    {
     "t": "table",
     "head": [
      "Dealer shows",
      "17 or 18",
      "19 to 21",
      "Bust"
     ],
     "rows": [
      [
       "2",
       "28%",
       "37%",
       "35%"
      ],
      [
       "6",
       "27%",
       "31%",
       "42%"
      ],
      [
       "7",
       "51%",
       "23%",
       "26%"
      ],
      [
       "10",
       "24%",
       "53%",
       "23%"
      ],
      [
       "Ace",
       "38%",
       "46%",
       "17%"
      ]
     ],
     "caption": "6 decks, dealer stands on soft 17. For 10 and ace: after the check for blackjack."
    },
    {
     "t": "h",
     "text": "Why 5 and 6 are the worst cards"
    },
    {
     "t": "p",
     "text": "With a 6 the dealer often sits on a stiff total and must take one more card. Give it a ten in the hole: that is 16, and 8 of 13 ranks bust it. No player would like to play that hand, but the dealer has no choice."
    },
    {
     "t": "h",
     "text": "What standing is worth"
    },
    {
     "t": "p",
     "text": "With 12 to 16 you can only win if the dealer busts. So the bust rate tells you at once what standing brings."
    },
    {
     "t": "formula",
     "name": "Standing on a stiff hand, $100 bet",
     "expr": "busts won − the rest lost",
     "lines": [
      "Against a 6: 42 − 58 = you lose $16 on average",
      "Against a 7: 26 − 74 = you lose $48",
      "Against a 10: 23 − 77 = you lose $54"
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "\"The dealer has a ten under there\"",
     "text": "A ten is the most likely hidden value, and still it comes only 31% of the time. 69 times in 100 it is something else. Play the chart, which knows all the cases."
    },
    {
     "t": "widget",
     "id": "dealer-play",
     "up": 6
    },
    {
     "t": "spot",
     "id": "odds-try-weak-five",
     "title": "The dealer survives a lot",
     "about": "hard",
     "difficulty": 1,
     "hero": [
      "Jc",
      "4d"
     ],
     "up": "5s",
     "bet": "$10",
     "story": "You have 14 against a 5. The dealer has just made 21 from a 5 twice in a row, and you are getting nervous. What now?",
     "options": [
      {
       "label": "Stand",
       "act": "stand",
       "grade": "best",
       "why": "A 5 busts 42% of the time, no matter what happened before. You lose $16 of $100, and with a hit $32."
      },
      {
       "label": "Hit, the dealer is on a roll",
       "act": "hit",
       "grade": "mistake",
       "why": "The last rounds say nothing about this one. A hit doubles your average loss."
      }
     ],
     "lesson": "odds-dealer-bust"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Two numbers to remember",
     "text": "2 to 6: the dealer busts about 4 times in 10. 7 to ace: about 2 times in 10, or a little more. The rest of the hard chart follows from that."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Weak is still a favorite",
     "text": "Even with a 6 the dealer makes a hand 58 times in 100. That is why you still lose a little with 12 to 16, and why you want more money out with 9, 10 and 11."
    }
   ],
   "check": [
    {
     "q": "The dealer shows a 6. How often does it end in a bust?",
     "options": [
      "About 62%",
      "About 42%",
      "About 23%"
     ],
     "answer": 1,
     "why": "It is the weakest card of all, and still the dealer survives more often than not."
    },
    {
     "q": "You stand on 13 against a 7. When do you win?",
     "options": [
      "When the dealer has 17",
      "Only when the dealer busts",
      "When the dealer draws at least two cards"
     ],
     "answer": 1,
     "why": "13 beats no finished hand. The dealer busts 26% of the time with a 7, so you would hit here."
    },
    {
     "q": "How often is the hidden card worth ten?",
     "options": [
      "Almost always",
      "About half of the time",
      "A little under one third"
     ],
     "answer": 2,
     "why": "4 of 13 ranks. It is the most common value, but the other nine ranks together come far more often."
    },
    {
     "q": "Which open card gives the dealer the lowest bust rate?",
     "options": [
      "2",
      "10",
      "Ace"
     ],
     "answer": 2,
     "why": "17%. The ace can count 1 or 11, so the dealer has a safety net."
    }
   ]
  },
  {
   "id": "odds-expected-value",
   "title": "What a choice is worth",
   "summary": "One number for every decision",
   "minutes": 5,
   "goals": [
    "Explain expected value in your own words",
    "Work it out for a simple hand",
    "Choose the smallest loss without regret"
   ],
   "keep": [
    "The value of a choice is its average result, as if you made it thousands of times.",
    "Compare only the choices you have now. Sometimes the best one is the smallest loss."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Every choice has a price tag: the result you get on average when you make it thousands of times. With this number you can compare anything."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Expected value",
       "def": "The average result of a choice over very many tries, for each $100 you bet. Players say EV."
      }
     ]
    },
    {
     "t": "formula",
     "name": "A friendly coin",
     "expr": "win $11 or lose $10",
     "lines": [
      "Half of the time +$11, half of the time −$10",
      "($11 − $10) / 2 = +$0.50 per toss",
      "You may lose five times in a row, and it is still a good bet"
     ]
    },
    {
     "t": "h",
     "text": "The same with a blackjack hand"
    },
    {
     "t": "formula",
     "name": "Standing on 16 against a 6, $100 bet",
     "expr": "42 wins and 58 losses in 100 rounds",
     "lines": [
      "42 × $100 = +$4,200",
      "58 × $100 = −$5,800",
      "Together −$1,600, so −$16 a round"
     ]
    },
    {
     "t": "p",
     "text": "Is standing a bad choice then? No. Hitting would cost $43. Minus $16 is the best this hand has to offer. The chart always picks the highest number, even if all of them are below zero."
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "16",
     "up": 10
    },
    {
     "t": "table",
     "head": [
      "Your hand",
      "Best choice",
      "Average result for $100"
     ],
     "rows": [
      [
       "11 against a 6",
       "Double",
       "+$68"
      ],
      [
       "Two tens against a 6",
       "Stand",
       "+$70"
      ],
      [
       "Two 8s against a 6",
       "Split",
       "+$41"
      ],
      [
       "Two 8s against an ace",
       "Split",
       "−$36"
      ],
      [
       "12 against a 10",
       "Hit",
       "−$38"
      ],
      [
       "16 against a 10",
       "Surrender",
       "−$50"
      ]
     ],
     "caption": "Computed for 6 decks, with surrender."
    },
    {
     "t": "h",
     "text": "When more money is right"
    },
    {
     "t": "p",
     "text": "Doubling 11 against a 6 brings $68, hitting only $34. The second bet is worth as much as the first. That is the whole idea behind doubling and splitting: put more money out when every extra dollar has a plus in front of it."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Good decision, bad result",
     "text": "You double 11 against a 6, get a 2, and the dealer makes 18. You lost $200, and the double was still worth +$68. The result is luck. The decision is yours."
    },
    {
     "t": "spot",
     "id": "odds-try-more-out",
     "title": "Soft 18 against a 6",
     "about": "soft",
     "difficulty": 2,
     "hero": [
      "Ac",
      "7s"
     ],
     "up": "6h",
     "bet": "$10",
     "story": "You are ahead with 18, and the dealer is weak. Standing is worth +$28 of $100. What is worth more?",
     "options": [
      {
       "label": "Double",
       "act": "double",
       "grade": "best",
       "why": "+$38. You win a smaller share of the hands than by standing, but with twice the money on the table."
      },
      {
       "label": "Stand and enjoy it",
       "act": "stand",
       "grade": "mistake",
       "why": "You win nicely, but you leave $10 of $100 on the table every time."
      },
      {
       "label": "Hit",
       "act": "hit",
       "grade": "mistake",
       "why": "+$19. You draw a card like in a double, but without the second bet."
      }
     ],
     "lesson": "odds-expected-value"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Compare, then choose",
     "text": "Look only at the choices you have right now. The highest number wins, whether it is a big plus or the smallest minus."
    }
   ],
   "check": [
    {
     "q": "Choice A loses $30 on average, choice B loses $42. What do you do?",
     "options": [
      "Neither, both are bad",
      "A, because it loses less",
      "B, because it can win more"
     ],
     "answer": 1,
     "why": "The bet is already on the table. A saves you $12 compared with B."
    },
    {
     "q": "You made the right choice and lost. What went wrong?",
     "options": [
      "The chart does not work at this table",
      "You should have trusted your feeling",
      "Nothing, luck decides the single round"
     ],
     "answer": 2,
     "why": "Even the best choice loses often. Over thousands of rounds it loses the least."
    },
    {
     "q": "A bet wins $20 four times in 10 and loses $10 six times in 10. What is it worth?",
     "options": [
      "+$2 per bet",
      "−$2 per bet",
      "Exactly zero"
     ],
     "answer": 0,
     "why": "4 × 20 = 80, 6 × 10 = 60. That leaves +$20 in 10 bets, $2 each."
    },
    {
     "q": "When is a second bet on the same hand a good idea?",
     "options": [
      "When you have just lost",
      "When every extra dollar wins on average",
      "When the hand is very bad"
     ],
     "answer": 1,
     "why": "That is the reason for doubling and splitting. With a losing hand you would only add to the loss."
    }
   ]
  },
  {
   "id": "odds-close-calls",
   "title": "Close calls and costly ones",
   "summary": "Which mistakes really matter",
   "minutes": 6,
   "goals": [
    "Tell a close call from an expensive mistake",
    "Know which hands come up the most",
    "Learn the chart in the right order"
   ],
   "keep": [
    "The expensive mistakes are simple ones: not doubling 11, standing on soft 17, standing on 12 against a 10.",
    "A choice that costs less than $3 of $100 is a close call. Nobody has to argue about it."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Mistakes are not all the same. Some cost a few cents, others half a bet. If you know which is which, you learn faster and argue less."
    },
    {
     "t": "table",
     "head": [
      "Close call",
      "Best",
      "Second best"
     ],
     "rows": [
      [
       "15 against a 10",
       "Surrender, −$50.00",
       "Hit, −$50.30"
      ],
      [
       "12 against a 4",
       "Stand, −$20.80",
       "Hit, −$21.30"
      ],
      [
       "9 against a 2",
       "Hit, +$7.70",
       "Double, +$7.00"
      ],
      [
       "16 against a 10, no surrender",
       "Hit, −$53.50",
       "Stand, −$54.10"
      ],
      [
       "12 against a 3",
       "Hit, −$23.40",
       "Stand, −$25.20"
      ]
     ],
     "caption": "Average result for each $100 bet. If you mix these up, you hardly notice it in a year."
    },
    {
     "t": "table",
     "head": [
      "Costly mistake",
      "It costs you"
     ],
     "rows": [
      [
       "Hitting two aces against a 6, no split",
       "$49"
      ],
      [
       "Not doubling 11 against a 6",
       "$34"
      ],
      [
       "Standing on soft 17 against a 10",
       "$22"
      ],
      [
       "Standing on 12 against a 10",
       "$16"
      ],
      [
       "Hitting a hard 17 against a 10",
       "$16"
      ],
      [
       "Hitting 14 against a 6",
       "$15"
      ],
      [
       "Splitting tens against a 6",
       "$14"
      ]
     ],
     "caption": "For each $100 bet, every time it happens."
    },
    {
     "t": "h",
     "text": "How often it happens"
    },
    {
     "t": "p",
     "text": "A mistake gets expensive when it is big and common. 12 to 16 against a 10 comes up about once in 10 rounds. Two aces against a 6 come up once in 2,300. So your first worry is stiff hands."
    },
    {
     "t": "table",
     "head": [
      "Habit",
      "Extra cost for each $100 you bet"
     ],
     "rows": [
      [
       "Never risking a bust",
       "$3.56"
      ],
      [
       "Always splitting tens",
       "$3.21"
      ],
      [
       "Never doubling",
       "$1.37"
      ],
      [
       "Never splitting",
       "$0.57"
      ],
      [
       "Always taking insurance",
       "$0.28"
      ],
      [
       "Always standing on soft 18",
       "$0.06"
      ]
     ],
     "caption": "Compare: perfect play costs $0.33 where you may surrender, and $0.40 where you may not."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "12 to 16",
       "text": "Hit against 7 to ace, stand against 2 to 6."
      },
      {
       "title": "10 and 11",
       "text": "Double. This is where the money comes from."
      },
      {
       "title": "Aces, 8s and tens",
       "text": "Split the first two, never the third."
      },
      {
       "title": "Soft 17 and less",
       "text": "Never stand."
      },
      {
       "title": "Everything else",
       "text": "Soft doubles, small pairs, surrender. Nice to have, worth little each."
      }
     ]
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "12",
     "up": 3,
     "hands": [
      "12",
      "16",
      "9",
      "A7",
      "TT",
      "11"
     ]
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "A long argument about 70 cents",
     "text": "Players debate for hours if you should hit or stand with 16 against a 10. The difference is 70 cents for each $100. Someone who never doubles gives away twice as much, on average in every single round, and calls it bad luck."
    },
    {
     "t": "spot",
     "id": "odds-try-expensive",
     "title": "Which mistake is worse?",
     "about": "hard",
     "difficulty": 2,
     "hero": [
      "Td",
      "2h"
     ],
     "up": "Qs",
     "bet": "$10",
     "story": "You have 12 against a queen. You are afraid of a ten, and four ranks would bust you.",
     "options": [
      {
       "label": "Hit",
       "act": "hit",
       "grade": "best",
       "why": "Only 4 of 13 ranks bust you. You lose $38 of $100 and not $54. This hand comes often, so it pays to get it right."
      },
      {
       "label": "Stand",
       "act": "stand",
       "grade": "mistake",
       "why": "That is one of the expensive ones: $17 of $100, and 12 against a ten comes up about once in 40 rounds."
      }
     ],
     "lesson": "odds-close-calls"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "How the coach grades",
     "text": "If your choice costs less than $3 of $100, the coach says \"Close\". Above that it says \"Mistake\". The report after a session lists your weakest subject first."
    }
   ],
   "check": [
    {
     "q": "Which mistake costs the most each time it happens?",
     "options": [
      "Hitting 12 against a 4",
      "Hitting 11 against a 6 when you could double",
      "Standing on 16 against a 10"
     ],
     "answer": 1,
     "why": "The missed double costs $34 of $100. The other two are close calls."
    },
    {
     "q": "Why learn 12 to 16 first?",
     "options": [
      "They come up most and errors there are big",
      "They are the easiest to win",
      "The casino checks them"
     ],
     "answer": 0,
     "why": "Big and frequent is what makes a mistake expensive over an evening."
    },
    {
     "q": "You always stand on 16 against a 10, and surrender is not allowed. How bad is that?",
     "options": [
      "A disaster",
      "It doubles the house edge",
      "Hardly noticeable, it is a close call"
     ],
     "answer": 2,
     "why": "70 cents for each $100, in a hand that comes up less than twice in 100 rounds."
    },
    {
     "q": "Someone splits tens in every round. What does that cost?",
     "options": [
      "Nothing, two hands win more than one",
      "About $3 more for each $100 of bets",
      "About 30 cents more"
     ],
     "answer": 1,
     "why": "20 is one of the best hands you can get. Splitting it always costs about eight times as much as the whole house edge."
    }
   ]
  },
  {
   "id": "odds-swings",
   "title": "Luck and swings",
   "summary": "Why one evening proves nothing",
   "minutes": 5,
   "goals": [
    "Know how far luck can carry you",
    "Expect losing streaks",
    "Judge your play without looking at the result"
   ],
   "keep": [
    "One evening proves nothing. Judge your decisions, not your result.",
    "Nothing is ever due. After eight losses your chance in the next round is the same as before."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "One evening says almost nothing about how well you play. Luck moves your money much further than skill does. Only after tens of thousands of rounds is it the other way around."
    },
    {
     "t": "formula",
     "name": "How far luck reaches",
     "expr": "1.15 bets × square root of the rounds",
     "lines": [
      "70 rounds, one hour: about 10 bets",
      "210 rounds, one evening: about 17 bets",
      "2,100 rounds, ten evenings: about 53 bets"
     ]
    },
    {
     "t": "p",
     "text": "Two results out of three end within that distance of the average, up or down. One in twenty ends more than twice as far away. With $10 bets an evening that ends $170 down is ordinary, and one that ends $330 down happens now and then."
    },
    {
     "t": "widget",
     "id": "swings",
     "rounds": 200,
     "bet": 10
    },
    {
     "t": "h",
     "text": "Losing streaks are normal"
    },
    {
     "t": "table",
     "head": [
      "Losses in a row, ties skipped",
      "In one hour",
      "In an evening"
     ],
     "rows": [
      [
       "5",
       "73%",
       "98%"
      ],
      [
       "6",
       "47%",
       "86%"
      ],
      [
       "8",
       "15%",
       "41%"
      ],
      [
       "10",
       "4%",
       "13%"
      ]
     ],
     "caption": "How often it happens at least once. Simulation of perfect play, 70 and 210 rounds."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Nothing is ever due",
     "text": "After eight losses your chance in the next round is the same as before. The cards do not try to make things even. That idea has emptied more pockets than any rule on the sign."
    },
    {
     "t": "h",
     "text": "The long run"
    },
    {
     "t": "table",
     "head": [
      "$10 bets",
      "Average cost",
      "Luck, two times out of three"
     ],
     "rows": [
      [
       "1 evening",
       "$8",
       "up to $170 either way"
      ],
      [
       "10 evenings",
       "$85",
       "up to $530 either way"
      ],
      [
       "100 evenings",
       "$850",
       "up to $1,670 either way"
      ],
      [
       "1,000 evenings",
       "$8,500",
       "up to $5,300 either way"
      ]
     ],
     "caption": "The cost grows with every round. Luck grows much more slowly. In the end the edge wins."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "A lucky friend",
     "text": "Somebody wins five evenings in a row and tells you about a secret method. With ordinary good play that happens to about 1 player in 44. In a large group of friends there is always one."
    },
    {
     "t": "spot",
     "id": "odds-try-eight-losses",
     "title": "Eight in a row",
     "about": "bet",
     "difficulty": 1,
     "line": "Bets of $10, 22 bets left, one hour to go",
     "story": "You have lost eight rounds in a row and played every hand right. What is the best next step?",
     "options": [
      {
       "label": "Raise to $40 to win it back",
       "grade": "mistake",
       "why": "Then you hold 5 bets where you had 22. One more ordinary bad run and the evening is over."
      },
      {
       "label": "Go on with $10, or stop if you want to",
       "grade": "best",
       "why": "The streak changes nothing. Your money still fits the time you planned, and so does the bet."
      },
      {
       "label": "Change to another table",
       "grade": "ok",
       "why": "It does not help the odds, but it does not hurt either. A short walk can be good for your mood."
      }
     ],
     "lesson": "odds-swings"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Count decisions",
     "text": "Ask yourself after a session: how many choices were right? That is the part you control. The practice tables show it as a percentage."
    }
   ],
   "check": [
    {
     "q": "You play perfectly for one evening and lose $180 with $10 bets. What does that tell you?",
     "options": [
      "You made mistakes",
      "The table was bad",
      "Almost nothing"
     ],
     "answer": 2,
     "why": "A swing of 17 bets up or down is ordinary for 210 rounds."
    },
    {
     "q": "You have lost six times in a row. How are your chances in the next round?",
     "options": [
      "Better, a win is due",
      "The same as always",
      "Worse, the table is cold"
     ],
     "answer": 1,
     "why": "Only the cards left in the shoe matter, and they do not know who has been winning."
    },
    {
     "q": "What grows faster over the years?",
     "options": [
      "The average cost",
      "The swings",
      "Both grow at the same speed"
     ],
     "answer": 0,
     "why": "100 times as many rounds cost 100 times as much, while the swings grow only 10 times as large."
    },
    {
     "q": "How do you find out if you play well?",
     "options": [
      "By the money at the end of the evening",
      "By the longest winning streak",
      "By the share of right decisions"
     ],
     "answer": 2,
     "why": "Results need thousands of rounds to mean something. Decisions can be checked one by one."
    }
   ]
  },
  {
   "id": "odds-systems",
   "title": "Why betting systems fail",
   "summary": "They move the luck around, and the price stays",
   "minutes": 6,
   "goals": [
    "Explain why doubling after losses goes wrong",
    "See what a system can and cannot change",
    "Know the only good reason for a bigger bet"
   ],
   "keep": [
    "A betting system moves the luck around. The price of the game stays the same.",
    "The only good reason for a bigger bet is that the cards that are left favor you."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Raise after a loss, raise after a win, stop at a round number: such systems are as old as casinos. They change how an evening feels. They cannot change what it costs."
    },
    {
     "t": "h",
     "text": "Double after every loss"
    },
    {
     "t": "p",
     "text": "The idea sounds perfect. You bet $10. If you lose, you bet $20, then $40, and so on. The first win gets everything back plus $10. And a win has to come at some point. Players call this system the **Martingale**."
    },
    {
     "t": "table",
     "head": [
      "Losses in a row",
      "Lost so far",
      "Next bet"
     ],
     "rows": [
      [
       "1",
       "$10",
       "$20"
      ],
      [
       "3",
       "$70",
       "$80"
      ],
      [
       "5",
       "$310",
       "$320"
      ],
      [
       "6",
       "$630",
       "$640"
      ]
     ],
     "caption": "After six losses you would bet $640 to be $10 ahead. A table with a $500 limit does not accept that."
    },
    {
     "t": "widget",
     "id": "doubling-up"
    },
    {
     "t": "p",
     "text": "Six losses in a row are not rare. With this system and $630 in your pocket about half of all tries come to that point within an hour. One such run costs as much as 63 small wins."
    },
    {
     "t": "h",
     "text": "Why no system can win"
    },
    {
     "t": "formula",
     "name": "The price does not care about the order",
     "expr": "all bets together × house edge",
     "lines": [
      "70 rounds of $10: $700 × 0.4% = $2.80",
      "Doubling after losses, same hour: about $1,600 × 0.4% = $6.40",
      "A sum of losing bets is always a losing sum"
     ]
    },
    {
     "t": "table",
     "head": [
      "System",
      "What it does to your evening"
     ],
     "rows": [
      [
       "Double after a loss",
       "Many small wins, then one crash"
      ],
      [
       "Raise after a win",
       "Many small losses, now and then a nice run"
      ],
      [
       "One more after a loss, one less after a win",
       "A slower version of the crash"
      ],
      [
       "Stop at +$50",
       "Often a small win, sometimes a long bad evening"
      ]
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Bigger bets to get even",
     "text": "Most people never plan a system. They slide into one, late in the evening, when they want their money back. If you notice it, stop and take a break."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "The only good reason",
     "text": "Bet more when the cards that are left favor you. That is what card counting finds out. A system looks at your last results, and the cards do not know them."
    },
    {
     "t": "spot",
     "id": "odds-try-sixty-three",
     "title": "\"It always works\"",
     "about": "bet",
     "difficulty": 2,
     "line": "Base bet $10, table limit $500",
     "story": "A colleague doubles after every loss and has won $10 at a time all week. \"It has never failed!\" What do you tell them?",
     "options": [
      {
       "label": "One bad run takes it all back",
       "grade": "best",
       "why": "Six losses in a row cost $630. In 3 hours of play such a run comes in most evenings."
      },
      {
       "label": "Good, but start with $5",
       "grade": "mistake",
       "why": "Then you reach the limit one step later. The crash comes half as often and eats twice as many of the small wins."
      },
      {
       "label": "It works as long as there is no limit",
       "grade": "mistake",
       "why": "Then your own money is the limit. Ten losses in a row would mean a next bet of $10,240."
      }
     ],
     "lesson": "odds-systems"
    }
   ],
   "check": [
    {
     "q": "You double after every loss, starting with $5. You lose 5 times. How much is gone?",
     "options": [
      "$80",
      "$155",
      "$25"
     ],
     "answer": 1,
     "why": "5 + 10 + 20 + 40 + 80 = 155. The next bet would be $160, to win $5 in the end."
    },
    {
     "q": "What can a betting system change?",
     "options": [
      "The house edge you pay on each bet",
      "How often you win a hand",
      "How wins and losses are spread out"
     ],
     "answer": 2,
     "why": "The average cost always stays bets times edge. Only the shape changes."
    },
    {
     "q": "Why does doubling after losses cost more per hour than flat bets?",
     "options": [
      "You put more money on the table",
      "The dealer gets better cards",
      "You play fewer rounds"
     ],
     "answer": 0,
     "why": "In an hour it is more than twice as much. The house takes its share of every dollar."
    },
    {
     "q": "When is a bigger bet a good idea?",
     "options": [
      "After three losses in a row",
      "After three wins in a row",
      "When many tens and aces are left"
     ],
     "answer": 2,
     "why": "Then you have a real edge. How to know that is the subject of the next course."
    }
   ]
  },
  {
   "id": "odds-bankroll",
   "title": "How long your money lasts",
   "summary": "Bets, time and risk",
   "minutes": 5,
   "goals": [
    "Find a bet that fits your money",
    "Know the risk of running out early",
    "Plan more than one evening"
   ],
   "keep": [
    "30 bets get you through 3 hours in more than 9 of 10 evenings. For one hour 20 are enough.",
    "Twice the bet means half as many bets, and a much bigger risk of going home early."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "How much money do you need for an evening? There is a clear answer. It depends on your bet, on the time you want to play and on how much risk is fine for you."
    },
    {
     "t": "table",
     "head": [
      "Bets you bring",
      "1 hour",
      "2 hours",
      "3 hours"
     ],
     "rows": [
      [
       "6",
       "56%",
       "68%",
       "74%"
      ],
      [
       "10",
       "31%",
       "49%",
       "57%"
      ],
      [
       "20",
       "4%",
       "16%",
       "24%"
      ],
      [
       "30",
       "under 1%",
       "3%",
       "8%"
      ],
      [
       "40",
       "under 1%",
       "under 1%",
       "2%"
      ]
     ],
     "caption": "How often everything is gone before the time is up. Simulation of perfect play, 70 rounds an hour."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "30 bets for an evening",
     "text": "With 30 bets you get through 3 hours in more than 9 of 10 evenings. For a single hour 20 are enough."
    },
    {
     "t": "widget",
     "id": "budget",
     "money": 300,
     "hours": 3,
     "bet": 10
    },
    {
     "t": "h",
     "text": "From money to bet"
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Start with the money you can lose",
       "text": "It comes from your fun money, never from rent or savings."
      },
      {
       "title": "Divide by 30",
       "text": "$240 / 30 = $8."
      },
      {
       "title": "Go down to the next minimum bet",
       "text": "$8 means a $5 table. A $10 table is all right for a shorter evening."
      },
      {
       "title": "No table fits?",
       "text": "Play for one hour, or skip it. Do not squeeze a small budget into a big bet."
      }
     ]
    },
    {
     "t": "h",
     "text": "More than one evening"
    },
    {
     "t": "p",
     "text": "On a trip, split the money before you leave: three evenings, three envelopes. If one is empty, the other two stay closed. Over a year with 12 evenings and $10 bets, good play costs about $100. Luck can add or take away about $580."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "The bet that eats your time",
     "text": "If you double your bet, your money lasts only half as many bets. $200 are 20 bets of $10 or 10 bets of $20. The risk of being out within an hour jumps from 4% to 31%."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Going home early",
     "text": "If you stop after a nice win, your odds do not improve. But you pay for fewer rounds, and you keep a good memory. Both are fine reasons."
    },
    {
     "t": "spot",
     "id": "odds-try-two-hundred",
     "title": "$200 and a $15 table",
     "about": "bet",
     "difficulty": 2,
     "line": "Budget $200, plan: 3 hours",
     "story": "The only table with 3 to 2 has a $15 minimum tonight. What is the sensible plan?",
     "options": [
      {
       "label": "Play one hour, then decide",
       "grade": "best",
       "why": "13 bets are enough for an hour in about 4 of 5 cases. For 3 hours it would be a coin flip."
      },
      {
       "label": "Play all 3 hours as planned",
       "grade": "mistake",
       "why": "With 13 bets you run out early in almost half of such evenings."
      },
      {
       "label": "Come back when the minimum is lower",
       "grade": "ok",
       "why": "Perfectly fine. A quiet afternoon often has $5 or $10 tables with the same rules."
      }
     ],
     "lesson": "odds-bankroll"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "The session guard",
     "text": "Enter money, bet and time in the school's session guard before you leave. It works out the same risk, keeps an eye on the clock and tells you when your limit is reached."
    }
   ],
   "check": [
    {
     "q": "You have $450 for an evening of 3 hours. Which bet fits?",
     "options": [
      "$15",
      "$45",
      "$50"
     ],
     "answer": 0,
     "why": "450 / 30 = 15. With $45 you would only have 10 bets, and more than half of such evenings end early."
    },
    {
     "q": "You bring 10 bets for 3 hours. How often are you broke before the end?",
     "options": [
      "Almost never",
      "About 1 time in 10",
      "More than half of the time"
     ],
     "answer": 2,
     "why": "57%, and that is with perfect play."
    },
    {
     "q": "You are ahead and go home early. What does that do to the house edge?",
     "options": [
      "It turns into an edge for you",
      "Nothing, but you pay for fewer rounds",
      "It gets bigger"
     ],
     "answer": 1,
     "why": "The edge per bet is always the same. Fewer bets simply cost less."
    },
    {
     "q": "What is the smartest thing to do before a trip with three evenings?",
     "options": [
      "Bring it all to the first evening",
      "Split the money into three parts at home",
      "Leave the budget open"
     ],
     "answer": 1,
     "why": "One unlucky evening then cannot spoil the other two."
    }
   ]
  },
  {
   "id": "odds-two-hands",
   "title": "Two hands at once",
   "summary": "Twice the price, but not twice the swings",
   "minutes": 5,
   "goals": [
    "Know what a second hand costs",
    "Compare one big bet with two small ones",
    "See why card counters like it"
   ],
   "keep": [
    "Two hands cost twice as much as one, and the swings grow by about two thirds.",
    "Two hands of half your bet cost the same as one hand, and luck pulls less hard."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "At a quiet table you may bet on two boxes and play two hands in the same round. Some players do it for luck, some for fun, and some because they count. Here is what it really does to your money."
    },
    {
     "t": "h",
     "text": "The price doubles"
    },
    {
     "t": "p",
     "text": "Each hand loses the same small share of its bet as before. The dealer does not play worse because you sit there twice. So two hands of $10 cost twice as much as one, and your money has to last for twice as many bets."
    },
    {
     "t": "table",
     "head": [
      "100 rounds",
      "Average cost",
      "Luck, two times out of three"
     ],
     "rows": [
      [
       "One hand of $10",
       "$4",
       "up to $115 either way"
      ],
      [
       "Two hands of $10",
       "$8",
       "up to $190 either way"
      ],
      [
       "Two hands of $5",
       "$4",
       "up to $95 either way"
      ]
     ],
     "caption": "Simulation of 3.6 million rounds, both hands played by the chart, 6 decks."
    },
    {
     "t": "h",
     "text": "The swings grow by less"
    },
    {
     "t": "p",
     "text": "Both hands meet the same dealer. When the dealer busts, both of them can win, and against a dealer's 20 both usually lose. But your own cards are different. In about 24 of 100 rounds one hand wins and the other one loses. So your money swings about two thirds more, and not twice as much."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Two small ones instead of a big one",
     "text": "Two hands of $5 cost the same as one hand of $10, and the swings are smaller. If the minimum allows it, this is the friendly way to play two hands."
    },
    {
     "t": "quiz",
     "q": "You always bet $10 on one hand. What happens if you play two hands of $10 from now on?",
     "options": [
      "One hand pays for the other, so the price stays the same",
      "On average you pay twice as much",
      "You win more hands, so it gets cheaper"
     ],
     "answer": 1,
     "why": "Every bet costs the same small share, and now you make twice as many of them. A second hand never makes the first one better."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "A second hand against bad luck",
     "text": "After a few losses some players add a second hand to change the order of the cards. Every order is equally likely, so the new one is not better and not worse. You only have more money on the table."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Why card counters like it",
     "text": "With a good count you want more money in play, but one big bet brings big swings. Two hands of $75 are about as risky as one hand of $100, and $150 work for you instead of $100."
    },
    {
     "t": "p",
     "text": "Two hands need two free boxes. Many casinos also ask for a higher minimum bet on each of them, because the second box is a seat they could give to somebody else. Ask the dealer before you put your chips down."
    },
    {
     "t": "spot",
     "id": "odds-try-two-boxes",
     "title": "A quiet table",
     "about": "bet",
     "difficulty": 1,
     "line": "Minimum $10, and you bet $20 a round",
     "story": "You are alone with the dealer and would like to try two hands. You brought $600, which is 30 of your bets. How do you do it?",
     "options": [
      {
       "label": "Two hands of $20",
       "grade": "mistake",
       "why": "That is $40 a round. The evening costs twice as much on average, and your $600 are only 15 rounds of bets."
      },
      {
       "label": "Two hands of $10",
       "grade": "best",
       "why": "It is still $20 a round, so the price stays the same. And your money swings about 17% less than with one hand of $20."
      },
      {
       "label": "One hand of $20, as before",
       "grade": "ok",
       "why": "Nothing wrong with that. You make fewer decisions, and the swings are a little bigger."
      }
     ],
     "lesson": "odds-two-hands"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Try it here",
     "text": "Open the settings at the practice table and choose two hands. The coach looks at every decision, first at one hand and then at the other."
    }
   ],
   "check": [
    {
     "q": "You change from one hand of $10 to two hands of $10. What happens to the average cost?",
     "options": [
      "It stays the same",
      "It grows by half",
      "It doubles"
     ],
     "answer": 2,
     "why": "100 rounds cost about $8 instead of $4. Twice the bets, twice the price."
    },
    {
     "q": "Why do two hands not swing twice as much as one?",
     "options": [
      "Your own cards differ, so one hand can pay for the other",
      "The dealer busts more often against two hands",
      "You win every second hand"
     ],
     "answer": 0,
     "why": "The dealer's cards are the same for both hands, yours are not. In 100 rounds luck reaches about $190, and not $230."
    },
    {
     "q": "You bet $20 a round. Which plan has the same price and smaller swings?",
     "options": [
      "One hand of $40",
      "Two hands of $10",
      "Two hands of $20"
     ],
     "answer": 1,
     "why": "It is $20 a round in both cases. Split over two hands the money moves less."
    },
    {
     "q": "You have lost four rounds. A friend says: take a second hand, that changes the cards! What does it really change?",
     "options": [
      "The next cards get better",
      "The dealer busts more often",
      "Only how much you bet"
     ],
     "answer": 2,
     "why": "Nobody knows the next cards, and every order is equally likely. A second hand only puts more money on the table."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "odds-spot-fifteen-two",
   "title": "15 against a 2",
   "about": "hard",
   "difficulty": 1,
   "hero": [
    "9s",
    "6h"
   ],
   "up": "2d",
   "bet": "$10",
   "story": "A 2 looks harmless. The dealer busts 35% of the time with it. A card busts your 15 in 7 of 13 cases.",
   "options": [
    {
     "label": "Stand",
     "act": "stand",
     "grade": "best",
     "why": "35 − 65 is −$29 of $100. Hitting would cost $42."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "54% of all cards bust you at once. You lose $42 of $100, and $29 if you stand."
    }
   ],
   "lesson": "odds-dealer-bust"
  },
  {
   "id": "odds-spot-queens",
   "title": "Two hands or one?",
   "about": "pair",
   "difficulty": 1,
   "hero": [
    "Qd",
    "Kc"
   ],
   "up": "6c",
   "bet": "$20",
   "story": "20 against a 6. Splitting would give you two hands, each worth +$28 of $100. Keeping them together is worth +$70.",
   "options": [
    {
     "label": "Split",
     "act": "split",
     "grade": "mistake",
     "why": "Both hands would be good, and together they are still worth less than the 20 you already have."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "best",
     "why": "One hand at +$70 beats two at +$28 each. Together the two would only bring $57."
    }
   ],
   "lesson": "odds-expected-value"
  },
  {
   "id": "odds-spot-four-double",
   "title": "Soft 18 against a 4",
   "about": "soft",
   "difficulty": 2,
   "hero": [
    "Ah",
    "7c"
   ],
   "up": "4s",
   "bet": "$10",
   "story": "Standing is worth +$18 of $100, a double +$25, a hit +$13. The dealer busts 40% of the time.",
   "options": [
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "You are happy with 18 and miss $7 of every $100. That is a big share of what the hand is worth."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "best",
     "why": "You have a small lead and a weak dealer. A second bet makes the most of it."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "If you want a card here, take it with a double."
    }
   ],
   "lesson": "odds-expected-value"
  },
  {
   "id": "odds-spot-twelve-three",
   "title": "How bad is it?",
   "about": "hard",
   "difficulty": 2,
   "hero": [
    "Tc",
    "2d"
   ],
   "up": "3h",
   "bet": "$10",
   "story": "12 against a 3. The dealer busts 37% of the time, a ten busts you 31% of the time.",
   "options": [
    {
     "label": "Stand",
     "act": "stand",
     "grade": "ok",
     "why": "A close call. It costs $2 of $100. Learn the exception, but do not lose any sleep over it."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "Twice the money with a losing hand costs you $47 of $100."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "−$23 of $100, and standing is −$25. The dealer busts a bit too rarely to wait."
    }
   ],
   "lesson": "odds-close-calls"
  },
  {
   "id": "odds-spot-soft-seventeen",
   "title": "17 with an ace",
   "about": "soft",
   "difficulty": 2,
   "hero": [
    "Ad",
    "6s"
   ],
   "up": "Tc",
   "bet": "$10",
   "story": "The dealer shows a 10 and has no blackjack. Your neighbor says: \"17 is 17, stay.\"",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "−$20 of $100, and standing is −$42. This is one of the expensive mistakes at real tables."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "You lose $42 of $100 and could take a card for free."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "Against a 10 you do not want twice the money out."
    }
   ],
   "lesson": "odds-close-calls"
  },
  {
   "id": "odds-spot-winnings",
   "title": "\"Now I play with their money\"",
   "about": "bet",
   "difficulty": 1,
   "line": "Up $120 after one hour, bets of $10",
   "story": "You planned three hours with $10 bets. After one hour you are $120 ahead. Your friend says: \"Raise to $50, it is the casino's money!\"",
   "options": [
    {
     "label": "Raise to $50 a round",
     "grade": "mistake",
     "why": "The win would be 2 bets of $50, gone in a minute. And the average cost per round is five times as high."
    },
    {
     "label": "Put it all on Perfect Pairs",
     "grade": "mistake",
     "why": "That bet keeps 6.1%, fifteen times the edge of the main game."
    },
    {
     "label": "Keep betting $10, or take the win home",
     "grade": "best",
     "why": "The $120 belong to you. Every bet costs the same share, no matter where the money comes from."
    }
   ],
   "lesson": "odds-swings"
  },
  {
   "id": "odds-spot-sixty-left",
   "title": "Six bets left",
   "about": "bet",
   "difficulty": 2,
   "line": "$60 left, about one hour until you want to go",
   "story": "You sit at a $10 table. At the next table, with the same rules, the minimum is $5. You would like to play until your friends are ready.",
   "options": [
    {
     "label": "Stay and see how it goes",
     "grade": "ok",
     "why": "Possible, but the money lasts less than half of the time. It must be fine for you if it is over in ten minutes."
    },
    {
     "label": "Move to the $5 table",
     "grade": "best",
     "why": "12 bets last an hour in about 3 of 4 cases. With 6 bets you are out early more than half of the time."
    },
    {
     "label": "Bet all $60 at once",
     "grade": "mistake",
     "why": "Then your hour is one round. And you could not double or split if the hand calls for it."
    }
   ],
   "lesson": "odds-bankroll"
  },
  {
   "id": "odds-spot-thirtytwo",
   "title": "The fifth loss",
   "about": "bet",
   "difficulty": 2,
   "line": "Lost so far: $10, $20, $40, $80, $160",
   "story": "Without noticing it, you have doubled your bet after every loss. $310 are gone. The next bet would be $320. What now?",
   "options": [
    {
     "label": "Stop and take a break",
     "grade": "best",
     "why": "The next round has the same odds as the first one, with 32 times the money at risk. That is a good moment to walk away."
    },
    {
     "label": "Go back to $10",
     "grade": "ok",
     "why": "Much better than $320. A break first would be better still, because you are playing to get even."
    },
    {
     "label": "Bet $320, now a win must come",
     "grade": "mistake",
     "why": "You lose about 53 of 100 rounds that are not ties, this one too. Then $630 would be gone."
    }
   ],
   "lesson": "odds-systems"
  },
  {
   "id": "odds-spot-eleven-result",
   "title": "The double went wrong",
   "about": "hard",
   "difficulty": 1,
   "hero": [
    "9c",
    "2h"
   ],
   "up": "5d",
   "bet": "$10",
   "story": "In the last round you doubled 11 against a 5, got a 3 and lost $20. Now you have 11 against a 5 again.",
   "options": [
    {
     "label": "Double again",
     "act": "double",
     "grade": "best",
     "why": "+$62 of $100 on average, every time. The last card has nothing to do with this one."
    },
    {
     "label": "Just hit this time",
     "act": "hit",
     "grade": "mistake",
     "why": "+$31. You would give up half of the value because of a memory."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "With 11 no card can bust you. Always take at least one."
    }
   ],
   "lesson": "odds-expected-value"
  }
 ]
});
