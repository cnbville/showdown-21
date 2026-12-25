// Course 9: The complete player
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "the-complete-player",
 "title": "The complete player",
 "level": "Advanced",
 "tagline": "Everything around the cards.",
 "about": "Know what casinos may do, answer the myths at the table, find your own leaks, play tournaments and home games, and keep a clear head.",
 "lessons": [
  {
   "id": "pro-law",
   "title": "What casinos may do",
   "summary": "Counting, cheating and the difference",
   "minutes": 6,
   "goals": [
    "Know what is allowed in your head and what is not",
    "Know how casinos react to counters",
    "Stay calm when somebody asks you to stop"
   ],
   "keep": [
    "Counting in your head is fine. A phone or a device that does it for you is forbidden.",
    "If a casino asks you to stop: stay friendly, take your chips, and leave."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Counting cards means thinking about what you see. No law forbids that in the United States or in Great Britain. The casino is still a private house, and it may protect itself."
    },
    {
     "t": "table",
     "head": [
      "Where",
      "What the casino may do about a counter"
     ],
     "rows": [
      [
       "Nevada",
       "Ask you to leave, or to bet the same amount every time"
      ],
      [
       "Atlantic City",
       "Shuffle earlier or lower your limit. It may not throw you out for counting"
      ],
      [
       "Great Britain",
       "Ask you to leave, because it is private property"
      ],
      [
       "Bavaria, Germany",
       "Refuse entry without giving a reason, and forbid technical aids"
      ]
     ],
     "caption": "As of 2026. Rules differ from place to place and change, so ask before you travel."
    },
    {
     "t": "h",
     "text": "Your head is fine, a device is not"
    },
    {
     "t": "p",
     "text": "An app that counts for you, a hidden camera, a chip in your shoe: that is a different story. In Nevada it is a crime to use a device that keeps track of cards or works out your chances. Elsewhere the house rules forbid it. Leave the phone in your pocket."
    },
    {
     "t": "h",
     "text": "What cheating is"
    },
    {
     "t": "list",
     "items": [
      "Marking cards or bringing your own.",
      "Adding or taking away chips after the first card is dealt.",
      "Working together with the dealer.",
      "Using a mirror or a helper to see hidden cards."
     ]
    },
    {
     "t": "p",
     "text": "All of this is a crime practically everywhere. A counter does none of it. They look at open cards, like everybody else at the table."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Stay friendly",
       "text": "The person who taps you on the shoulder is doing a job. So smile."
      },
      {
       "title": "Take your chips",
       "text": "Your chips are yours. Go to the cashier and change them."
      },
      {
       "title": "Leave",
       "text": "Do not argue and do not make a scene. You have nothing to win there."
      },
      {
       "title": "Stay away",
       "text": "If you were told not to come back, believe it. Coming back can be trespassing."
      }
     ]
    },
    {
     "t": "spot",
     "id": "pro-try-shoulder",
     "title": "A tap on the shoulder",
     "about": "table",
     "difficulty": 2,
     "line": "You counted for an hour and won $400",
     "story": "A polite manager says: \"You are too good for us. You are welcome at any other game, but no more blackjack tonight.\" What do you do?",
     "options": [
      {
       "label": "Explain that counting is legal",
       "grade": "mistake",
       "why": "You are right, and it changes nothing. The house may choose who plays blackjack."
      },
      {
       "label": "Thank them, cash in and go",
       "grade": "best",
       "why": "No trouble, no scene, and your money is safe. That is how professionals do it."
      },
      {
       "label": "Move to another table and go on",
       "grade": "mistake",
       "why": "They have just told you no. Now it can end with a ban or with the police."
      }
     ],
     "lesson": "pro-law"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "A famous case",
     "text": "Ken Uston, a well-known counter, was thrown out of a casino in Atlantic City and went to court. In 1982 the highest court of New Jersey decided that casinos there may not ban people for counting. Since then they answer with earlier shuffles and lower limits."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Who gets noticed",
     "text": "Big jumps in the bet, right when the count goes up. Long sessions at one table. Staring at the tray. Somebody who plays for fun with small bets has nothing to worry about."
    },
    {
     "t": "quiz",
     "q": "Which of these is cheating?",
     "options": [
      "Counting the open cards",
      "Leaving the table when the count is bad",
      "Pushing another chip onto a winning bet"
     ],
     "answer": 2,
     "why": "The bet is fixed when the first card is dealt. Changing it afterwards is fraud, and the cameras see it."
    }
   ],
   "check": [
    {
     "q": "Is counting in your head legal in the United States?",
     "options": [
      "No, it is fraud",
      "Yes, but the casino may react",
      "Only in Nevada"
     ],
     "answer": 1,
     "why": "You only use what everybody can see. In most places the casino may still ask you to stop."
    },
    {
     "q": "Which of these can get you into real trouble in Nevada?",
     "options": [
      "A strategy card from the gift shop",
      "Counting without moving your lips",
      "An app that counts for you at the table"
     ],
     "answer": 2,
     "why": "The law there forbids devices that track cards or work out your chances."
    },
    {
     "q": "You are asked to leave. What is the best answer?",
     "options": [
      "\"No problem\", then cash in and go",
      "\"I know my rights\"",
      "Nothing, just keep playing"
     ],
     "answer": 0,
     "why": "You keep your money and your peace. A discussion at the table does not help."
    },
    {
     "q": "What do casinos often do before they ask a counter to leave?",
     "options": [
      "Swap the cards for marked ones",
      "Shuffle earlier",
      "Pay less for a blackjack to that player"
     ],
     "answer": 1,
     "why": "An early shuffle resets the count. It costs a counter the good part of the shoe."
    }
   ]
  },
  {
   "id": "pro-history",
   "title": "The people who beat the game",
   "summary": "From four soldiers to a $15 million winner",
   "minutes": 6,
   "goals": [
    "Know where the chart and the count come from",
    "See what each of these people really had as an edge",
    "Take something from every story to your own table"
   ],
   "keep": [
    "The chart comes from four soldiers with desk calculators, the count from Edward Thorp and Harvey Dubner.",
    "Nobody had a lucky system. Every one of them started with perfect basic play."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "For a long time nobody knew the right way to play blackjack. People followed their feeling, or each other. Then four soldiers sat down and started to calculate."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "1953: four soldiers and their adding machines",
       "text": "Roger Baldwin, Wilbert Cantey, Herbert Maisel and James McDermott worked out the first real strategy, after work, on desk calculators. It was printed in 1956. When a computer checked it later, it was off by a few hundredths of a percent."
      },
      {
       "title": "1962: a mathematician and a book",
       "text": "Edward Thorp let a computer work out what happens when cards are missing from the deck. The book Beat the Dealer showed that a player can have the edge. A year later the engineer Harvey Dubner presented a simple count, plus 1 for low cards and minus 1 for high ones: the Hi-Lo from course 7."
      },
      {
       "title": "1964: the casinos hit back",
       "text": "On April 1 the big hotels in Las Vegas made doubling and splitting harder. But then so many people stopped playing that the old rules came back."
      },
      {
       "title": "1971: the big player",
       "text": "Al Francesco sent teams into the casinos. The counters sat at different tables and made small bets. When a count was good, they gave a sign, and the big player came over with big bets. In 1977 one of them, Ken Uston, wrote a book about it. After that the casinos knew the faces."
      },
      {
       "title": "1980: students with a bank",
       "text": "A team around students of the university MIT started with $89,000 from investors. Before anybody played with that money, they had to get through eight shoes almost without a mistake. In ten weeks the money more than doubled."
      },
      {
       "title": "2011: a winner who did not count",
       "text": "Don Johnson won about $15 million from three casinos in Atlantic City within six months. The casinos wanted these huge bets so much that they offered better rules and paid back 20% of the big losses."
      }
     ]
    },
    {
     "t": "h",
     "text": "What they really had"
    },
    {
     "t": "p",
     "text": "Nobody in this list had a lucky system or a feeling for the cards. They looked for a small edge, worked it out exactly, and then played for a long time without changing anything."
    },
    {
     "t": "table",
     "head": [
      "Who",
      "Their edge",
      "What it means for you"
     ],
     "rows": [
      [
       "The four soldiers",
       "The right move for every hand",
       "The chart takes the house edge from 5.7% down to 0.4%"
      ],
      [
       "Thorp and Dubner",
       "Cards that are gone cannot come again",
       "The count tells you when a bigger bet makes sense"
      ],
      [
       "The teams",
       "Big bets only when the count was good",
       "Most of the time the house has the edge, even against a counter"
      ],
      [
       "Don Johnson",
       "Better terms than everybody else",
       "The rules on the sign are worth more than any trick"
      ]
     ]
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "How exciting it was",
     "text": "The first bank of the MIT team had planned to win $170 an hour for the whole team. In the end it was $162.50. That is what counting looks like when it works: no miracle, just a sum that comes out right."
    },
    {
     "t": "quiz",
     "q": "What was different about Don Johnson?",
     "options": [
      "Better rules and a refund on big losses",
      "A look at the dealer's hidden card",
      "A faster count than all the others"
     ],
     "answer": 0,
     "why": "There was no counting at all. Johnson worked out what every change of the rules was worth, and the casinos agreed because they wanted those bets."
    },
    {
     "t": "spot",
     "id": "pro-try-system-seller",
     "title": "\"The MIT team used it\"",
     "about": "table",
     "difficulty": 1,
     "line": "Price: $200, only tonight",
     "story": "At the hotel bar somebody sells a winning system in a sealed envelope. \"With this the students from MIT made millions.\"",
     "options": [
      {
       "label": "Buy it, it paid off for them",
       "grade": "mistake",
       "why": "What these teams did can be read in every library: the chart, the count and a lot of practice. Whoever had a sure system would play it and not sell it."
      },
      {
       "label": "No, thanks",
       "grade": "best",
       "why": "There is no secret. You learn the same things in this school, and even with them the edge stays small."
      },
      {
       "label": "Ask how big the edge is",
       "grade": "ok",
       "why": "The best question you can ask about any system. A serious answer has a number and a way to check it. You will not get one here, so keep your $200."
      }
     ],
     "lesson": "pro-history"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "The film",
     "text": "The film 21 from 2008 is loosely based on the MIT team, and most of its plot is made up. Enjoy it, but do not learn blackjack from it."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "First the chart, then the rest",
     "text": "Every one of them started with perfect basic play. Without it no count, no team and no good rules will bring you an edge."
    }
   ],
   "check": [
    {
     "q": "Who worked out the first correct strategy for blackjack?",
     "options": [
      "Four soldiers with desk calculators",
      "The casinos of Las Vegas",
      "Students from MIT"
     ],
     "answer": 0,
     "why": "They started in 1953, and it was printed in 1956. You still use almost the same chart today."
    },
    {
     "q": "What happened when the casinos made the rules worse in 1964?",
     "options": [
      "Nobody noticed, and the rules stayed",
      "The counters won even more than before",
      "Players stayed away, so the old rules came back"
     ],
     "answer": 2,
     "why": "Casinos live from players who stay. That is why it helps when you read the sign and walk past bad tables."
    },
    {
     "q": "What did the big player of a team do?",
     "options": [
      "Count all the tables at the same time",
      "Bet big at a table where a teammate had found a good count",
      "Keep the dealer busy with questions"
     ],
     "answer": 1,
     "why": "The counters made small bets all evening. The big money came only when the edge was on their side."
    },
    {
     "q": "What do all these stories have in common?",
     "options": [
      "A small edge, worked out and played for a long time",
      "A lucky day at just the right moment in their lives",
      "A secret way to raise the bets after every loss"
     ],
     "answer": 0,
     "why": "None of them needed luck in the long run. And none of them had a system that turns a bad game into a good one."
    }
   ]
  },
  {
   "id": "pro-myths",
   "title": "Myths at the table",
   "summary": "What people say, and what the numbers say",
   "minutes": 7,
   "goals": [
    "Recognize the most common myths",
    "Answer them with one fact",
    "Stop being annoyed by other players"
   ],
   "keep": [
    "Other players do not change your chances, every seat is the same, and no win is ever due.",
    "You do not have to convince anybody. \"Could be\" is a complete answer."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Blackjack tables are full of advice. Some of it is very old, and most of it is wrong. Here are the sayings you will hear, and what is behind them."
    },
    {
     "t": "table",
     "head": [
      "You will hear",
      "The numbers say"
     ],
     "rows": [
      [
       "\"The last seat decides if the dealer busts\"",
       "Over time every seat gives you the same result"
      ],
      [
       "\"Always assume a ten in the hole\"",
       "It is a ten 31% of the time"
      ],
      [
       "\"Always insure a blackjack\"",
       "You give away about $4 of every $100"
      ],
      [
       "\"A win is due now\"",
       "Cards do not know who has been losing"
      ],
      [
       "\"Never hit 16, you will only bust\"",
       "Against a 7 standing costs you $7 of $100 more"
      ],
      [
       "\"The dealer is hot, change the table\"",
       "A walk is nice, the odds stay the same"
      ]
     ]
    },
    {
     "t": "h",
     "text": "The bad player next to you"
    },
    {
     "t": "p",
     "text": "This is the most stubborn myth of all. Somebody takes \"the dealer's bust card\", the table loses, and everybody is angry. The same thing saves the table just as often, and then nobody says a word."
    },
    {
     "t": "p",
     "text": "We checked it. You play by the chart, and next to you sits someone who hits 12 to 16 against weak cards and stands against strong ones. In 12 million simulated rounds you lose 0.4% on average, the same as next to a perfect player. Your neighbor loses 9.2%."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Only your own choices cost you money",
     "text": "The next card is unknown. If somebody takes it or leaves it, the one after that is just as unknown."
    },
    {
     "t": "h",
     "text": "\"Closest to 21 wins\""
    },
    {
     "t": "p",
     "text": "The real goal is to beat the dealer. With 13 against a 6 you are far away from 21, and you are right to stand. You win that hand 42 times in 100 without lifting a finger."
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "88",
     "up": 10,
     "hands": [
      "88",
      "16",
      "A7",
      "12",
      "AA"
     ]
    },
    {
     "t": "quiz",
     "q": "\"Never split 8s against a 10, you only lose twice.\" Is that right?",
     "options": [
      "Yes, 16 is one bad hand and not two",
      "No, splitting loses less than hitting",
      "It depends on your last hand"
     ],
     "answer": 1,
     "why": "Hitting loses $54 of $100 on average, splitting $48. It is still a bad spot, and split is the better way out."
    },
    {
     "t": "spot",
     "id": "pro-try-angry-table",
     "title": "The whole table is watching",
     "about": "hard",
     "difficulty": 2,
     "hero": [
      "Tc",
      "2c"
     ],
     "up": "3s",
     "bet": "$10",
     "story": "You sit in the last seat with 12 against a 3. \"Do not take the bust card!\", says the player next to you.",
     "options": [
      {
       "label": "Stand",
       "act": "stand",
       "grade": "ok",
       "why": "It is a close call and costs you about $2 of $100. But do it because you want to, and not because of the myth."
      },
      {
       "label": "Double",
       "act": "double",
       "grade": "mistake",
       "why": "Now you would put more money on a losing hand."
      },
      {
       "label": "Hit",
       "act": "hit",
       "grade": "best",
       "why": "The chart says hit against a 2 and a 3. Nobody knows if the next card is the bust card or the one after it."
      }
     ],
     "lesson": "pro-myths"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "How to answer",
     "text": "You do not have to convince anybody. \"Could be\" is a complete answer. People come to have a good time, and so do you."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Why myths survive",
     "text": "We remember what hurts. The one time a neighbor \"took your card\" stays for years. The nine times nothing happened are gone by the next round."
    }
   ],
   "check": [
    {
     "q": "The player in the last seat makes a mistake and the dealer wins. Whose fault is it?",
     "options": [
      "The last seat's",
      "Nobody's, it was chance",
      "The dealer's"
     ],
     "answer": 1,
     "why": "The same mistake helps the table just as often. In the long run it changes nothing for you."
    },
    {
     "q": "How do 12 million simulated rounds next to a very bad player end for you?",
     "options": [
      "You lose twice as much",
      "You win a little",
      "Exactly like next to a good player"
     ],
     "answer": 2,
     "why": "About 0.4% either way. Only the neighbor's own result gets worse."
    },
    {
     "q": "What is the real goal of the game?",
     "options": [
      "To beat the dealer",
      "To get as close to 21 as possible",
      "To bust as rarely as possible"
     ],
     "answer": 0,
     "why": "Sometimes 13 is enough, because the dealer busts. That is why you often stand on low totals."
    },
    {
     "q": "Someone says: \"I have lost nine times, now it must turn.\" What is true?",
     "options": [
      "The chance goes up a little each time",
      "The next round has the usual chances",
      "The table should be changed"
     ],
     "answer": 1,
     "why": "About 43 of 100 rounds are won, whatever happened before."
    }
   ]
  },
  {
   "id": "pro-mistakes",
   "title": "Find your leaks",
   "summary": "Which habits cost you the most",
   "minutes": 5,
   "goals": [
    "Put a price on your habits",
    "Use the coach's report to find your weak spot",
    "Fix one leak at a time"
   ],
   "keep": [
    "The most expensive habits: playing like the dealer, never risking a bust, splitting tens.",
    "Fix one leak at a time, and start with the most expensive one."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Every player has a leak: a habit that costs a little every time. You rarely notice it yourself. But it can be found, measured and fixed."
    },
    {
     "t": "table",
     "head": [
      "Habit",
      "Extra cost",
      "Per hour at $10"
     ],
     "rows": [
      [
       "Playing like the dealer",
       "5.3%",
       "$37"
      ],
      [
       "Never risking a bust",
       "3.6%",
       "$25"
      ],
      [
       "Splitting tens every time",
       "3.2%",
       "$22"
      ],
      [
       "Hitting 12 to 16 against weak cards",
       "2.4%",
       "$17"
      ],
      [
       "Never doubling",
       "1.4%",
       "$10"
      ],
      [
       "Never splitting",
       "0.6%",
       "$4"
      ],
      [
       "Always insuring",
       "0.3%",
       "$2"
      ]
     ],
     "caption": "On top of the normal cost of about $3 an hour. Computed for the rules of this school and 70 rounds an hour."
    },
    {
     "t": "p",
     "text": "The first three make a good game worse than roulette with one zero. Most players have a mild form: they stand on 16 when they are scared, or they do not double because the bet already feels big."
    },
    {
     "t": "h",
     "text": "Fear and hope"
    },
    {
     "t": "p",
     "text": "Nearly all leaks come from two feelings. Fear of busting makes you stand too early. Hope makes you hit 12 against a 6, insure, or play a side bet. The chart knows neither of them. That is its strength."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Play 50 rounds",
       "text": "Take the full table and set the coach to \"After the round\"."
      },
      {
       "title": "End the session",
       "text": "The report shows how many choices were right, by subject. The weakest one comes first."
      },
      {
       "title": "Read and drill",
       "text": "Every subject leads to its lesson. Then do the matching drill until you get 9 of 10."
      },
      {
       "title": "Check again",
       "text": "Play 50 more rounds a few days later. Has the number moved? Then take the next leak."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "One leak at a time",
     "text": "If you try to fix everything at once, nothing sticks. The most expensive one goes first."
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "16",
     "up": 7,
     "hands": [
      "16",
      "12",
      "11",
      "A6",
      "TT"
     ]
    },
    {
     "t": "spot",
     "id": "pro-try-scared",
     "title": "The bet feels big",
     "about": "hard",
     "difficulty": 1,
     "hero": [
      "7d",
      "4s"
     ],
     "up": "6c",
     "bet": "$50",
     "story": "You usually bet $10. Today it is $50, because the table was full of $25 chips. Now you hold 11 against a 6 and hesitate to put out another $50.",
     "options": [
      {
       "label": "Double anyway",
       "act": "double",
       "grade": "best",
       "why": "It is the best hand you will see all evening. Then go back to a bet that does not scare you."
      },
      {
       "label": "Just hit, $50 is enough",
       "act": "hit",
       "grade": "mistake",
       "why": "You give up half of the value, about $17 on average. If you cannot double, your bet is too big."
      },
      {
       "label": "Stand",
       "act": "stand",
       "grade": "mistake",
       "why": "11 cannot bust. That is pure fear."
      }
     ],
     "lesson": "pro-mistakes"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "The hidden leak",
     "text": "The most expensive mistake is not on any chart: betting more than planned after losses. A single hour with $50 bets costs as much as five hours with $10."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "A 97% player",
     "text": "90% right choices are good for a beginner, 97% are very good. The last few points are close calls that cost almost nothing. So do not chase 100%."
    }
   ],
   "check": [
    {
     "q": "Which habit costs more?",
     "options": [
      "Always insuring",
      "Never splitting",
      "Never risking a bust"
     ],
     "answer": 2,
     "why": "3.6% on top, compared with 0.3% and 0.6%. Fear of busting is the most common expensive leak."
    },
    {
     "q": "You find three weak subjects. What do you do?",
     "options": [
      "Practice all three at once",
      "Start with the most expensive one",
      "Learn the easiest one first"
     ],
     "answer": 1,
     "why": "One after the other, by price. That brings the most for your time."
    },
    {
     "q": "Why is \"I do not double when the bet is high\" a leak?",
     "options": [
      "You give up money when it counts",
      "It is against the rules of the house",
      "The dealer notices it at once"
     ],
     "answer": 0,
     "why": "A double earns twice as much with a big bet as well. If it scares you, bet less from the start."
    },
    {
     "q": "What does the report after a session show?",
     "options": [
      "Only how much you won or lost",
      "How lucky you were that day",
      "Your right choices, by subject"
     ],
     "answer": 2,
     "why": "Wins and losses are mostly luck. The share of right choices is what you control."
    }
   ]
  },
  {
   "id": "pro-tournaments",
   "title": "Blackjack tournaments",
   "summary": "Beat the players, not the dealer",
   "minutes": 6,
   "goals": [
    "Know what counts in a tournament",
    "Choose your bet by the others' chips",
    "Work out the last round"
   ],
   "keep": [
    "Only the order counts. In the lead, bet about the same as your closest rival. Just behind, bet differently.",
    "In the last round the average no longer matters. Play for the chips that you need."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "In a tournament everybody starts with the same chips, and after a fixed number of rounds the one with the most wins. The dealer is no longer your opponent. The other players are."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Only the order counts",
     "text": "Finishing with 1,400 chips is worthless if somebody has 1,425. And 300 are enough if the others have less."
    },
    {
     "t": "p",
     "text": "At the tournament table of this school five players start with 1,000 chips. There are 20 rounds, and you may bet 25 to 500."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "First half",
       "text": "Small bets, play by the chart, watch the others. Many of them bet too much and drop out by themselves."
      },
      {
       "title": "Second half",
       "text": "Count the chips of your closest rivals. Are you more than one big bet behind? Then act soon."
      },
      {
       "title": "The last three rounds",
       "text": "Now every bet depends on what the others have, and on who bets before you."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Your place",
      "Your bet"
     ],
     "rows": [
      [
       "Clearly ahead",
       "About the same as your closest rival. If you both win or both lose, you stay ahead"
      ],
      [
       "Just behind",
       "Different from the leader: big when the leader bets small, small when the leader bets big"
      ],
      [
       "Far behind",
       "One or two big bets, early enough. Many small ones only cost you time"
      ]
     ]
    },
    {
     "t": "h",
     "text": "The last round"
    },
    {
     "t": "formula",
     "name": "You have 900, the leader has 1,000 and bets 100",
     "expr": "think of what the leader can end with",
     "lines": [
      "Leader wins: 1,100. You need a win of more than 200, so bet 225",
      "Leader loses: 900. Then any win is enough",
      "With 225 you pass the leader in both cases, if you win"
     ]
    },
    {
     "t": "widget",
     "id": "last-hand"
    },
    {
     "t": "p",
     "text": "Whoever bets last sees everything and can answer exactly. So the order of betting moves around the table. If you know that you will be last in the final round, you can wait a little longer before you take a risk."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "The chart is not the whole answer",
     "text": "In the last round the average no longer matters. If only a double can save you, you double 14. If the others are bust and you lead, you stand on 12. The coach stops grading there."
    },
    {
     "t": "spot",
     "id": "pro-try-last-round",
     "title": "The lead is small",
     "about": "bet",
     "difficulty": 3,
     "line": "Last round. You have 1,200, your closest rival has 1,150 and bets 300 first",
     "story": "The others are far behind. How much do you bet?",
     "options": [
      {
       "label": "25, to protect the lead",
       "grade": "mistake",
       "why": "If your rival wins, they have 1,450, and you cannot get there anymore. That happens more than 4 times in 10."
      },
      {
       "label": "500, to be on the safe side",
       "grade": "ok",
       "why": "Fine if you both win. If you both lose, you have 700 and your rival has 850. The same bet covers more cases."
      },
      {
       "label": "300, the same as your rival",
       "grade": "best",
       "why": "Both win: 1,500 against 1,450. Both lose: 900 against 850. You only lose the lead if your rival wins and you do not."
      }
     ],
     "lesson": "pro-tournaments"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Why copying works",
     "text": "You play against the same dealer. If the dealer busts, both of you win. If the dealer makes 20, both of you usually lose. With equal bets the distance stays the same, and the leader wants exactly that."
    }
   ],
   "check": [
    {
     "q": "What wins a tournament?",
     "options": [
      "The best share of right choices",
      "More chips than everybody else at the end",
      "The most blackjacks"
     ],
     "answer": 1,
     "why": "The amount itself does not matter. You only have to be first."
    },
    {
     "q": "You lead by a little, and your rival bets 200. What is a good bet?",
     "options": [
      "25",
      "500",
      "About 200"
     ],
     "answer": 2,
     "why": "Then a win for both or a loss for both changes nothing, and you stay ahead."
    },
    {
     "q": "You are far behind with four rounds left. What now?",
     "options": [
      "Make one or two big bets",
      "Play small and wait",
      "Give up"
     ],
     "answer": 0,
     "why": "Small bets cannot close a big gap anymore. You need one or two wins that count."
    },
    {
     "q": "Why is it good to bet last?",
     "options": [
      "The dealer is tired by then",
      "You know what the others have bet",
      "You get the better cards"
     ],
     "answer": 1,
     "why": "You can work out exactly how much you need. That is a real advantage in the final round."
    }
   ]
  },
  {
   "id": "pro-home-game",
   "title": "Blackjack at home",
   "summary": "Your own table with friends",
   "minutes": 5,
   "goals": [
    "Set up a game that is fair for everyone",
    "Deal a round without getting stuck",
    "Know what the bank needs"
   ],
   "keep": [
    "Shuffle two or better four decks together, give everyone 20 to 40 chips, and write the rules down.",
    "Pass the bank on after every shuffle. Then everybody has the advantage for the same time."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "A deck of cards, chips and a kitchen table: blackjack at home is easy to set up and a lot of fun. You only need to settle one question first: who is the bank?"
    },
    {
     "t": "table",
     "head": [
      "You need",
      "A good choice"
     ],
     "rows": [
      [
       "Cards",
       "Two decks shuffled together, better four"
      ],
      [
       "Chips",
       "20 to 40 for each player, more for the bank"
      ],
      [
       "Bets",
       "1 to 5 chips, so that nobody runs dry early"
      ],
      [
       "Rules",
       "Written on a sheet of paper, for everybody to see"
      ]
     ]
    },
    {
     "t": "h",
     "text": "Rules that work"
    },
    {
     "t": "list",
     "items": [
      "Blackjack pays 3 to 2. With an odd bet you round up, it is a home game.",
      "The bank stands on 17 and more, soft or hard.",
      "Double on any two cards, split pairs once.",
      "No insurance, no surrender. That keeps it simple.",
      "Shuffle when about a third of the cards is left."
     ]
    },
    {
     "t": "h",
     "text": "How to deal"
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Bets first",
       "text": "Nobody touches a bet after the first card."
      },
      {
       "title": "Two rounds of cards",
       "text": "One open card for each player and one for the bank. Then a second one each, the bank's face down."
      },
      {
       "title": "Player by player",
       "text": "Start on the dealer's left. One finishes before the next one starts."
      },
      {
       "title": "The bank",
       "text": "Turn the hidden card, draw to 17, then pay and collect in the same order."
      }
     ]
    },
    {
     "t": "h",
     "text": "The bank wins more often"
    },
    {
     "t": "p",
     "text": "The house edge now belongs to whoever deals. We simulated 100 rounds with four players and one bet each. If the players make typical beginner's mistakes, the bank ends ahead 67 times in 100. If all of them play by the chart, it is 50."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Pass the bank around",
     "text": "Change the bank after every shuffle. Then everybody has the same advantage for the same time, and nobody has to feel guilty."
    },
    {
     "t": "p",
     "text": "The bank also needs enough chips. In one of 20 such evenings it was more than 50 bets behind at some point, with good players more than 60. So give it about 60 times the usual bet, or let two friends hold it together. The chip keeper of this school does the bookkeeping: what every result pays, who has how much, and who is ahead."
    },
    {
     "t": "spot",
     "id": "pro-try-friend-broke",
     "title": "One more loan?",
     "about": "table",
     "difficulty": 1,
     "line": "Five friends, $20 each, two hours planned",
     "story": "After an hour a friend has lost their $20 and asks: \"Can you lend me another 20?\" You are the host. What is best?",
     "options": [
      {
       "label": "Lend them the money",
       "grade": "mistake",
       "why": "Debts among friends spoil more than one evening. And with the next loss it goes on."
      },
      {
       "label": "Offer them the bank or play chips",
       "grade": "best",
       "why": "They stay in the game and nobody owes anybody anything. You had agreed on $20 for the evening."
      },
      {
       "label": "End the money game for everybody",
       "grade": "ok",
       "why": "A nice gesture. Go on with chips that are worth nothing. Most of the fun stays."
      }
     ],
     "lesson": "pro-home-game"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Money and the law",
     "text": "Playing for chips without value is fine everywhere. For real money the rules differ from country to country, especially if somebody earns from hosting. Keep it small, or leave it out."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "No table at hand?",
     "text": "In this school you can open a live table. Friends join on their own phones, the cards are dealt by the app, and the coach can explain every hand afterwards."
    }
   ],
   "check": [
    {
     "q": "Who has the advantage in a home game?",
     "options": [
      "Whoever holds the bank",
      "The player who bets first",
      "The player with the most chips"
     ],
     "answer": 0,
     "why": "The bank acts last. If a player busts, the bet is gone, even if the bank busts too."
    },
    {
     "q": "How do you keep it fair?",
     "options": [
      "The host is always the bank",
      "The bank moves on after every shuffle",
      "The best player is the bank"
     ],
     "answer": 1,
     "why": "Then everybody gets the edge for the same time."
    },
    {
     "q": "What should be clear before the first card?",
     "options": [
      "Who is the luckiest",
      "Who sits next to whom",
      "Payouts, limits and when it ends"
     ],
     "answer": 2,
     "why": "Write it down. Most arguments start with a rule that nobody had talked about."
    },
    {
     "q": "How many bets should the bank hold for an evening with four players?",
     "options": [
      "About 10",
      "About 60",
      "About 500"
     ],
     "answer": 1,
     "why": "That covers most bad runs. With less, the evening may end early."
    }
   ]
  },
  {
   "id": "pro-head",
   "title": "A clear head",
   "summary": "Knowing when to stop is a skill too",
   "minutes": 5,
   "goals": [
    "Notice when a mood is playing for you",
    "Take breaks that help",
    "Know where to get help, for you or a friend"
   ],
   "keep": [
    "Hungry, angry, lonely or tired? Take care of that first. The table will still be there.",
    "If it is no longer fun, for you or for a friend, get help. The numbers to call are in this lesson."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The cards are only half of the game. The other half is how you feel while you play. A tired or angry player with a perfect chart in their head still loses more."
    },
    {
     "t": "table",
     "head": [
      "Mood",
      "What it wants to do",
      "What helps"
     ],
     "rows": [
      [
       "Anger",
       "Win it back, with bigger bets",
       "Stand up, go outside for ten minutes"
      ],
      [
       "High spirits",
       "Raise, because it is \"their money\"",
       "Put the winnings in another pocket"
      ],
      [
       "Tiredness",
       "Get it over with, guess the count",
       "Go home"
      ],
      [
       "Boredom",
       "Side bets, faster play",
       "Talk, eat something, or stop"
      ],
      [
       "Alcohol",
       "Everything at once",
       "Do not play and drink"
      ]
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Four questions",
     "text": "Am I hungry, angry, lonely or tired? If one answer is yes, take care of that first. The table will still be there."
    },
    {
     "t": "h",
     "text": "Limits that hold"
    },
    {
     "t": "list",
     "items": [
      "Money: set it at home, bring it in cash, and leave the bank card there.",
      "Time: set an alarm, or use the session guard in this school.",
      "People: tell somebody when you will be back.",
      "The end: decide beforehand what you do afterwards. A late dinner beats \"one more shoe\"."
     ]
    },
    {
     "t": "spot",
     "id": "pro-try-bad-beat",
     "title": "Four doubles, four losses",
     "about": "bet",
     "difficulty": 1,
     "line": "$140 of your $200 are gone, 40 minutes in",
     "story": "You have doubled four times correctly and lost each time. Your ears are hot. The dealer asks for bets. What do you do?",
     "options": [
      {
       "label": "Sit out and take a walk",
       "grade": "best",
       "why": "The decisions were right, and the next ones should be too. Ten minutes are enough for a clear head."
      },
      {
       "label": "Go on with the same small bet",
       "grade": "ok",
       "why": "The odds have not changed. But be honest with yourself: are you still playing calmly?"
      },
      {
       "label": "Bet the last $60 at once",
       "grade": "mistake",
       "why": "That is your anger playing. It has the same odds as every bet and could end your evening in a minute."
      }
     ],
     "lesson": "pro-head"
    },
    {
     "t": "h",
     "text": "When it is no longer fun"
    },
    {
     "t": "p",
     "text": "For some people the game slowly takes over. They play longer than planned, borrow money, hide losses, or play to forget something. That can happen to anybody, and it has nothing to do with being weak or not clever enough. It gets easier with help."
    },
    {
     "t": "table",
     "head": [
      "Free and confidential help",
      "Contact"
     ],
     "rows": [
      [
       "United States",
       "1-800-697-3738 (1-800-MY-RESET), day and night"
      ],
      [
       "Great Britain",
       "0808 8020 133, day and night"
      ],
      [
       "Germany",
       "0800 1 37 27 00, daily from 10 am, until 10 pm Monday to Thursday and 6 pm Friday to Sunday"
      ],
      [
       "Other countries",
       "Search for \"gambling helpline\" and the name of your country"
      ]
     ],
     "caption": "Checked in December 2026. The helplines are also there for friends and family."
    },
    {
     "t": "p",
     "text": "You can also lock yourself out. In Germany the OASIS system covers casinos, arcades and online games. In Great Britain GAMSTOP does it for online gambling. Many casinos keep a list of their own, and you only have to ask."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "For a friend",
     "text": "Do not lecture. Say what you have noticed, and that you care: \"You have been out a lot lately, and you seem stressed. Do you want to talk?\" Offer to make the call together."
    }
   ],
   "check": [
    {
     "q": "You are angry about a lost double. What is the best next step?",
     "options": [
      "Raise the next bet",
      "Leave the table for ten minutes",
      "Change to a side bet"
     ],
     "answer": 1,
     "why": "The feeling passes quickly if you give it a moment. Bets made in anger are rarely good ones."
    },
    {
     "q": "When do you decide how long you will play?",
     "options": [
      "When you are tired",
      "When you are ahead",
      "Before you go"
     ],
     "answer": 2,
     "why": "At the table there is always a reason for one more round."
    },
    {
     "q": "Which of these is a warning sign?",
     "options": [
      "Hiding losses from your family",
      "Losing on two evenings in a row",
      "Playing with a strategy card"
     ],
     "answer": 0,
     "why": "Hiding things, borrowing money and chasing losses are signs that the game has become too important."
    },
    {
     "q": "Who can call a gambling helpline?",
     "options": [
      "Only people with big debts",
      "Players, friends and family",
      "Only people who play every day"
     ],
     "answer": 1,
     "why": "It is free and confidential, and a first talk costs nothing. You do not need to be in deep trouble."
    }
   ]
  },
  {
   "id": "pro-routine",
   "title": "Your practice routine",
   "summary": "Ten minutes beat two hours",
   "minutes": 6,
   "goals": [
    "Build a week that fits your life",
    "Refresh the chart before a visit",
    "Know your next goal"
   ],
   "keep": [
    "Ten minutes on several days beat two hours at once.",
    "Small bets, good rules, and leave while it is still fun."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You have seen everything there is to know about this game. What remains is practice. Short and regular beats long and rare: ten minutes on four days do more than two hours on Sunday."
    },
    {
     "t": "table",
     "head": [
      "Day",
      "For the chart",
      "For counters"
     ],
     "rows": [
      [
       "Monday",
       "Drill \"The whole chart\"",
       "One deck against the clock"
      ],
      [
       "Wednesday",
       "Today's five and one lesson",
       "Drills \"Read the tray\" and \"True count\""
      ],
      [
       "Friday",
       "40 rounds at the full table",
       "40 rounds at the counting table"
      ],
      [
       "Weekend",
       "The weekly challenge with friends",
       "\"Plays by the count\", then the challenge"
      ]
     ]
    },
    {
     "t": "p",
     "text": "You do not have to keep this in mind. In \"Plan your week\" you enter your days and minutes, and the school puts the right exercises together. It looks at what you find difficult."
    },
    {
     "t": "h",
     "text": "Goals that you can measure"
    },
    {
     "t": "table",
     "head": [
      "Level",
      "You are there when"
     ],
     "rows": [
      [
       "Solid",
       "9 of 10 in every chart drill, 90% right choices at the table"
      ],
      [
       "Strong",
       "97% right choices on the casino floor, without a hint"
      ],
      [
       "Counter",
       "One deck in 30 seconds, 9 times out of 10 correct"
      ],
      [
       "Ready for a table",
       "90% right choices at the counting table, with music on"
      ]
     ]
    },
    {
     "t": "h",
     "text": "Before a visit to the casino"
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "The day before",
       "text": "One round of \"The whole chart\". Look up every mistake."
      },
      {
       "title": "Look up the rules",
       "text": "Does the dealer hit soft 17? Is the second card dealt last? Set the same rules at the practice table."
      },
      {
       "title": "At home",
       "text": "Money, time and bet go into the session guard."
      },
      {
       "title": "On the way",
       "text": "Repeat the four sentences: weak or strong dealer, 10 and 11 double, aces and 8s split, soft 17 never stands."
      }
     ]
    },
    {
     "t": "widget",
     "id": "strategy-chart",
     "part": "all"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "After the visit",
     "text": "Write down three things: how much, how long, and one hand you were not sure about. \"Casino visits\" in the You section keeps this list for you. After a year it tells you more than your memory does."
    },
    {
     "t": "spot",
     "id": "pro-try-fifteen-minutes",
     "title": "15 minutes on a Tuesday",
     "about": "table",
     "difficulty": 1,
     "line": "Your report: pairs 74% right, everything else over 90%",
     "story": "You have a quarter of an hour before dinner. How do you use it best?",
     "options": [
      {
       "label": "The drill \"Split or not\"",
       "grade": "best",
       "why": "Your weakest subject, short and focused. Two rounds of it change the number quickly."
      },
      {
       "label": "30 rounds at the full table",
       "grade": "ok",
       "why": "Good practice, but pairs come up only once in 7 hands. You would see about four of them."
      },
      {
       "label": "Look at the chart for 15 minutes",
       "grade": "mistake",
       "why": "Reading feels like learning, but little of it stays. You learn by deciding and being corrected."
      }
     ],
     "lesson": "pro-routine"
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Teach somebody",
     "text": "Explain to a friend why you hit 12 against a 3. If you can do that in two sentences, you have really understood it."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "That was the last lesson",
     "text": "Take the final exam, collect your certificate and invite your friends to a table. And if you go to a casino one day: small bets, good rules, and leave while it is still fun."
    }
   ],
   "check": [
    {
     "q": "What brings you further?",
     "options": [
      "Two hours once a month",
      "Ten minutes on several days a week",
      "Reading the chart before you sleep"
     ],
     "answer": 1,
     "why": "Your memory needs repetition with breaks between. Short sessions are also easier to keep up."
    },
    {
     "q": "Your report says \"Pairs: 74%\". What do you practice?",
     "options": [
      "Pairs",
      "Everything a little",
      "Counting"
     ],
     "answer": 0,
     "why": "The weakest subject brings the quickest progress. After that comes the next one."
    },
    {
     "q": "What do you check before you visit a new casino?",
     "options": [
      "How many tables it has",
      "Which table paid out most yesterday",
      "Its rules, and what they change"
     ],
     "answer": 2,
     "why": "Soft 17 and the second dealer card change a few squares of the chart. You can set both at the practice table."
    },
    {
     "q": "When have you really understood a play?",
     "options": [
      "When you have read it three times",
      "When you can explain it to somebody",
      "When you have won with it"
     ],
     "answer": 1,
     "why": "Winning is luck. An explanation in your own words shows that you know the reason."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "pro-spot-phone",
   "title": "A clever app",
   "about": "table",
   "difficulty": 1,
   "line": "Casino in Las Vegas",
   "story": "Your friend has found an app that counts along when you tap the cards. \"Put the phone on your knee, nobody will see it.\" What do you say?",
   "options": [
    {
     "label": "Yes, it is the same as counting",
     "grade": "mistake",
     "why": "For the law it is something else entirely. You risk charges and a ban."
    },
    {
     "label": "Only in the bathroom between rounds",
     "grade": "mistake",
     "why": "It is still a device that you use for the game. Leave it at home."
    },
    {
     "label": "No, that is a crime here",
     "grade": "best",
     "why": "Nevada law forbids devices that track cards or work out chances. Counting in your head is fine, the app is not."
    }
   ],
   "lesson": "pro-law"
  },
  {
   "id": "pro-spot-late-chip",
   "title": "One chip more",
   "about": "table",
   "difficulty": 1,
   "hero": [
    "Ks",
    "Ah"
   ],
   "up": "7d",
   "bet": "$10",
   "story": "Blackjack! The dealer is looking the other way for a second, and you still have a $25 chip in your hand.",
   "options": [
    {
     "label": "Put the chip on top quickly",
     "grade": "mistake",
     "why": "That is fraud, and there is a camera above every table. It can end with the police."
    },
    {
     "label": "Leave the bet as it is",
     "grade": "best",
     "why": "You win $15, and everything is fine. The bet was fixed when the first card came."
    }
   ],
   "lesson": "pro-law"
  },
  {
   "id": "pro-spot-third-base",
   "title": "The last seat",
   "about": "hard",
   "difficulty": 2,
   "hero": [
    "9h",
    "7c"
   ],
   "up": "7s",
   "bet": "$10",
   "story": "You sit in the last seat with 16 against a 7. The table begs you: \"Stay! The dealer has 17 at most!\"",
   "options": [
    {
     "label": "Stand, for the peace of the table",
     "act": "stand",
     "grade": "mistake",
     "why": "It costs you $7 of $100. And with a 7 the dealer ends on 18 or more about 37 times in 100."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "Standing loses $48 of $100, hitting $41. Your card does not hurt anybody's chances."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "A stiff 16 is no hand for a second bet."
    }
   ],
   "lesson": "pro-myths"
  },
  {
   "id": "pro-spot-blackjack-myth",
   "title": "The safe blackjack",
   "about": "insurance",
   "difficulty": 1,
   "hero": [
    "As",
    "Qs"
   ],
   "up": "Ad",
   "bet": "$20",
   "story": "\"Always take even money, it is the only bet you cannot lose\", says the dealer with a wink.",
   "options": [
    {
     "label": "No, thank you",
     "act": "no",
     "grade": "best",
     "why": "It is a sure $20 where you win $20.80 on average. The other $0.80 stays with the house."
    },
    {
     "label": "Yes, even money",
     "act": "insure",
     "grade": "mistake",
     "why": "You cannot lose, that is true. You also give away part of your best hand every time."
    }
   ],
   "lesson": "pro-myths"
  },
  {
   "id": "pro-spot-scared-hit",
   "title": "The fear of busting",
   "about": "hard",
   "difficulty": 1,
   "hero": [
    "6d",
    "7h"
   ],
   "up": "9c",
   "bet": "$25",
   "story": "You have bust three times in a row. Now you have 13 against a 9 and think: \"This time I will just stay.\"",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "Only 5 of 13 ranks bust you. If you stand, the dealer has to bust, and with a 9 that happens 23% of the time."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "That is the most expensive habit of all. Here it costs you $15 of $100."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "Against a 9 you are behind. No second bet."
    }
   ],
   "lesson": "pro-mistakes"
  },
  {
   "id": "pro-spot-trailing",
   "title": "Second place is not enough",
   "about": "bet",
   "difficulty": 3,
   "line": "Last round. You have 800, the leader has 1,000 and has bet 50",
   "story": "Only first place counts. The limit is 500. How much do you bet?",
   "options": [
    {
     "label": "50, the same as the leader",
     "grade": "mistake",
     "why": "Then you cannot pass anymore. Even if you win and the leader loses, it is 850 against 950."
    },
    {
     "label": "500",
     "grade": "ok",
     "why": "A win is enough for first place. But 275 does the same, and in most tournaments you keep a chance for second place."
    },
    {
     "label": "275",
     "grade": "best",
     "why": "If you win, you have 1,075 and pass even a leader who wins and has 1,050. You need a win in any case."
    }
   ],
   "lesson": "pro-tournaments"
  },
  {
   "id": "pro-spot-early-gamble",
   "title": "Round 3 of 20",
   "about": "bet",
   "difficulty": 2,
   "line": "You have 950, two others have just won big: 1,500 and 1,400",
   "story": "The table is loud, everybody is betting 200 and more. What is your plan?",
   "options": [
    {
     "label": "All in, or I will never catch up",
     "grade": "mistake",
     "why": "It is far too early. You would lose the tournament on one hand, and you have time."
    },
    {
     "label": "Small bets, play well, watch",
     "grade": "best",
     "why": "17 rounds are left. Some of the big bettors will drop back by themselves, and then you need only one good bet."
    },
    {
     "label": "Medium bets of 100",
     "grade": "ok",
     "why": "Not wrong. But at this stage patience usually brings more than one more gambler at the table."
    }
   ],
   "lesson": "pro-tournaments"
  },
  {
   "id": "pro-spot-bank-empty",
   "title": "The bank is empty",
   "about": "table",
   "difficulty": 2,
   "line": "Home game, four players, bets of 5 chips",
   "story": "The bank has 12 chips left, and four bets of 5 are on the table. What is the fairest solution?",
   "options": [
    {
     "label": "Stop, then pass the bank on",
     "grade": "best",
     "why": "The bank must be able to pay every bet, blackjacks included. Take back the bets and let the next friend deal."
    },
    {
     "label": "Deal and hope",
     "grade": "mistake",
     "why": "If three players win, somebody goes away with nothing. That is how arguments start."
    },
    {
     "label": "Lower all bets to 1 chip",
     "grade": "ok",
     "why": "Possible, if everybody agrees before the cards come. A new bank is simpler."
    }
   ],
   "lesson": "pro-home-game"
  },
  {
   "id": "pro-spot-one-more",
   "title": "\"One more shoe\"",
   "about": "bet",
   "difficulty": 1,
   "line": "Midnight. You wanted to leave at 11 and are $15 ahead",
   "story": "You are yawning and have just miscounted a soft 17. Your friend says: \"One more shoe, we are winning!\"",
   "options": [
    {
     "label": "Cash in and go home",
     "grade": "best",
     "why": "You are tired, and the time you had set is over. A small win and a good evening: that is as good as it gets."
    },
    {
     "label": "Watch your friend play",
     "grade": "ok",
     "why": "Fine, as long as your chips stay in your pocket."
    },
    {
     "label": "One more shoe with bigger bets",
     "grade": "mistake",
     "why": "Tired, late and with more money: three bad reasons at once."
    }
   ],
   "lesson": "pro-head"
  },
  {
   "id": "pro-spot-new-casino",
   "title": "New casino, new rule",
   "about": "hard",
   "difficulty": 2,
   "rules": {
    "peek": false
   },
   "hero": [
    "6c",
    "5h"
   ],
   "up": "Kd",
   "bet": "$10",
   "story": "In this casino in Europe the dealer has only one card until everybody is done. You hold 11 against a king.",
   "options": [
    {
     "label": "Double",
     "act": "double",
     "grade": "ok",
     "why": "Right in a casino where the dealer checks first. Here it costs you about $2 of $100."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "11 cannot bust. Take at least one card."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "You checked the rules before the visit, so you know: here a late blackjack takes the doubled bet too."
    }
   ],
   "lesson": "pro-routine"
  }
 ]
});
