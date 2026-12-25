// Course 4: Soft hands and pairs
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "soft-hands-and-pairs",
 "title": "Soft hands and pairs",
 "level": "Intermediate",
 "tagline": "Where most players leave money behind.",
 "about": "Play an ace that can count 1 or 11, know which pairs to split and which never, and finish the whole strategy chart.",
 "lessons": [
  {
   "id": "soft-power",
   "title": "Why soft hands are strong",
   "summary": "A free card changes everything",
   "minutes": 5,
   "goals": [
    "Explain why a soft hand beats a hard one",
    "Know what one card does to a soft hand",
    "Know the two limits: soft 17 and soft 19"
   ],
   "keep": [
    "With soft 17 or less you never stand. With soft 19 or more you always stand.",
    "When the ace has to count 1, your hand is hard, and the rules for hard hands apply."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "An ace that counts 11 is a safety net. You can take a card without any risk of busting, and that turns weak totals into real chances."
    },
    {
     "t": "formula",
     "name": "Same total, different hand",
     "expr": "15 against a 9, for each $100 you bet",
     "lines": [
      "Hard 15, a 10 and a 5: you lose $47 on average",
      "Soft 15, an ace and a 4: you lose $11 on average"
     ]
    },
    {
     "t": "table",
     "head": [
      "Total",
      "Hard hand",
      "Soft hand"
     ],
     "rows": [
      [
       "13",
       "−$27",
       "+$12"
      ],
      [
       "14",
       "−$33",
       "+$8"
      ],
      [
       "15",
       "−$37",
       "+$4"
      ],
      [
       "16",
       "−$41",
       "−$1"
      ],
      [
       "17",
       "−$11",
       "+$6"
      ]
     ],
     "caption": "Average result for each $100 against a dealer's 7, with the best play. Every soft hand is worth more than its hard twin."
    },
    {
     "t": "h",
     "text": "What one card does"
    },
    {
     "t": "p",
     "text": "Take a soft 16, an ace and a 5. An ace to a 5 gives you 17 to 21 at once. That is 5 of 13 ranks. A 6 or higher makes the ace drop to 1, and you hold a hard 12 to 16. Nothing is lost: you had 16 before, and you may decide again."
    },
    {
     "t": "cards",
     "cards": [
      "Ac",
      "5d",
      "Th"
     ],
     "total": true,
     "caption": "You had soft 16 and got a ten. Now it is a hard 16. Against a strong dealer you hit again, against a weak one you stop here."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Two limits",
     "text": "With soft 17 or less you never stand. With soft 19 or more you always stand. Soft 18 depends on the dealer and has a lesson of its own."
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "A6",
     "up": 7,
     "hands": [
      "A2",
      "A6",
      "A7"
     ]
    },
    {
     "t": "spot",
     "id": "soft-try-fifteen",
     "title": "Ace and 4 against a 10",
     "about": "soft",
     "difficulty": 1,
     "hero": [
      "Ah",
      "4c"
     ],
     "up": "Qd",
     "bet": "$10",
     "story": "15 against a strong dealer. With a hard 15 you would sweat now.",
     "options": [
      {
       "label": "Stand",
       "act": "stand",
       "grade": "mistake",
       "why": "Standing would cost three times as much. 15 only wins if the dealer busts."
      },
      {
       "label": "Hit",
       "act": "hit",
       "grade": "best",
       "why": "No card can bust you. Take cards until you have a hard 17 or a soft 19, or a soft 18 that wants to stand."
      },
      {
       "label": "Double",
       "act": "double",
       "grade": "mistake",
       "why": "Against a 10 you want to be able to draw more than one card."
      }
     ],
     "lesson": "soft-power"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Adding too fast",
     "text": "At a noisy table an ace and a 6 quickly looks like \"17, stand\". Make it a habit: if there is an ace in your hand, say \"soft\" or \"hard\" before you say the number."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "When the hand turns hard",
     "text": "From that moment the rules for hard hands apply: stiff against weak, stand. Stiff against strong, hit."
    }
   ],
   "check": [
    {
     "q": "Why can you always hit a soft 14?",
     "options": [
      "14 is so low that nothing matters",
      "The ace can drop to 1, so no card busts you",
      "The dealer has to stop earlier"
     ],
     "answer": 1,
     "why": "The ace gives you 10 points back when you need them."
    },
    {
     "q": "You hold an ace and a 3 and get a 9. What do you have?",
     "cards": [
      "As",
      "3d",
      "9c"
     ],
     "totals": false,
     "options": [
      "23, a bust",
      "Soft 13",
      "Hard 13"
     ],
     "answer": 2,
     "why": "With the ace as 11 you would have 23. So the ace counts 1: 1 + 3 + 9 = 13."
    },
    {
     "q": "Which hand never stands?",
     "options": [
      "Soft 17",
      "Hard 17",
      "Soft 19"
     ],
     "answer": 0,
     "why": "Soft 17 always takes a card or doubles. It wins only when the dealer busts, and you can improve it for free."
    },
    {
     "q": "Which hand is worth more against a 7?",
     "options": [
      "A 10 and a 6",
      "An ace and a 5",
      "Both the same, 16 is 16"
     ],
     "answer": 1,
     "why": "Hard 16 loses $41 of $100 there, soft 16 only about $1."
    }
   ]
  },
  {
   "id": "soft-small",
   "title": "Soft 13 to 17",
   "summary": "Hit or double, never stand",
   "minutes": 6,
   "goals": [
    "Know when to double ace-2 to ace-6",
    "Explain why these doubles work",
    "Stop standing on soft 17"
   ],
   "keep": [
    "Every double ends at 6. Ace and 6 starts at 3, ace and 5 or 4 at 4, ace and 3 or 2 at 5. Otherwise hit.",
    "Never stand on soft 17. That habit alone makes the game cost twice as much."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "With an ace and a 2 up to an ace and a 6 you always want another card. The only question is if you double."
    },
    {
     "t": "table",
     "head": [
      "Your hand",
      "Double against",
      "Otherwise"
     ],
     "rows": [
      [
       "Ace and 2",
       "5, 6",
       "Hit"
      ],
      [
       "Ace and 3",
       "5, 6",
       "Hit"
      ],
      [
       "Ace and 4",
       "4, 5, 6",
       "Hit"
      ],
      [
       "Ace and 5",
       "4, 5, 6",
       "Hit"
      ],
      [
       "Ace and 6",
       "3, 4, 5, 6",
       "Hit"
      ]
     ]
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "A staircase",
     "text": "Every double ends at 6. Only the beginning moves: ace and 6 starts at 3, the next two start at 4, the last two at 5. The higher your small card, the earlier you start."
    },
    {
     "t": "h",
     "text": "Why double such a weak hand?"
    },
    {
     "t": "p",
     "text": "With 11 you double because you will probably get a strong total. Here you double because the dealer is in trouble. The dealer busts about 4 times in 10 with these cards. You take your one free card and have twice the money on the table when it happens."
    },
    {
     "t": "formula",
     "name": "Ace and 6 against a 6",
     "expr": "average win for each $100 of your first bet",
     "lines": [
      "Stand: +$1",
      "Hit: +$13",
      "Double: +$26"
     ]
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "A6",
     "up": 5,
     "hands": [
      "A2",
      "A6"
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Standing on soft 17",
     "text": "It is one of the most common mistakes at real tables. Against a 10 standing loses $42 of $100 and hitting only $20. If you always stand on soft 17, the whole game costs you twice as much."
    },
    {
     "t": "spot",
     "id": "soft-try-ace-five",
     "title": "Ace and 5 against a 4",
     "about": "soft",
     "difficulty": 2,
     "hero": [
      "Ad",
      "5s"
     ],
     "up": "4h",
     "bet": "$10",
     "story": "A soft 16. The dealer shows a 4 and will often have to draw.",
     "options": [
      {
       "label": "Hit",
       "act": "hit",
       "grade": "ok",
       "why": "A small slip. It wins $4 of $100. The doubles with ace and 2 to ace and 5 are all close."
      },
      {
       "label": "Stand",
       "act": "stand",
       "grade": "mistake",
       "why": "You would lose $20 of $100, although you could take a card without risk."
      },
      {
       "label": "Double",
       "act": "double",
       "grade": "best",
       "why": "Ace and 5 doubles against 4, 5 and 6. You win $6 of $100 on average."
      }
     ],
     "lesson": "soft-small"
    },
    {
     "t": "p",
     "text": "How much do these doubles matter? If you hit every time, it costs you about 9 cents of every $100 you bet. That is not much. Learn the ace and 6 first, because there the gain is biggest. The rest can follow."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "After a hit you may be stuck",
     "text": "You hold an ace and a 3 against a 7, hit and get a 9. That is a hard 13 against a strong card, so you hit again. A soft start is a good start, but it does not finish the hand for you."
    },
    {
     "t": "quiz",
     "q": "What do you do?",
     "cards": [
      "Ac",
      "3h"
     ],
     "up": "7s",
     "options": [
      "Stand",
      "Double",
      "Hit"
     ],
     "answer": 2,
     "why": "Ace and 3 doubles only against 5 and 6. Against a 7 you just take a card."
    }
   ],
   "check": [
    {
     "q": "What do you do?",
     "cards": [
      "Ah",
      "6d"
     ],
     "up": "3c",
     "options": [
      "Double",
      "Hit",
      "Stand"
     ],
     "answer": 0,
     "why": "Ace and 6 doubles against 3, 4, 5 and 6."
    },
    {
     "q": "What do you do?",
     "cards": [
      "As",
      "6h"
     ],
     "up": "Kd",
     "options": [
      "Stand",
      "Hit",
      "Double"
     ],
     "answer": 1,
     "why": "Soft 17 never stands. Against a 10 you do not double, so hit."
    },
    {
     "q": "What do you do?",
     "cards": [
      "Ac",
      "2s"
     ],
     "up": "6h",
     "options": [
      "Hit",
      "Stand",
      "Double"
     ],
     "answer": 2,
     "why": "Ace and 2 doubles against 5 and 6."
    },
    {
     "q": "Which dealer card do all soft doubles have in common?",
     "options": [
      "2",
      "6",
      "7"
     ],
     "answer": 1,
     "why": "Every soft double ends at 6. After that the dealer is too strong."
    }
   ]
  },
  {
   "id": "soft-eighteen",
   "title": "Soft 18",
   "summary": "The one hand that does everything",
   "minutes": 5,
   "goals": [
    "Play ace and 7 against every card",
    "Explain why 18 is not always enough",
    "Know what to do with ace and 8 or 9"
   ],
   "keep": [
    "Soft 18: stand against 2, 7 and 8, double against 3 to 6, hit against 9, 10 and ace.",
    "If you forget the row, remember the 9: from there on soft 18 takes a card."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "An ace and a 7 is the most interesting hand on the chart. It stands, doubles or hits, depending on the dealer's card. Most players only know the first one."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Soft 18",
     "text": "Stand against 2, 7 and 8. Double against 3 to 6. Hit against 9, 10 and ace."
    },
    {
     "t": "table",
     "head": [
      "Dealer shows",
      "Stand",
      "Double",
      "Hit"
     ],
     "rows": [
      [
       "2",
       "+$12",
       "+$12",
       "+$6"
      ],
      [
       "4",
       "+$18",
       "+$25",
       "+$13"
      ],
      [
       "6",
       "+$28",
       "+$38",
       "+$19"
      ],
      [
       "7",
       "+$40",
       "+$23",
       "+$17"
      ],
      [
       "8",
       "+$11",
       "−$3",
       "+$4"
      ],
      [
       "9",
       "−$18",
       "−$29",
       "−$10"
      ],
      [
       "10",
       "−$18",
       "−$35",
       "−$14"
      ],
      [
       "Ace",
       "−$10",
       "−$37",
       "−$10"
      ]
     ],
     "caption": "Average result for each $100 bet, 6 decks, dealer stands on soft 17."
    },
    {
     "t": "h",
     "text": "Why hit an 18?"
    },
    {
     "t": "p",
     "text": "Against a 9, a 10 or an ace the dealer often ends with 19 or 20. Your 18 is behind. A card cannot bust you. An ace, 2 or 3 improves you, and a ten leaves you at 18 again. Only 4 to 9 make it worse, and then you may draw once more."
    },
    {
     "t": "p",
     "text": "Against 3 to 6 you are ahead already and the dealer is weak. That is the time for a second bet. Against a 7 and an 8 you simply keep what you have, because 18 beats 17 and at least ties another 18."
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "A7",
     "up": 9,
     "hands": [
      "A7"
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "\"Never hit 18\"",
     "text": "You will hear this at every table. It is right for hard hands. With an ace and a 7 against a 9 it costs you about $8 of every $100."
    },
    {
     "t": "spot",
     "id": "soft-try-eighteen",
     "title": "Soft 18 against a 10",
     "about": "soft",
     "difficulty": 2,
     "hero": [
      "As",
      "7d"
     ],
     "up": "Jc",
     "bet": "$10",
     "story": "You hold 18. The dealer shows a jack and has no blackjack. Your neighbor nods: \"Nice hand.\"",
     "options": [
      {
       "label": "Hit",
       "act": "hit",
       "grade": "best",
       "why": "You lose $14 of $100 on average, and standing loses $18. The hand is less nice than it looks."
      },
      {
       "label": "Stand",
       "act": "stand",
       "grade": "mistake",
       "why": "Against a 10 the dealer has 19 or more in over half of the rounds. 18 is behind."
      },
      {
       "label": "Double",
       "act": "double",
       "grade": "mistake",
       "why": "Never double when you are behind."
      }
     ],
     "lesson": "soft-eighteen"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Going on after the hit",
     "text": "You hit ace and 7 against a 9 and get a 5. That makes a hard 13. It looks like a disaster, but it is part of the plan: 13 against a 9 is a hit, so you go on. The average already includes these cases."
    },
    {
     "t": "p",
     "text": "Ace and 8 is a soft 19, ace and 9 a soft 20. Both stand against everything. They are strong enough, and there is little to gain."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "If you forget the row",
     "text": "Remember the 9. Against 9 and higher soft 18 takes a card, below that it does not. The doubles against 3 to 6 are a bonus that you can add later."
    }
   ],
   "check": [
    {
     "q": "What do you do?",
     "cards": [
      "Ah",
      "7s"
     ],
     "up": "9d",
     "options": [
      "Stand",
      "Hit",
      "Double"
     ],
     "answer": 1,
     "why": "Soft 18 hits against 9, 10 and ace."
    },
    {
     "q": "What do you do?",
     "cards": [
      "Ad",
      "7c"
     ],
     "up": "7h",
     "options": [
      "Stand",
      "Hit",
      "Double"
     ],
     "answer": 0,
     "why": "Your 18 beats a 17, and that is where a 7 ends most often."
    },
    {
     "q": "What do you do?",
     "cards": [
      "Ac",
      "7h"
     ],
     "up": "5s",
     "options": [
      "Hit",
      "Stand",
      "Double"
     ],
     "answer": 2,
     "why": "Against 3, 4, 5 and 6 you want more money on the table."
    },
    {
     "q": "What do you do?",
     "cards": [
      "As",
      "8d"
     ],
     "up": "Th",
     "options": [
      "Double",
      "Stand",
      "Hit"
     ],
     "answer": 1,
     "why": "Soft 19 stands against every card."
    }
   ]
  },
  {
   "id": "pair-why",
   "title": "How splitting works",
   "summary": "One pair, two bets, two hands",
   "minutes": 5,
   "goals": [
    "Split a pair step by step",
    "Know the special rules for aces",
    "Name three reasons to split"
   ],
   "keep": [
    "A split costs a second bet and makes two hands. Two split aces usually get one card each.",
    "A pair is an offer. Take it when two hands are better than one."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "If your first two cards have the same value, you may split them. You add a second bet and play each card as a hand of its own. Done right, it repairs bad hands and makes good ones bigger."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Add a second bet",
       "text": "Exactly as big as the first one, placed beside it."
      },
      {
       "title": "The dealer separates the cards",
       "text": "Each one gets a new second card, and now you have two hands."
      },
      {
       "title": "You play the first hand to its end",
       "text": "Hit, stand, and at most tables also double. Then you play the second."
      },
      {
       "title": "The same card again?",
       "text": "Then you can usually split once more, often up to four hands."
      }
     ]
    },
    {
     "t": "round",
     "dealer": [
      "6h",
      "Tc",
      "7s"
     ],
     "hands": [
      {
       "name": "Hand 1",
       "cards": [
        "8d",
        "3c",
        "Kh"
       ],
       "result": "win",
       "pays": "+$20, doubled"
      },
      {
       "name": "Hand 2",
       "cards": [
        "8s",
        "Tc"
       ],
       "result": "win",
       "pays": "+$10"
      }
     ],
     "caption": "You split two 8s against a 6. The first 8 gets a 3, so you double the 11 and draw a king. The second 8 gets a ten and stands. The dealer busts with 23."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Resplit",
       "def": "To split again when a split hand gets another card of the same value."
      },
      {
       "term": "Double after split",
       "def": "The right to double a hand that came from a split. Short form: DAS. Good for you."
      }
     ]
    },
    {
     "t": "p",
     "text": "**Aces are special.** After splitting two aces you usually get only one card on each, and that is it. A ten on an ace makes 21, but it counts as an ordinary 21 and pays 1 to 1. Splitting aces is still one of the best moves in the game."
    },
    {
     "t": "h",
     "text": "Three reasons to split"
    },
    {
     "t": "list",
     "items": [
      "**Repair.** Two 8s are a terrible 16. Apart, each 8 is a fair start.",
      "**Attack.** Two aces are only 12. Apart, each one starts with 11.",
      "**Defend.** Against a 10 two 8s still lose, but less than one 16 does."
     ]
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "88",
     "up": 10,
     "hands": [
      "88",
      "AA",
      "22"
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Splitting every pair because it is fun",
     "text": "A player who splits every pair loses about $3.80 more of every $100 bet. A pair is an offer. You take it when two hands are better than one."
    },
    {
     "t": "p",
     "text": "Tables differ. Some casinos, many in Germany for example, let you split only once. Some do not allow a double after a split. The course about rules shows what that costs."
    },
    {
     "t": "quiz",
     "q": "You split two aces and get a king and a 4. What happens now?",
     "options": [
      "You may hit the ace with the 4",
      "You have 21 and a soft 15, and both stay as they are",
      "You win 3 to 2 with the first hand"
     ],
     "answer": 1,
     "why": "Split aces get one card each. The 21 pays 1 to 1, and the 15 has to hope that the dealer busts."
    }
   ],
   "check": [
    {
     "q": "You bet $10 and split. How much do you have on the table now?",
     "options": [
      "$10",
      "$15",
      "$20"
     ],
     "answer": 2,
     "why": "The second hand needs its own bet of the same size."
    },
    {
     "q": "Which of these hands may you split?",
     "options": [
      "A king and a jack",
      "An ace and a 10",
      "A 6 and a 7"
     ],
     "answer": 0,
     "why": "Both count 10, so most casinos let you split them. You should not, but you may."
    },
    {
     "q": "Why do you split 8s against a 10, although both hands will often lose?",
     "options": [
      "Two hands always win more",
      "It loses less than playing one 16",
      "The dealer has to stop earlier"
     ],
     "answer": 1,
     "why": "One 16 loses about $54 of $100. Two hands with an 8 lose about $48 together."
    },
    {
     "q": "What does DAS mean?",
     "options": [
      "The dealer always stands",
      "You may double after a split",
      "Double or split, never both"
     ],
     "answer": 1,
     "why": "Double after split. With this rule small pairs are worth splitting more often."
    }
   ]
  },
  {
   "id": "pair-always-never",
   "title": "Always and never",
   "summary": "Four pairs without any thinking",
   "minutes": 6,
   "goals": [
    "Always split aces and 8s",
    "Never split tens and 5s",
    "Explain each of the four"
   ],
   "keep": [
    "Always split aces and 8s. Never split tens and 5s.",
    "Two tens against a weak dealer are already winning. Leave them together."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Four pairs are always played the same way, whatever the dealer shows. They are the ones where a mistake costs most."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Four pairs",
     "text": "Always split aces and 8s. Never split tens and 5s."
    },
    {
     "t": "table",
     "head": [
      "Pair",
      "Together",
      "Split",
      "So"
     ],
     "rows": [
      [
       "Aces against a 6",
       "+$19",
       "+$68",
       "Split"
      ],
      [
       "Aces against a 10",
       "−$7",
       "+$18",
       "Split"
      ],
      [
       "8s against a 7",
       "−$41",
       "+$32",
       "Split"
      ],
      [
       "8s against a 10",
       "−$54",
       "−$48",
       "Split"
      ],
      [
       "Tens against a 6",
       "+$70",
       "+$57",
       "Stand"
      ],
      [
       "5s against a 6",
       "+$60",
       "+$14",
       "Double"
      ]
     ],
     "caption": "Average result for each $100 of your first bet, 6 decks. \"Together\" is the best way to play the pair without a split."
    },
    {
     "t": "p",
     "text": "**Aces.** Together they are 12. Apart, each one starts with 11, the best start there is. **8s.** Together they are 16, the worst total. Apart, an 8 often becomes 18."
    },
    {
     "t": "p",
     "text": "**Tens.** 20 wins about 7 times in 10 and rarely loses. Split, you trade it for two hands that are good, but not that good. **5s.** Two 5s are a 10. Play them like any other 10: double against 2 to 9, otherwise hit."
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "TT",
     "up": 6,
     "hands": [
      "AA",
      "88",
      "TT"
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Splitting tens against a 6",
     "text": "It looks clever, because the dealer is weak. But you are already winning $70 of every $100. If you split tens against all weak cards, your game costs three times as much."
    },
    {
     "t": "spot",
     "id": "pair-try-eights",
     "title": "8s against a 10",
     "about": "pair",
     "difficulty": 2,
     "hero": [
      "8d",
      "8c"
     ],
     "up": "Kh",
     "bet": "$20",
     "story": "You know that 16 is bad and a king is strong. A second $20 bet feels like throwing good money after bad.",
     "options": [
      {
       "label": "Hit",
       "act": "hit",
       "grade": "mistake",
       "why": "One 16 against a king loses $54 of $100. More than 6 of 10 cards bust you."
      },
      {
       "label": "Stand",
       "act": "stand",
       "grade": "mistake",
       "why": "You win only when the dealer busts, 23 times in 100."
      },
      {
       "label": "Split",
       "act": "split",
       "grade": "best",
       "why": "It loses $48 of $100, and every other way loses more. It feels wrong because two bets are out there, and it is still the cheapest choice."
      }
     ],
     "lesson": "pair-always-never"
    },
    {
     "t": "quiz",
     "q": "What do you do?",
     "cards": [
      "5h",
      "5d"
     ],
     "up": "8c",
     "options": [
      "Split",
      "Double",
      "Hit"
     ],
     "answer": 1,
     "why": "Two 5s are a 10, and 10 doubles against 2 to 9. Splitting would turn one strong start into two weak ones."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "Even against an ace",
     "text": "Aces and 8s are split against an ace as well. The dealer has checked and has no blackjack, so your second bet is not lost from the start. In casinos where the dealer takes the second card last, that is different. The rules course explains it."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Four pairs, one line",
     "text": "\"Aces and eights apart, tens and fives together.\" If you remember only this about pairs, you already have most of what splitting is worth."
    }
   ],
   "check": [
    {
     "q": "What do you do?",
     "cards": [
      "As",
      "Ad"
     ],
     "up": "9h",
     "options": [
      "Split",
      "Hit",
      "Stand"
     ],
     "answer": 0,
     "why": "Aces are always split. Together they are a poor 12."
    },
    {
     "q": "What do you do?",
     "cards": [
      "Kd",
      "Ts"
     ],
     "up": "5c",
     "options": [
      "Split",
      "Double",
      "Stand"
     ],
     "answer": 2,
     "why": "Never split tens. You already hold 20."
    },
    {
     "q": "What do you do?",
     "cards": [
      "5s",
      "5c"
     ],
     "up": "Qd",
     "options": [
      "Split",
      "Hit",
      "Double"
     ],
     "answer": 1,
     "why": "Two 5s are a 10. Against a 10 you do not double, so take a card."
    },
    {
     "q": "What do you do?",
     "cards": [
      "8s",
      "8h"
     ],
     "up": "6d",
     "options": [
      "Hit",
      "Stand",
      "Split"
     ],
     "answer": 2,
     "why": "8s are always split. Against a 6 this is a good hand now."
    }
   ]
  },
  {
   "id": "pair-small",
   "title": "Small pairs",
   "summary": "2s, 3s, 4s, 6s and 7s",
   "minutes": 5,
   "goals": [
    "Know against which cards small pairs are split",
    "Know what changes without a double after a split",
    "Play the pair as a normal hand otherwise"
   ],
   "keep": [
    "Split 2s, 3s and 7s against 2 to 7, 6s against 2 to 6, and 4s only against 5 and 6.",
    "If the chart does not say split, add the two cards and play the total."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Small pairs are weak hands, however you play them. Splitting is right when the dealer's card is weak enough to carry a second bet."
    },
    {
     "t": "table",
     "head": [
      "Pair",
      "Together it is",
      "Split against"
     ],
     "rows": [
      [
       "2s",
       "4",
       "2 to 7"
      ],
      [
       "3s",
       "6",
       "2 to 7"
      ],
      [
       "4s",
       "8",
       "5 and 6 only"
      ],
      [
       "6s",
       "12",
       "2 to 6"
      ],
      [
       "7s",
       "14",
       "2 to 7"
      ]
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "One line for most of them",
     "text": "Split 2s, 3s, 6s and 7s against weak cards. Add the 7, except for the 6s. Leave 4s alone, apart from 5 and 6."
    },
    {
     "t": "p",
     "text": "Why up to 7 with 2s, 3s and 7s? A dealer's 7 often stops at 17, and that is easy to reach. Two 7s against a 7 are the clearest case. Together they lose $33 of $100, split only $5."
    },
    {
     "t": "formula",
     "name": "Two 2s against a 6",
     "expr": "average result for each $100 of your first bet",
     "lines": [
      "Hit: +$2",
      "Split: +$24",
      "The dealer busts 42 times in 100, and then both hands win"
     ]
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "22",
     "up": 7,
     "hands": [
      "22",
      "88"
     ]
    },
    {
     "t": "h",
     "text": "When you may not double after a split"
    },
    {
     "t": "p",
     "text": "Part of the gain comes from the hands you can double after the split. Without that right you split less. 2s and 3s only against 4 to 7, 6s against 3 to 6, and 4s never. The chart in the library changes when you switch the rule off."
    },
    {
     "t": "p",
     "text": "Against all other cards the pair is an ordinary hand. Two 6s against a 7 are a hard 12, so hit. Two 7s against a 10 are a 14, so hit as well. Two 4s are an 8 and always hit, apart from the two splits."
    },
    {
     "t": "spot",
     "id": "pair-try-sixes",
     "title": "6s against a 3",
     "about": "pair",
     "difficulty": 2,
     "hero": [
      "6s",
      "6h"
     ],
     "up": "3d",
     "bet": "$10",
     "story": "Two 6s make 12. You remember that 12 hits against a 3. But this is a pair.",
     "options": [
      {
       "label": "Hit",
       "act": "hit",
       "grade": "mistake",
       "why": "Right for a normal 12. With a pair you have a better move."
      },
      {
       "label": "Split",
       "act": "split",
       "grade": "best",
       "why": "It loses $10 of $100, a hit loses $23. Look at the pair first, then at the total."
      },
      {
       "label": "Stand",
       "act": "stand",
       "grade": "mistake",
       "why": "It loses about $25 of $100. 12 only wins when the dealer busts."
      }
     ],
     "lesson": "pair-small"
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Forgetting that the pair is also a total",
     "text": "If the chart does not say split, do not freeze. Add the two cards and play the total. Many players stand on two 7s against a 10, because they are thinking about splitting only."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Learn them last",
     "text": "Small pairs come rarely, and the differences are small. Get the always and never pairs right first, then the 7s and 6s, then the rest."
    }
   ],
   "check": [
    {
     "q": "What do you do?",
     "cards": [
      "7d",
      "7s"
     ],
     "up": "5h",
     "options": [
      "Stand",
      "Split",
      "Hit"
     ],
     "answer": 1,
     "why": "7s are split against 2 to 7."
    },
    {
     "q": "What do you do?",
     "cards": [
      "6c",
      "6d"
     ],
     "up": "7s",
     "options": [
      "Split",
      "Stand",
      "Hit"
     ],
     "answer": 2,
     "why": "6s are split only against 2 to 6. Against a 7 play the 12: hit."
    },
    {
     "q": "What do you do?",
     "cards": [
      "4h",
      "4s"
     ],
     "up": "3c",
     "options": [
      "Hit",
      "Split",
      "Double"
     ],
     "answer": 0,
     "why": "4s are split only against 5 and 6. Two 4s are an 8, so hit."
    },
    {
     "q": "What do you do?",
     "cards": [
      "3h",
      "3c"
     ],
     "up": "6s",
     "options": [
      "Hit",
      "Split",
      "Stand"
     ],
     "answer": 1,
     "why": "2s and 3s are split against 2 to 7."
    }
   ]
  },
  {
   "id": "pair-nines",
   "title": "Pairs that depend",
   "summary": "Why 9s stay together against a 7",
   "minutes": 5,
   "goals": [
    "Play 9s against every card",
    "Ask what your total can beat",
    "Know the three questions for any pair"
   ],
   "keep": [
    "Nines stay home against 7, 10 and ace. Against everything else they are split.",
    "Ask what your total can beat before you break it up."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Two 9s are 18 already. You split them anyway against most cards, and leave them alone against three. No other pair shows better how to think about a split."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "A pair of 9s",
     "text": "Split against 2 to 6, 8 and 9. Stand against 7, 10 and ace."
    },
    {
     "t": "table",
     "head": [
      "Dealer shows",
      "Stand",
      "Split",
      "Best"
     ],
     "rows": [
      [
       "6",
       "+$28",
       "+$46",
       "Split"
      ],
      [
       "7",
       "+$40",
       "+$37",
       "Stand"
      ],
      [
       "8",
       "+$10",
       "+$23",
       "Split"
      ],
      [
       "9",
       "−$19",
       "−$8",
       "Split"
      ],
      [
       "10",
       "−$17",
       "−$29",
       "Stand"
      ],
      [
       "Ace",
       "−$9",
       "−$12",
       "Stand"
      ]
     ],
     "caption": "Average result for each $100 of your first bet, 6 decks."
    },
    {
     "t": "h",
     "text": "The surprise at 7"
    },
    {
     "t": "p",
     "text": "With a 7 the dealer ends with exactly 17 in 37 of 100 rounds. Your 18 beats that by one point. You are in great shape, so keep it. Against an 8 the dealer often has 18 too, and a tie wins nothing. There two hands that start with a 9 are better."
    },
    {
     "t": "widget",
     "id": "ev",
     "hand": "99",
     "up": 7,
     "hands": [
      "99"
     ]
    },
    {
     "t": "p",
     "text": "Against a 9 you are behind with 18, and splitting makes the loss smaller. Against a 10 and an ace you are behind as well, but there two bets would only lose more. You stand and hope."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "What does my total beat?",
       "text": "18 beats 17. 16 beats nothing. 20 beats almost everything."
      },
      {
       "title": "Is each card alone a better start?",
       "text": "An 8 is better than a 16. A 5 is worse than a 10."
      },
      {
       "title": "Is the dealer weak enough for a second bet?",
       "text": "Against 2 to 6 usually yes, against a 10 or an ace only for aces and 8s."
      }
     ]
    },
    {
     "t": "spot",
     "id": "pair-try-nines",
     "title": "9s against an 8",
     "about": "pair",
     "difficulty": 2,
     "hero": [
      "9h",
      "9s"
     ],
     "up": "8d",
     "bet": "$10",
     "story": "You have 18. The dealer shows an 8 and may well have 18 too.",
     "options": [
      {
       "label": "Split",
       "act": "split",
       "grade": "best",
       "why": "It wins $23 of $100. A 9 against an 8 is ahead, and you play it twice."
      },
      {
       "label": "Stand",
       "act": "stand",
       "grade": "mistake",
       "why": "It wins $10 of $100. Too many rounds end in a push."
      },
      {
       "label": "Hit",
       "act": "hit",
       "grade": "mistake",
       "why": "10 of 13 ranks bust a hard 18."
      }
     ],
     "lesson": "pair-nines"
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "The 4s ask the same question",
     "text": "Two 4s are 8, a fair start that likes to catch a ten. Split, you get two hands that begin with a 4. That is worse, unless the dealer shows a 5 or a 6 and you may double after the split."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Splitting 9s against a 10",
     "text": "It looks like courage. You would have two bets against a strong card, and each 9 often becomes 19 at best. It costs you $12 more of every $100."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "A sentence for the 9s",
     "text": "\"Nines stay home on seven, ten and ace.\" Everything else is a split."
    }
   ],
   "check": [
    {
     "q": "What do you do?",
     "cards": [
      "9c",
      "9d"
     ],
     "up": "7s",
     "options": [
      "Split",
      "Stand",
      "Hit"
     ],
     "answer": 1,
     "why": "The dealer often ends with 17, and your 18 beats it."
    },
    {
     "q": "What do you do?",
     "cards": [
      "9s",
      "9h"
     ],
     "up": "9c",
     "options": [
      "Stand",
      "Hit",
      "Split"
     ],
     "answer": 2,
     "why": "Against a 9 your 18 is behind. Two hands that start with a 9 lose less."
    },
    {
     "q": "What do you do?",
     "cards": [
      "9d",
      "9c"
     ],
     "up": "4h",
     "options": [
      "Split",
      "Stand",
      "Double"
     ],
     "answer": 0,
     "why": "9s are split against every weak card."
    },
    {
     "q": "Why do you stand with 9s against a 10?",
     "options": [
      "18 usually wins there",
      "Two bets would lose even more",
      "The casino does not allow the split"
     ],
     "answer": 1,
     "why": "You are behind either way. One bet loses $17 of $100, two hands lose $29."
    }
   ]
  },
  {
   "id": "pair-chart",
   "title": "The whole chart",
   "summary": "Every hand you can be dealt",
   "minutes": 6,
   "goals": [
    "Use the complete chart",
    "Go through the four questions in order",
    "Know what changes when the dealer hits soft 17"
   ],
   "keep": [
    "Ask four questions in this order: surrender, split, double, hit or stand.",
    "Where the dealer hits soft 17, six squares change. Everything else stays the same."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "This is the complete strategy: hard hands, soft hands and pairs, 28 rows for everything you can be dealt. You already know the reason behind each part."
    },
    {
     "t": "widget",
     "id": "strategy-chart",
     "part": "all"
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Surrender?",
       "text": "16 against a 9, a 10 and an ace, 15 against a 10. Never a pair of 8s."
      },
      {
       "title": "Split?",
       "text": "Only with a pair. Look for the pair before you add up."
      },
      {
       "title": "Double?",
       "text": "9 to 11, or a soft hand against a weak card."
      },
      {
       "title": "Hit or stand?",
       "text": "If none of the first three fits, this is what is left."
      }
     ]
    },
    {
     "t": "list",
     "items": [
      "Soft 17 and less: hit or double, never stand.",
      "Soft 18: stand against 2, 7 and 8, double against 3 to 6, hit against 9 and higher.",
      "Soft 19 and 20: stand.",
      "Aces and 8s: always split. Tens and 5s: never.",
      "2s, 3s and 7s: split against 2 to 7. 6s: against 2 to 6. 4s: against 5 and 6.",
      "9s: split, but stand against 7, 10 and ace."
     ]
    },
    {
     "t": "p",
     "text": "Played without mistakes, this chart leaves the casino about 0.4% at a good table. That is 40 cents of every $100 you bet, less than in almost any other casino game."
    },
    {
     "t": "quiz",
     "q": "What does the chart say?",
     "cards": [
      "Ad",
      "7h"
     ],
     "up": "Ac",
     "options": [
      "Stand",
      "Hit",
      "Double"
     ],
     "answer": 1,
     "why": "Soft 18 against an ace: hit. It is close, but a free card is worth a little more than standing."
    },
    {
     "t": "quiz",
     "q": "And here?",
     "cards": [
      "6h",
      "6s"
     ],
     "up": "4d",
     "options": [
      "Hit",
      "Stand",
      "Split"
     ],
     "answer": 2,
     "why": "Look for the pair first. 6s are split against 2 to 6."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "If the dealer hits soft 17",
     "text": "Six squares change. Double 11 against an ace, ace and 7 against a 2, and ace and 8 against a 6. With surrender also give up 15, 17 and a pair of 8s against an ace. Everything else stays the same."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Learning everything in one evening",
     "text": "The chart has 280 squares, and most of them belong to a few big blocks. Take one part per day and mix them at the end. The drill \"All hands\" throws everything at you in random order."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Take the chart with you",
     "text": "Many casinos let you use a small strategy card at the table. Ask the dealer first and keep it off the felt. Nobody will laugh at you, and it saves you money while you are still learning."
    }
   ],
   "check": [
    {
     "q": "What do you do?",
     "cards": [
      "As",
      "7c"
     ],
     "up": "4s",
     "options": [
      "Double",
      "Stand",
      "Hit"
     ],
     "answer": 0,
     "why": "Soft 18 against 3 to 6 is a double."
    },
    {
     "q": "What do you do?",
     "cards": [
      "Qh",
      "Jd"
     ],
     "up": "6c",
     "options": [
      "Split",
      "Stand",
      "Hit"
     ],
     "answer": 1,
     "why": "20 stays together, against every card."
    },
    {
     "q": "What do you do?",
     "cards": [
      "2h",
      "2d"
     ],
     "up": "7c",
     "options": [
      "Stand",
      "Split",
      "Hit"
     ],
     "answer": 1,
     "why": "2s are split against 2 to 7."
    },
    {
     "q": "In which order do you ask?",
     "options": [
      "Hit or stand, double, split, surrender",
      "Surrender, split, double, hit or stand",
      "Double, surrender, hit or stand, split"
     ],
     "answer": 1,
     "why": "The rare moves come first, because they are only possible at the start of a hand."
    },
    {
     "q": "What do you do?",
     "cards": [
      "8d",
      "6h"
     ],
     "up": "Tc",
     "options": [
      "Stand",
      "Double",
      "Hit"
     ],
     "answer": 2,
     "why": "A hard 14 against a 10 takes a card. It is not a hand to surrender."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "soft-spot-ace-six",
   "title": "Soft 17 against a 3",
   "about": "soft",
   "difficulty": 2,
   "hero": [
    "Ac",
    "6s"
   ],
   "up": "3h",
   "bet": "$10",
   "story": "17, and the dealer shows a weak card. The player next to you stands on every 17.",
   "options": [
    {
     "label": "Double",
     "act": "double",
     "grade": "best",
     "why": "Ace and 6 doubles against 3 to 6. It wins $6 of $100, because the dealer is weak and no card can bust you."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "ok",
     "why": "It wins $3 of $100. Fine, but you leave a little on the table."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "A soft 17 only wins when the dealer busts. You lose $11 of $100 and could draw for free."
    }
   ],
   "lesson": "soft-small"
  },
  {
   "id": "soft-spot-eighteen-nine",
   "title": "Eighteen against a 9",
   "about": "soft",
   "difficulty": 2,
   "hero": [
    "Ah",
    "7d"
   ],
   "up": "9s",
   "bet": "$20",
   "story": "Your hand looks finished. The dealer shows a 9.",
   "options": [
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "The dealer ends with 19 in 35 of 100 rounds. Standing loses $18 of $100."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "You are behind, and with only one card. That costs almost $30 of $100."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "It loses $10 of $100, a lot less. An ace, 2 or 3 improves you, and a ten changes nothing."
    }
   ],
   "lesson": "soft-eighteen"
  },
  {
   "id": "soft-spot-ace-two",
   "title": "Ace and 2 against an 8",
   "about": "soft",
   "difficulty": 1,
   "hero": [
    "As",
    "2c"
   ],
   "up": "8h",
   "bet": "$10",
   "story": "A soft 13. Not much, but the ace gives you room.",
   "options": [
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "Ace and 2 doubles only against 5 and 6. Against an 8 one card is too few."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "Take cards until you have something. You are even a small favorite here."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "13 beats nothing. You would lose half of your bet on average."
    }
   ],
   "lesson": "soft-small"
  },
  {
   "id": "soft-spot-nineteen",
   "title": "Ace and 8 against a 6",
   "about": "soft",
   "difficulty": 2,
   "hero": [
    "Ad",
    "8c"
   ],
   "up": "6s",
   "bet": "$10",
   "story": "The dealer stands on all 17s. You hold a soft 19 and wonder about a double.",
   "options": [
    {
     "label": "Double",
     "act": "double",
     "grade": "ok",
     "why": "Almost as good, $48 of $100. At a table where the dealer hits soft 17, it would even be right."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "best",
     "why": "You win $49 of $100 with a finished hand. Nothing beats that here."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "If you want a card, double. But 19 does not need one."
    }
   ],
   "lesson": "soft-eighteen"
  },
  {
   "id": "pair-spot-aces",
   "title": "Aces against a 10",
   "about": "pair",
   "difficulty": 1,
   "hero": [
    "Ah",
    "As"
   ],
   "up": "Td",
   "bet": "$20",
   "story": "The dealer has checked and has no blackjack. You look at two aces.",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "Together they are a soft 12, and you lose $7 of $100 on average."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "One card on a 12 is a weak plan. Splitting puts the same money on two much better hands."
    },
    {
     "label": "Split",
     "act": "split",
     "grade": "best",
     "why": "Each ace starts with 11. You win $18 of $100, even though each one gets only one card."
    }
   ],
   "lesson": "pair-always-never"
  },
  {
   "id": "pair-spot-tens",
   "title": "A great hand gets tempting",
   "about": "pair",
   "difficulty": 1,
   "hero": [
    "Ks",
    "Qc"
   ],
   "up": "6h",
   "bet": "$20",
   "story": "The dealer shows a 6. \"Now is the time to split!\" says someone behind you.",
   "options": [
    {
     "label": "Stand",
     "act": "stand",
     "grade": "best",
     "why": "You win $70 of $100. There are few better moments in this game."
    },
    {
     "label": "Split",
     "act": "split",
     "grade": "mistake",
     "why": "It wins too, but $13 less of every $100. You swap one excellent hand for two good ones."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "Every card except an ace busts you, with double the money."
    }
   ],
   "lesson": "pair-always-never"
  },
  {
   "id": "pair-spot-fives",
   "title": "5s against an 8",
   "about": "pair",
   "difficulty": 1,
   "hero": [
    "5c",
    "5s"
   ],
   "up": "8d",
   "bet": "$10",
   "story": "A pair of 5s, and a dealer's card in the middle.",
   "options": [
    {
     "label": "Split",
     "act": "split",
     "grade": "mistake",
     "why": "Two hands that begin with a 5 are two bad hands. You would turn a win into a loss."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "You win $20 of $100. A double wins $29."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "best",
     "why": "Forget the pair and see a 10. It doubles against 2 to 9."
    }
   ],
   "lesson": "pair-always-never"
  },
  {
   "id": "pair-spot-nines-seven",
   "title": "9s against a 7",
   "about": "pair",
   "difficulty": 2,
   "hero": [
    "9d",
    "9h"
   ],
   "up": "7c",
   "bet": "$10",
   "story": "You usually split 9s. The dealer shows a 7.",
   "options": [
    {
     "label": "Split",
     "act": "split",
     "grade": "ok",
     "why": "It still wins $37 of $100. Standing wins $40, so the slip is small."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "best",
     "why": "The dealer ends with 17 more often than with anything else, and 18 beats it."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "A hard 18 busts with 10 of 13 ranks."
    }
   ],
   "lesson": "pair-nines"
  },
  {
   "id": "pair-spot-eights-ace",
   "title": "8s against an ace",
   "about": "pair",
   "difficulty": 3,
   "rules": {
    "ls": true
   },
   "hero": [
    "8c",
    "8h"
   ],
   "up": "Ad",
   "bet": "$20",
   "story": "The dealer has checked: no blackjack. Surrender is allowed at this table.",
   "options": [
    {
     "label": "Split",
     "act": "split",
     "grade": "best",
     "why": "You lose $36 of $100 on average. That is clearly less than the $50 of a surrender."
    },
    {
     "label": "Surrender",
     "act": "surrender",
     "grade": "mistake",
     "why": "Right for a 16 made of 10 and 6. With 8s you have something better."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "16 against an ace loses more than half of the bet."
    }
   ],
   "lesson": "pair-always-never"
  },
  {
   "id": "soft-spot-three-cards",
   "title": "Ace, 3 and 3",
   "about": "soft",
   "difficulty": 2,
   "hero": [
    "As",
    "3d",
    "3h"
   ],
   "up": "Qc",
   "bet": "$10",
   "story": "You started with an ace and a 3 and got another 3. That makes 17. Now what?",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "The number of cards does not matter. A soft 17 takes another one, because nothing can bust it."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "It is still a soft 17. Standing loses $42 of $100 against a 10."
    }
   ],
   "lesson": "soft-small"
  }
 ]
});
