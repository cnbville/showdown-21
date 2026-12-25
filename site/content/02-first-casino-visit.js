// Course 2: Your first casino visit
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "first-casino-visit",
 "title": "Your first casino visit",
 "level": "Beginner",
 "tagline": "Walk in as if you had been there before.",
 "about": "Know the table, the chips, the hand signals and the manners, read the sign with the rules, and set a budget that keeps the evening fun.",
 "lessons": [
  {
   "id": "casino-table",
   "title": "Around the table",
   "summary": "Who sits where, and what everything is for",
   "minutes": 5,
   "goals": [
    "Recognize the parts of a blackjack table",
    "Choose a seat and sit down at the right moment",
    "Know who to ask when something is unclear"
   ],
   "keep": [
    "Read the sign, wait for the end of a round, and ask if the seat is free.",
    "Every seat has the same chances, and nobody else's play changes yours."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A blackjack table looks busy the first time. Half of what you see is there for the dealer. This is the part that matters to you."
    },
    {
     "t": "table",
     "head": [
      "You see",
      "What it is for"
     ],
     "rows": [
      [
       "Circle or box",
       "Your bet goes here, one circle for each hand"
      ],
      [
       "Shoe",
       "The box the cards are dealt from"
      ],
      [
       "Discard tray",
       "Played cards collect here, beside the dealer"
      ],
      [
       "Chip rack",
       "The casino's chips, in front of the dealer"
      ],
      [
       "Small sign",
       "Smallest and largest bet, sometimes the rules"
      ],
      [
       "Text on the felt",
       "What a blackjack pays, what the dealer does with 17"
      ]
     ]
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "First base",
       "def": "The seat on the dealer's left. This player acts first."
      },
      {
       "term": "Third base",
       "def": "The last seat. This player acts right before the dealer."
      },
      {
       "term": "Pit boss",
       "def": "The person who watches several tables and settles questions. Pit bosses are there for players too."
      },
      {
       "term": "Cut card",
       "def": "A colored plastic card in the shoe. When it appears, the round is finished and then the cards are shuffled."
      }
     ]
    },
    {
     "t": "h",
     "text": "Which seat is best?"
    },
    {
     "t": "p",
     "text": "Your chances are the same in every seat. For a first visit, take one in the middle or near the end. You see the others play first and have more time to think."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Read the sign",
       "text": "Smallest bet, largest bet, and what a blackjack pays. If you do not like it, walk on."
      },
      {
       "title": "Wait for the end of a round",
       "text": "Sit down when the dealer clears the cards. Nobody is in the middle of a decision then."
      },
      {
       "title": "Ask: \"Is this seat free?\"",
       "text": "Somebody may only be away for a minute. Chips on the table mean that a seat is taken."
      },
      {
       "title": "Buy your chips",
       "text": "The next lesson shows how."
      }
     ]
    },
    {
     "t": "p",
     "text": "Some signs say \"No mid-shoe entry\". That means new players have to wait until the cards are shuffled. In many European casinos people behind you may also bet on your circle. They follow your decisions, and you never have to ask them for permission."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "\"You took the dealer's bust card!\"",
     "text": "Sooner or later you will hear this. It means that the card you took would have made the dealer bust. But nobody knows the next card, so your choice helps the table just as often as it hurts. People remember the bad times. Your play changes nothing about their chances in the long run."
    },
    {
     "t": "spot",
     "id": "casino-try-seat",
     "title": "A free seat",
     "about": "table",
     "difficulty": 1,
     "line": "Table with a free seat, a round is being played",
     "story": "You found a table you like. The dealer is busy with the second player's hand. What do you do?",
     "options": [
      {
       "label": "Sit down and put cash in the circle",
       "grade": "mistake",
       "why": "Cash in the circle can count as a bet, and you would interrupt a running round."
      },
      {
       "label": "Wait until the cards are cleared",
       "grade": "best",
       "why": "Then ask if the seat is free, sit down and buy your chips. It takes a minute at most."
      },
      {
       "label": "Hand the dealer your money",
       "grade": "mistake",
       "why": "Dealers may not take anything from your hand. And in the middle of a round there is no time for it."
      }
     ],
     "lesson": "casino-table"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Watch first",
     "text": "Stand behind a table for ten minutes before you play. Nobody minds. You see the signals, the speed and the payments, and you can play along in your head for free."
    }
   ],
   "check": [
    {
     "q": "Which seat gives you the best chances?",
     "options": [
      "First base",
      "Third base",
      "They are all the same"
     ],
     "answer": 2,
     "why": "The next card is unknown in every seat. Only your decisions make a difference."
    },
    {
     "q": "What does the cut card tell everyone?",
     "options": [
      "A shuffle comes after this round",
      "The dealer has blackjack",
      "The table is closing"
     ],
     "answer": 0,
     "why": "When the colored card comes out of the shoe, the round is finished and then the cards are shuffled."
    },
    {
     "q": "When is a good moment to sit down?",
     "options": [
      "Any time",
      "Between two rounds",
      "Only at the start of the evening"
     ],
     "answer": 1,
     "why": "Between rounds you disturb nobody. If the sign says no mid-shoe entry, wait for the shuffle."
    },
    {
     "q": "A player and the dealer disagree about a payment. Who decides?",
     "options": [
      "The player who has been there longest",
      "The dealer alone",
      "The pit boss"
     ],
     "answer": 2,
     "why": "The pit boss watches the tables and can have the camera pictures checked."
    }
   ]
  },
  {
   "id": "casino-chips",
   "title": "Buying in",
   "summary": "From cash to chips and back again",
   "minutes": 5,
   "goals": [
    "Buy chips without breaking a rule",
    "Know how much to bring to a table",
    "Turn your chips back into cash"
   ],
   "keep": [
    "Lay your money flat on the table. Never put it into the dealer's hand.",
    "Bring enough for 20 to 40 bets, and stop while you still have at least 4."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Chips are your money on the table. Getting them is easy if you know one rule: never put money into the dealer's hand. The cameras have to see every payment lying on the felt."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Wait for the end of a round",
       "text": "Then the dealer has time for you."
      },
      {
       "title": "Lay your cash flat on the table",
       "text": "In front of you, outside the betting circle."
      },
      {
       "title": "Say what you want",
       "text": "\"Chips, please\" is enough. Add \"small ones\" if you want the lowest value."
      },
      {
       "title": "The dealer counts it openly",
       "text": "The notes are spread out for the camera, and the chips are pushed over to you."
      },
      {
       "title": "Stack them beside the circle",
       "text": "Highest value at the bottom or in a separate stack, so that you always know what you have."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Color",
      "Usual value in the US"
     ],
     "rows": [
      [
       "White",
       "$1"
      ],
      [
       "Red",
       "$5"
      ],
      [
       "Green",
       "$25"
      ],
      [
       "Black",
       "$100"
      ]
     ],
     "caption": "These colors are only a habit. In Europe and in single casinos they differ, so always read the number on the chip."
    },
    {
     "t": "quiz",
     "q": "You have 3 red and 2 green chips in the usual US colors. How much is that?",
     "options": [
      "$40",
      "$65",
      "$80"
     ],
     "answer": 1,
     "why": "3 × $5 = $15 and 2 × $25 = $50. Together $65."
    },
    {
     "t": "h",
     "text": "How much should you buy?"
    },
    {
     "t": "p",
     "text": "Bring enough for 20 to 40 bets. At a $10 table that is $200 to $400. You do not have to buy everything at once. With only 10 bets you can be out of the game in the first half hour without a single mistake, because luck swings that far."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Buy-in",
       "def": "The money you change into chips at a table."
      },
      {
       "term": "Table minimum",
       "def": "The smallest bet the table accepts."
      },
      {
       "term": "Cashier",
       "def": "The counter where chips become cash again. Many players call it the cage."
      },
      {
       "term": "Color up",
       "def": "To change many small chips into a few big ones before you leave the table."
      }
     ]
    },
    {
     "t": "p",
     "text": "Dealers sell chips, but they do not pay cash. When you want to go, wait for the end of a round, push your chips forward and ask the dealer to color up. Take the big chips to the cashier."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Playing with your last few chips",
     "text": "If a pair of 8s comes and you have no second bet left, you lose the best move of the evening. Stop while you still have at least 4 bets, or buy more only if that was your plan from the start."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Separate your winnings",
     "text": "Put your buy-in in one stack and everything above it in another. One look tells you how you stand, and you never have to count in front of others."
    }
   ],
   "check": [
    {
     "q": "How do you give the dealer your cash?",
     "options": [
      "Into the hand",
      "Inside the betting circle",
      "Flat on the table, outside the circle"
     ],
     "answer": 2,
     "why": "The camera has to see it. And money inside the circle can count as a bet."
    },
    {
     "q": "You sit down at a $15 table. Which amount is a sensible start?",
     "options": [
      "$15 to $45",
      "$60 to $90",
      "$300 or more"
     ],
     "answer": 2,
     "why": "That is 20 to 40 bets. Three or six bets can disappear in a few minutes, even if you play perfectly."
    },
    {
     "q": "What does \"color up\" mean?",
     "options": [
      "Change small chips into bigger ones",
      "Bet more than in the last round",
      "Move to a more expensive table"
     ],
     "answer": 0,
     "why": "You do it before you leave, so that you carry a few chips to the cashier and not a tower."
    },
    {
     "q": "Where do you turn chips into cash?",
     "options": [
      "At any table",
      "At the cashier",
      "At the entrance"
     ],
     "answer": 1,
     "why": "Dealers only change cash into chips. The way back leads through the cashier."
    }
   ]
  },
  {
   "id": "casino-signals",
   "title": "Hand signals",
   "summary": "Say it with your hands, because cameras cannot hear",
   "minutes": 5,
   "goals": [
    "Show every move with your hand",
    "Place a second bet the right way",
    "Know what is different when cards lie face down"
   ],
   "keep": [
    "Tap the table for a hit, wave your flat hand to stand. One finger doubles, two fingers split.",
    "A second bet goes beside the first one, never on top. Do not touch cards that lie face up."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "In a casino your hands do the talking. The dealer waits for a signal, because the cameras record pictures and no sound. There are only a few signs, and you can learn them in a minute."
    },
    {
     "t": "table",
     "head": [
      "Move",
      "Signal"
     ],
     "rows": [
      [
       "Hit",
       "Tap the table behind your cards with a finger"
      ],
      [
       "Stand",
       "Wave your flat hand over your cards, palm down"
      ],
      [
       "Double",
       "Put a second bet beside the first and show one finger"
      ],
      [
       "Split",
       "Put a second bet beside the first and show two fingers"
      ],
      [
       "Surrender",
       "Say \"surrender\" out loud"
      ]
     ],
     "caption": "For surrender there is no signal that works everywhere. Say it, and the dealer will tell you if the table offers it."
    },
    {
     "t": "widget",
     "id": "signals"
    },
    {
     "t": "p",
     "text": "You may say the move as well. If your word and your hand disagree, the hand counts. So decide first and move afterwards, and keep your hands still while you think."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Putting the second bet on top of the first",
     "text": "Place it next to your first bet. Chips on top look like someone raising a bet after seeing the cards, and that is not allowed."
    },
    {
     "t": "spot",
     "id": "casino-try-signal",
     "title": "Sixteen against a 7",
     "about": "table",
     "difficulty": 1,
     "hero": [
      "9d",
      "7c"
     ],
     "up": "7h",
     "story": "You know that you have to take a card here. How do you tell the dealer?",
     "options": [
      {
       "label": "Wave a flat hand over the cards",
       "grade": "mistake",
       "why": "That means stand. The dealer moves on to the next player, and your 16 stays a 16."
      },
      {
       "label": "Say \"Hit me\" and wait",
       "grade": "ok",
       "why": "Everybody understands it. Many dealers will still ask for the sign, because the camera cannot hear you."
      },
      {
       "label": "Tap the table behind the cards",
       "grade": "best",
       "why": "One clear tap is enough. If you want yet another card, tap again."
      }
     ],
     "lesson": "casino-signals"
    },
    {
     "t": "h",
     "text": "When your cards lie face down"
    },
    {
     "t": "p",
     "text": "Some games with one or two decks are dealt face down, and you pick up your own two cards. Use one hand and keep the cards above the table. Scratch the table lightly with them to hit. Slide them under your chips to stand. Extra cards stay on the table, face up."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Face up means hands off",
     "text": "When cards are dealt face up, you never touch them. Not to look, not to tidy up, not to push them back."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Practise at home",
     "text": "Deal yourself some hands and make every move with your hand. After twenty hands the signals come by themselves, and in the casino your head is free for the decision."
    }
   ],
   "check": [
    {
     "q": "How do you show that you want to stand?",
     "options": [
      "Wave your flat hand over your cards",
      "Tap the table twice behind your cards",
      "Push your cards towards the dealer"
     ],
     "answer": 0,
     "why": "Palm down, one short movement from side to side. The dealer then goes on to the next player."
    },
    {
     "q": "You split two 8s. What do you do?",
     "options": [
      "Separate the cards yourself",
      "Put the bet on top of the first one",
      "Put a second bet beside the first and show two fingers"
     ],
     "answer": 2,
     "why": "The dealer separates the cards. You only add the money and give the sign."
    },
    {
     "q": "You say \"stand\" but tap the table by accident. What will probably happen?",
     "options": [
      "The word counts",
      "You get a card",
      "The hand is cancelled"
     ],
     "answer": 1,
     "why": "The signal counts, because the camera can see it. Keep your hands still while you think."
    },
    {
     "q": "How do you show a hit when your cards were dealt face down?",
     "options": [
      "Scratch the table lightly with them",
      "Slide them under your chips",
      "Lay them open"
     ],
     "answer": 0,
     "why": "Scratching asks for a card. Sliding the cards under the chips means stand."
    }
   ]
  },
  {
   "id": "casino-sign",
   "title": "Reading the table sign",
   "summary": "Ten seconds that decide what the evening costs",
   "minutes": 5,
   "goals": [
    "Read the rules on the sign and on the felt",
    "Tell a good table from an expensive one",
    "Work out what a table costs per hour"
   ],
   "keep": [
    "Look for the line \"Blackjack pays 3 to 2\". If it says 6 to 5, walk on.",
    "Check the smallest bet before you sit down. A dealer who stands on all 17s is better for you."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The rules are printed on the felt and on a small sign. Read them before you sit down. It takes ten seconds and has more influence on your money than most decisions you make later."
    },
    {
     "t": "table",
     "head": [
      "It says",
      "It means",
      "For you"
     ],
     "rows": [
      [
       "Blackjack pays 3 to 2",
       "$15 for a $10 bet",
       "Good"
      ],
      [
       "Blackjack pays 6 to 5",
       "$12 for a $10 bet",
       "Walk on"
      ],
      [
       "Dealer must stand on all 17s",
       "No extra card with a soft 17",
       "Good"
      ],
      [
       "Dealer must hit soft 17",
       "One more try with a soft 17",
       "A little worse"
      ],
      [
       "Min $10, max $500",
       "Every bet lies between the two",
       "Check it first"
      ],
      [
       "No mid-shoe entry",
       "New players wait for the shuffle",
       "Harmless"
      ]
     ]
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "House edge",
       "def": "What the casino keeps on average, as a share of your first bets. 1% means $1 of every $100 you bet."
      }
     ]
    },
    {
     "t": "formula",
     "name": "What a table costs per hour",
     "expr": "bet × rounds × house edge",
     "lines": [
      "Good table: $10 × 70 rounds × 0.4% = $2.80",
      "The same table with 6 to 5: $10 × 70 rounds × 1.8% = $12.60",
      "Both with perfect play. The rules make the difference"
     ]
    },
    {
     "t": "p",
     "text": "70 rounds an hour is a fair guess for a table with 4 or 5 players. Alone with the dealer you can get around 200, and then everything costs three times as much per hour."
    },
    {
     "t": "widget",
     "id": "house-edge",
     "rules": {
      "bj": 1.2,
      "s17": false
     }
    },
    {
     "t": "p",
     "text": "Some rules are not printed anywhere. Ask the dealer: \"May I double after a split? Is there surrender?\" Two yes answers make a good table even better."
    },
    {
     "t": "spot",
     "id": "casino-try-tables",
     "title": "Two tables",
     "about": "table",
     "difficulty": 2,
     "line": "Table A: $10 minimum. Table B: $15 minimum",
     "story": "Table A pays 6 to 5 and the dealer hits soft 17. Table B pays 3 to 2 and the dealer stands on all 17s. You would bet the minimum. Which table is cheaper per hour?",
     "options": [
      {
       "label": "Table B, although the bets are bigger",
       "grade": "best",
       "why": "Its house edge is about 0.4%. $15 × 70 rounds × 0.4% = about $4 an hour. The rules beat the smaller bet easily."
      },
      {
       "label": "Table A, the bets are smaller",
       "grade": "mistake",
       "why": "Its house edge is about 2%. $10 × 70 rounds × 2% = $14 an hour."
      },
      {
       "label": "They cost the same",
       "grade": "mistake",
       "why": "$14 an hour against about $4 an hour is a big difference, and you would not notice it while you play."
      }
     ],
     "lesson": "casino-sign"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "The one line to look for",
     "text": "If you remember only one thing: \"Blackjack pays 3 to 2\". According to a count by the website Vegas Advantage, 69% of the tables on the Las Vegas Strip paid only 6 to 5 in 2022. The good ones still exist, but you have to look for them."
    }
   ],
   "check": [
    {
     "q": "What does \"Blackjack pays 6 to 5\" mean for a $10 bet?",
     "options": [
      "You win $15",
      "You win $12",
      "You win $65"
     ],
     "answer": 1,
     "why": "10 × 6 / 5 = 12. A 3 to 2 table pays $15 for the same hand."
    },
    {
     "q": "Which line on the felt is good news for you?",
     "options": [
      "Dealer must stand on all 17s",
      "Dealer must hit soft 17",
      "Blackjack pays 6 to 5"
     ],
     "answer": 0,
     "why": "A dealer who stops on soft 17 improves less often."
    },
    {
     "q": "You bet $20 a round and play 70 rounds an hour at a house edge of 0.5%. What does an hour cost on average?",
     "options": [
      "70 cents",
      "$7",
      "$70"
     ],
     "answer": 1,
     "why": "20 × 70 = $1,400 in bets, and 0.5% of that is $7."
    },
    {
     "q": "The sign says: Min $25, max $1,000. You planned bets of $10. What now?",
     "options": [
      "Bet $10 anyway",
      "Bet $25, just for a few hands",
      "Look for another table"
     ],
     "answer": 2,
     "why": "The table does not accept $10. Betting more than you planned is the quickest way to spoil an evening."
    }
   ]
  },
  {
   "id": "casino-manners",
   "title": "Good manners",
   "summary": "Small habits that keep the game friendly",
   "minutes": 6,
   "goals": [
    "Know what to do and what to leave alone",
    "React calmly to a mistake or an angry neighbor",
    "Decide about tips"
   ],
   "keep": [
    "Be ready when your turn comes, put your phone away, and sit down or leave only between two rounds.",
    "Give advice only when somebody asks. If somebody complains about your play, smile and go on."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Nobody expects you to be perfect. A few small habits keep the game smooth, and dealers and players will be glad to have you at the table."
    },
    {
     "t": "list",
     "items": [
      "Keep your hands off cards that are dealt face up.",
      "Put your phone away while you play. Most casinos do not allow it at the table.",
      "Keep drinks off the felt. There is usually a holder or a small side table.",
      "Buy chips, sit down and leave between two rounds.",
      "Be ready when your turn comes. Asking a question is always fine."
     ]
    },
    {
     "t": "h",
     "text": "Other people's hands"
    },
    {
     "t": "p",
     "text": "Do not tell others how to play unless they ask. And if somebody plays badly, relax. It does not change your chances. The next card is as unknown after a bad decision as after a good one."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "The angry neighbor",
     "text": "You hit a 12 against a 2 and get a king. The dealer makes 21, and someone groans: \"That king would have busted the dealer!\" Next time the same choice will save the table, and nobody will mention it. Smile, say \"Tough luck for all of us\", and go on."
    },
    {
     "t": "h",
     "text": "When the dealer makes a mistake"
    },
    {
     "t": "p",
     "text": "Dealers are human. If a payment looks wrong, say so calmly before the next round begins: \"Could you check this again, please?\" The cards are still on the table, and if needed the pit boss can have the cameras checked."
    },
    {
     "t": "spot",
     "id": "casino-try-payment",
     "title": "A blackjack paid too low",
     "about": "table",
     "difficulty": 1,
     "hero": [
      "Ah",
      "Kc"
     ],
     "up": "9d",
     "bet": "$20",
     "story": "The table pays 3 to 2. You had a blackjack with a $20 bet, and the dealer has just pushed $20 over to you. What do you do?",
     "options": [
      {
       "label": "Say nothing and be annoyed later",
       "grade": "mistake",
       "why": "You are owed $30. Once the next round starts, the mistake is hard to prove."
      },
      {
       "label": "Take $10 from the rack yourself",
       "grade": "mistake",
       "why": "Never touch the casino's chips. Even if you are right, it looks like theft."
      },
      {
       "label": "Ask at once if the dealer can check it",
       "grade": "best",
       "why": "The cards still lie there. A quiet question before the next round is normal, and it is corrected in seconds."
      }
     ],
     "lesson": "casino-manners"
    },
    {
     "t": "p",
     "text": "Tips differ from country to country. In the United States dealers live largely on tips, and a small chip now and then is normal. Elsewhere tips go into a shared box, or they are less common. Look at what others do. Nobody will chase you."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "One player, one hand",
     "text": "Do not show face-down cards to others, and do not ask what somebody has. At a table with open cards everyone can see them anyway."
    },
    {
     "t": "quiz",
     "q": "Your neighbor stands on 12 against a 10 and asks nobody for advice. What do you do?",
     "options": [
      "Explain the right play at once",
      "Nothing, it is their hand",
      "Ask the dealer to correct it"
     ],
     "answer": 1,
     "why": "It is their money and their fun, and it does not change your chances. Help when somebody asks you for it."
    }
   ],
   "check": [
    {
     "q": "Someone at your table plays badly. What does that do to your chances?",
     "options": [
      "It lowers them",
      "It raises them",
      "Nothing in the long run"
     ],
     "answer": 2,
     "why": "Their choices move cards around, but unknown cards are as likely to be good for you as before."
    },
    {
     "q": "The dealer has paid you too little. When do you say something?",
     "options": [
      "Right away, before the next round",
      "At the end of the evening",
      "Never, it is impolite"
     ],
     "answer": 0,
     "why": "While the cards are on the table, everybody can see what happened."
    },
    {
     "q": "Where does your phone belong while you play?",
     "options": [
      "Beside your chips",
      "In your pocket",
      "In your hand, for the strategy chart"
     ],
     "answer": 1,
     "why": "Most casinos do not allow phones at the table. A printed strategy card is usually fine. Ask the dealer first."
    },
    {
     "q": "When may you touch cards that are dealt face up?",
     "options": [
      "To add them up",
      "When you split",
      "Never"
     ],
     "answer": 2,
     "why": "The dealer moves them for you. You only place chips and give signals."
    }
   ]
  },
  {
   "id": "casino-budget",
   "title": "Set your budget",
   "summary": "Decide at home what the evening may cost",
   "minutes": 5,
   "goals": [
    "Work out the average cost of an evening",
    "Choose a bet that fits your money",
    "Set a limit that you will keep"
   ],
   "keep": [
    "Decide at home what the evening may cost, and treat that money as spent.",
    "When the budget is gone, the evening is over. Never bring fresh money to win it back."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Blackjack is an evening out with a price, like a concert. The difference is that you set the price yourself. Do it at home, where you are calm."
    },
    {
     "t": "formula",
     "name": "Average cost of an evening",
     "expr": "bet × rounds × house edge",
     "lines": [
      "$10 × 210 rounds (3 hours) = $2,100 in bets",
      "Complete strategy at a good table, 0.4%: about $8",
      "The six starter rules, 0.9%: about $19",
      "Never risking a bust, 4.4%: about $92"
     ]
    },
    {
     "t": "p",
     "text": "That is the average. A single evening jumps around it. With $10 bets and 3 hours, 2 evenings out of 3 end within about $170 of the average, up or down. The other third goes further. A loss of $200 is ordinary bad luck, even if you did nothing wrong."
    },
    {
     "t": "widget",
     "id": "budget",
     "money": 300,
     "hours": 3,
     "bet": 10
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Pick an amount you can lose",
       "text": "Money for rent, food or savings is off limits. If losing it would hurt, it is too much."
      },
      {
       "title": "Divide it by 30",
       "text": "The result is about the biggest bet that fits. $300 means bets of $10."
      },
      {
       "title": "Set a time",
       "text": "Two or three hours are plenty. Tired players make mistakes."
      },
      {
       "title": "Leave your cards at home",
       "text": "Bring the cash you decided on, and nothing that can get you more."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "The money is spent when you walk in",
     "text": "Treat it as the price of the evening. If you bring some of it home, that is a bonus."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Bringing fresh money to win it back",
     "text": "The cards do not know that you are behind. New money is a new bet at the same odds, made in a worse mood. When the budget is gone, the evening is over."
    },
    {
     "t": "spot",
     "id": "casino-try-bet",
     "title": "Which bet fits?",
     "about": "bet",
     "difficulty": 1,
     "line": "Budget $240, about 3 hours of play",
     "story": "You brought $240 for the evening. The casino has tables with a minimum of $5, $15 and $25. Where do you sit down?",
     "options": [
      {
       "label": "At the $15 table",
       "grade": "ok",
       "why": "That is 16 bets. It can work, but an ordinary bad run ends the evening after an hour or two."
      },
      {
       "label": "At the $5 table",
       "grade": "best",
       "why": "$240 are 48 small bets. The money will very likely last all evening, and bad luck cannot throw you out early."
      },
      {
       "label": "At the $25 table",
       "grade": "mistake",
       "why": "Not even 10 bets. More than half of such evenings end before the 3 hours are over."
      }
     ],
     "lesson": "casino-budget"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Let the app watch the clock",
     "text": "The session guard in this school keeps your limits. You enter money, bet and hours at home. During the evening it reminds you of breaks and tells you when it is time to go."
    }
   ],
   "check": [
    {
     "q": "You have $450 for an evening. Which bet fits about 30 times into it?",
     "options": [
      "$5",
      "$15",
      "$45"
     ],
     "answer": 1,
     "why": "450 / 30 = 15. Smaller is fine too, and it makes the evening last longer."
    },
    {
     "q": "Your budget is gone after an hour. What now?",
     "options": [
      "The evening is over, and that was the plan",
      "One more try with the bank card",
      "Borrow from a friend"
     ],
     "answer": 0,
     "why": "You set the price before you came. Fresh money would be played at the same odds and in a worse mood."
    },
    {
     "q": "Average cost of the evening: $8. You lost $150. Did you play badly?",
     "options": [
      "Yes, a good player loses about $8",
      "Not necessarily, luck swings much further",
      "Yes, or the casino cheated"
     ],
     "answer": 1,
     "why": "With $10 bets over 3 hours, a result $150 away from the average is completely normal."
    },
    {
     "q": "When do you decide how much to spend?",
     "options": [
      "When you see how the evening goes",
      "After the first win",
      "At home, before you leave"
     ],
     "answer": 2,
     "why": "At the table you are excited or annoyed, and both are bad advisers."
    }
   ]
  },
  {
   "id": "casino-europe",
   "title": "In a European casino",
   "summary": "The same game with a few other habits",
   "minutes": 6,
   "goals": [
    "Know what you need at the door",
    "Play right when the dealer has only one card",
    "Find the expensive lines on the sign"
   ],
   "keep": [
    "Bring your identity card or passport, and dress neatly.",
    "If the dealer has only one card, add no money against a 10 or an ace. Only two aces against a 10 are split.",
    "Walk on if the bank wins ties or a blackjack pays 6 to 5."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The game is the same from Las Vegas to Berlin. But in many European casinos the evening begins at a reception desk, and the dealer begins with a single card. If you know both, nothing will surprise you."
    },
    {
     "t": "h",
     "text": "At the door"
    },
    {
     "t": "list",
     "items": [
      "Bring your identity card or passport, the original. A photo on your phone does not count everywhere.",
      "Check the age. You have to be 18 in Berlin, and 21 in Bavaria and in Baden-Baden.",
      "Dress neatly. Berlin is happy with good everyday clothes. Baden-Baden asks men for a jacket and lends one for 10 euros.",
      "Have a few euros ready. In Baden-Baden the rooms with the tables cost 5 euros. Prices change, so look at the website before you go."
     ]
    },
    {
     "t": "h",
     "text": "The dealer has one card"
    },
    {
     "t": "p",
     "text": "You get two cards as always. The dealer often takes only one, face up. The second one comes when all players are done. So a blackjack can turn up late, after you have doubled or split, and then it takes all of your bets."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "No second bet against a 10 or an ace",
     "text": "Do not double there, and do not split 8s. Take a card instead. Only one pair is still worth it: two aces against a 10."
    },
    {
     "t": "h",
     "text": "Four lines on the sign"
    },
    {
     "t": "table",
     "head": [
      "The sign says",
      "It costs you more, for each $100"
     ],
     "rows": [
      [
       "Double only with 9, 10 or 11",
       "$0.10"
      ],
      [
       "The dealer takes the second card last",
       "$0.11"
      ],
      [
       "Blackjack pays 6 to 5",
       "$1.36"
      ],
      [
       "The bank wins ties from 17 to 20",
       "$8.70"
      ]
     ],
     "caption": "Added to the usual price of about $0.40. The rule book of the Dutch casinos (July 2026) allows all four."
    },
    {
     "t": "p",
     "text": "The first two are common in Europe, and you can live with them. The last one is a trap. The bank is the casino, so your 18 loses against an 18. That line alone costs more than twenty times as much as the whole game."
    },
    {
     "t": "spot",
     "id": "casino-try-ties",
     "title": "Two tables in one room",
     "about": "table",
     "difficulty": 2,
     "line": "Both with 6 decks, 3 to 2 and bets from 10 euros",
     "story": "At table A the dealer takes the second card last. At table B the dealer checks for blackjack first, but the sign says: \"The bank wins ties from 17 to 20.\" Where do you sit down?",
     "options": [
      {
       "label": "Table B, the dealer checks first",
       "grade": "mistake",
       "why": "Every such tie is a lost bet there. The table keeps about $9 of every $100, and the early look at the second card saves you 11 cents."
      },
      {
       "label": "Table A",
       "grade": "best",
       "why": "It keeps about 50 cents of every $100. The late second card hardly matters, as long as you make no second bet against a 10 or an ace."
      },
      {
       "label": "It makes no difference",
       "grade": "mistake",
       "why": "On average table B costs you about eighteen times as much as table A, in every single round."
      }
     ],
     "lesson": "casino-europe"
    },
    {
     "t": "p",
     "text": "Others may put chips on your box too. You decide how the hand is played, and they share the result. The other way round it is the same: if you bet on somebody else's box, you accept every decision they make."
    },
    {
     "t": "table",
     "head": [
      "At a German table",
      "You say",
      "It sounds like"
     ],
     "rows": [
      [
       "Hit",
       "Karte",
       "kar-tuh"
      ],
      [
       "Stand",
       "Steht",
       "shtate"
      ],
      [
       "Double",
       "Verdoppeln",
       "fair-dop-eln"
      ],
      [
       "Split",
       "Teilen",
       "tie-len"
      ],
      [
       "Take insurance",
       "Versicherung",
       "fair-zikh-er-oong"
      ]
     ],
     "caption": "Some players use French words: carte for a card and reste for stand. The dealer is called the croupier."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Tips go into a box",
     "text": "In Berlin the law does not let dealers keep tips. If you want to say thank you, give a chip and say that it is for the staff. It goes into a box, and the casino pays wages with it."
    }
   ],
   "check": [
    {
     "q": "The dealer takes the second card last. You have two aces against an ace. What is best?",
     "cards": [
      "Ad",
      "Ac"
     ],
     "up": "Ah",
     "rules": {
      "peek": false
     },
     "options": [
      "Split",
      "Hit",
      "Stand"
     ],
     "answer": 1,
     "why": "No second bet against an ace. A late blackjack would take both bets: you lose $54 of $100 with a split and $32 with a hit."
    },
    {
     "q": "Which line on the sign is the best reason to walk on?",
     "options": [
      "The dealer takes the second card last",
      "Double only with 9, 10 or 11",
      "The bank wins ties from 17 to 20"
     ],
     "answer": 2,
     "why": "It costs about $8.70 of every $100. The other two cost about 10 cents each."
    },
    {
     "q": "Why does the reception want to see your identity card?",
     "options": [
      "To check your age and a list of blocked players",
      "To set a limit for your bets",
      "To send you offers"
     ],
     "answer": 0,
     "why": "People can have themselves blocked when gambling is no longer fun. The check at the door makes sure that it works."
    },
    {
     "q": "A stranger puts chips on your box. Who decides how the hand is played?",
     "options": [
      "Whoever has bet more",
      "The dealer",
      "You"
     ],
     "answer": 2,
     "why": "You sit at the box, so you decide. The stranger wins or loses with you."
    },
    {
     "q": "You sit at a table in Berlin with an 18 and want to stand. What do you say?",
     "options": [
      "Karte",
      "Steht",
      "Teilen"
     ],
     "answer": 1,
     "why": "Karte asks for one more card, and teilen splits a pair. Show your flat hand as well, so that the camera sees it."
    }
   ]
  },
  {
   "id": "casino-online",
   "title": "Casinos on a screen",
   "summary": "Computer tables, live tables and what to check",
   "minutes": 5,
   "goals": [
    "Tell a computer table from a live table",
    "Know why speed is expensive",
    "Check a site before you pay in"
   ],
   "keep": [
    "A computer table shuffles before every round and goes as fast as you tap. More rounds in an hour cost more.",
    "If you notice that you are playing to get even, close the page."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Blackjack on a screen comes in two kinds. They look alike, but behind the screen they work differently, and both differ from a real table."
    },
    {
     "t": "table",
     "head": [
      "Question",
      "Computer table",
      "Live table"
     ],
     "rows": [
      [
       "Who deals?",
       "A program that draws random cards",
       "A real dealer, on video"
      ],
      [
       "When are cards shuffled?",
       "Before every round",
       "Often after about half of the shoe"
      ],
      [
       "How fast is it?",
       "As fast as you tap",
       "Like a real table"
      ],
      [
       "Does counting cards help?",
       "No",
       "Hardly ever"
      ]
     ]
    },
    {
     "t": "p",
     "text": "The rules decide the price here too. Look for 3 to 2, and for a dealer who stands on all 17s. Open the page with the game rules before you bet. It is long and dull, and it is where the 6 to 5 tables hide."
    },
    {
     "t": "h",
     "text": "Speed is the hidden cost"
    },
    {
     "t": "formula",
     "name": "The same game, faster",
     "expr": "bet × rounds × house edge",
     "lines": [
      "Real table: $10 × 70 rounds × 0.5% = $3.50 an hour",
      "Computer table: $10 × 400 rounds × 0.5% = $20 an hour",
      "The rules are the same. You only play more rounds"
     ]
    },
    {
     "t": "widget",
     "id": "swings",
     "rounds": 400,
     "bet": 10
    },
    {
     "t": "h",
     "text": "Before you pay in"
    },
    {
     "t": "list",
     "items": [
      "Check that the operator has a licence in your country. The authority that gives out licences publishes a list.",
      "Set a deposit limit on the first day, while you are calm.",
      "Read the terms of a bonus. Many ask you to bet the money 30 times or more, and blackjack often counts only a little or not at all.",
      "Never play while you drink, work or look after someone. A tap is made too quickly."
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Clicking away a loss",
     "text": "On a screen nobody sees you and nothing slows you down. Doubling the bet takes a tap, and so does paying in again. If you notice that you are playing to get even, close the page."
    },
    {
     "t": "p",
     "text": "If you want a longer break, you can have yourself locked out. In Germany a single request to the OASIS system locks you out of licensed casinos, arcades and gambling sites, for at least three months. In Great Britain GAMSTOP does the same for online gambling. Many other countries have something similar."
    },
    {
     "t": "quiz",
     "q": "You play 400 rounds an hour on a computer table. What happens to your counting skills?",
     "options": [
      "They help more, because you see more cards",
      "They are useless, because the cards are shuffled every round",
      "They work as in a casino"
     ],
     "answer": 1,
     "why": "Counting needs cards that are already gone. After every shuffle you start from zero."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Practise here for free",
     "text": "The tables in this school use the rules of a good casino and play money. You get the same decisions, a coach after every move, and no way to lose a cent."
    }
   ],
   "check": [
    {
     "q": "Why does a computer table cost more per hour than a real one with the same rules?",
     "options": [
      "The cards are worse",
      "You play many more rounds",
      "The dealer cheats"
     ],
     "answer": 1,
     "why": "The casino keeps a small share of every bet. More bets an hour mean more of these small shares."
    },
    {
     "q": "What do you check first on a new site?",
     "options": [
      "The colors",
      "The size of the bonus",
      "The licence in your country"
     ],
     "answer": 2,
     "why": "Without a licence nobody helps you if your money does not come back."
    },
    {
     "q": "When are the cards shuffled at a computer table?",
     "options": [
      "Before every round",
      "Once an hour",
      "When you ask for it"
     ],
     "answer": 0,
     "why": "Every round starts with a complete shoe. Earlier rounds tell you nothing."
    },
    {
     "q": "A bonus of $50 has to be bet 30 times. How much do you have to bet in total?",
     "options": [
      "$80",
      "$1,500",
      "$150"
     ],
     "answer": 1,
     "why": "50 × 30 = 1,500. And if blackjack counts only 10%, it becomes $15,000. Read the terms first."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "casino-spot-cash",
   "title": "Your first hundred",
   "about": "table",
   "difficulty": 1,
   "line": "Between two rounds at a $5 table",
   "story": "You have sat down and want to change $100 into chips. The dealer looks at you.",
   "options": [
    {
     "label": "Lay it flat beside your circle",
     "grade": "best",
     "why": "Say \"chips, please\". The dealer spreads the notes, counts them openly and pushes the chips over."
    },
    {
     "label": "Put the note into the dealer's hand",
     "grade": "mistake",
     "why": "Dealers may not take money from your hand. The camera has to see it on the table."
    },
    {
     "label": "Lay it in the circle",
     "grade": "mistake",
     "why": "That can count as a bet of $100. At some tables the dealer simply deals you in."
    }
   ],
   "lesson": "casino-chips"
  },
  {
   "id": "casino-spot-double-sign",
   "title": "Eleven, and now the sign",
   "about": "table",
   "difficulty": 1,
   "hero": [
    "6h",
    "5s"
   ],
   "up": "6d",
   "bet": "$10",
   "story": "You want to double. How do you do it?",
   "options": [
    {
     "label": "Put $10 beside it and show one finger",
     "grade": "best",
     "why": "The second bet lies next to the first. One finger says: one card, and that is it."
    },
    {
     "label": "Put $10 on top of your bet and tap",
     "grade": "mistake",
     "why": "Chips on top look like cheating, and a tap means a normal hit."
    },
    {
     "label": "Put $10 beside it and say \"double\"",
     "grade": "ok",
     "why": "The dealer will understand you, but may ask for the finger, because the camera cannot hear."
    }
   ],
   "lesson": "casino-signals"
  },
  {
   "id": "casino-spot-sign",
   "title": "Friday night",
   "about": "table",
   "difficulty": 2,
   "line": "Three tables with a free seat, you bet $15",
   "story": "Table 1: 6 to 5, dealer stands on all 17s. Table 2: 3 to 2, dealer hits soft 17. Table 3: 6 to 5, single deck, dealer hits soft 17. Where do you sit down?",
   "options": [
    {
     "label": "Table 1",
     "grade": "mistake",
     "why": "The payout costs you more than the better 17 rule gives back. House edge about 1.8%."
    },
    {
     "label": "Table 3",
     "grade": "mistake",
     "why": "\"Single deck\" sounds good and is often used as bait. With 6 to 5 the house edge is still about 1.4%."
    },
    {
     "label": "Table 2",
     "grade": "best",
     "why": "House edge about 0.6%. The 17 rule costs a little, but the payout matters far more."
    }
   ],
   "lesson": "casino-sign"
  },
  {
   "id": "casino-spot-limit",
   "title": "Twenty minutes in",
   "about": "bet",
   "difficulty": 1,
   "line": "Budget $200, $80 left, $10 table",
   "story": "It has been a bad start. You planned two hours, and after twenty minutes $120 is gone. What do you do?",
   "options": [
    {
     "label": "Take a break and think",
     "grade": "ok",
     "why": "Never wrong. A coffee costs less than a round played in anger. Then go on as planned, or go home."
    },
    {
     "label": "Go on with $10 bets until it is gone",
     "grade": "best",
     "why": "That was the plan. $80 are still 8 bets, and if they go, the evening ends without a surprise."
    },
    {
     "label": "Bet $40 to get back faster",
     "grade": "mistake",
     "why": "Two lost hands and it is over. The cards do not care that you are behind."
    }
   ],
   "lesson": "casino-budget"
  },
  {
   "id": "casino-spot-advice",
   "title": "Advice from the left",
   "about": "table",
   "difficulty": 1,
   "hero": [
    "Th",
    "6s"
   ],
   "up": "9c",
   "bet": "$10",
   "story": "You want to take a card. A stranger on your left hisses: \"Never hit 16! You will ruin us all.\"",
   "options": [
    {
     "label": "Stand, to keep the peace",
     "grade": "mistake",
     "why": "It is your money. Standing loses a little more than hitting here, and you would let a stranger decide."
    },
    {
     "label": "Smile, tap the table",
     "grade": "best",
     "why": "The chart says hit when there is no surrender. And your card changes nothing about the others' chances in the long run."
    },
    {
     "label": "Explain the maths to them",
     "grade": "mistake",
     "why": "It will not work, and it holds up the table. Play your hand and enjoy the evening."
    }
   ],
   "lesson": "casino-manners"
  },
  {
   "id": "casino-spot-chips-low",
   "title": "Two chips left",
   "about": "bet",
   "difficulty": 2,
   "line": "$10 table, you have $20 in front of you",
   "story": "Your budget for tonight is $200, and this is what remains. The dealer asks for bets.",
   "options": [
    {
     "label": "Bet $10",
     "grade": "ok",
     "why": "Allowed and within your plan. But if you get a pair of 8s or an 11, all your money is on the table at once."
    },
    {
     "label": "Buy chips for another $200",
     "grade": "mistake",
     "why": "That was not the plan. You decided at home how much this evening may cost."
    },
    {
     "label": "Stop and take the $20 home",
     "grade": "best",
     "why": "You cannot use the good moves properly any more, and the evening had its price. Leaving with something feels better too."
    }
   ],
   "lesson": "casino-chips"
  },
  {
   "id": "casino-spot-bonus",
   "title": "A tempting offer",
   "about": "table",
   "difficulty": 2,
   "line": "Online casino, bonus of $100",
   "story": "\"$100 as a gift! Bet it 35 times and it is yours. Blackjack counts 10%.\" You only want to play blackjack. How do you see it?",
   "options": [
    {
     "label": "Leave it and play without a bonus",
     "grade": "best",
     "why": "The sum you would have to bet costs more than the gift is worth. You also stay free to stop at any time."
    },
    {
     "label": "Free money, take it",
     "grade": "mistake",
     "why": "Only 10% of each bet counts, so you would have to bet $35,000. Even at 0.5% that costs $175 on average."
    },
    {
     "label": "Take it and bet higher to finish faster",
     "grade": "mistake",
     "why": "Higher bets only make the swings bigger. The amount you have to bet stays the same."
    }
   ],
   "lesson": "casino-online"
  },
  {
   "id": "casino-spot-midshoe",
   "title": "No mid-shoe entry",
   "about": "table",
   "difficulty": 1,
   "line": "Sign on the table: No mid-shoe entry",
   "story": "There is a free seat, and the shoe is half empty. The sign says \"No mid-shoe entry\".",
   "options": [
    {
     "label": "Sit down and bet",
     "grade": "mistake",
     "why": "The dealer has to refuse your bet. The rule holds until the next shuffle."
    },
    {
     "label": "Complain to the pit boss",
     "grade": "mistake",
     "why": "The rule is printed on the sign and applies to everyone. It is meant for card counters, and it costs you nothing."
    },
    {
     "label": "Sit down or wait until the shuffle",
     "grade": "best",
     "why": "Ask the dealer if you may already sit. You can bet as soon as the new shoe begins."
    }
   ],
   "lesson": "casino-table"
  }
 ]
});
