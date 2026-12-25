// Course 10: Other games of 21
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "other-games",
 "title": "Other games of 21",
 "level": "Extra",
 "tagline": "Every gift has a price.",
 "about": "Spanish 21, Free Bet, Switch and Double Exposure: what they give you, how they take it back, and which plays change. And which of them is worth an evening.",
 "lessons": [
  {
   "id": "other-gifts",
   "title": "Every gift has a price",
   "summary": "How to read a game you do not know",
   "minutes": 6,
   "goals": [
    "Know the four best-known other games",
    "Find the rule that pays for the gift",
    "Judge a new table in a minute"
   ],
   "keep": [
    "Every gift has a price. Look for the rule that pays for it: lost ties, a 22 that is a push, or missing tens.",
    "No chart, no big bet."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "At some tables you may swap cards, double for free or see both cards of the dealer. It sounds too good to be true. Somewhere on the sign there is always a rule that takes the gift back."
    },
    {
     "t": "table",
     "head": [
      "Game",
      "What you get",
      "What you pay with",
      "House edge"
     ],
     "rows": [
      [
       "Spanish 21",
       "Your 21 always wins, and many hands pay extra",
       "The tens are taken out of the cards",
       "0.4% to 0.8%"
      ],
      [
       "Blackjack Switch",
       "You swap cards between two hands",
       "A blackjack pays 1 to 1, a dealer's 22 is a push",
       "0.6%"
      ],
      [
       "Free Bet",
       "The house pays for your doubles and splits",
       "A dealer's 22 is a push",
       "1.0%"
      ],
      [
       "Double Exposure",
       "You see both cards of the dealer",
       "The dealer wins the ties, a blackjack pays 1 to 1",
       "0.7% to 1.5%"
      ]
     ],
     "caption": "Published figures from Wizard of Odds for 6 or 8 decks, and only for people who know the right plays of that game. The normal table of this school has 0.4%."
    },
    {
     "t": "h",
     "text": "What the small rules cost"
    },
    {
     "t": "p",
     "text": "Three rules pay for almost every gift. At a normal table, each of them alone would be a reason to leave."
    },
    {
     "t": "table",
     "head": [
      "Rule",
      "What it takes from you"
     ],
     "rows": [
      [
       "A blackjack pays 1 to 1 instead of 3 to 2",
       "About $2.30 of every $100"
      ],
      [
       "The dealer's 22 is a push",
       "About $7 of every $100"
      ],
      [
       "The dealer wins all ties",
       "About $9 of every $100"
      ]
     ],
     "caption": "A blackjack comes once in 21 hands, a dealer's 22 in 7 of 100 rounds, a tie in 9 of 100."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "A sum you can do yourself",
     "text": "A tie comes about 9 times in 100 rounds. Normally you get your bet back. If the dealer takes it instead, you lose 9 more bets in 100 rounds. That is 9%."
    },
    {
     "t": "h",
     "text": "Four questions for any new game"
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "What does a blackjack pay?",
       "text": "3 to 2 is the normal price. Anything less has to be made up somewhere else."
      },
      {
       "title": "Who gets the ties, and what happens at 22?",
       "text": "These two lines cost the most, and they are easy to miss."
      },
      {
       "title": "Are cards missing?",
       "text": "Without the tens you get fewer blackjacks, and your doubles bring less."
      },
      {
       "title": "Do I know the plays?",
       "text": "Every one of these games has its own chart. With the normal one, even a good game gets expensive."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "No chart, no big bet",
     "text": "A house edge on paper is for people who know every play. If you do not, watch, or stay at the smallest bet."
    },
    {
     "t": "quiz",
     "q": "A sign says: \"Blackjack pays 2 to 1! The dealer wins all ties.\" Is that a good table?",
     "options": [
      "Yes, 2 to 1 is better than 3 to 2",
      "No, the ties cost far more than the better blackjack brings",
      "The two rules cancel each other out"
     ],
     "answer": 1,
     "why": "2 to 1 is worth about 2.3%: half a bet more, once in about 22 hands. The lost ties cost about 9%."
    },
    {
     "t": "spot",
     "id": "other-try-ties",
     "title": "Two signs",
     "about": "table",
     "difficulty": 1,
     "line": "Table A: blackjack pays 6 to 5. Table B: blackjack pays 2 to 1, the dealer wins all ties.",
     "story": "Everything else is the same, and both tables start at $10. Your friends want to sit down at one of the two.",
     "options": [
      {
       "label": "Table A",
       "grade": "best",
       "why": "6 to 5 is a bad deal and costs you about 1.4%. But at the other table the ties cost about 9%, and the better blackjack gives back only 2.3% of it."
      },
      {
       "label": "Table B",
       "grade": "mistake",
       "why": "The big number on the sign is the bait. You get a blackjack once in 21 hands, but a tie once in 11."
      },
      {
       "label": "It makes no difference",
       "grade": "mistake",
       "why": "It does: at table B you lose about four times as much per hour."
      }
     ],
     "lesson": "other-gifts"
    }
   ],
   "check": [
    {
     "q": "A game pays 1 to 1 for a blackjack. What does that cost you on average?",
     "options": [
      "About 0.2%",
      "About 2.3%",
      "About 10%"
     ],
     "answer": 1,
     "why": "Half a bet less, once in about 22 hands. Something else has to make up for that."
    },
    {
     "q": "The sign says: \"Dealer 22 pushes.\" You stand on 18, the dealer ends with 22. What happens?",
     "options": [
      "You win",
      "You lose",
      "You get your bet back"
     ],
     "answer": 2,
     "why": "Everywhere else you would win. This one line costs about 7% and pays for the gifts of the game."
    },
    {
     "q": "Which of these rules costs the most?",
     "options": [
      "The dealer wins all ties",
      "A blackjack pays 6 to 5",
      "The dealer hits soft 17"
     ],
     "answer": 0,
     "why": "About 9%. 6 to 5 costs about 1.4%, and the dealer's hit on soft 17 about 0.2%."
    },
    {
     "q": "You see a new game with a low house edge on paper. What does that number mean?",
     "options": [
      "Everybody loses exactly that much in every round",
      "The cost if you play every hand right for this game",
      "The most that you can lose in one evening there"
     ],
     "answer": 1,
     "why": "With the plays of another game you lose more. So first the chart, then the chips."
    }
   ]
  },
  {
   "id": "other-spanish",
   "title": "Spanish 21",
   "summary": "No tens, many extras",
   "minutes": 7,
   "goals": [
    "Know which cards are missing",
    "Name what you get in return",
    "Change six plays of your chart"
   ],
   "keep": [
    "The tens are missing, so draw more and double less. You never stand on 12.",
    "Your 21 always wins, and a 21 made of five or more cards pays extra."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Spanish 21 looks like blackjack with presents. The catch is in the cards: the four tens are taken out of every deck. The jacks, queens and kings stay."
    },
    {
     "t": "h",
     "text": "What the missing tens do"
    },
    {
     "t": "p",
     "text": "A normal deck has 16 cards worth ten among 52. A Spanish deck has 12 among 48. That sounds like a small change, but these cards are your best friends."
    },
    {
     "t": "table",
     "head": [
      "What changes",
      "Normal table",
      "Spanish 21"
     ],
     "rows": [
      [
       "Cards worth ten",
       "31 of 100",
       "25 of 100"
      ],
      [
       "You get a blackjack",
       "Once in 21 hands",
       "Once in 24 hands"
      ],
      [
       "A hit on 12 busts",
       "31 of 100",
       "25 of 100"
      ],
      [
       "A hit on 16 busts",
       "62 of 100",
       "58 of 100"
      ],
      [
       "The dealer busts with a 6",
       "44 of 100",
       "40 of 100"
      ]
     ],
     "caption": "The dealer hits soft 17, as at most Spanish tables."
    },
    {
     "t": "p",
     "text": "You bust less often when you draw, and the dealer busts less often too. So waiting for the dealer to bust is worth less here. You draw more."
    },
    {
     "t": "h",
     "text": "What you get in return"
    },
    {
     "t": "list",
     "items": [
      "Your 21 always wins, even against a 21 of the dealer.",
      "Your blackjack always wins too, and it pays 3 to 2.",
      "You may double at any time, even after you have drawn cards.",
      "After a double you may still give up. You lose one bet and get the other one back.",
      "You may surrender your first two cards for half the bet."
     ]
    },
    {
     "t": "table",
     "head": [
      "A special 21",
      "Pays"
     ],
     "rows": [
      [
       "With 5 cards",
       "3 to 2"
      ],
      [
       "With 6 cards",
       "2 to 1"
      ],
      [
       "With 7 cards or more",
       "3 to 1"
      ],
      [
       "6-7-8 or 7-7-7",
       "3 to 2"
      ],
      [
       "The same in one suit",
       "2 to 1"
      ],
      [
       "The same in spades",
       "3 to 1"
      ]
     ],
     "caption": "Not after a double. The extras differ a little from casino to casino, so read the sign."
    },
    {
     "t": "h",
     "text": "What changes in your chart"
    },
    {
     "t": "table",
     "head": [
      "Your hand",
      "Normal table",
      "Spanish 21"
     ],
     "rows": [
      [
       "12 against 4, 5 or 6",
       "Stand",
       "Hit"
      ],
      [
       "13 against 2, 3, 4 or 5",
       "Stand",
       "Hit"
      ],
      [
       "14 against 2 or 3",
       "Stand",
       "Hit"
      ],
      [
       "9",
       "Double against 3 to 6",
       "Double only against 6"
      ],
      [
       "10",
       "Double against 2 to 9",
       "Double against 2 to 8"
      ],
      [
       "17 against an ace",
       "Stand",
       "Give up"
      ]
     ],
     "caption": "For a dealer who hits soft 17. There are more small changes, most of them fewer doubles with soft hands."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Draw more, double less",
     "text": "If you remember only one thing: at Spanish 21 you never stand on 12."
    },
    {
     "t": "spot",
     "id": "other-try-spanish-twelve",
     "title": "12 against a 4",
     "about": "table",
     "game": "spanish",
     "difficulty": 1,
     "hero": [
      "Kh",
      "2s"
     ],
     "up": "4c",
     "bet": "$10",
     "story": "A Spanish 21 table. At a normal table you would stand here without thinking.",
     "options": [
      {
       "label": "Stand",
       "grade": "mistake",
       "why": "Right at a normal table. Here it costs you about $1 of your $10, because the dealer gets through more often."
      },
      {
       "label": "Hit",
       "grade": "best",
       "why": "Only a jack, queen or king busts you, once in four times. And the dealer busts with a 4 only 36 times in 100."
      }
     ],
     "lesson": "other-spanish"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "The price of the wrong chart",
     "text": "With the right plays the house edge is 0.76%, or 0.40% where the dealer stands on soft 17. With the normal chart you give away about 0.9% more."
    },
    {
     "t": "quiz",
     "q": "You doubled an 11 against a king and got a 5. What is the best thing to do with this 16?",
     "options": [
      "Give up one of the two bets",
      "Play it out for both bets",
      "Take another card"
     ],
     "answer": 0,
     "why": "The dealer busts with a king only 23 times in 100. Playing on costs more than one bet on average. A third card is not allowed after a double."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "The side bet",
     "text": "Match the Dealer pays when one of your cards has the same rank as the dealer's card. The house keeps about 3% of it, four times the edge of the game itself."
    }
   ],
   "check": [
    {
     "q": "Which cards are missing at Spanish 21?",
     "options": [
      "All cards worth ten",
      "The four tens of every deck",
      "The aces"
     ],
     "answer": 1,
     "why": "The jacks, queens and kings stay. That leaves 48 cards in every deck."
    },
    {
     "q": "You have 21, and the dealer draws to 21 as well. What happens?",
     "options": [
      "It is a push",
      "The dealer wins",
      "You win"
     ],
     "answer": 2,
     "why": "Here your 21 always wins. With five or more cards it even pays extra."
    },
    {
     "q": "You hold 12, the dealer shows a 6. What do you do at Spanish 21?",
     "options": [
      "Hit",
      "Stand",
      "Double"
     ],
     "answer": 0,
     "why": "Three of twelve ranks bust you, and the dealer busts less often than usual. You never stand on 12 here."
    },
    {
     "q": "Why does the game give so many extras?",
     "options": [
      "Because few people know it",
      "Because the missing tens cost you more than you notice",
      "Because it is played without a dealer"
     ],
     "answer": 1,
     "why": "Fewer blackjacks, weaker doubles, a dealer who busts less. The extras give a part of that back."
    }
   ]
  },
  {
   "id": "other-free-bet",
   "title": "Free Bet Blackjack",
   "summary": "The house pays for your doubles",
   "minutes": 6,
   "goals": [
    "Know when a double or a split is free",
    "Understand what a dealer's 22 does",
    "Play the free hands right"
   ],
   "keep": [
    "Take every free double, and every free split except fives. Leave the tens together.",
    "A dealer's 22 is only a push. With your own money, hit 12 against a 4 and 13 against a 2."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You have 11, and the dealer puts a second bet next to yours, for free. If you win, you win twice. If you lose, you lose only your own chip. That is the idea of Free Bet Blackjack."
    },
    {
     "t": "h",
     "text": "What is free"
    },
    {
     "t": "list",
     "items": [
      "**Doubles** with a hard 9, 10 or 11 on your first two cards.",
      "**Splits** of every pair except tens.",
      "Both also after a split. You can end up with several hands and only one chip of your own."
     ]
    },
    {
     "t": "p",
     "text": "The dealer marks a free bet with a small button. It is paid like money when you win, and simply taken away when you lose."
    },
    {
     "t": "table",
     "head": [
      "11 against a 10, your bet is $10",
      "Normal double",
      "Free double"
     ],
     "rows": [
      [
       "You win",
       "+$20",
       "+$20"
      ],
      [
       "You lose",
       "−$20",
       "−$10"
      ],
      [
       "On average",
       "+$1.80",
       "+$4.90"
      ]
     ]
    },
    {
     "t": "h",
     "text": "The price is called 22"
    },
    {
     "t": "p",
     "text": "Everywhere else a dealer's 22 is a bust, and you win. Here you only get your bet back. That happens in about 7 of 100 rounds, and most often behind a 2, because 2, 10 and 10 make 22."
    },
    {
     "t": "table",
     "head": [
      "The dealer shows",
      "The dealer ends with exactly 22"
     ],
     "rows": [
      [
       "2",
       "15 of 100"
      ],
      [
       "3 to 6",
       "9 or 10 of 100"
      ],
      [
       "7 to ace",
       "5 or 6 of 100"
      ]
     ],
     "caption": "The dealer hits soft 17. Only a blackjack still wins against a 22."
    },
    {
     "t": "p",
     "text": "So waiting for the dealer to bust is worth less. When you play with your own money, two squares of the chart change."
    },
    {
     "t": "table",
     "head": [
      "Your hand",
      "Normal table",
      "Free Bet"
     ],
     "rows": [
      [
       "12 against 4",
       "Stand",
       "Hit"
      ],
      [
       "13 against 2",
       "Stand",
       "Hit"
      ]
     ],
     "caption": "12 against 5 is a toss-up. Everything else stays close to the chart you know."
    },
    {
     "t": "h",
     "text": "Play the free bets"
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Take every free double",
       "text": "With 9, 10 and 11, against every card of the dealer. Even against an ace."
      },
      {
       "title": "Take every free split, except fives",
       "text": "Two fives are a 10, and a free double on 10 is worth more."
      },
      {
       "title": "Leave the tens together",
       "text": "That split would cost your own money, and 20 is already a very good hand."
      },
      {
       "title": "Be bold with a free hand",
       "text": "Where only the button is at stake, you cannot lose anything, and a push brings you nothing. There even a hard 17 takes a card against a 7, 8, 9 or an ace."
      }
     ]
    },
    {
     "t": "spot",
     "id": "other-try-free-nine",
     "title": "9 against a king",
     "about": "table",
     "game": "free",
     "difficulty": 1,
     "hero": [
      "5h",
      "4c"
     ],
     "up": "Kd",
     "bet": "$10",
     "story": "A Free Bet table. With your own money you would never double here. The dealer reaches for the button.",
     "options": [
      {
       "label": "Just hit",
       "grade": "mistake",
       "why": "You could take more cards, but you turn down a second bet that costs you nothing."
      },
      {
       "label": "Take the free double",
       "grade": "best",
       "why": "You can win $20, and you can lose only $10. On average that is worth about $1.90 more than a hit."
      },
      {
       "label": "Stand",
       "grade": "mistake",
       "why": "9 cannot bust. Never stand on it."
      }
     ],
     "lesson": "other-free-bet"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "It feels better than it is",
     "text": "You notice every free bet, and you hardly notice the 22. Together they make a house edge of 1.04%, more than twice that of a normal table."
    },
    {
     "t": "quiz",
     "q": "Many of these tables offer a side bet: it pays 11 to 1 if the dealer ends with exactly 22. Is it a good one?",
     "options": [
      "Yes, it makes up for all the pushes on 22",
      "No, it wins only about once in 14 rounds",
      "It is an even bet, so it does no harm"
     ],
     "answer": 1,
     "why": "To be fair, it would have to win once in 12 rounds. A 22 comes in 7.35% of the rounds, about once in 14. You lose about $12 of every $100 you put there."
    }
   ],
   "check": [
    {
     "q": "You stand on 19, and the dealer ends with 22. What do you get at a Free Bet table?",
     "options": [
      "Your bet back",
      "One bet won",
      "Nothing, the bet is lost"
     ],
     "answer": 0,
     "why": "The 22 is a push here. This rule pays for all the free bets."
    },
    {
     "q": "Your own bet is $10. You take a free double and lose. What is gone?",
     "options": [
      "$20",
      "$10",
      "Nothing"
     ],
     "answer": 1,
     "why": "The button belongs to the house. You lose only your own chip."
    },
    {
     "q": "You have two fives. Splitting and doubling would both be free. Which one is better?",
     "options": [
      "The split",
      "The double",
      "Both are the same"
     ],
     "answer": 1,
     "why": "10 is one of the best hands to start from. Two hands that begin with a 5 are weak."
    },
    {
     "q": "Why is a dealer's 2 more dangerous here than at a normal table?",
     "options": [
      "Because the dealer looks for a blackjack",
      "Because the dealer stands on it",
      "Because two tens behind it make 22, and that is only a push"
     ],
     "answer": 2,
     "why": "It happens in 15 of 100 rounds. So you hit 13 against a 2 here."
    }
   ]
  },
  {
   "id": "other-switch",
   "title": "Blackjack Switch",
   "summary": "Two hands, one swap",
   "minutes": 7,
   "goals": [
    "Know how the swap works",
    "Compare both versions quickly",
    "Know what a blackjack is worth here"
   ],
   "keep": [
    "Take the version with the single best hand. Against a 7 or 8 take the one whose weaker hand is better.",
    "A blackjack pays only 1 to 1, and a dealer's 22 is a push."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "At this table you always play two hands with equal bets. When the cards are dealt, you may swap the second cards of your two hands. Two bad hands often become two good ones."
    },
    {
     "t": "h",
     "text": "What a swap can do"
    },
    {
     "t": "table",
     "head": [
      "Version",
      "Hand 1",
      "Hand 2",
      "On average"
     ],
     "rows": [
      [
       "As dealt",
       "10-5, that is 15",
       "6-10, that is 16",
       "−$10.90"
      ],
      [
       "Switched",
       "10-10, that is 20",
       "6-5, that is 11",
       "+$5.70"
      ]
     ],
     "caption": "Two bets of $10 against a dealer's 10."
    },
    {
     "t": "p",
     "text": "Only the second cards can change places, and you decide before you play the first hand. After that, both hands go on like any other: hit, stand, double or split."
    },
    {
     "t": "h",
     "text": "What you pay for it"
    },
    {
     "t": "list",
     "items": [
      "A blackjack pays only 1 to 1.",
      "An ace and a ten that meet through a swap are a normal 21.",
      "A dealer's 22 is a push against everything but a blackjack."
     ]
    },
    {
     "t": "p",
     "text": "If you swap and play right, the house edge is 0.58%. That is a good game, but you have two bets on the table in every round."
    },
    {
     "t": "h",
     "text": "Which version is better?"
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Rate the hands",
       "text": "From the best down: 21, 20, 19, two aces, 11, 10, 9, then 18 or 8. Everything else is weak."
      },
      {
       "title": "Dealer shows a 7 or 8: look at the weaker hand",
       "text": "Take the version whose weaker hand is better. Against these cards an 18 is usually enough, so two decent hands beat one great and one bad."
      },
      {
       "title": "Any other card: look at the stronger hand",
       "text": "Take the version with the single best hand, even if the other one gets worse."
      }
     ]
    },
    {
     "t": "p",
     "text": "This short method was published by Wizard of Odds. It costs only 0.17% compared with perfect swaps. Try it here."
    },
    {
     "t": "widget",
     "id": "switch-hands"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "How often you swap",
     "text": "In about one round of three the switched version is the better one."
    },
    {
     "t": "h",
     "text": "What changes in your chart"
    },
    {
     "t": "table",
     "head": [
      "Your hand",
      "Normal table",
      "Switch"
     ],
     "rows": [
      [
       "12 against 4",
       "Stand",
       "Hit"
      ],
      [
       "13 against 2",
       "Stand",
       "Hit"
      ],
      [
       "9",
       "Double against 3 to 6",
       "Double only against 6"
      ],
      [
       "10",
       "Double against 2 to 9",
       "Double against 2 to 8"
      ],
      [
       "11 against a 10",
       "Double",
       "Hit"
      ]
     ],
     "caption": "All because of the 22: a dealer who busts brings you less."
    },
    {
     "t": "spot",
     "id": "other-try-switch-eighteen",
     "title": "19 and 17, or 18 and 18?",
     "about": "table",
     "difficulty": 2,
     "line": "Hand 1: 10-9. Hand 2: 9-8. The dealer shows a 7.",
     "story": "Blackjack Switch, $10 on each hand. If you swap the second cards, you get 10-8 and 9-9.",
     "options": [
      {
       "label": "Keep them: 19 and 17",
       "grade": "mistake",
       "why": "The 19 is a little better than an 18, but the 17 is much worse. Together they bring only about $3.80."
      },
      {
       "label": "Switch: 18 and 18",
       "grade": "best",
       "why": "Against a 7 an 18 is ahead most of the time. Two of them bring about $6.70 on average."
      }
     ],
     "lesson": "other-switch"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "7 or 8: balance. Otherwise: the best hand",
     "text": "That one line is enough for most decisions at a Switch table."
    }
   ],
   "check": [
    {
     "q": "Which cards may you swap?",
     "options": [
      "Any two of your four cards",
      "The second cards of your two hands",
      "One of your cards against the dealer's"
     ],
     "answer": 1,
     "why": "Only the two cards that were dealt last. And you decide before you play the first hand."
    },
    {
     "q": "After a swap you hold an ace and a king. What is that?",
     "options": [
      "A blackjack that pays 3 to 2",
      "A blackjack that pays 1 to 1",
      "A normal 21"
     ],
     "answer": 2,
     "why": "Only a blackjack that was dealt counts as one. A 21 is still the best hand you can have after a swap."
    },
    {
     "q": "The dealer shows a 10. What do you look at first when you compare the two versions?",
     "options": [
      "The single best hand",
      "The weaker hand",
      "The sum of both hands"
     ],
     "answer": 0,
     "why": "Against strong cards you need one really good hand. Only against a 7 or 8 do you balance the two."
    },
    {
     "q": "What does a blackjack pay at this table?",
     "options": [
      "3 to 2",
      "1 to 1",
      "2 to 1"
     ],
     "answer": 1,
     "why": "That costs you about 2.3% and pays for a part of the swaps. The rest comes from the dealer's 22."
    }
   ]
  },
  {
   "id": "other-double-exposure",
   "title": "Double Exposure",
   "summary": "Both cards of the dealer are open",
   "minutes": 7,
   "goals": [
    "Know what seeing both cards is worth",
    "Never stop on a tie",
    "Attack a dealer's 13 to 16"
   ],
   "keep": [
    "When the dealer has 17 or more: ahead you stand, level or behind you draw, even with 20.",
    "The dealer wins the ties, and a blackjack pays 1 to 1. That is the price of seeing both cards."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Imagine you could always see the dealer's second card. At this table you can. Nothing is hidden, and still the house has the edge."
    },
    {
     "t": "h",
     "text": "The price"
    },
    {
     "t": "list",
     "items": [
      "The dealer wins the ties. Only two blackjacks are treated differently, sometimes as a push and sometimes as a win for you.",
      "A blackjack pays only 1 to 1.",
      "Most tables let you split only once."
     ]
    },
    {
     "t": "p",
     "text": "Seeing both cards is worth more than 10% to you. These rules take it back and a little more: the house edge is between 0.66% and 1.47%, depending on the table."
    },
    {
     "t": "h",
     "text": "The dealer has 17 to 20: get past it"
    },
    {
     "t": "p",
     "text": "A dealer with 17 or more takes no more cards. If you stand with less, or with the same, you have already lost. So you draw until you are ahead."
    },
    {
     "t": "table",
     "head": [
      "You have",
      "The dealer has",
      "What to do"
     ],
     "rows": [
      [
       "18",
       "17",
       "Stand, you are ahead"
      ],
      [
       "17",
       "17",
       "Hit. Four of 13 ranks help you"
      ],
      [
       "19",
       "19",
       "Hit. An ace or a 2 helps you"
      ],
      [
       "20",
       "20",
       "Hit. Only an ace helps you, once in 13"
      ],
      [
       "12",
       "20",
       "Hit until you have 21"
      ]
     ],
     "caption": "A dealer with an ace and a 6 still takes a card at most of these tables."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "20 against 20",
     "text": "If you stand, you lose for certain. If you hit, you lose 12 times in 13. That is terrible, but it is better. At a normal table a hit on 20 is the worst move there is."
    },
    {
     "t": "h",
     "text": "The dealer has 12 to 16: attack"
    },
    {
     "t": "p",
     "text": "Now the dealer has to draw, and you know it before you play."
    },
    {
     "t": "table",
     "head": [
      "The dealer has",
      "The dealer busts"
     ],
     "rows": [
      [
       "12",
       "48 of 100"
      ],
      [
       "13",
       "52 of 100"
      ],
      [
       "14",
       "55 of 100"
      ],
      [
       "15",
       "59 of 100"
      ],
      [
       "16",
       "62 of 100"
      ]
     ],
     "caption": "Hard hands, without an ace that counts 11."
    },
    {
     "t": "list",
     "items": [
      "**Stand** on every hard hand from 12 up. Do not bust before the dealer does.",
      "**Double** every hard hand up to 11 against 14, 15 and 16, even a 5. Against 12 and 13 start with 8.",
      "**Split** almost every pair. Against 13 to 16 even two tens."
     ]
    },
    {
     "t": "widget",
     "id": "open-dealer"
    },
    {
     "t": "spot",
     "id": "other-try-exposure-seventeen",
     "title": "17 against 17",
     "about": "table",
     "game": "open",
     "difficulty": 1,
     "hero": [
      "Ts",
      "7h"
     ],
     "dealer": [
      "Kc",
      "7d"
     ],
     "bet": "$10",
     "story": "A Double Exposure table. Both of you have 17, and everybody can see it.",
     "options": [
      {
       "label": "Stand",
       "grade": "mistake",
       "why": "The dealer wins the tie. If you stand, the $10 are gone for certain."
      },
      {
       "label": "Hit",
       "grade": "best",
       "why": "An ace, 2, 3 or 4 puts you ahead: 4 of 13 ranks. You lose about $3.80 on average instead of the whole $10."
      }
     ],
     "lesson": "other-double-exposure"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Ahead: stand. Level or behind: draw",
     "text": "Against a dealer who has 17 or more, nothing else counts. It does not matter how likely you are to bust."
    },
    {
     "t": "quiz",
     "q": "You have 18, and the dealer has 10-8. How many of the 13 ranks help you if you hit?",
     "options": [
      "None, so stand",
      "Three: ace, 2 and 3",
      "Six"
     ],
     "answer": 1,
     "why": "They give you 19, 20 or 21. Standing on the tie would lose for certain."
    }
   ],
   "check": [
    {
     "q": "The dealer has 10-9, and you have 19. What do you do?",
     "options": [
      "Stand, it is a push",
      "Hit",
      "Double"
     ],
     "answer": 1,
     "why": "The dealer wins ties here. An ace or a 2 saves you, so you lose a little less than everything."
    },
    {
     "q": "The dealer has 10-6, and you have 4-3. What brings the most?",
     "options": [
      "Hit",
      "Stand",
      "Double"
     ],
     "answer": 2,
     "why": "The dealer busts 62 times in 100, whatever you hold. So you want two bets on the table, not one."
    },
    {
     "q": "You see both cards of the dealer. Why does the house still have the edge?",
     "options": [
      "It wins the ties and pays only 1 to 1 for a blackjack",
      "The dealer may choose when to stop",
      "You play with fewer cards"
     ],
     "answer": 0,
     "why": "The lost ties alone cost about 9%, the cheaper blackjack about 2.3%."
    },
    {
     "q": "The dealer has a hard 16, and you have 13. What do you do?",
     "options": [
      "Hit",
      "Stand",
      "Double"
     ],
     "answer": 1,
     "why": "Let the dealer draw. Eight of 13 ranks bust a 16, and you win without another card."
    }
   ]
  },
  {
   "id": "other-tonight",
   "title": "Which game tonight?",
   "summary": "What an hour really costs",
   "minutes": 5,
   "goals": [
    "Compare games by the hour, not by the sign",
    "Pick one new game and learn it",
    "Know when the normal table is the better choice"
   ],
   "keep": [
    "The cheapest game is still a normal table that pays 3 to 2.",
    "Compare games by the hour, not by the sign. At Switch you always pay for two hands."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You know four new games now. Which one should you play? The house edge alone does not tell you. What counts is what an hour costs, and whether you know the plays."
    },
    {
     "t": "table",
     "head": [
      "$10 on every hand",
      "House edge",
      "Per hour"
     ],
     "rows": [
      [
       "Normal table, 3 to 2",
       "0.4%",
       "$2.80"
      ],
      [
       "Spanish 21, dealer stands on soft 17",
       "0.4%",
       "$2.80"
      ],
      [
       "Double Exposure, the best tables",
       "0.66%",
       "$4.60"
      ],
      [
       "Spanish 21, dealer hits soft 17",
       "0.76%",
       "$5.30"
      ],
      [
       "Free Bet",
       "1.04%",
       "$7.30"
      ],
      [
       "Blackjack Switch, two hands",
       "0.58%",
       "$8.10"
      ],
      [
       "Normal table, 6 to 5",
       "1.8%",
       "$12.30"
      ]
     ],
     "caption": "Average cost with perfect play for that game, 70 rounds an hour."
    },
    {
     "t": "h",
     "text": "Two hands are two bets"
    },
    {
     "t": "p",
     "text": "On paper Switch looks almost twice as good as Free Bet. But you always have two bets on the table there. So an hour costs more, and your money has to last for twice as many bets."
    },
    {
     "t": "formula",
     "name": "What an hour costs on average",
     "expr": "bets in a round × rounds × house edge",
     "lines": [
      "Free Bet: $10 × 70 × 1.04% = $7.30",
      "Switch: $20 × 70 × 0.58% = $8.10"
     ]
    },
    {
     "t": "h",
     "text": "The dearest game is the one you do not know"
    },
    {
     "t": "p",
     "text": "All these numbers are for people who know every play. Your mistakes come on top, and at a new game you start from zero."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Pick one game",
       "text": "Not all four. Free Bet is the easiest: the normal chart, plus every free double and split, is almost perfect."
      },
      {
       "title": "Learn its plays at home",
       "text": "Start with the squares that change. The last lessons show them for each game."
      },
      {
       "title": "Take half of your usual bet",
       "text": "At Switch that is a rule: two hands of $5 are your usual $10."
      },
      {
       "title": "Look around first",
       "text": "Is there a free seat at a 3 to 2 table? Then you know what the fun costs you extra."
      }
     ]
    },
    {
     "t": "spot",
     "id": "other-try-saturday",
     "title": "Saturday night",
     "about": "table",
     "difficulty": 2,
     "line": "One free seat at Free Bet, one at a 6 to 5 table. Both start at $10.",
     "story": "The tables with 3 to 2 are full. You know the normal chart by heart, and you have read about Free Bet.",
     "options": [
      {
       "label": "Free Bet, with every free move",
       "grade": "ok",
       "why": "With the normal chart and all the free bets you pay a little over 1%. If you do not want to wait, this is the better of the two."
      },
      {
       "label": "The 6 to 5 table, I know its chart",
       "grade": "mistake",
       "why": "You know every play, and it still takes 1.8% from you. The sign decides that, not your skill."
      },
      {
       "label": "Wait for a seat at 3 to 2",
       "grade": "best",
       "why": "0.4% is the lowest price in the room, and waiting costs nothing."
      }
     ],
     "lesson": "other-tonight"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "The cheapest game is still the normal one",
     "text": "Hardly anything beats a 3 to 2 table with good rules. The other games are for a change, and that has a price. Now you know it."
    },
    {
     "t": "quiz",
     "q": "You have $300 and usually bet $10. What is a good bet at a Switch table?",
     "options": [
      "Two hands of $10",
      "Two hands of $5",
      "One hand of $20"
     ],
     "answer": 1,
     "why": "Then you have $10 on the table in every round, as usual, and your money still holds 30 rounds of bets. A single hand is not possible, because the swap needs two."
    }
   ],
   "check": [
    {
     "q": "The house edge at Switch is 0.58%, at Free Bet 1.04%. Why can an hour at the Switch table still cost more?",
     "options": [
      "Because the dealer is faster",
      "Because you always play two bets",
      "Because the dealer sees your cards"
     ],
     "answer": 1,
     "why": "$20 a round at 0.58% is more than $10 a round at 1.04%."
    },
    {
     "q": "Which of these is the cheapest hour with perfect play?",
     "options": [
      "Normal table, 3 to 2",
      "Normal table, 6 to 5",
      "Free Bet"
     ],
     "answer": 0,
     "why": "$2.80 on average with $10 bets. Free Bet costs $7.30 and 6 to 5 even $12.30."
    },
    {
     "q": "You sit down at Spanish 21 with the normal chart in your head. What does it cost you?",
     "options": [
      "Exactly the house edge on paper",
      "More than the house edge on paper",
      "Nothing extra, a chart is a chart"
     ],
     "answer": 1,
     "why": "The number on paper needs the plays of that game. Every square that differs costs a little extra."
    },
    {
     "q": "Which of the other games is the easiest to start with?",
     "options": [
      "Double Exposure",
      "Blackjack Switch",
      "Free Bet"
     ],
     "answer": 2,
     "why": "You take every free double and split, and otherwise play almost by your normal chart."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "other-spot-sign",
   "title": "\"We cannot lose here!\"",
   "about": "table",
   "difficulty": 1,
   "line": "Both dealer cards are dealt face up. Blackjack pays 1 to 1. The dealer wins the ties.",
   "story": "Your friend is excited: \"You can see both cards!\" Neither of you has ever played this game.",
   "options": [
    {
     "label": "Sit down and play by the normal chart",
     "grade": "mistake",
     "why": "That chart knows nothing about lost ties. You would stand on 17 against 17 and lose for certain."
    },
    {
     "label": "Play one round for the smallest bet",
     "grade": "ok",
     "why": "Why not, for the fun of it. One round costs almost nothing, as long as it stays at one."
    },
    {
     "label": "Look up the right plays first",
     "grade": "best",
     "why": "The house edge of about 1% is only for people who know them. With the normal chart you would stand on a tie and lose it every time."
    }
   ],
   "lesson": "other-gifts"
  },
  {
   "id": "other-spot-spanish-thirteen",
   "title": "13 against a 2",
   "about": "table",
   "game": "spanish",
   "difficulty": 2,
   "hero": [
    "Kd",
    "3h"
   ],
   "up": "2s",
   "bet": "$10",
   "story": "A Spanish 21 table: the tens are missing, and the dealer hits soft 17.",
   "options": [
    {
     "label": "Stand",
     "grade": "mistake",
     "why": "Right at a normal table. Without the tens the dealer gets through more often, so 13 is not a hand to wait with."
    },
    {
     "label": "Hit",
     "grade": "best",
     "why": "You bust only once in three times, and the dealer busts with a 2 only 32 times in 100. Waiting costs about $0.90 more."
    }
   ],
   "lesson": "other-spanish"
  },
  {
   "id": "other-spot-spanish-rescue",
   "title": "A double that went wrong",
   "about": "table",
   "difficulty": 2,
   "line": "Spanish 21. You have $20 on the table and 15 in your hand. The dealer shows a king.",
   "story": "You doubled 11 and got a 4. The dealer asks: \"Do you want to give up the double?\" You would get one of your two bets back.",
   "options": [
    {
     "label": "Play on for the $20",
     "grade": "mistake",
     "why": "Your 15 wins only when the dealer busts. That would have to happen once in four times, and with a king it does not."
    },
    {
     "label": "Give up and take $10 back",
     "grade": "best",
     "why": "The dealer busts only 23 times in 100. If you play on, the $20 lose about $10.80 on average. Giving up costs $10."
    }
   ],
   "lesson": "other-spanish"
  },
  {
   "id": "other-spot-free-fives",
   "title": "Two fives, two free moves",
   "about": "table",
   "game": "free",
   "difficulty": 2,
   "hero": [
    "5h",
    "5c"
   ],
   "up": "6d",
   "bet": "$10",
   "story": "A Free Bet table. Splitting and doubling would both be free.",
   "options": [
    {
     "label": "Hit",
     "grade": "mistake",
     "why": "Then you turn down both presents. Take the free double."
    },
    {
     "label": "Split for free",
     "grade": "mistake",
     "why": "Free, but not the best present. Two hands that begin with a 5 bring about $1.50 less."
    },
    {
     "label": "Double for free",
     "grade": "best",
     "why": "10 is one of the best hands you can start from. The free double brings about $7 on average."
    }
   ],
   "lesson": "other-free-bet"
  },
  {
   "id": "other-spot-free-thirteen",
   "title": "13 against a 2, once more",
   "about": "table",
   "game": "free",
   "difficulty": 3,
   "hero": [
    "Qh",
    "3c"
   ],
   "up": "2d",
   "bet": "$10",
   "story": "A Free Bet table. A dealer's 22 is a push here.",
   "options": [
    {
     "label": "Hit",
     "grade": "best",
     "why": "With a 2 the dealer ends with exactly 22 in 15 of 100 rounds, and then your 13 wins nothing. So waiting is worth less than usual."
    },
    {
     "label": "Stand",
     "grade": "mistake",
     "why": "Right at a normal table, because the dealer busts there 35 times in 100. Here 15 of these busts are only a push."
    }
   ],
   "lesson": "other-free-bet"
  },
  {
   "id": "other-spot-switch-ace",
   "title": "Soft 18 and 14",
   "about": "table",
   "difficulty": 2,
   "line": "Hand 1: ace-7. Hand 2: 4-king. The dealer shows a 9.",
   "story": "Blackjack Switch, $10 on each hand. If you swap the second cards, you get ace-king and 4-7.",
   "options": [
    {
     "label": "Keep them, ace-king pays only 1 to 1",
     "grade": "mistake",
     "why": "True, it is only a 21. But 21 is still the best hand of the table, and the 11 is a very good start too."
    },
    {
     "label": "Switch",
     "grade": "best",
     "why": "21 and 11 instead of 18 and 14. A loss of about $6 on average becomes a win of about $10."
    }
   ],
   "lesson": "other-switch"
  },
  {
   "id": "other-spot-exposure-twenty",
   "title": "20 against 20",
   "about": "table",
   "game": "open",
   "difficulty": 2,
   "hero": [
    "Ks",
    "Jh"
   ],
   "dealer": [
    "Kc",
    "Qd"
   ],
   "bet": "$10",
   "story": "A Double Exposure table. The dealer wins the ties.",
   "options": [
    {
     "label": "Stand",
     "grade": "mistake",
     "why": "20 looks good, but it is a tie, and the tie belongs to the dealer. This is the one move that can never win."
    },
    {
     "label": "Hit",
     "grade": "best",
     "why": "Only an ace helps, once in 13 times. That is little, but standing loses every time. You save about $1.50."
    },
    {
     "label": "Split",
     "grade": "mistake",
     "why": "Both hands would need a 21. You would put another $10 on the table and lose about $13 on average."
    }
   ],
   "lesson": "other-double-exposure"
  },
  {
   "id": "other-spot-exposure-seven",
   "title": "7 against 16",
   "about": "table",
   "game": "open",
   "difficulty": 2,
   "hero": [
    "4s",
    "3h"
   ],
   "dealer": [
    "Tc",
    "6d"
   ],
   "bet": "$10",
   "story": "A Double Exposure table. The dealer has to draw, and everybody can see it.",
   "options": [
    {
     "label": "Hit",
     "grade": "mistake",
     "why": "You are the favorite with any cards, so one bet is too little. A hit brings only about $2.90."
    },
    {
     "label": "Stand",
     "grade": "mistake",
     "why": "You would win when the dealer busts, but only one bet. Take the card and the second bet."
    },
    {
     "label": "Double",
     "grade": "best",
     "why": "The dealer busts 8 times in 13, whatever you hold. With two bets that brings about $4.90 on average."
    }
   ],
   "lesson": "other-double-exposure"
  },
  {
   "id": "other-spot-exposure-tens",
   "title": "Splitting tens",
   "about": "table",
   "game": "open",
   "difficulty": 3,
   "hero": [
    "Kh",
    "Ts"
   ],
   "dealer": [
    "Qc",
    "6h"
   ],
   "bet": "$10",
   "story": "A Double Exposure table. At a normal table people would laugh at you for this.",
   "options": [
    {
     "label": "Split",
     "grade": "best",
     "why": "The dealer busts 8 times in 13. Two hands that start with a ten bring about $9.10 on average, the 20 only $6.90."
    },
    {
     "label": "Stand",
     "grade": "ok",
     "why": "You will win most of the time, and it is the right habit everywhere else. But here you leave about $2 on the table."
    }
   ],
   "lesson": "other-double-exposure"
  },
  {
   "id": "other-spot-two-hands",
   "title": "Two hands or none",
   "about": "table",
   "difficulty": 1,
   "line": "Blackjack Switch, from $10 a hand. You have $300 with you.",
   "story": "You usually bet $10 a hand. At this table everybody plays two hands. Next to it is a Switch table that starts at $5.",
   "options": [
    {
     "label": "This one, with two hands of $10",
     "grade": "ok",
     "why": "It can work, but $300 are only 15 rounds of bets here. One bad half hour may end your evening."
    },
    {
     "label": "The table that starts at $5",
     "grade": "best",
     "why": "Two hands of $5 are $10 a round, and your money lasts as long as usual."
    },
    {
     "label": "This one, with $20 a hand",
     "grade": "mistake",
     "why": "$40 in every round. After seven or eight lost rounds your evening is over."
    }
   ],
   "lesson": "other-tonight"
  }
 ]
});
