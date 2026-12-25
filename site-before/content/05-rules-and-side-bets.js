// Course 5: Rules and side bets
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "rules-and-side-bets",
 "title": "Rules and side bets",
 "level": "Intermediate",
 "tagline": "Pick the table before you pick a seat.",
 "about": "See what every rule on the sign costs you, why 6 to 5 is the one to avoid, and what insurance and side bets really pay.",
 "lessons": [
  {
   "id": "rules-house-edge",
   "title": "The house edge",
   "summary": "Where the casino's money comes from",
   "minutes": 6,
   "goals": [
    "Say what a house edge of 0.4% means",
    "Know where the edge comes from",
    "Compare blackjack with other games"
   ],
   "keep": [
    "A house edge of 0.4% means 40 cents of every $100 you bet, not of the money you brought.",
    "The casino's advantage is that you play first. If both of you bust, you lose."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A casino needs no luck. It keeps a small share of all the bets, round after round. That share is the house edge, and at blackjack you decide yourself how big it gets."
    },
    {
     "t": "table",
     "head": [
      "Game",
      "House edge"
     ],
     "rows": [
      [
       "Blackjack, 3 to 2, played by the chart",
       "0.4%"
      ],
      [
       "Baccarat, bet on the banker",
       "1.06%"
      ],
      [
       "Roulette with one zero",
       "2.7%"
      ],
      [
       "Roulette with two zeros",
       "5.26%"
      ],
      [
       "Blackjack, played like the dealer",
       "5.7%"
      ]
     ],
     "caption": "Baccarat and roulette are the usual published figures. The blackjack lines are computed for 6 decks."
    },
    {
     "t": "h",
     "text": "Where the edge comes from"
    },
    {
     "t": "p",
     "text": "You play first. If you bust, your bet is gone at once, even if the dealer busts a minute later. That one detail is the whole advantage of the house. Everything else is even or helps you."
    },
    {
     "t": "table",
     "head": [
      "Step by step",
      "House edge"
     ],
     "rows": [
      [
       "You play like the dealer. Both bust 8 times in 100, and you lose those",
       "7.9%"
      ],
      [
       "Your blackjack pays 3 to 2",
       "5.7%"
      ],
      [
       "You look at the dealer's card before you hit or stand",
       "2.3%"
      ],
      [
       "You double at the right moment",
       "1.0%"
      ],
      [
       "You split the right pairs",
       "0.4%"
      ]
     ],
     "caption": "Every line includes the ones above it. Strategy takes the price from 5.7% down to 0.4%."
    },
    {
     "t": "formula",
     "name": "What an evening costs on average",
     "expr": "all bets together × house edge",
     "lines": [
      "210 rounds × $10 = $2,100 in bets",
      "x 0.4% = about $8",
      "x 2% at a table with bad rules = about $42"
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "A share of your bets",
     "text": "The casino takes its share of everything you put on the table. Ten bets of $10 count as $100, even if you only brought $50."
    },
    {
     "t": "widget",
     "id": "house-edge"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "What you notice in one evening",
     "text": "Hardly anything, and that is what makes it tricky. At a good table about 47 of 100 evenings with 3 hours of play end with a win. At a table with 6 to 5 it is about 40. You feel the luck, and you pay for the rules."
    },
    {
     "t": "spot",
     "id": "rules-try-forty-cents",
     "title": "\"I only lose 40 cents\"",
     "about": "table",
     "difficulty": 1,
     "line": "$10 bets, 3 hours, about 210 rounds",
     "story": "A friend has read that the house edge is 0.4%. They bring $100 and say: \"So tonight costs me 40 cents.\" What is right?",
     "options": [
      {
       "label": "Right, 0.4% of $100 is 40 cents",
       "grade": "mistake",
       "why": "That would only be true if every dollar was bet once. In 3 hours the money goes around about 21 times."
      },
      {
       "label": "It is 0.4% of all bets, about $8",
       "grade": "best",
       "why": "210 bets of $10 are $2,100, and 0.4% of that is about $8. The same $100 cross the table again and again."
      },
      {
       "label": "The edge says nothing about one evening",
       "grade": "mistake",
       "why": "It tells you the average price. One evening jumps around it, but over many evenings it adds up exactly like this."
      }
     ],
     "lesson": "rules-house-edge"
    }
   ],
   "check": [
    {
     "q": "The house edge is 0.5%. You bet $4,000 in total over a weekend. What does it cost on average?",
     "options": [
      "$2",
      "$20",
      "$200"
     ],
     "answer": 1,
     "why": "0.5% of 4,000 is 20. It does not matter how much cash you brought."
    },
    {
     "q": "What gives the house its edge at blackjack?",
     "options": [
      "The dealer gets better cards",
      "You play first, so a double bust costs you",
      "The casino wins every tie"
     ],
     "answer": 1,
     "why": "When you bust, the bet is gone before the dealer has to play. A tie gives you your bet back."
    },
    {
     "q": "What brings the edge down the most after the 3 to 2 payout?",
     "options": [
      "Hitting and standing by the dealer's card",
      "Splitting pairs at the right moment",
      "Doubling against weak dealer cards"
     ],
     "answer": 0,
     "why": "It takes the edge from 5.7% to 2.3%. Doubling and splitting together save another 1.9%."
    },
    {
     "q": "Which of these bets is the cheapest?",
     "options": [
      "Roulette with one zero",
      "Baccarat, bet on the banker",
      "Blackjack, 3 to 2, by the chart"
     ],
     "answer": 2,
     "why": "0.4% against 1.06% and 2.7%. Without the chart, blackjack can be the most expensive of the three."
    }
   ]
  },
  {
   "id": "rules-six-five",
   "title": "3 to 2 or 6 to 5",
   "summary": "The most expensive line on the felt",
   "minutes": 5,
   "goals": [
    "Compare payouts by dividing",
    "Know what 6 to 5 costs per hour",
    "See through the one-deck trick"
   ],
   "keep": [
    "6 to 5 makes the game more than four times as expensive. No good rule can make up for it.",
    "One deck with 6 to 5 still costs more than three times as much as a normal shoe with 3 to 2."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "One line on the felt changes the price of the whole game. It looks harmless, because 6 and 5 are bigger numbers than 3 and 2. Just divide them."
    },
    {
     "t": "formula",
     "name": "How to compare payouts",
     "expr": "first number / second number",
     "lines": [
      "3 to 2 = 1.5 bets for a blackjack",
      "7 to 5 = 1.4 bets",
      "6 to 5 = 1.2 bets",
      "1 to 1 = 1 bet"
     ]
    },
    {
     "t": "table",
     "head": [
      "Your bet",
      "3 to 2",
      "6 to 5",
      "You miss"
     ],
     "rows": [
      [
       "$10",
       "$15",
       "$12",
       "$3"
      ],
      [
       "$15",
       "$22.50",
       "$18",
       "$4.50"
      ],
      [
       "$25",
       "$37.50",
       "$30",
       "$7.50"
      ],
      [
       "$50",
       "$75",
       "$60",
       "$15"
      ]
     ],
     "caption": "What a blackjack pays, on top of your bet."
    },
    {
     "t": "p",
     "text": "You get a blackjack about once in 21 rounds. That makes 3 or 4 in an hour and about 10 in an evening. With $10 bets you would miss about $30 before midnight, and nobody will mention it."
    },
    {
     "t": "widget",
     "id": "payouts",
     "bet": 25
    },
    {
     "t": "h",
     "text": "What it does to the game"
    },
    {
     "t": "table",
     "head": [
      "Table",
      "House edge",
      "Per hour at $15"
     ],
     "rows": [
      [
       "3 to 2, dealer stands on soft 17",
       "0.4%",
       "$4.20"
      ],
      [
       "6 to 5, dealer stands on soft 17",
       "1.8%",
       "$18.50"
      ],
      [
       "6 to 5, dealer hits soft 17",
       "2.0%",
       "$20.80"
      ],
      [
       "1 to 1, dealer stands on soft 17",
       "2.7%",
       "$28.00"
      ]
     ],
     "caption": "Average cost with perfect play, 6 decks, 70 rounds an hour."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Walk past 6 to 5",
     "text": "No other rule on the sign costs as much. Good rules elsewhere cannot make up for it, and neither can good play."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "\"Only one deck!\"",
     "text": "Many players have heard that fewer decks are better. So casinos advertise one deck and pay 6 to 5 there. Such a table costs about 1.4%, more than three times as much as a normal shoe with 3 to 2."
    },
    {
     "t": "spot",
     "id": "rules-try-cheap-seat",
     "title": "The $5 table",
     "about": "table",
     "difficulty": 2,
     "line": "Table A: $5 minimum. Table B: $15 minimum",
     "story": "Table A pays 6 to 5 and the dealer hits soft 17. Table B pays 3 to 2 and the dealer stands on all 17s. You bet the minimum. Which table costs less in an hour?",
     "options": [
      {
       "label": "Table A, because $5 is less than $15",
       "grade": "mistake",
       "why": "The bet is a third, but the edge is five times as big. The cheap seat costs about $7 an hour, the other one $4."
      },
      {
       "label": "They cost the same",
       "grade": "mistake",
       "why": "About $7 against $4. The $15 table swings more, though, so bring at least 30 bets."
      },
      {
       "label": "Table B, even with three times the bet",
       "grade": "best",
       "why": "$15 × 70 rounds × 0.4% is about $4. The $5 table takes $5 × 70 rounds × 2%, about $7."
      }
     ],
     "lesson": "rules-six-five"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "When there is nothing else",
     "text": "Play for the fun of it: the smallest bet, an hour instead of three, and no regrets. You know the price now, and that is all that matters."
    }
   ],
   "check": [
    {
     "q": "You bet $20 and get a blackjack at a 6 to 5 table. What do you win?",
     "options": [
      "$20",
      "$24",
      "$30"
     ],
     "answer": 1,
     "why": "20 × 1.2 = 24. A 3 to 2 table would pay $30."
    },
    {
     "q": "Which payout is best for you?",
     "options": [
      "6 to 5",
      "7 to 5",
      "3 to 2"
     ],
     "answer": 2,
     "why": "Divide: 1.2, 1.4 and 1.5. The highest result pays the most."
    },
    {
     "q": "A sign says: \"One deck! Blackjack pays 6 to 5.\" What do you do?",
     "options": [
      "Sit down, fewer decks are better",
      "Look for a 3 to 2 table",
      "Bet more, because one deck is easy to beat"
     ],
     "answer": 1,
     "why": "The low payout costs far more than one deck gives you. The table takes about 1.4%."
    },
    {
     "q": "How often do you get a blackjack?",
     "options": [
      "About once in 21 rounds",
      "About once in 10 rounds",
      "About once in 50 rounds"
     ],
     "answer": 0,
     "why": "4.75% of your first two cards are a blackjack. That is 3 or 4 in an hour at a normal table."
    }
   ]
  },
  {
   "id": "rules-dealer-seventeen",
   "title": "Soft 17 and other rules",
   "summary": "Small lines that add up",
   "minutes": 7,
   "goals": [
    "Put a price on every common rule",
    "Know which plays change when the dealer hits soft 17",
    "Play right when the dealer has no second card"
   ],
   "keep": [
    "A dealer who hits soft 17 costs you 0.22%, and six squares of the chart change.",
    "Double after a split and surrender are worth 0.2% together. Ask for them."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "After the payout come the small rules. None of them is dramatic. Together they decide if a table is very good or just average."
    },
    {
     "t": "widget",
     "id": "rule-cost"
    },
    {
     "t": "h",
     "text": "The dealer hits soft 17"
    },
    {
     "t": "p",
     "text": "An ace and a 6 make 17, and 17 loses to many hands. If the dealer must hit it, that weak hand gets another try. The dealer busts a little more often, and improves much more often. It costs you 0.22%."
    },
    {
     "t": "widget",
     "id": "dealer-play",
     "up": 1,
     "h17": true
    },
    {
     "t": "table",
     "head": [
      "Your hand",
      "Dealer stands on soft 17",
      "Dealer hits soft 17"
     ],
     "rows": [
      [
       "11 against an ace",
       "Hit",
       "Double"
      ],
      [
       "Ace and 7 against a 2",
       "Stand",
       "Double"
      ],
      [
       "Ace and 8 against a 6",
       "Stand",
       "Double"
      ],
      [
       "15 against an ace",
       "Hit",
       "Surrender"
      ],
      [
       "17 against an ace",
       "Stand",
       "Surrender"
      ],
      [
       "Two 8s against an ace",
       "Split",
       "Surrender"
      ]
     ],
     "caption": "Six squares change, three of them only where surrender is allowed. All are close, so a slip costs very little."
    },
    {
     "t": "h",
     "text": "The dealer has no second card"
    },
    {
     "t": "p",
     "text": "In most casinos in Europe the dealer takes the second card when everybody is done. So a blackjack can turn up late, and then it takes your doubled and split bets as well. Against a 10 or an ace you add no money there."
    },
    {
     "t": "list",
     "items": [
      "11 against a 10 or an ace: just hit.",
      "Two 8s against a 10 or an ace: surrender if you can. If not, hit.",
      "Two aces against an ace: hit. Against a 10 you still split them."
     ]
    },
    {
     "t": "spot",
     "id": "rules-try-late-eights",
     "title": "Two 8s in Europe",
     "about": "pair",
     "difficulty": 2,
     "rules": {
      "peek": false
     },
     "hero": [
      "8s",
      "8h"
     ],
     "up": "Ac",
     "bet": "$10",
     "story": "At this table the dealer has only one card. The second one comes after you are done. No surrender.",
     "options": [
      {
       "label": "Hit",
       "act": "hit",
       "grade": "best",
       "why": "You lose $66 of $100 on average. That is bad, but a split would put a second bet in front of a possible blackjack."
      },
      {
       "label": "Split",
       "act": "split",
       "grade": "mistake",
       "why": "Right in a casino where the dealer checks first. Here a late blackjack takes both bets, and the average loss is $87 of $100."
      },
      {
       "label": "Stand",
       "act": "stand",
       "grade": "mistake",
       "why": "You would lose $77 of $100. 16 only wins if the dealer busts, and with an ace that is rare."
      }
     ],
     "lesson": "rules-dealer-seventeen"
    },
    {
     "t": "widget",
     "id": "strategy-chart",
     "part": "hard"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Ask, it is free",
     "text": "\"Can I double after a split? Is there surrender?\" Dealers hear these questions every day. Two yes answers are worth 0.2% together."
    }
   ],
   "check": [
    {
     "q": "Why is it bad for you when the dealer hits soft 17?",
     "options": [
      "The dealer never busts then",
      "A weak 17 gets the chance to improve",
      "You lose all ties"
     ],
     "answer": 1,
     "why": "17 is a poor hand for the dealer. With one more card it often becomes 18 to 21."
    },
    {
     "q": "The dealer hits soft 17. You hold 11 against an ace. What do you do?",
     "options": [
      "Double",
      "Stand",
      "Hit"
     ],
     "answer": 0,
     "why": "At such a table 11 doubles against every card. Only if the dealer stands on soft 17 do you hit 11 against an ace."
    },
    {
     "q": "In Europe the dealer takes the second card last. You have 11 against a king. What now?",
     "options": [
      "Double, as always",
      "Stand",
      "Hit"
     ],
     "answer": 2,
     "why": "A late blackjack would take the doubled bet too. Without the risk of a second bet, a hit is better."
    },
    {
     "q": "Which rule costs you the most?",
     "options": [
      "No surrender",
      "No double after a split",
      "Blackjack pays 6 to 5"
     ],
     "answer": 2,
     "why": "6 to 5 costs 1.36%. The other two cost 0.07% and 0.14%."
    }
   ]
  },
  {
   "id": "rules-decks",
   "title": "How many decks",
   "summary": "Why one deck is better, and why you rarely get it",
   "minutes": 5,
   "goals": [
    "Know what the number of decks is worth",
    "Spot the catch at one-deck tables",
    "Know what a shuffling machine changes"
   ],
   "keep": [
    "Fewer decks are better for you, but between eight and six it is only 0.03%.",
    "Look at the payout first, then at soft 17, then at the decks."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "One deck or eight? You will hear that fewer decks are better. That is true, and the casinos know it too."
    },
    {
     "t": "table",
     "head": [
      "Decks",
      "House edge"
     ],
     "rows": [
      [
       "1",
       "−0.17%, you would be ahead"
      ],
      [
       "2",
       "0.18%"
      ],
      [
       "6",
       "0.40%"
      ],
      [
       "8",
       "0.43%"
      ]
     ],
     "caption": "The same rules everywhere: 3 to 2, dealer stands on soft 17, double after a split, no surrender."
    },
    {
     "t": "h",
     "text": "Why few decks help you"
    },
    {
     "t": "p",
     "text": "Every card you see is missing from the rest, and in one deck that matters more. Take a 6 and a 5 against a 6. In one deck 16 of the other 49 cards are tens, 32.7%. In six decks it is 31.1%. So your double gets better. Blackjacks come a little more often too, 4.83% of the time against 4.75%."
    },
    {
     "t": "h",
     "text": "The catch"
    },
    {
     "t": "p",
     "text": "With all the good rules, a one-deck game would lose money for the casino. So the sign changes: 6 to 5, dealer hits soft 17, fewer doubles. Then the \"better\" deck is the most expensive seat in the room."
    },
    {
     "t": "table",
     "head": [
      "Table",
      "House edge"
     ],
     "rows": [
      [
       "2 decks, 3 to 2, dealer hits soft 17",
       "0.40%"
      ],
      [
       "6 decks, 3 to 2, dealer stands",
       "0.40%"
      ],
      [
       "8 decks, 3 to 2, dealer hits soft 17",
       "0.65%"
      ],
      [
       "1 deck, 6 to 5, dealer hits soft 17",
       "1.44%"
      ]
     ]
    },
    {
     "t": "widget",
     "id": "house-edge",
     "rules": {
      "decks": 1,
      "bj": 1.2,
      "s17": false
     }
    },
    {
     "t": "h",
     "text": "Shuffling machines"
    },
    {
     "t": "p",
     "text": "Some tables have a machine that mixes the used cards back in after every round. Your chances in a round stay practically the same. But nobody waits for a shuffle, so you play more rounds. The maker of one machine speaks of up to 20% more."
    },
    {
     "t": "list",
     "items": [
      "More rounds an hour mean a higher price per hour.",
      "Counting cards is pointless there, because no card stays out.",
      "For a quiet evening, pick the table with a shoe and a dealer who shuffles by hand."
     ]
    },
    {
     "t": "spot",
     "id": "rules-try-one-deck",
     "title": "One deck or eight?",
     "about": "table",
     "difficulty": 2,
     "line": "Both tables: $10 minimum",
     "story": "Table A: one deck, blackjack pays 6 to 5, dealer hits soft 17. Table B: eight decks, 3 to 2, dealer hits soft 17. Where do you sit down?",
     "options": [
      {
       "label": "Table A, fewer decks are better",
       "grade": "mistake",
       "why": "Only with the same rules. Here the 6 to 5 costs more than twice as much as seven extra decks."
      },
      {
       "label": "It makes no difference",
       "grade": "mistake",
       "why": "At 70 rounds of $10 it is about $4.50 against $10 an hour."
      },
      {
       "label": "Table B, because of the 3 to 2",
       "grade": "best",
       "why": "0.65% against 1.44%. The payout matters far more than the number of decks."
      }
     ],
     "lesson": "rules-decks"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Decks come last",
     "text": "From six decks to eight the edge grows by 0.03%. On $1,000 in bets that is 30 cents. Look at the payout first, then at soft 17, then at the decks."
    }
   ],
   "check": [
    {
     "q": "Two tables have exactly the same rules, one with 2 decks and one with 8. Which is better?",
     "options": [
      "2 decks",
      "8 decks",
      "No difference at all"
     ],
     "answer": 0,
     "why": "0.18% against 0.43%. Fewer decks help you, as long as nothing else changes."
    },
    {
     "q": "Why does a one-deck table usually pay 6 to 5?",
     "options": [
      "One deck wears out faster",
      "Blackjacks are more common there, so the casino saves work",
      "With good rules the casino would lose money on it"
     ],
     "answer": 2,
     "why": "A one-deck game with 3 to 2 and good rules gives the player a tiny edge."
    },
    {
     "q": "What does a shuffling machine change for you?",
     "options": [
      "The dealer wins more rounds",
      "You play more rounds per hour",
      "You get fewer blackjacks"
     ],
     "answer": 1,
     "why": "The chances per round stay the same. But more rounds an hour mean that the evening costs more."
    },
    {
     "q": "What do you check first on a sign?",
     "options": [
      "The number of decks",
      "The color of the felt",
      "What a blackjack pays"
     ],
     "answer": 2,
     "why": "The payout is worth over 1%. The step from 6 to 8 decks is worth 0.03%."
    }
   ]
  },
  {
   "id": "rules-insurance",
   "title": "Insurance",
   "summary": "The most polite bad bet in the casino",
   "minutes": 6,
   "goals": [
    "Explain what insurance really is",
    "Say no to even money with a good reason",
    "Know why your own hand does not matter"
   ],
   "keep": [
    "Insurance is a side bet on a ten under the dealer's ace. Your own hand does not matter.",
    "Say no, to even money as well. Only a card counter sometimes knows better."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The dealer shows an ace and asks: \"Insurance?\" It sounds careful, almost like good advice. In truth it is a second bet with a bad price."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "You may bet up to half of your stake",
       "text": "With $10 in the circle, insurance costs up to $5."
      },
      {
       "title": "The dealer checks the second card",
       "text": "It is a ten, a jack, a queen or a king: insurance pays 2 to 1, and your $10 are lost."
      },
      {
       "title": "Any other card",
       "text": "The $5 are gone at once. Your hand is still in play and can still lose."
      }
     ]
    },
    {
     "t": "formula",
     "name": "What the bet is worth",
     "expr": "wins 2, loses 1: it needs 1 win in 3",
     "lines": [
      "Cards you have not seen: 311",
      "Tens among them: 96, that is 30.9%",
      "You lose $7.40 for every $100 of insurance"
     ]
    },
    {
     "t": "widget",
     "id": "insurance"
    },
    {
     "t": "h",
     "text": "\"But my hand is so good\""
    },
    {
     "t": "p",
     "text": "The bet asks only one question: is the hidden card a ten? Your hand does not come into it. If you hold a 20 made of two tens, two of those tens are already gone. Insurance then loses $8.70 of every $100, which is even worse."
    },
    {
     "t": "h",
     "text": "Even money"
    },
    {
     "t": "p",
     "text": "You hold a blackjack and the dealer shows an ace. You will be offered even money: one bet, paid at once, whatever the dealer has. It is the same insurance bet under a friendlier name."
    },
    {
     "t": "table",
     "head": [
      "Bet of $100, blackjack against an ace",
      "You get"
     ],
     "rows": [
      [
       "Even money",
       "$100, always"
      ],
      [
       "No, and the dealer has blackjack (31 of 100)",
       "$0, a push"
      ],
      [
       "No, and the dealer has none (69 of 100)",
       "$150"
      ],
      [
       "No, on average",
       "$103.90"
      ]
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Always say no",
     "text": "Insurance and even money cost you money with every hand. Only a card counter sometimes knows better. That comes in course 8."
    },
    {
     "t": "spot",
     "id": "rules-try-insure-twenty",
     "title": "A 20 worth protecting?",
     "about": "insurance",
     "difficulty": 1,
     "hero": [
      "Kh",
      "Qd"
     ],
     "up": "As",
     "bet": "$20",
     "story": "You hold 20 and the dealer shows an ace. \"Insurance?\" Your neighbor says: \"I always insure my good hands.\"",
     "options": [
      {
       "label": "Take insurance for $10",
       "act": "insure",
       "grade": "mistake",
       "why": "It feels safe, but you pay for it every time. The strength of your hand has nothing to do with the hidden card."
      },
      {
       "label": "No insurance",
       "act": "no",
       "grade": "best",
       "why": "Two tens are in your hand, so fewer are left for the dealer. The bet loses about $8.70 of every $100."
      }
     ],
     "lesson": "rules-insurance"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "The price of the habit",
     "text": "The question comes about once in 13 rounds. If you always say yes, the whole game costs 0.68% where it could cost 0.4%. With $10 bets that is $2 an hour for a feeling of safety."
    },
    {
     "t": "quiz",
     "q": "The dealer shows an ace, you hold 16. Is insurance a good idea now, because your hand is so bad?",
     "options": [
      "Yes, then at least one bet wins",
      "No, the bet is the same as with any hand",
      "Yes, but only for half"
     ],
     "answer": 1,
     "why": "Insurance does not improve your 16. It is a separate bet that loses about 7% with almost every hand."
    }
   ],
   "check": [
    {
     "q": "How often must insurance win to break even?",
     "options": [
      "Once in 2 times",
      "Once in 3 times",
      "Once in 4 times"
     ],
     "answer": 1,
     "why": "It pays 2 to 1. One win of 2 covers two losses of 1. The real rate is 30.9%, a little less than one in three."
    },
    {
     "q": "What is even money?",
     "options": [
      "A tie",
      "A bet of the same size as your neighbor's",
      "Insurance for a blackjack"
     ],
     "answer": 2,
     "why": "The result is exactly the same as with a blackjack and full insurance: one bet, always."
    },
    {
     "q": "Blackjack for $100, dealer shows an ace. What is it worth on average if you decline even money?",
     "options": [
      "About $104",
      "Exactly $100",
      "About $75"
     ],
     "answer": 0,
     "why": "69 times in 100 you win $150, the rest are ties. That makes about $104."
    },
    {
     "q": "Which hand makes insurance a good bet?",
     "options": [
      "20",
      "Blackjack",
      "None of them"
     ],
     "answer": 2,
     "why": "Your cards do not change the hidden card for the better. Tens in your hand even make the bet worse."
    }
   ]
  },
  {
   "id": "rules-side-bets",
   "title": "Side bets",
   "summary": "Small circles, big price",
   "minutes": 6,
   "goals": [
    "Know how Perfect Pairs and 21+3 work",
    "Work out a side bet yourself",
    "See what a side bet costs in an hour"
   ],
   "keep": [
    "21+3 keeps 3.2% of what you bet and Perfect Pairs 6.1%. The main game keeps 0.4%.",
    "If you like the thrill, decide before you start how many side bets you will make."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Next to your betting circle are smaller ones with big promises: 25 to 1, 100 to 1, a jackpot. They are the most expensive part of the table."
    },
    {
     "t": "table",
     "head": [
      "Side bet",
      "It wins when",
      "House edge"
     ],
     "rows": [
      [
       "Perfect Pairs",
       "Your first two cards are a pair",
       "6.1%"
      ],
      [
       "21+3",
       "Your two cards and the dealer's card make a flush, a straight or three of a kind",
       "3.2%"
      ],
      [
       "Insurance",
       "The dealer has a ten under the ace",
       "7.4%"
      ]
     ],
     "caption": "Exact for 6 decks. Perfect Pairs paying 25, 12 and 6 to 1, 21+3 paying 9 to 1. Many casinos pay less."
    },
    {
     "t": "h",
     "text": "Work it out yourself"
    },
    {
     "t": "p",
     "text": "Perfect Pairs is easy to check. After your first card, 311 cards are left. Say it is the king of spades. Count what helps you."
    },
    {
     "t": "formula",
     "name": "Perfect Pairs with a $1 bet",
     "expr": "won minus lost, over all 311 cards",
     "lines": [
      "Same card, 5 left, pays 25: +$125",
      "Same rank and color, 6 left, pays 12: +$72",
      "Same rank, 12 left, pays 6: +$72",
      "Everything else, 288 cards: −$288",
      "Together −$19 in 311 bets, a loss of 6.1%"
     ]
    },
    {
     "t": "widget",
     "id": "side-bets"
    },
    {
     "t": "h",
     "text": "What it costs in an hour"
    },
    {
     "t": "table",
     "head": [
      "70 rounds an hour",
      "Average cost"
     ],
     "rows": [
      [
       "$10 on the main hand",
       "$2.80"
      ],
      [
       "$5 on 21+3 in every round",
       "$11.30"
      ],
      [
       "$5 on Perfect Pairs in every round",
       "$21.40"
      ]
     ],
     "caption": "The small chip next to your bet can cost several times as much as the bet itself."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "One circle is enough",
     "text": "The main game is one of the best offers in the casino. The side bets give that advantage away again."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "They look better than they are",
     "text": "When someone wins $125 with a $5 chip, the whole table sees it. The 12 or 13 lost chips before each win are quiet. You remember the hit and forget the price."
    },
    {
     "t": "spot",
     "id": "rules-try-hot-pairs",
     "title": "\"The pairs are hot\"",
     "about": "table",
     "difficulty": 1,
     "line": "Your bet: $10. Side bet: $5 on Perfect Pairs",
     "story": "Your neighbor has just won $125 with Perfect Pairs. The dealer smiles: \"The pairs are hot today!\" The circle in front of you is empty.",
     "options": [
      {
       "label": "Leave it empty",
       "grade": "best",
       "why": "The next cards know nothing about the last ones. The bet loses 6.1% on average, fifteen times the edge of the main game."
      },
      {
       "label": "Join in while it is hot",
       "grade": "mistake",
       "why": "There is no hot phase. A pair in the last round does not make one in the next round more likely."
      },
      {
       "label": "Join in once it has not hit for long",
       "grade": "mistake",
       "why": "The bet is not \"due\" either. Every round has about the same chance, 23 in 311."
      }
     ],
     "lesson": "rules-side-bets"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "If you like the thrill",
     "text": "Give it a budget of its own: \"Two side bets tonight, $5 each.\" That is a fair price for a bit of fun, as long as you decide it before you start."
    },
    {
     "t": "p",
     "text": "A jackpot bet works like a lottery ticket. Part of every chip goes into the jackpot, and one player somewhere wins it. It can be fun once. As a habit it is the quickest way to an empty rack."
    }
   ],
   "check": [
    {
     "q": "You have the 7 of hearts. How many of the other 311 cards give you exactly the same card?",
     "options": [
      "1",
      "5",
      "23"
     ],
     "answer": 1,
     "why": "Six decks hold six of them, and you have one. All 7s together would be 23."
    },
    {
     "q": "A side bet pays 25 to 1 for its best hit. Is it a good bet?",
     "options": [
      "Yes, 25 to 1 is a lot",
      "It is, if you play it every round",
      "You need to know how often it hits"
     ],
     "answer": 2,
     "why": "A payout alone says nothing. At Perfect Pairs the big win comes in only 5 of 311 cases."
    },
    {
     "q": "Main bet $10 or side bet $5 on Perfect Pairs: what costs more in an hour?",
     "options": [
      "The main bet, it is bigger",
      "The side bet",
      "Both about the same"
     ],
     "answer": 1,
     "why": "$21.40 against $2.80. The edge of the side bet is about fifteen times as big."
    },
    {
     "q": "Perfect Pairs has not hit for 40 rounds. What does that mean for the next round?",
     "options": [
      "Nothing",
      "A pair is due now",
      "The table is cold, so stay away"
     ],
     "answer": 0,
     "why": "The chance stays about 23 in 311. Cards have no plan and no memory of your bets."
    }
   ]
  },
  {
   "id": "rules-pick-table",
   "title": "Pick the best table",
   "summary": "A five-minute walk that saves the most money",
   "minutes": 6,
   "goals": [
    "Check a table in the right order",
    "Weigh a small bet against good rules",
    "Find a speed that suits your money"
   ],
   "keep": [
    "Check a table in this order: payout, budget, soft 17, the small rules, speed.",
    "Watch three rounds before you sit down. If the good tables are full, wait."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You know what every line on the sign costs. Now put it together. Take a short walk through the casino before you sit down. It is worth more than any lucky charm."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "What does a blackjack pay?",
       "text": "3 to 2, or keep walking."
      },
      {
       "title": "Does the smallest bet fit?",
       "text": "Your budget should hold about 30 bets."
      },
      {
       "title": "Soft 17?",
       "text": "Stands is better. Hits is fine if everything else is good."
      },
      {
       "title": "Double after a split? Surrender?",
       "text": "Ask the dealer. Yes is good, no is a small minus."
      },
      {
       "title": "How fast is it?",
       "text": "More players mean fewer rounds, and fewer rounds mean a cheaper hour."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Table with 6 decks",
      "House edge",
      "Per hour at $15"
     ],
     "rows": [
      [
       "3 to 2, dealer stands, surrender",
       "0.33%",
       "$3.50"
      ],
      [
       "3 to 2, second card last, split only once",
       "0.57%",
       "$5.90"
      ],
      [
       "3 to 2, dealer hits soft 17",
       "0.62%",
       "$6.50"
      ],
      [
       "6 to 5, dealer hits soft 17",
       "1.98%",
       "$20.80"
      ]
     ],
     "caption": "70 rounds an hour, played by the chart. The second line is typical for casinos in Europe."
    },
    {
     "t": "widget",
     "id": "house-edge",
     "rules": {
      "s17": false
     }
    },
    {
     "t": "h",
     "text": "Small bet or good rules?"
    },
    {
     "t": "p",
     "text": "Often you find $15 with good rules and $5 with 6 to 5. The first one is cheaper per hour. But it swings three times as far, so you need three times the money in front of you. If $450 is too much for you, the best table is no table yet. Come back at a quieter time, when the minimum is lower."
    },
    {
     "t": "h",
     "text": "Speed"
    },
    {
     "t": "p",
     "text": "Alone with the dealer you may play about 200 rounds an hour, with seven players only about 50. Every round costs the same. A full table is slower, more social and cheaper."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Watch three rounds",
     "text": "Stand behind the table for a moment. You see the real rules, the pace, the mood and how the dealer treats beginners. If you do not like it, walk on. Nobody minds."
    },
    {
     "t": "spot",
     "id": "rules-try-pick",
     "title": "Four tables, one evening",
     "about": "table",
     "difficulty": 3,
     "line": "Budget $300, about 3 hours",
     "story": "All tables have 6 decks. A: $5, 6 to 5. B: $10, 3 to 2, dealer hits soft 17, five players. C: $10, 3 to 2, dealer stands, nobody there. D: $25, 3 to 2, dealer stands, surrender. Where do you sit?",
     "options": [
      {
       "label": "Table B",
       "grade": "best",
       "why": "It fits your budget and costs about $4 an hour. The dealer hits soft 17, but five players keep the pace slow."
      },
      {
       "label": "Table C",
       "grade": "ok",
       "why": "The rules are better, but alone you play about 200 rounds an hour. That is about $8 an hour and a rough ride. Fine once others join."
      },
      {
       "label": "Table D",
       "grade": "mistake",
       "why": "The best rules of all, but $300 are only 12 bets. One bad half hour and you are out."
      },
      {
       "label": "Table A",
       "grade": "mistake",
       "why": "6 to 5 takes about $6 an hour from the smallest bet, and you never get what a blackjack is worth."
      }
     ],
     "lesson": "rules-pick-table"
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "The order matters",
     "text": "Payout, budget, soft 17, the small rules, speed. If the first two do not fit, the rest does not count."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "The best rule of all",
     "text": "Time is on your side only when you choose it. If the good tables are full, have a coffee and wait. No rule says that you must play now."
    }
   ],
   "check": [
    {
     "q": "Which table is best for a budget of $150?",
     "options": [
      "$25 minimum, 3 to 2, dealer stands",
      "$5 minimum, 3 to 2, dealer hits soft 17",
      "$5 minimum, 6 to 5, dealer stands"
     ],
     "answer": 1,
     "why": "3 to 2 is a must, and $150 are 30 bets of $5. The best rules do not help if your money is gone after 6 bets."
    },
    {
     "q": "Two tables with the same rules and the same minimum: one is full, one is empty. Where does an hour cost less?",
     "options": [
      "At the empty one",
      "At the full one",
      "There is no difference"
     ],
     "answer": 1,
     "why": "At the full table you play fewer rounds an hour, and every round costs the same on average."
    },
    {
     "q": "What do you check first?",
     "options": [
      "What a blackjack pays",
      "If the dealer is friendly",
      "How many decks are used"
     ],
     "answer": 0,
     "why": "It is the most expensive rule. If it says 6 to 5, you can stop reading."
    },
    {
     "q": "All tables with a fitting minimum pay 6 to 5. What is the best idea?",
     "options": [
      "Play the $25 table with good rules and hope",
      "Play 6 to 5 and bet more to make up for it",
      "Wait, or come back at a quieter time"
     ],
     "answer": 2,
     "why": "Casinos often lower the minimum when there is less going on. Waiting costs nothing."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "rules-spot-even-money",
   "title": "Even money?",
   "about": "insurance",
   "difficulty": 1,
   "hero": [
    "Ah",
    "Jd"
   ],
   "up": "Ac",
   "bet": "$20",
   "story": "Blackjack! But the dealer shows an ace and says: \"Even money? Twenty dollars, right now.\"",
   "options": [
    {
     "label": "No, thanks",
     "act": "no",
     "grade": "best",
     "why": "You win $30 about 69 times in 100, and otherwise you tie. That is $20.80 on average, more than the $20 on offer."
    },
    {
     "label": "Take the $20",
     "act": "insure",
     "grade": "mistake",
     "why": "It costs you about 80 cents on average. That sounds small, but it is a bad price for a feeling, and you pay it every time."
    }
   ],
   "lesson": "rules-insurance"
  },
  {
   "id": "rules-spot-hit-seventeen",
   "title": "11 against an ace, and the sign",
   "about": "hard",
   "difficulty": 2,
   "rules": {
    "s17": false
   },
   "hero": [
    "7c",
    "4d"
   ],
   "up": "Ad",
   "bet": "$10",
   "story": "The sign says that the dealer must hit soft 17. The dealer has checked and has no blackjack.",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "ok",
     "why": "Right at a table where the dealer stands on all 17s. Here it is a very small slip."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "best",
     "why": "When the dealer hits soft 17, the ace busts more often, about 20% of the time. That tips the scale to double."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "No card can bust 11. Standing gives away the best start you can have."
    }
   ],
   "lesson": "rules-dealer-seventeen"
  },
  {
   "id": "rules-spot-late-eleven",
   "title": "11 in Europe",
   "about": "hard",
   "difficulty": 2,
   "rules": {
    "peek": false
   },
   "hero": [
    "6d",
    "5s"
   ],
   "up": "Kc",
   "bet": "$10",
   "story": "The dealer has only the king. The second card is dealt when all players are done.",
   "options": [
    {
     "label": "Double",
     "act": "double",
     "grade": "ok",
     "why": "Right where the dealer checks for blackjack first. Here the possible blackjack makes it slightly worse than a hit."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "A late blackjack would take the doubled bet too. With one bet at risk you come out about $2 of $100 better."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "11 cannot bust. Always take at least one card."
    }
   ],
   "lesson": "rules-dealer-seventeen"
  },
  {
   "id": "rules-spot-late-aces",
   "title": "Two aces, no second card",
   "about": "pair",
   "difficulty": 3,
   "rules": {
    "peek": false
   },
   "hero": [
    "As",
    "Ad"
   ],
   "up": "Ah",
   "bet": "$10",
   "story": "Aces against an ace, at a table where the dealer takes the second card last. No surrender.",
   "options": [
    {
     "label": "Split",
     "act": "split",
     "grade": "mistake",
     "why": "Normally always right. Here 31 of 100 aces turn into a blackjack at the end, and both of your bets are gone."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "Soft 12 is as weak as it gets. You can take a card for free."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "The one time you do not split aces. A late blackjack would take both bets. A hit loses $32 of $100, a split $54."
    }
   ],
   "lesson": "rules-dealer-seventeen"
  },
  {
   "id": "rules-spot-double-limit",
   "title": "Only on 10 and 11",
   "about": "soft",
   "difficulty": 2,
   "rules": {
    "dbl": "10-11"
   },
   "hero": [
    "Ac",
    "6h"
   ],
   "up": "5d",
   "bet": "$10",
   "story": "Ace and 6 against a 5 is a double. But this table allows it only with a hard 10 or 11. What now?",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "Soft 17 never stands. If you cannot double, take a card. No card can bust you."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "17 only wins when the dealer busts. With a free card you do much better, even against a weak 5."
    }
   ],
   "lesson": "rules-dealer-seventeen"
  },
  {
   "id": "rules-spot-first-look",
   "title": "Four lines on the sign",
   "about": "table",
   "difficulty": 1,
   "line": "Min $10, max $500. Dealer must hit soft 17. Blackjack pays 6 to 5. No surrender.",
   "story": "You have ten seconds in front of this sign. Which line decides?",
   "options": [
    {
     "label": "Dealer must hit soft 17",
     "grade": "mistake",
     "why": "That costs 0.22%. A small minus, and many decent tables have it."
    },
    {
     "label": "No surrender",
     "grade": "mistake",
     "why": "Surrender is worth about 0.07%. Nice to have, no reason to walk away."
    },
    {
     "label": "Blackjack pays 6 to 5",
     "grade": "best",
     "why": "It costs 1.36%, more than all other lines together. With it the table is out."
    }
   ],
   "lesson": "rules-six-five"
  },
  {
   "id": "rules-spot-machine",
   "title": "Machine or shoe",
   "about": "table",
   "difficulty": 2,
   "line": "Both tables: $10, 3 to 2, dealer stands on soft 17",
   "story": "At table A a machine shuffles after every round. At table B the dealer shuffles a shoe by hand every half hour. You play by the chart and do not count. Which is better for an evening?",
   "options": [
    {
     "label": "Table A, the machine",
     "grade": "ok",
     "why": "Fair, but faster. Up to a fifth more rounds mean up to a fifth more cost per hour."
    },
    {
     "label": "Table B, the shoe",
     "grade": "best",
     "why": "The chances per round are the same. The breaks for the shuffle mean fewer rounds, so the evening is cheaper and more relaxed."
    },
    {
     "label": "Neither, machines are rigged",
     "grade": "mistake",
     "why": "A shuffling machine mixes cards. It does not need to cheat, because the house edge does the work."
    }
   ],
   "lesson": "rules-decks"
  },
  {
   "id": "rules-spot-pairs-price",
   "title": "A small chip for the pairs",
   "about": "table",
   "difficulty": 2,
   "line": "Perfect Pairs: 25 to 1, 12 to 1, 6 to 1",
   "story": "You bet $10 a round. A friend says: \"Put $5 on Perfect Pairs each time. It is only half your bet, so it costs half as much.\"",
   "options": [
    {
     "label": "It costs far more than the main bet",
     "grade": "best",
     "why": "$5 × 70 rounds × 6.1% = about $21 an hour. The $10 bet costs about $3."
    },
    {
     "label": "Right, half the bet costs half",
     "grade": "mistake",
     "why": "That would only be true with the same edge. The side bet's edge is about fifteen times as big."
    },
    {
     "label": "Nothing, the big win pays for it",
     "grade": "mistake",
     "why": "All wins are already counted in the 6.1%. After 311 bets of $5 you are $95 behind on average."
    }
   ],
   "lesson": "rules-side-bets"
  },
  {
   "id": "rules-spot-surrender-seventeen",
   "title": "17 against an ace",
   "about": "surrender",
   "difficulty": 3,
   "rules": {
    "ls": true,
    "s17": false
   },
   "hero": [
    "Th",
    "7s"
   ],
   "up": "As",
   "bet": "$10",
   "story": "The dealer hits soft 17 and has no blackjack. Surrender is allowed.",
   "options": [
    {
     "label": "Surrender",
     "act": "surrender",
     "grade": "best",
     "why": "At this table 17 loses $51.50 of $100. Giving up $50 is a hair better."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "ok",
     "why": "Right wherever the dealer stands on soft 17, and very close here. It costs you $1.50 of $100."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "Nine of 13 ranks bust you. Never hit a hard 17."
    }
   ],
   "lesson": "rules-dealer-seventeen"
  },
  {
   "id": "rules-spot-two-decks",
   "title": "Two decks or six",
   "about": "table",
   "difficulty": 3,
   "line": "Both: $10, blackjack pays 3 to 2",
   "story": "Table A: 2 decks, dealer hits soft 17, no surrender. Table B: 6 decks, dealer stands on all 17s, surrender allowed. Which one is better?",
   "options": [
    {
     "label": "Table A, fewer decks",
     "grade": "ok",
     "why": "Close: 0.40% against 0.33%. Two decks almost make up for the other rules."
    },
    {
     "label": "Neither, 6 decks are always bad",
     "grade": "mistake",
     "why": "The step from 2 to 6 decks costs 0.22%. That is as much as soft 17, and a fair price for good rules."
    },
    {
     "label": "Table B, by a small margin",
     "grade": "best",
     "why": "0.33% against 0.40%. Good rules make up for four extra decks."
    }
   ],
   "lesson": "rules-decks"
  }
 ]
});
