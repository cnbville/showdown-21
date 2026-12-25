// Course 7: Counting cards
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "counting-cards",
 "title": "Counting cards",
 "level": "Advanced",
 "tagline": "Know when the shoe turns your way.",
 "about": "Learn the Hi-Lo count from the first card to a real table: values, running count, speed, decks left and the true count.",
 "lessons": [
  {
   "id": "count-why",
   "title": "Why counting works",
   "summary": "The shoe remembers what was played",
   "minutes": 4,
   "goals": [
    "Know which cards help you and which help the dealer",
    "Explain why the next round is never quite the same",
    "Have a realistic picture of what counting brings"
   ],
   "keep": [
    "When many low cards are gone, tens and aces are left, and those cards help you.",
    "The edge is small: about $11 an hour with bets from $15 to $120, and $300 up or down is normal."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Counting has nothing to do with learning cards by heart. You keep one number in your head. It tells you if the rest of the shoe is good for you or good for the dealer."
    },
    {
     "t": "h",
     "text": "Big cards are on your side"
    },
    {
     "t": "list",
     "items": [
      "A blackjack pays you 3 to 2. If the dealer has one, you lose only 1 to 1.",
      "You double 9, 10 and 11, and then you hope for a ten.",
      "The dealer must hit 12 to 16. With many tens left that ends in a bust more often. You may stand."
     ]
    },
    {
     "t": "p",
     "text": "Small cards do the opposite. They save the dealer's stiff hands. So every small card that leaves the shoe is good news for you, and every ten or ace that leaves is bad news."
    },
    {
     "t": "table",
     "head": [
      "One card gone from a deck",
      "Your chances change by"
     ],
     "rows": [
      [
       "5",
       "+0.73%"
      ],
      [
       "4",
       "+0.56%"
      ],
      [
       "2, 3 or 6",
       "about +0.4%"
      ],
      [
       "7",
       "+0.29%"
      ],
      [
       "8 or 9",
       "almost nothing"
      ],
      [
       "A ten or a face card",
       "−0.50%"
      ],
      [
       "Ace",
       "−0.58%"
      ]
     ],
     "caption": "Computed for one deck and basic strategy. The 5 is the dealer's best friend."
    },
    {
     "t": "h",
     "text": "The shoe has a memory"
    },
    {
     "t": "p",
     "text": "At roulette every spin starts fresh. At blackjack the played cards stay out until the shuffle. If many small cards came in the first rounds, the rest of the shoe is rich in tens and aces. That is a fact, and you can see it coming."
    },
    {
     "t": "p",
     "text": "Then you do two things. You bet more while the shoe is good, and you change a few plays. The rest of the time you bet the minimum and wait."
    },
    {
     "t": "widget",
     "id": "edge-by-count"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "A little history",
     "text": "In 1962 the mathematician Edward Thorp published \"Beat the Dealer\" and showed that the game can be beaten. The simple count you learn here was first shown by Harvey Dubner, in Las Vegas in 1963. It is still the most popular one."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "A small edge and a rough ride",
     "text": "Perfect counting with bets from $15 to $120 wins about $11 an hour on average, at a table that deals 4½ of 6 decks. One normal hour swings $300 up or down. It is a fascinating skill and a poor way to pay rent."
    }
   ],
   "check": [
    {
     "q": "Which card would you like to see leave the shoe?",
     "options": [
      "An ace",
      "A king",
      "A 5"
     ],
     "answer": 2,
     "why": "Small cards help the dealer finish stiff hands. The 5 most of all."
    },
    {
     "q": "Why does counting not work at roulette?",
     "options": [
      "Every spin starts from zero",
      "The wheel is too fast",
      "It is forbidden there"
     ],
     "answer": 0,
     "why": "The ball remembers nothing. In a shoe the played cards are missing until the shuffle."
    },
    {
     "q": "Many tens are left in the shoe. Why does that help you more than the dealer?",
     "options": [
      "You get to see them first",
      "You are paid 3 to 2 and may stand on stiff hands",
      "The dealer has to give tens to you"
     ],
     "answer": 1,
     "why": "You both get more blackjacks, but yours pay more. And only the dealer is forced to hit 16."
    },
    {
     "q": "What does a counter do most of the time?",
     "options": [
      "Bet big and hope",
      "Leave the table",
      "Bet the minimum and wait"
     ],
     "answer": 2,
     "why": "The shoe is good for you in roughly a quarter of the rounds. Between them you keep the bets small."
    }
   ]
  },
  {
   "id": "count-hi-lo",
   "title": "The Hi-Lo values",
   "summary": "Plus one, zero, minus one",
   "minutes": 6,
   "goals": [
    "Know the value of every card without thinking",
    "Explain why low cards count plus",
    "Know why a full deck ends at zero"
   ],
   "keep": [
    "2 to 6 count plus 1, 7 to 9 count nothing, tens and aces count minus 1.",
    "A high plus is good for you: many tens and aces are still to come."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The Hi-Lo system sorts all cards into three groups. That is everything you have to memorize, and most people know it after five minutes."
    },
    {
     "t": "table",
     "head": [
      "Card",
      "Value",
      "Group"
     ],
     "rows": [
      [
       "2, 3, 4, 5, 6",
       "+1",
       "Low"
      ],
      [
       "7, 8, 9",
       "0",
       "Middle"
      ],
      [
       "10, jack, queen, king, ace",
       "−1",
       "High"
      ]
     ]
    },
    {
     "t": "cards",
     "cards": [
      "5h",
      "Kd",
      "8c",
      "2s",
      "Ah"
     ],
     "name": "Count: 0",
     "caption": "+1, −1, 0, +1, −1. Together 0. As many low cards as high cards have left the shoe, so nothing has changed."
    },
    {
     "t": "p",
     "text": "The values describe what a played card does to the rest. A low card is gone, the rest gets better for you, so you add 1. A high card is gone, the rest gets worse, so you subtract 1."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Plus is good",
     "text": "A high plus means that many low cards are out and many tens and aces are still to come."
    },
    {
     "t": "widget",
     "id": "hi-lo"
    },
    {
     "t": "h",
     "text": "A full deck ends at zero"
    },
    {
     "t": "p",
     "text": "A deck has 20 low cards and 20 high cards, and the 12 in the middle count nothing. If you count a whole deck, you must end at 0. That makes a perfect exercise, because you can check yourself."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Why not finer values?",
     "text": "A 5 matters more than a 2, so some systems give it +2. They describe the cards a little better, but they are slower and lead to more mistakes. Hi-Lo already follows the real value of the cards to about 96%, computed for one deck."
    },
    {
     "t": "quiz",
     "q": "What is the value of a 7?",
     "options": [
      "+1",
      "0",
      "−1"
     ],
     "answer": 1,
     "why": "7, 8 and 9 are the middle group. You ignore them completely, and that saves a lot of work."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Start with the zeros",
     "text": "Take a deck and turn cards. For 7, 8 and 9 say nothing at all. For all others say \"plus\" or \"minus\". After two or three decks you do it without thinking."
    },
    {
     "t": "spot",
     "id": "count-try-three",
     "title": "Count these three",
     "about": "count",
     "difficulty": 1,
     "hero": [
      "Kh",
      "5d"
     ],
     "up": "6c",
     "story": "A new shoe, the first round. You see your king and 5 and the dealer's 6. What is the count?",
     "options": [
      {
       "label": "0",
       "grade": "mistake",
       "why": "King and 5 cancel out, that is right. But the 6 still adds 1."
      },
      {
       "label": "+1",
       "grade": "best",
       "why": "The king is −1, the 5 is +1 and the 6 is +1. Together +1."
      },
      {
       "label": "−1",
       "grade": "mistake",
       "why": "Only the king is a high card. The two low cards count plus."
      }
     ],
     "lesson": "count-hi-lo"
    }
   ],
   "check": [
    {
     "q": "What is an ace worth in the Hi-Lo count?",
     "options": [
      "−1",
      "+1",
      "0"
     ],
     "answer": 0,
     "why": "The ace is a high card. When it is gone, you will miss it."
    },
    {
     "q": "Which cards count +1?",
     "options": [
      "Ace to 5",
      "2 to 6",
      "2 to 7"
     ],
     "answer": 1,
     "why": "Five low ranks. The 7 already belongs to the middle."
    },
    {
     "q": "You see a 4, a 9, a queen and a 3. What is the count?",
     "options": [
      "0",
      "+2",
      "+1"
     ],
     "answer": 2,
     "why": "+1, 0, −1, +1. Together +1."
    },
    {
     "q": "You count a full deck and end at +2. What does that mean?",
     "options": [
      "The deck is good for you",
      "You miscounted somewhere",
      "Two aces are missing for sure"
     ],
     "answer": 1,
     "why": "A complete deck always ends at 0. Count it again, a little slower."
    }
   ]
  },
  {
   "id": "count-running",
   "title": "The running count",
   "summary": "One number from shuffle to shuffle",
   "minutes": 5,
   "goals": [
    "Keep a count over many cards",
    "Know which cards you count, and when",
    "Handle minus numbers without stumbling"
   ],
   "keep": [
    "Count every card once, at the moment you see it. After a shuffle you start at zero.",
    "Being right comes first. Speed follows by itself."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "After the shuffle you start at zero. Then you add the value of every card you see. The number you carry is the running count."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Running count",
       "def": "The sum of all Hi-Lo values since the last shuffle."
      },
      {
       "term": "Burn card",
       "def": "The first card after the shuffle, put aside face down. You did not see it, so you do not count it."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Card",
      "Value",
      "You say"
     ],
     "rows": [
      [
       "10",
       "−1",
       "minus 1"
      ],
      [
       "6",
       "+1",
       "zero"
      ],
      [
       "4",
       "+1",
       "plus 1"
      ],
      [
       "9",
       "0",
       "plus 1"
      ],
      [
       "Queen",
       "−1",
       "zero"
      ],
      [
       "3",
       "+1",
       "plus 1"
      ],
      [
       "2",
       "+1",
       "plus 2"
      ]
     ]
    },
    {
     "t": "widget",
     "id": "count-along",
     "cards": 12
    },
    {
     "t": "h",
     "text": "Which cards count?"
    },
    {
     "t": "p",
     "text": "Every open card: yours, the other players' and the dealer's. The dealer's hidden card counts when it is turned over, not before. It makes no difference who got a card. It only matters that it is gone."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Every card once",
     "text": "Count a card at the moment you see it for the first time. Do not go back over the table at the end, or you will count some cards twice."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Minus numbers",
     "text": "\"Minus three\" is long to think. Many counters say \"M3\" in their head. Others picture a floor below the ground. Use what works for you, and always use the same."
    },
    {
     "t": "p",
     "text": "When the dealer brings the cards to the tray, say the number once in your mind. This is your anchor. If somebody talks to you now, you know where to go on."
    },
    {
     "t": "spot",
     "id": "count-try-row",
     "title": "A whole round",
     "about": "count",
     "difficulty": 2,
     "hero": [
      "9s",
      "6c"
     ],
     "up": "4s",
     "line": "The count was 0 before this round. Your neighbors hold K and 5, 3 and 10, ace and 7.",
     "story": "All first cards are on the table. What is the running count now?",
     "options": [
      {
       "label": "+3",
       "grade": "mistake",
       "why": "Did you skip the high cards? King, 10 and ace count −1 each."
      },
      {
       "label": "−1",
       "grade": "mistake",
       "why": "The dealer's 4 and your 6 both count +1. Go through the hands one after the other."
      },
      {
       "label": "+1",
       "grade": "best",
       "why": "King and 5: 0. 3 and 10: 0. Ace and 7: −1. Your 9 and 6: +1. The dealer's 4: +1. Together +1."
      }
     ],
     "lesson": "count-running"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Slow is fine",
     "text": "At home take a deck, turn the cards one by one and count. Being right comes first. Speed follows by itself after a week of a few minutes a day."
    }
   ],
   "check": [
    {
     "q": "When do you start again at zero?",
     "options": [
      "After every round",
      "After every shuffle",
      "When the count gets too high"
     ],
     "answer": 1,
     "why": "Played cards stay out until the shuffle. Until then the count goes on."
    },
    {
     "q": "The count is −2. You see a 5, a 2 and an ace. What is it now?",
     "options": [
      "−1",
      "0",
      "−3"
     ],
     "answer": 0,
     "why": "−2 + 1 + 1 − 1 = −1."
    },
    {
     "q": "Do you count the cards of the other players?",
     "options": [
      "No, only your own",
      "Only if they bust",
      "Yes, every open card"
     ],
     "answer": 2,
     "why": "All of these cards are gone from the shoe. The more you see, the more you know."
    },
    {
     "q": "When do you count the dealer's hidden card?",
     "options": [
      "At once, with a guess",
      "When it is turned over",
      "Never"
     ],
     "answer": 1,
     "why": "You can only count what you have seen."
    }
   ]
  },
  {
   "id": "count-pairs",
   "title": "Counting faster",
   "summary": "See two cards, think one number",
   "minutes": 6,
   "goals": [
    "Cancel a high card against a low card",
    "Read a full table in a few seconds",
    "Reach a speed that works in a casino"
   ],
   "keep": [
    "Read the cards in pairs. A high and a low card cancel out.",
    "A wrong count is worse than none. Slow down until you are right 9 times out of 10."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Fast counters do not add card after card. They look at groups and drop everything that adds up to zero. What remains is often just a 1 or a 2."
    },
    {
     "t": "table",
     "head": [
      "You see",
      "It counts",
      "Why"
     ],
     "rows": [
      [
       "King and 5",
       "0",
       "High and low cancel out"
      ],
      [
       "10 and jack",
       "−2",
       "Two high cards"
      ],
      [
       "2 and 6",
       "+2",
       "Two low cards"
      ],
      [
       "Ace and 8",
       "−1",
       "The 8 is nothing"
      ],
      [
       "7 and 9",
       "0",
       "Both are nothing"
      ]
     ]
    },
    {
     "t": "widget",
     "id": "cancel"
    },
    {
     "t": "h",
     "text": "How to read a table"
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Wait for the second card",
       "text": "When everybody has two cards, look at each hand as one number."
      },
      {
       "title": "Go around the table",
       "text": "Hand by hand, from left to right: 0, −1, +2, 0. Add as you go."
      },
      {
       "title": "Then follow the hits",
       "text": "From now on the cards come one by one. Add each of them when it lands."
      },
      {
       "title": "The dealer comes last",
       "text": "Hidden card, then the draws. Say the final number once."
      }
     ]
    },
    {
     "t": "p",
     "text": "Often you can cancel between hands too. If your left neighbor has two tens and your right neighbor a 4 and a 6, you can forget all four cards."
    },
    {
     "t": "widget",
     "id": "count-along",
     "cards": 20,
     "group": 2,
     "pace": 1100
    },
    {
     "t": "h",
     "text": "How fast is fast enough?"
    },
    {
     "t": "p",
     "text": "A common goal is one deck in 30 seconds without a mistake. That is faster than any dealer. The deck countdown in this school takes your time and hides three cards, so you can check if you were right."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Right first, fast later",
     "text": "A wrong count is worse than none, because you bet more money at the wrong moment. Slow down until you are right 9 times out of 10."
    },
    {
     "t": "spot",
     "id": "count-try-neighbors",
     "title": "Four cards in one look",
     "about": "count",
     "difficulty": 2,
     "hero": [
      "Th",
      "4c"
     ],
     "up": "Ad",
     "line": "Running count before: +3. Your neighbor has a queen and a 6.",
     "story": "What is the count after these five cards?",
     "options": [
      {
       "label": "+2",
       "grade": "best",
       "why": "Your 10 and 4 cancel out, and so do queen and 6. Only the dealer's ace is left: 3 − 1 = +2."
      },
      {
       "label": "+3",
       "grade": "mistake",
       "why": "Almost. The pairs cancel, but the ace on the dealer's side still counts −1."
      },
      {
       "label": "0",
       "grade": "mistake",
       "why": "Four of the five cards cancel out. Only one of them changes the count."
      }
     ],
     "lesson": "count-pairs"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Train in the kitchen",
     "text": "Leave the radio on. Talk to somebody while you count. If you can still name the number after a phone call, you are ready for the noise of a casino."
    }
   ],
   "check": [
    {
     "q": "A hand shows a jack and a 3. What do you add?",
     "options": [
      "−1",
      "0",
      "+1"
     ],
     "answer": 1,
     "why": "High and low cancel out. You can look on at once."
    },
    {
     "q": "What do a 10 and an ace count together?",
     "options": [
      "−2",
      "−1",
      "0"
     ],
     "answer": 0,
     "why": "Two high cards, −1 each. A blackjack on the table always counts −2."
    },
    {
     "q": "Which goal makes sense for a full deck?",
     "options": [
      "Two minutes",
      "10 seconds",
      "About 30 seconds"
     ],
     "answer": 2,
     "why": "It leaves you time at a real table to play your own hand and to talk."
    },
    {
     "q": "You are fast, but you are wrong every third time. What now?",
     "options": [
      "Go on, the errors even out",
      "Slow down until you are right",
      "Bet less and guess"
     ],
     "answer": 1,
     "why": "A count you cannot trust is worth nothing. Speed comes back quickly."
    }
   ]
  },
  {
   "id": "count-decks",
   "title": "How much is left",
   "summary": "The tray tells you what is still to come",
   "minutes": 5,
   "goals": [
    "Read the number of played decks off the tray",
    "Work out how many decks are left",
    "Know why that changes the meaning of a count"
   ],
   "keep": [
    "The tray shows how many decks are gone. The rest is still in the shoe. Half a deck is close enough.",
    "The same count is worth more when fewer decks are left."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "+6 is a different thing with five decks left than with one deck left. So you need a second number: how many decks are still in the shoe."
    },
    {
     "t": "p",
     "text": "Imagine a glass of water and a bathtub. A spoon of salt makes the glass salty, and in the tub you taste nothing. Six extra high cards in one deck change a lot. In five decks they hardly matter."
    },
    {
     "t": "h",
     "text": "Look at the discard tray"
    },
    {
     "t": "p",
     "text": "You cannot see into the shoe, but the played cards lie next to the dealer in the tray. Estimate how many decks are there and subtract. With six decks at the start and 2½ in the tray, 3½ are left."
    },
    {
     "t": "formula",
     "name": "Decks left",
     "expr": "decks at the start − decks in the tray",
     "lines": [
      "6 − 1 = 5",
      "6 − 2.5 = 3.5",
      "6 − 4.5 = 1.5, now the count really means something"
     ]
    },
    {
     "t": "widget",
     "id": "deck-eye",
     "decks": 6
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "What a deck looks like",
     "text": "52 cards are about 1.5 cm high, a little more than half an inch. Six decks make a stack of about 9 cm. Put a few old decks on your table and learn to see one, two and three of them."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Halves are enough",
     "text": "Round to the nearest half deck. Nobody can see more than that, and the result hardly changes."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "What a wrong look costs",
     "text": "Running count +8. You see 4 decks left, and in truth it is 3½. You get +2, and so does the exact sum, 2.3 rounded down. Small errors often disappear when you round."
    },
    {
     "t": "table",
     "head": [
      "Running count +6",
      "Decks left",
      "What it means"
     ],
     "rows": [
      [
       "Early",
       "5",
       "Barely good"
      ],
      [
       "Middle",
       "3",
       "Good"
      ],
      [
       "Late",
       "1.5",
       "Very good"
      ]
     ]
    },
    {
     "t": "spot",
     "id": "count-try-late",
     "title": "Early or late?",
     "about": "count",
     "difficulty": 2,
     "line": "Six-deck shoes",
     "story": "Shoe A: running count +8, 5 decks left. Shoe B: running count +5, 1 deck left. In which shoe would you bet more?",
     "options": [
      {
       "label": "Shoe A, 8 is more than 5",
       "grade": "mistake",
       "why": "You have to divide first. 8 / 5 is 1.6, and 5 / 1 is 5."
      },
      {
       "label": "Both the same",
       "grade": "mistake",
       "why": "Per deck, shoe B has about three times as many extra high cards."
      },
      {
       "label": "Shoe B",
       "grade": "best",
       "why": "Five extra high cards in a single deck are a lot. In shoe A eight are spread over five decks, less than two each."
      }
     ],
     "lesson": "count-decks"
    },
    {
     "t": "p",
     "text": "With two decks the tray fills up quickly, and there the halves matter most. With eight decks you have plenty of time to look. The drill \"Read the tray\" trains exactly this step."
    }
   ],
   "check": [
    {
     "q": "Six decks at the start, 2 decks in the tray. How many are left?",
     "options": [
      "2",
      "4",
      "6"
     ],
     "answer": 1,
     "why": "6 − 2 = 4. The cards on the table do not matter for your estimate."
    },
    {
     "q": "Why do you look at the tray and not at the shoe?",
     "options": [
      "The shoe hides its cards, the tray is open",
      "The shoe always holds six decks",
      "Looking at the shoe is forbidden"
     ],
     "answer": 0,
     "why": "In most casinos the tray is see-through and stands right next to the dealer."
    },
    {
     "q": "Running count +4. When is that worth the most?",
     "options": [
      "With 5 decks left",
      "With 3 decks left",
      "With 1 deck left"
     ],
     "answer": 2,
     "why": "The same number of extra high cards is packed into fewer cards."
    },
    {
     "q": "How exactly do you estimate?",
     "options": [
      "To the card",
      "To half a deck",
      "Full shoe or empty shoe is enough"
     ],
     "answer": 1,
     "why": "That is as good as the eye can get, and it is all the count needs."
    }
   ]
  },
  {
   "id": "count-true",
   "title": "The true count",
   "summary": "The number all decisions use",
   "minutes": 5,
   "goals": [
    "Turn a running count into a true count",
    "Round down, also below zero",
    "Know what each point is worth"
   ],
   "keep": [
    "True count: the running count divided by the decks that are left, always rounded down.",
    "At 0 the game is about even. From +1 you have a small edge."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Divide the running count by the decks that are left. The result is the true count. It tells you how rich every remaining deck is, and all bets and plays depend on it."
    },
    {
     "t": "formula",
     "name": "True count",
     "expr": "running count / decks left",
     "lines": [
      "+6 / 3 = +2",
      "+6 / 1.5 = +4",
      "+6 / 5 = 1.2, rounded down +1",
      "−4 / 3 = −1.3, rounded down −2"
     ]
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "True count",
       "def": "The running count divided by the decks left. It says how many extra high cards each remaining deck has."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Always round down",
     "text": "1.9 becomes +1. −0.5 becomes −1. The numbers in the next course are made for this way of rounding."
    },
    {
     "t": "widget",
     "id": "true-count",
     "rc": 6,
     "decks": 3
    },
    {
     "t": "h",
     "text": "What a point is worth"
    },
    {
     "t": "table",
     "head": [
      "True count",
      "Your edge",
      "How often"
     ],
     "rows": [
      [
       "−2 or lower",
       "−1.2% and worse",
       "27% of the rounds"
      ],
      [
       "−1",
       "−0.6%",
       "20%"
      ],
      [
       "0",
       "−0.1%",
       "26%"
      ],
      [
       "+1",
       "+0.6%",
       "11%"
      ],
      [
       "+2",
       "+1.1%",
       "8%"
      ],
      [
       "+3",
       "+1.6%",
       "4%"
      ],
      [
       "+4 and higher",
       "+2.2% and better",
       "5%"
      ]
     ],
     "caption": "Simulation of 14 million rounds, 6 decks, 4½ of them dealt, dealer stands on soft 17, surrender, plays by the count."
    },
    {
     "t": "p",
     "text": "Each point is worth about half a percent. At 0 the game is almost even, from +1 you are ahead. That does not sound like much. But there you put out most of your money."
    },
    {
     "t": "spot",
     "id": "count-try-divide",
     "title": "Quick, divide",
     "about": "count",
     "difficulty": 1,
     "line": "Running count +7, 2½ decks in the tray, 6-deck shoe",
     "story": "What is the true count?",
     "options": [
      {
       "label": "+7",
       "grade": "mistake",
       "why": "That is the running count. Divide it by the decks that are left."
      },
      {
       "label": "+2",
       "grade": "best",
       "why": "6 − 2.5 = 3.5 decks are left. 7 / 3.5 = 2."
      },
      {
       "label": "+2.8, so +3",
       "grade": "mistake",
       "why": "You divided by the tray. Divide by the decks that are left: 3.5."
      }
     ],
     "lesson": "count-true"
    },
    {
     "t": "h",
     "text": "Easy to do in your head"
    },
    {
     "t": "p",
     "text": "You do not need exact division. Ask yourself: how many times does it fit? With 3 decks left, +5 is \"more than 3, less than 6\", so +1. With half decks, double both numbers: 5 / 2.5 is the same as 10 / 5."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Only when you need it",
     "text": "Work out the true count before you bet, and when a play depends on it. In between only the running count goes on."
    }
   ],
   "check": [
    {
     "q": "Running count +10, 4 decks left. What is the true count?",
     "options": [
      "+3",
      "+2",
      "+10"
     ],
     "answer": 1,
     "why": "10 / 4 = 2.5, rounded down to +2."
    },
    {
     "q": "Running count −3, 2 decks left. What is the true count?",
     "options": [
      "−1",
      "−2",
      "+1"
     ],
     "answer": 1,
     "why": "−1.5 rounded down is −2. Down always means towards the lower number."
    },
    {
     "q": "What does one point more in the true count bring?",
     "options": [
      "About 0.5%",
      "About 5%",
      "Nothing, only the running count matters"
     ],
     "answer": 0,
     "why": "Half a percent more for you with every point. From +1 you are ahead of the house."
    },
    {
     "q": "When do you need the true count?",
     "options": [
      "After every single card",
      "Only at the end of the shoe",
      "Before a bet, and for plays that depend on it"
     ],
     "answer": 2,
     "why": "The running count goes on all the time. You only divide when there is something to decide."
    }
   ]
  },
  {
   "id": "count-table",
   "title": "Counting at a real table",
   "summary": "Everything at once, with noise",
   "minutes": 5,
   "goals": [
    "Do things in a fixed order during a round",
    "Know what to do when you lose the count",
    "Climb a training ladder before you risk money"
   ],
   "keep": [
    "Before the bet: look at the tray, divide, bet. Then read the first cards, add every hit, and the dealer's hand last.",
    "If you lose the count, do not guess. Bet the minimum until the next shuffle."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "At home you count without a slip. In the casino there is music, a talkative neighbor and a dealer who does not wait. A fixed routine helps you through."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Before the bet",
       "text": "Look at the tray, divide, place your bet."
      },
      {
       "title": "First cards",
       "text": "Wait until all are out, then read hand by hand and cancel."
      },
      {
       "title": "The other players",
       "text": "Add every hit. Keep your eyes on the table and your hands quiet."
      },
      {
       "title": "Your turn",
       "text": "First the chart, then the count, if it is one of the plays that change."
      },
      {
       "title": "The dealer",
       "text": "Hidden card, draws, final number. Say it once in your head."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "You have lost the count",
     "text": "It happens to everybody. Do not guess. Bet the minimum until the next shuffle, play by the chart and start again at zero. An honest \"I do not know\" is cheap. A wrong +4 is expensive."
    },
    {
     "t": "h",
     "text": "The training ladder"
    },
    {
     "t": "list",
     "items": [
      "Values without thinking: the drill in this course, 10 of 10.",
      "One deck in about 30 seconds, right 9 times out of 10.",
      "The drills for the tray and the true count.",
      "The counting table in this school. The coach asks for the count without warning.",
      "The same with music and somebody who talks to you.",
      "A real table with the smallest bet, just to count."
     ]
    },
    {
     "t": "widget",
     "id": "count-along",
     "cards": 24,
     "group": 2,
     "pace": 650
    },
    {
     "t": "h",
     "text": "Where to sit"
    },
    {
     "t": "p",
     "text": "The last seat before the dealer sees the most cards before it has to act. From the middle you can read every hand without turning your head. Neither changes your chances much. Take the seat where you see all the cards and the tray well."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Look like a guest",
     "text": "Counters stand out when they stare and move their lips. Keep chatting, drink water, look at your hand like everybody else. If you cannot talk while you count, train a little longer."
    },
    {
     "t": "spot",
     "id": "count-try-lost",
     "title": "Where was I?",
     "about": "count",
     "difficulty": 1,
     "line": "6-deck shoe, half of it played",
     "story": "The waiter spills a drink, everybody laughs, and your count is gone. You think it was +5, or maybe +8. The dealer asks for bets.",
     "options": [
      {
       "label": "Bet the minimum until the shuffle",
       "grade": "best",
       "why": "You give up a few good rounds, and that is all. Everything else would be a guess with real money."
      },
      {
       "label": "Take the middle, about +6",
       "grade": "mistake",
       "why": "If the truth is lower, you bet big in a bad shoe. That is the most expensive mistake a counter can make."
      },
      {
       "label": "Start at 0 from here",
       "grade": "mistake",
       "why": "The cards already played are missing in your number. You would not know what your count means."
      }
     ],
     "lesson": "count-table"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Short sessions",
     "text": "Counting tires you out. After 45 minutes most people make more mistakes without noticing. A break is part of the method."
    }
   ],
   "check": [
    {
     "q": "What do you do first in every round?",
     "options": [
      "Look at your two cards",
      "Divide and place your bet",
      "Watch what the dealer does"
     ],
     "answer": 1,
     "why": "The bet comes before the cards. It is the most important decision of a counter."
    },
    {
     "q": "You are not sure about the count. How much do you bet?",
     "options": [
      "The same as before",
      "Double, to be safe",
      "The minimum"
     ],
     "answer": 2,
     "why": "Without a count you are an ordinary player with a small disadvantage. Then small bets are right."
    },
    {
     "q": "When are you ready for a real table?",
     "options": [
      "When you know all the values by heart",
      "When you can count and chat at once",
      "After you have read this lesson"
     ],
     "answer": 1,
     "why": "The casino adds noise, people and money. You should have some attention left for them."
    },
    {
     "q": "Why do counters take breaks?",
     "options": [
      "Mistakes add up when you are tired",
      "The dealer resets the count",
      "The rules say so"
     ],
     "answer": 0,
     "why": "The edge is small. A few errors an hour are enough to eat it up."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "count-spot-first-cards",
   "title": "Three cards, one number",
   "about": "count",
   "difficulty": 1,
   "hero": [
    "2c",
    "Qd"
   ],
   "up": "3h",
   "story": "First round after the shuffle. Only these three cards are open. What is the running count?",
   "options": [
    {
     "label": "+1",
     "grade": "best",
     "why": "2 is +1, queen is −1, 3 is +1. The queen cancels one of the low cards."
    },
    {
     "label": "+3",
     "grade": "mistake",
     "why": "Only 2 to 6 count plus. The queen is a high card, −1."
    },
    {
     "label": "0",
     "grade": "mistake",
     "why": "Two low cards against one high card. One low card is left over."
    }
   ],
   "lesson": "count-hi-lo"
  },
  {
   "id": "count-spot-scan",
   "title": "The table at a glance",
   "about": "count",
   "difficulty": 2,
   "hero": [
    "6s",
    "6h"
   ],
   "up": "Qd",
   "line": "Count before: 0. The others hold K and 5, 10 and 9, ace and 3, 8 and 4.",
   "story": "Five players have their first two cards. What is the running count now?",
   "options": [
    {
     "label": "+3",
     "grade": "mistake",
     "why": "Check the high cards again: king, 10, ace and queen are −1 each."
    },
    {
     "label": "−1",
     "grade": "mistake",
     "why": "Your two 6s count +2 together, and the 4 one more."
    },
    {
     "label": "+1",
     "grade": "best",
     "why": "K 5: 0. 10 9: −1. Your 6s: +2. A 3: 0. 8 4: +1. The queen: −1. Together +1."
    }
   ],
   "lesson": "count-pairs"
  },
  {
   "id": "count-spot-divide",
   "title": "How good is +9?",
   "about": "count",
   "difficulty": 1,
   "line": "Running count +9, 1½ decks in the tray, 6-deck shoe",
   "story": "The count is high, but the shoe is young. What is the true count?",
   "options": [
    {
     "label": "+6",
     "grade": "mistake",
     "why": "9 / 1.5 uses the tray. Divide by the decks that are still in the shoe."
    },
    {
     "label": "+2",
     "grade": "best",
     "why": "6 − 1.5 = 4.5 decks are left. 9 / 4.5 = 2."
    },
    {
     "label": "+9",
     "grade": "mistake",
     "why": "That is the running count. Spread over 4.5 decks it is much less."
    }
   ],
   "lesson": "count-true"
  },
  {
   "id": "count-spot-below-zero",
   "title": "Below zero",
   "about": "count",
   "difficulty": 2,
   "line": "Running count −5, 2 decks left",
   "story": "A lot of tens and aces are gone. What is the true count, and what do you bet?",
   "options": [
    {
     "label": "−2, a medium bet",
     "grade": "mistake",
     "why": "Rounding down means −3. And below zero there is never a reason for more than the minimum."
    },
    {
     "label": "−3, the minimum",
     "grade": "best",
     "why": "−5 / 2 = −2.5, rounded down −3. The house has a clear edge now, so bet as little as possible."
    },
    {
     "label": "+3, a big bet",
     "grade": "mistake",
     "why": "The minus sign matters. High cards are gone, not low ones."
    }
   ],
   "lesson": "count-true"
  },
  {
   "id": "count-spot-two-shoes",
   "title": "Two tables, one seat",
   "about": "count",
   "difficulty": 2,
   "line": "Both 6 decks, same rules",
   "story": "At table A the running count is +10 with 5 decks left. At table B it is +6 with 1½ decks left. Where is the next round better for you?",
   "options": [
    {
     "label": "Table A",
     "grade": "mistake",
     "why": "The bigger running count is spread over many more cards."
    },
    {
     "label": "It makes no difference",
     "grade": "mistake",
     "why": "Two points in the true count are worth about 1% of every bet."
    },
    {
     "label": "Table B",
     "grade": "best",
     "why": "6 / 1.5 = +4, about 2% in your favor. Table A has 10 / 5 = +2, about 1%."
    }
   ],
   "lesson": "count-decks"
  },
  {
   "id": "count-spot-full-deck",
   "title": "The last card",
   "about": "count",
   "difficulty": 1,
   "line": "One full deck, all 52 cards turned",
   "story": "You train at home. After the last card of a full deck your count says +2. What happened?",
   "options": [
    {
     "label": "A mistake, a full deck ends at 0",
     "grade": "best",
     "why": "20 low and 20 high cards cancel out exactly. Try again, a bit slower."
    },
    {
     "label": "The deck was good for me",
     "grade": "mistake",
     "why": "When all cards are out, nothing is left that could be good. The sum must be 0."
    },
    {
     "label": "I forgot the 7s, 8s and 9s",
     "grade": "mistake",
     "why": "They count 0. Leaving them out changes nothing."
    }
   ],
   "lesson": "count-hi-lo"
  },
  {
   "id": "count-spot-hidden",
   "title": "The card you cannot see",
   "about": "count",
   "difficulty": 1,
   "hero": [
    "Js",
    "7d"
   ],
   "up": "Ac",
   "line": "Running count before this round: +2",
   "story": "You have a jack and a 7. The dealer has an ace and a hidden card. What is your count right now?",
   "options": [
    {
     "label": "−1, there is surely a ten",
     "grade": "mistake",
     "why": "A ten is there about 3 times in 10. Never count a guess."
    },
    {
     "label": "+2, the round is not over",
     "grade": "mistake",
     "why": "You count open cards at once. If you wait, you will lose some of them."
    },
    {
     "label": "0",
     "grade": "best",
     "why": "Jack −1, 7 nothing, ace −1. That makes 0. The hidden card counts only when it is turned over."
    }
   ],
   "lesson": "count-running"
  },
  {
   "id": "count-spot-machine",
   "title": "A machine at the table",
   "about": "table",
   "difficulty": 1,
   "line": "The dealer puts the used cards back into a shuffling machine after each round",
   "story": "You wanted to practice counting here. What do you do?",
   "options": [
    {
     "label": "Count anyway, it is good for something",
     "grade": "mistake",
     "why": "There is nothing to win from it. The next round has practically a fresh shoe."
    },
    {
     "label": "Look for a table with a shoe",
     "grade": "best",
     "why": "The played cards go right back in. The count starts from nothing in every round."
    },
    {
     "label": "Play by the chart without counting",
     "grade": "ok",
     "why": "Fine for fun. Just remember that the game is faster there and costs a bit more per hour."
    }
   ],
   "lesson": "count-why"
  },
  {
   "id": "count-spot-neighbor",
   "title": "\"What do you think?\"",
   "about": "count",
   "difficulty": 2,
   "line": "Running count +6, 2 decks left, bets are open",
   "story": "Your neighbor asks you about the weather exactly when you want to divide. What is the best way out?",
   "options": [
    {
     "label": "Say \"One second\", bet, then answer",
     "grade": "best",
     "why": "6 / 2 = +3. A second is enough. The bet is the decision that cannot wait."
    },
    {
     "label": "Chat and bet the minimum this time",
     "grade": "ok",
     "why": "You miss one good round. That is better than a wrong number."
    },
    {
     "label": "Chat and bet the maximum, +6 is high",
     "grade": "mistake",
     "why": "+6 is the running count. Divided by 2 decks it is +3, a medium bet."
    }
   ],
   "lesson": "count-table"
  },
  {
   "id": "count-spot-shuffle",
   "title": "New shoe, old number",
   "about": "count",
   "difficulty": 1,
   "line": "Your last count was +7. The dealer has just shuffled all cards.",
   "story": "The first round of the new shoe begins. Which count do you start with?",
   "options": [
    {
     "label": "0",
     "grade": "best",
     "why": "All cards are back in. What was missing before is there again."
    },
    {
     "label": "+7, I keep my count",
     "grade": "mistake",
     "why": "The high cards you were waiting for are now spread over a full shoe again."
    },
    {
     "label": "+1, the shoe was good last time",
     "grade": "mistake",
     "why": "A shoe has no luck of its own. After the shuffle you know nothing yet."
    }
   ],
   "lesson": "count-running"
  }
 ]
});
