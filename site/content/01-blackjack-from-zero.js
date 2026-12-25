// Course 1: Blackjack from zero
(window.School = window.School || { courses: [], glossary: [] }).courses.push({
 "id": "blackjack-from-zero",
 "title": "Blackjack from zero",
 "level": "Beginner",
 "tagline": "Never played? Start here.",
 "about": "Learn the game from the first card: what hands are worth, how a round runs, what you may do and what it pays. Afterwards you can sit down at a table and follow everything.",
 "lessons": [
  {
   "id": "start-goal",
   "title": "Beat the dealer",
   "summary": "What you are trying to do, in one sentence",
   "minutes": 5,
   "goals": [
    "Say what the goal of blackjack is",
    "Know what every card counts",
    "Understand where the casino's profit comes from"
   ],
   "keep": [
    "Beat the dealer's total without going over 21. You do not have to get near 21.",
    "If you bust, your bet is gone at once, even if the dealer busts later. That detail is the casino's profit."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Blackjack is a game between you and the dealer. Everybody else at the table plays their own game against the same dealer. You win when your hand beats the dealer's hand without going over 21."
    },
    {
     "t": "h",
     "text": "What the cards count"
    },
    {
     "t": "values"
    },
    {
     "t": "h",
     "text": "The higher total wins, up to 21"
    },
    {
     "t": "p",
     "text": "Add up what your cards count, and you have your total. You start with 2 cards, and so does the dealer. You may take more cards, one at a time, for as long as you like. When you are happy with your total, the dealer plays. The dealer has no choice: with 16 or less the dealer takes a card, with 17 or more the dealer stops. Then the two totals are compared."
    },
    {
     "t": "round",
     "dealer": [
      "Ts",
      "8d"
     ],
     "hero": [
      "Kh",
      "9c"
     ],
     "result": "win",
     "pays": "+$10",
     "caption": "A king counts 10, so you have 19. The dealer has 18. Your $10 bet wins $10."
    },
    {
     "t": "p",
     "text": "If you go over 21, you **bust**. Your cards are taken away and your bet is lost at once. The dealer can bust too, and then every player who is still in the round wins."
    },
    {
     "t": "round",
     "dealer": [
      "6h",
      "Td",
      "9c"
     ],
     "hero": [
      "Ts",
      "3d"
     ],
     "result": "win",
     "pays": "+$10",
     "caption": "You stopped with 13. The dealer had 16, had to take a card and got a 9. That makes 25, so the dealer busts and you win."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Dealer",
       "def": "The person who deals the cards and plays for the casino."
      },
      {
       "term": "Bust",
       "def": "To go over 21. The hand loses at once."
      },
      {
       "term": "Push",
       "def": "You and the dealer have the same total. Nobody wins, and you keep your bet."
      },
      {
       "term": "Blackjack",
       "def": "An ace and a card worth 10 as your first two cards. That is 21 at once. It is the best hand in the game and pays extra."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Trying to get to 21",
     "text": "Most hands never come near 21, and they do not have to. In the second example 13 was enough. The better question is: what gives me the best chance against this dealer?"
    },
    {
     "t": "quiz",
     "q": "You stopped with 15. The dealer turns over a 10 and a 6, has to take a card and gets an 8. What happens?",
     "cards": [
      "Td",
      "5c"
     ],
     "dealer": [
      "Th",
      "6s",
      "8d"
     ],
     "options": [
      "You lose, because 15 is too low",
      "You win, because the dealer busts",
      "Nobody wins"
     ],
     "answer": 1,
     "why": "10 + 6 + 8 = 24. The dealer is over 21, so everyone who is still in the round wins, even with 15."
    },
    {
     "t": "h",
     "text": "Where the casino's profit comes from"
    },
    {
     "t": "p",
     "text": "You play first. If you bust, your bet is gone, even if the dealer busts a minute later. That small detail pays for the whole building. Good decisions shrink the casino's share to less than half a cent for every dollar you bet, and those decisions are what this school teaches."
    }
   ],
   "check": [
    {
     "q": "Who are you playing against?",
     "options": [
      "The player with the highest total",
      "Everyone at the table",
      "Only the dealer"
     ],
     "answer": 2,
     "why": "Each player has a separate game against the dealer. If your neighbor wins, that takes nothing away from you."
    },
    {
     "q": "You both have 20. What happens to your bet?",
     "cards": [
      "Kd",
      "Qs"
     ],
     "dealer": [
      "Th",
      "Jc"
     ],
     "options": [
      "You keep it, nobody wins",
      "The dealer wins every tie",
      "You win half of it"
     ],
     "answer": 0,
     "why": "The same total is a push. Your bet stays yours."
    },
    {
     "q": "You bust with 23. Then the dealer busts with 24. Who gets your bet?",
     "options": [
      "You, because 23 is closer to 21",
      "Nobody, it is a push",
      "The casino"
     ],
     "answer": 2,
     "why": "Your bet was lost the moment you went over 21. What the dealer does afterwards no longer matters to you."
    },
    {
     "q": "Who wins this round?",
     "cards": [
      "Th",
      "7d"
     ],
     "dealer": [
      "Qc",
      "9s"
     ],
     "options": [
      "You",
      "The dealer",
      "It is a push"
     ],
     "answer": 1,
     "why": "You have 17 and the dealer has 19. Both are under 21, so the higher total wins."
    }
   ]
  },
  {
   "id": "start-card-values",
   "title": "Count your hand",
   "summary": "What every card is worth, and how to add fast",
   "minutes": 5,
   "goals": [
    "Know the value of all 13 ranks",
    "Add up a hand of any size",
    "Use an ace as 1 or as 11"
   ],
   "keep": [
    "2 to 10 count their number. Jack, queen and king count 10. An ace counts 11, or 1 if 11 would be too much.",
    "Look for tens first when you add: 6, 8 and 4 is 10 and 8, so 18."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Before you can decide anything, you need your total. There are only three rules for it, and after a few minutes of practice you will read hands without thinking."
    },
    {
     "t": "table",
     "head": [
      "Card",
      "Counts"
     ],
     "rows": [
      [
       "2 to 10",
       "the number on the card"
      ],
      [
       "Jack, queen, king",
       "10"
      ],
      [
       "Ace",
       "11, or 1 if 11 would be too much"
      ]
     ],
     "caption": "The suits mean nothing in blackjack. A 7 of hearts and a 7 of spades are worth exactly the same."
    },
    {
     "t": "cards",
     "cards": [
      "Kd",
      "7s"
     ],
     "total": true,
     "caption": "The king counts 10, and 10 + 7 = 17."
    },
    {
     "t": "cards",
     "cards": [
      "5h",
      "4c",
      "8d"
     ],
     "total": true,
     "caption": "Add as you go: 5, 9, 17."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Ten-value card",
       "def": "A 10, jack, queen or king. Players simply call all four of them a ten."
      },
      {
       "term": "Face card",
       "def": "A jack, queen or king. Each one counts 10."
      }
     ]
    },
    {
     "t": "p",
     "text": "There are more tens than anything else. 4 of the 13 ranks count 10, so about 3 cards in every 10 are worth ten. Remember that. Many decisions in this game come from it."
    },
    {
     "t": "callout",
     "tone": "example",
     "title": "The ace helps where it can",
     "text": "With an ace and a 6, the ace counts 11 and you have 17. Now you take a 9. With the ace as 11 that would be 26, so the ace counts 1 and you have 16. You never have to announce this. The dealer always counts an ace in the way that is best for your hand."
    },
    {
     "t": "widget",
     "id": "hand-total",
     "cards": [
      "As",
      "6d"
     ]
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Look for tens first",
     "text": "Put cards together that make 10. For 6, 8 and 4, take 6 + 4 = 10 and add the 8. That is faster and safer than adding in the order the cards arrived."
    },
    {
     "t": "quiz",
     "q": "How much is this hand worth?",
     "cards": [
      "Qh",
      "3c",
      "8s"
     ],
     "totals": false,
     "options": [
      "20",
      "21",
      "31"
     ],
     "answer": 1,
     "why": "The queen counts 10. 10 + 3 + 8 = 21."
    }
   ],
   "check": [
    {
     "q": "How much is this hand worth?",
     "cards": [
      "Jc",
      "Qd"
     ],
     "options": [
      "21",
      "10",
      "20"
     ],
     "answer": 2,
     "why": "A jack and a queen count 10 each."
    },
    {
     "q": "How much is this hand worth?",
     "cards": [
      "9h",
      "3s",
      "4d"
     ],
     "options": [
      "16",
      "15",
      "17"
     ],
     "answer": 0,
     "why": "9 + 3 + 4 = 16."
    },
    {
     "q": "What is the best total for this hand?",
     "cards": [
      "Ah",
      "8c"
     ],
     "options": [
      "9",
      "19",
      "18"
     ],
     "answer": 1,
     "why": "The ace counts 11 here: 11 + 8 = 19. That is still under 21, so it stays 11."
    },
    {
     "q": "How much is this hand worth now?",
     "cards": [
      "Ad",
      "8c",
      "5h"
     ],
     "options": [
      "24",
      "14",
      "13"
     ],
     "answer": 1,
     "why": "With the ace as 11 it would be 24. So the ace counts 1: 1 + 8 + 5 = 14."
    },
    {
     "q": "How many of the 13 ranks count 10?",
     "options": [
      "1",
      "3",
      "4"
     ],
     "answer": 2,
     "why": "The 10, the jack, the queen and the king. That is why a ten is the most likely next card."
    }
   ]
  },
  {
   "id": "start-soft-hard",
   "title": "Soft and hard",
   "summary": "Why an ace makes a hand safe",
   "minutes": 5,
   "goals": [
    "Tell a soft hand from a hard one",
    "Know when an ace changes from 11 to 1",
    "Take a card with a soft hand without fear"
   ],
   "keep": [
    "A hand is soft while an ace counts 11. One more card can never bust it.",
    "Look for an ace before you decide to stop."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Two hands can both be worth 17 and still be completely different. One of them can take another card without any danger. The ace makes the difference."
    },
    {
     "t": "cards",
     "label": "Soft 17",
     "cards": [
      "Ah",
      "6c"
     ],
     "total": true,
     "caption": "The ace counts 11. If the next card is big, the ace drops to 1."
    },
    {
     "t": "cards",
     "label": "Hard 17",
     "cards": [
      "Td",
      "7s"
     ],
     "total": true,
     "caption": "Nothing here can change its value. Every card above a 4 busts this hand."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Soft hand",
       "def": "A hand with an ace that counts 11. One more card can never bust it."
      },
      {
       "term": "Hard hand",
       "def": "A hand without an ace, or one in which every ace has to count 1."
      }
     ]
    },
    {
     "t": "p",
     "text": "Why is a soft hand safe? The ace gives you 10 points back when you need them. Take a king on a soft 17. With the ace as 11 that would be 27, so the ace changes to 1 and you have 17 again. This time it is a hard 17."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Count every ace as 1",
       "text": "An ace, a 4 and a 3 make 8."
      },
      {
       "title": "Add 10 if that keeps you at 21 or less",
       "text": "8 + 10 = 18. That fits."
      },
      {
       "title": "Could you add the 10?",
       "text": "Then the hand is soft, here a soft 18. If you could not, it is hard."
      }
     ]
    },
    {
     "t": "cards",
     "cards": [
      "As",
      "4d",
      "9h"
     ],
     "total": true,
     "caption": "Count the ace as 1 and you get 14. Adding 10 would make 24, which is too much. So this is a hard 14."
    },
    {
     "t": "widget",
     "id": "total-check"
    },
    {
     "t": "p",
     "text": "Two aces together are 12. One of them counts 11 and the other 1, because 11 twice would be 22."
    },
    {
     "t": "quiz",
     "q": "What is this hand?",
     "cards": [
      "5c",
      "Ad",
      "5h"
     ],
     "totals": false,
     "options": [
      "Hard 11",
      "Hard 21",
      "Soft 21"
     ],
     "answer": 2,
     "why": "With the ace as 1 you have 11. Adding 10 makes 21, which still fits. The ace counts 11, so the hand is soft."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Stopping on a soft 17 because 17 sounds good",
     "text": "A soft 17 can take a card without any risk of busting, and most cards help or leave you where you were. Always look for an ace before you decide to stop."
    }
   ],
   "check": [
    {
     "q": "Which hand can take one more card without any risk?",
     "options": [
      "10 and 6",
      "Ace and 5",
      "9 and 8"
     ],
     "answer": 1,
     "why": "Ace and 5 is a soft 16. Even with a 10 you would have 16 again."
    },
    {
     "q": "What is this hand?",
     "cards": [
      "Kd",
      "As",
      "6h"
     ],
     "totals": false,
     "options": [
      "Hard 17",
      "Soft 17",
      "It is a bust"
     ],
     "answer": 0,
     "why": "10 + 6 = 16, and the ace can only count 1. That makes 17, and nothing in it can change any more."
    },
    {
     "q": "You have a soft 16 and get a queen. What do you have now?",
     "cards": [
      "Ac",
      "5d",
      "Qs"
     ],
     "totals": false,
     "options": [
      "A bust with 26",
      "Hard 16",
      "Soft 16"
     ],
     "answer": 1,
     "why": "The ace changes from 11 to 1. 1 + 5 + 10 = 16, now a hard hand."
    },
    {
     "q": "What are two aces worth together?",
     "cards": [
      "Ah",
      "Ad"
     ],
     "totals": false,
     "options": [
      "2",
      "22",
      "12"
     ],
     "answer": 2,
     "why": "One ace counts 11 and the other 1. It is a soft 12."
    }
   ]
  },
  {
   "id": "start-round",
   "title": "One whole round",
   "summary": "From the first bet to the last payment",
   "minutes": 5,
   "goals": [
    "Name the six steps of a round",
    "Know what the dealer's two cards are called",
    "Know when it is your turn"
   ],
   "keep": [
    "Everyone bets, the cards come out, the dealer checks, the players decide, the dealer plays, bets are settled.",
    "Two things matter: your own cards and the dealer's open card. Once the cards come out, leave your bet alone."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "At a full table a round of blackjack takes about a minute. It always runs in the same order, so once you have seen it twice you know what comes next."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Everyone bets",
       "text": "Put your chips into the circle in front of you. From the first card on, nobody may touch a bet."
      },
      {
       "title": "The cards come out",
       "text": "Every player gets 2 cards, face up. The dealer takes 2 as well, one face up and one face down."
      },
      {
       "title": "The dealer checks",
       "text": "With an ace or a ten showing, the dealer looks at the hidden card. If it makes a blackjack, the round is over."
      },
      {
       "title": "The players decide",
       "text": "One after the other, starting on the dealer's left. You finish your whole hand before the next player begins."
      },
      {
       "title": "The dealer plays",
       "text": "The hidden card is turned over. From here the dealer follows a fixed rule and has nothing to decide."
      },
      {
       "title": "Bets are settled",
       "text": "Lost bets go to the casino, winning bets are paid, and the next round begins."
      }
     ]
    },
    {
     "t": "widget",
     "id": "round-flow"
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "Upcard",
       "def": "The dealer's open card. It is the most useful thing you can see at the table."
      },
      {
       "term": "Hole card",
       "def": "The dealer's second card. It lies face down until the players are finished."
      },
      {
       "term": "Shoe",
       "def": "The box the cards are dealt from. It usually holds 6 or 8 decks, shuffled together."
      }
     ]
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Two things to look at",
     "text": "Your own cards and the dealer's open card. For now, every decision you make depends on these two and on nothing else. Players name both in one breath: \"12 against a 6\" means that you have 12 and the dealer shows a 6."
    },
    {
     "t": "p",
     "text": "In many European casinos the dealer takes the second card only after all players have finished. The round feels the same. The course about rules shows what that changes."
    },
    {
     "t": "quiz",
     "q": "The dealer shows a king and checks the hidden card. It is an ace. What happens?",
     "cards": [
      "9d",
      "9c"
     ],
     "dealer": [
      "Kh",
      "As"
     ],
     "options": [
      "The players still take their turns",
      "The round ends, and only a blackjack keeps its bet",
      "The dealer deals a new card"
     ],
     "answer": 1,
     "why": "The dealer has blackjack. Every other hand loses, and a player who also has blackjack gets a push."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Touching your bet during a round",
     "text": "Leave the chips in the circle alone once the first card is dealt. Adding or removing chips after seeing cards is one of the oldest ways to cheat, so the dealer and the cameras watch for it."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Use the waiting time",
     "text": "While the others play, work out your total and look at the dealer's card. When your turn comes, you already know what you want to do."
    }
   ],
   "check": [
    {
     "q": "What is the first thing that happens in a round?",
     "options": [
      "The dealer checks the hidden card",
      "Everyone bets",
      "Everyone gets a card"
     ],
     "answer": 1,
     "why": "Bets come first. Once cards are out, no bet may change."
    },
    {
     "q": "The dealer shows a 6. When is the hidden card turned over?",
     "options": [
      "Right away",
      "When you ask for it",
      "After all players have finished"
     ],
     "answer": 2,
     "why": "The players act first and never see the hidden card before they decide. The dealer only checks for a blackjack with an ace or a ten showing."
    },
    {
     "q": "Which card do players call the upcard?",
     "options": [
      "The dealer's open card",
      "Your first card",
      "The top card of the shoe"
     ],
     "answer": 0,
     "why": "The upcard is the one dealer card you can see. Your decisions depend on it."
    },
    {
     "q": "Who plays a hand last?",
     "options": [
      "The player who bet most",
      "The dealer",
      "The player on the dealer's left"
     ],
     "answer": 1,
     "why": "The dealer always goes last. That is the casino's advantage, because a player who busts has already lost."
    }
   ]
  },
  {
   "id": "start-moves",
   "title": "Your five moves",
   "summary": "Hit, stand, double, split and surrender",
   "minutes": 5,
   "goals": [
    "Say what each move does",
    "Know which moves need a second bet",
    "Know when each move is allowed"
   ],
   "keep": [
    "Hit, stand, double, split, surrender. A double or a split needs a second bet as big as the first.",
    "In almost 8 of 10 hands the right first move is a plain hit or stand."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "On your turn you have up to five choices. You will use the first two all the time. The other three exist only at the start of a hand, and they are where good players save and earn money."
    },
    {
     "t": "table",
     "head": [
      "Move",
      "What happens",
      "When you may"
     ],
     "rows": [
      [
       "Hit",
       "You take one more card",
       "Any time below 21"
      ],
      [
       "Stand",
       "You keep your total, your turn ends",
       "Any time"
      ],
      [
       "Double",
       "You add a second bet and get exactly one card",
       "With your first 2 cards"
      ],
      [
       "Split",
       "You add a second bet and play your 2 cards as 2 hands",
       "With 2 cards of the same value"
      ],
      [
       "Surrender",
       "You give up the hand and get half your bet back",
       "As your very first decision, if the casino offers it"
      ]
     ]
    },
    {
     "t": "widget",
     "id": "moves"
    },
    {
     "t": "h",
     "text": "Double: more money, one card"
    },
    {
     "t": "round",
     "dealer": [
      "6c",
      "Td",
      "4s"
     ],
     "hero": [
      "6h",
      "5d",
      "Ts"
     ],
     "result": "win",
     "pays": "+$20, doubled",
     "caption": "You have 11 against a 6 and double your $10 bet. You get one card, a 10, and have 21. The dealer ends with 20. You win $20."
    },
    {
     "t": "h",
     "text": "Split: two hands from one pair"
    },
    {
     "t": "round",
     "dealer": [
      "6c",
      "Td",
      "9s"
     ],
     "hands": [
      {
       "name": "Hand 1",
       "cards": [
        "8h",
        "3d",
        "Ks"
       ],
       "result": "win",
       "pays": "+$10"
      },
      {
       "name": "Hand 2",
       "cards": [
        "8c",
        "Ts"
       ],
       "result": "win",
       "pays": "+$10"
      }
     ],
     "caption": "Two 8s make 16, the worst total to hold. Split, they start two new hands, each with a bet of $10. The dealer busts with 25 and both hands win."
    },
    {
     "t": "p",
     "text": "Not every table allows everything. Some let you double only with 9, 10 or 11, and many offer no surrender. If you are not sure, ask the dealer. Dealers answer that question all day."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "Keep a second bet ready",
     "text": "Double and split need another bet as big as the first one. Never bet your last chips on a hand, or you will have to pass on your best chances."
    },
    {
     "t": "quiz",
     "q": "You have 11 and double. How many more cards do you get?",
     "cards": [
      "7d",
      "4s"
     ],
     "up": "5h",
     "options": [
      "Exactly one",
      "As many as you want",
      "None"
     ],
     "answer": 0,
     "why": "Doubling means one card and no more. That is the price for being allowed to raise your bet after you have seen the cards."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Most turns are short",
     "text": "In almost 8 of 10 hands the right first move is a plain hit or stand. Learn those two well first. The next courses take the other moves one by one."
    }
   ],
   "check": [
    {
     "q": "You surrender a $20 bet. How much do you get back?",
     "options": [
      "Nothing",
      "$10",
      "$20"
     ],
     "answer": 1,
     "why": "Surrender costs exactly half of your bet, and the hand is over."
    },
    {
     "q": "May you split this hand?",
     "cards": [
      "Ks",
      "Qd"
     ],
     "options": [
      "No, the pictures are different",
      "Yes, both cards count 10",
      "Only if the dealer agrees"
     ],
     "answer": 1,
     "why": "In most casinos the value decides, so a king and a queen may be split. You will soon see why you should leave a 20 alone."
    },
    {
     "q": "You took a third card and have 15. Which moves are left?",
     "cards": [
      "6h",
      "4d",
      "5s"
     ],
     "options": [
      "Hit and stand",
      "Hit, stand and double",
      "All five"
     ],
     "answer": 0,
     "why": "Double, split and surrender are only possible with your first two cards."
    },
    {
     "q": "Which two moves need a second bet?",
     "options": [
      "Hit and double",
      "Split and surrender",
      "Double and split"
     ],
     "answer": 2,
     "why": "Both put more money on the table: a double raises one bet, a split adds a second hand."
    }
   ]
  },
  {
   "id": "start-dealer",
   "title": "How the dealer plays",
   "summary": "A fixed rule that never changes",
   "minutes": 5,
   "goals": [
    "Say when the dealer takes a card and when not",
    "Play the dealer's hand yourself",
    "Know what S17 and H17 mean"
   ],
   "keep": [
    "With 16 or less the dealer takes a card, with 17 or more the dealer stops. There is nothing to decide.",
    "S17 means that the dealer stands on a soft 17, H17 that the dealer takes one more card."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "The dealer never thinks about a hand. The casino has fixed what happens with every total. That makes the dealer predictable, and you can use it."
    },
    {
     "t": "callout",
     "tone": "rule",
     "title": "The dealer's rule",
     "text": "With 16 or less the dealer takes a card. With 17 or more the dealer stops."
    },
    {
     "t": "p",
     "text": "Your cards make no difference. If you have 20 and the dealer has 17, the dealer still stops and loses. If you have 13 and the dealer has 16, the dealer still has to take a card, although 16 would win."
    },
    {
     "t": "round",
     "dealer": [
      "9d",
      "7c",
      "5h"
     ],
     "hero": [
      "Kc",
      "Ts"
     ],
     "result": "lose",
     "pays": "−$10",
     "caption": "The dealer had 16 and had to draw. This time it was a 5, which makes 21. That happens. You still played your 20 well."
    },
    {
     "t": "cards",
     "label": "A longer dealer's hand",
     "cards": [
      "2c",
      "4h",
      "3s",
      "Kd"
     ],
     "total": true,
     "caption": "The dealer adds card after card: 2, 6, 9, 19. With 19 it is over."
    },
    {
     "t": "widget",
     "id": "dealer-play",
     "up": 6
    },
    {
     "t": "h",
     "text": "The one thing that differs"
    },
    {
     "t": "p",
     "text": "With a soft 17, such as an ace and a 6, casinos do not all agree. At some tables the dealer stops on every 17. At others the dealer takes another card with a soft 17. The rule is printed on the table: \"Dealer must stand on all 17s\" or \"Dealer must hit soft 17\"."
    },
    {
     "t": "terms",
     "items": [
      {
       "term": "S17",
       "def": "Short for: the dealer stands on soft 17. This is the better rule for you."
      },
      {
       "term": "H17",
       "def": "Short for: the dealer hits soft 17. This rule helps the casino."
      }
     ]
    },
    {
     "t": "quiz",
     "q": "At this table the dealer stands on all 17s. What does the dealer do now?",
     "dealer": [
      "As",
      "7d"
     ],
     "options": [
      "Takes another card",
      "Stops with 18",
      "Chooses, depending on your hand"
     ],
     "answer": 1,
     "why": "An ace and a 7 make a soft 18. That is more than 17, so the dealer stops. The dealer never chooses."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "What this school uses",
     "text": "In this school the dealer stands on all 17s, unless a lesson or a table says something else. The \"Casino floor\" table plays with the other rule."
    }
   ],
   "check": [
    {
     "q": "You have 14. What does the dealer do with this hand?",
     "cards": [
      "Td",
      "4c"
     ],
     "dealer": [
      "Th",
      "6d"
     ],
     "options": [
      "Stops, because 16 beats your 14",
      "Takes a card",
      "Asks you first"
     ],
     "answer": 1,
     "why": "16 or less always means another card. Your total plays no part in it."
    },
    {
     "q": "What does the dealer do with this hand?",
     "dealer": [
      "5c",
      "4d",
      "8h"
     ],
     "totals": false,
     "options": [
      "Stops",
      "Takes a card",
      "Splits"
     ],
     "answer": 0,
     "why": "5 + 4 + 8 = 17, and with 17 the dealer stops."
    },
    {
     "q": "The table says: Dealer must hit soft 17. What happens with an ace and a 6?",
     "dealer": [
      "Ah",
      "6s"
     ],
     "options": [
      "The dealer stops",
      "The round is a push",
      "The dealer takes a card"
     ],
     "answer": 2,
     "why": "Ace and 6 is a soft 17. At this table that means one more card."
    },
    {
     "q": "Why is it useful that the dealer has no choice?",
     "options": [
      "The dealer loses more often",
      "You can work out how often each total comes",
      "You can ask for another card for the dealer"
     ],
     "answer": 1,
     "why": "A fixed rule means fixed chances. That is how people calculated the best play for every hand."
    }
   ]
  },
  {
   "id": "start-payouts",
   "title": "What a hand pays",
   "summary": "3 to 2, even money and the insurance question",
   "minutes": 5,
   "goals": [
    "Know what a win, a push and a blackjack pay",
    "Spot a table that pays blackjack badly",
    "Answer the insurance question"
   ],
   "keep": [
    "A win pays 1 to 1, a blackjack 3 to 2, and a push gives your bet back.",
    "Walk past tables that pay 6 to 5, and never take insurance."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "Winning hands do not all pay the same. The numbers are easy, and knowing them protects you from a bad table."
    },
    {
     "t": "table",
     "head": [
      "Result",
      "It pays",
      "With a $10 bet"
     ],
     "rows": [
      [
       "Win",
       "1 to 1",
       "You win $10"
      ],
      [
       "Blackjack",
       "3 to 2",
       "You win $15"
      ],
      [
       "Push",
       "Nothing",
       "You keep your $10"
      ],
      [
       "Surrender",
       "Half your bet back",
       "You lose $5"
      ],
      [
       "Loss",
       "Nothing",
       "You lose $10"
      ]
     ],
     "caption": "Doubled hands and split hands pay 1 to 1 as well, on the bigger amount."
    },
    {
     "t": "round",
     "dealer": [
      "9h",
      "Qc"
     ],
     "hero": [
      "As",
      "Kd"
     ],
     "result": "blackjack",
     "pays": "+$15",
     "caption": "An ace and a king as the first two cards. At a good table $10 wins $15."
    },
    {
     "t": "p",
     "text": "A blackjack beats every other 21. If the dealer makes 21 with three cards or more, your blackjack still wins. Only a dealer with a blackjack takes that away, and then it is a push. An ace and a ten after a split count as an ordinary 21."
    },
    {
     "t": "widget",
     "id": "payouts",
     "bet": 10
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "A table that pays 6 to 5",
     "text": "Some tables pay a blackjack only 6 to 5. For $10 you get $12, where a good table pays $15. That sounds small. It makes the whole game more than four times as expensive. Look for \"Blackjack pays 3 to 2\" on the felt."
    },
    {
     "t": "h",
     "text": "The insurance question"
    },
    {
     "t": "p",
     "text": "When the dealer shows an ace, you are asked: \"Insurance?\" It is a separate bet of up to half your stake that the hidden card is a ten. It pays 2 to 1. It does nothing for your own hand, and on average it loses money. Say no."
    },
    {
     "t": "quiz",
     "q": "The dealer drew three cards to 21. What happens to your hand?",
     "cards": [
      "Ad",
      "Js"
     ],
     "dealer": [
      "Ts",
      "4h",
      "7c"
     ],
     "options": [
      "Push, both have 21",
      "The dealer wins",
      "You win 3 to 2"
     ],
     "answer": 2,
     "why": "Your ace and jack are a blackjack, and that beats a 21 made of three cards."
    },
    {
     "t": "formula",
     "name": "What a blackjack is worth",
     "expr": "bet × 3 / 2",
     "lines": [
      "$10 bet: 10 × 3 / 2 = $15",
      "$25 bet: 25 × 3 / 2 = $37.50",
      "At 6 to 5 the same $25 pays only $30"
     ]
    }
   ],
   "check": [
    {
     "q": "You bet $20 and get a blackjack. The dealer has 19. What do you win at a 3 to 2 table?",
     "cards": [
      "Ah",
      "Qs"
     ],
     "dealer": [
      "Td",
      "9c"
     ],
     "options": [
      "$20",
      "$24",
      "$30"
     ],
     "answer": 2,
     "why": "20 × 3 / 2 = 30. $24 is what a 6 to 5 table would pay."
    },
    {
     "q": "You bet $10, doubled and won. How much do you win?",
     "options": [
      "$10",
      "$20",
      "$30"
     ],
     "answer": 1,
     "why": "The bet was $20 in the end, and it pays 1 to 1."
    },
    {
     "q": "You split two aces, and a king lands on one of them. What is that hand?",
     "options": [
      "An ordinary 21, paid 1 to 1",
      "A blackjack, paid 3 to 2",
      "A bust"
     ],
     "answer": 0,
     "why": "Only your first two cards of the round can be a blackjack. After a split, an ace and a ten are a plain 21."
    },
    {
     "q": "The dealer shows an ace and asks for insurance. What do you say for now?",
     "options": [
      "Yes, it protects my hand",
      "Yes, but only with a good hand",
      "No, every time"
     ],
     "answer": 2,
     "why": "Insurance is a separate bet that loses on average. It becomes interesting only when you count cards."
    }
   ]
  },
  {
   "id": "start-first-hands",
   "title": "Your first hands",
   "summary": "Six short rules for your first evening",
   "minutes": 5,
   "goals": [
    "Play any hand with six simple rules",
    "Know which rule comes first",
    "Sit down at the practice table"
   ],
   "keep": [
    "Split aces and 8s. Double 10 against 2 to 9, and 11 against everything except an ace. Hit 11 or less.",
    "With 12 to 16 stand against 2 to 6 and hit against 7 or higher. Stand on hard 17 or more.",
    "Say no to insurance, whatever you hold."
   ],
   "blocks": [
    {
     "t": "lead",
     "text": "You know the rules of the game. Here are six short ones for your decisions. They simplify the full strategy from the next courses, and they already get you surprisingly close to it."
    },
    {
     "t": "steps",
     "items": [
      {
       "title": "Split aces and 8s",
       "text": "Every time. Leave all other pairs together for now."
      },
      {
       "title": "Double 10 and 11",
       "text": "Double 10 against a 2 to 9. Double 11 against everything except an ace."
      },
      {
       "title": "11 or less: hit",
       "text": "One card can never bust you here."
      },
      {
       "title": "12 to 16: look at the dealer",
       "text": "Stand when the dealer shows 2 to 6. Hit when the dealer shows 7 or higher, or an ace."
      },
      {
       "title": "17 or more: stand",
       "text": "That goes for hard hands. With a soft hand, hit until you have 18."
      },
      {
       "title": "Never take insurance",
       "text": "Say no, whatever cards you hold."
      }
     ]
    },
    {
     "t": "table",
     "head": [
      "Way to play",
      "The casino keeps"
     ],
     "rows": [
      [
       "Copying the dealer",
       "$5.70 of every $100"
      ],
      [
       "Never risking a bust",
       "$3.90 of every $100"
      ],
      [
       "These six rules",
       "$0.90 of every $100"
      ],
      [
       "The complete strategy",
       "$0.30 of every $100"
      ]
     ],
     "caption": "Average over a very long time, computed for 6 decks, a dealer who stands on all 17s and a table with surrender."
    },
    {
     "t": "spot",
     "id": "start-try-fifteen",
     "title": "Fifteen against a 6",
     "about": "hard",
     "difficulty": 1,
     "hero": [
      "Td",
      "5h"
     ],
     "up": "6c",
     "story": "You have 15 and the dealer shows a 6. Which of your six rules decides this?",
     "options": [
      {
       "label": "Hit",
       "act": "hit",
       "grade": "mistake",
       "why": "More than half of all cards bust a 15. You would take a big risk against a dealer who is in trouble already."
      },
      {
       "label": "Stand",
       "act": "stand",
       "grade": "best",
       "why": "Rule 4: with 12 to 16 you stand against 2 to 6. The dealer has to draw and busts about 4 times in 10."
      },
      {
       "label": "Double",
       "act": "double",
       "grade": "mistake",
       "why": "One card, twice the money, and most cards bust you. Doubling is for hands that are likely to end strong."
      }
     ],
     "lesson": "start-first-hands"
    },
    {
     "t": "quiz",
     "q": "What do your rules say here?",
     "cards": [
      "7h",
      "4s"
     ],
     "up": "5d",
     "options": [
      "Stand",
      "Hit",
      "Double"
     ],
     "answer": 2,
     "why": "Rule 2: double 11 against everything except an ace. A ten gives you 21, and nearly a third of all cards are tens."
    },
    {
     "t": "callout",
     "tone": "warn",
     "title": "Hoping for the dealer to bust",
     "text": "Against a 7 or higher the dealer busts only about 1 time in 4. Standing on 14 there feels safe, but you lose about 3 times in 4. Take the card."
    },
    {
     "t": "hand",
     "hero": [
      "As",
      "6d"
     ],
     "up": "8c",
     "caption": "Soft 17. No single card can bust you, so hit. Many beginners stop here because 17 sounds like enough."
    },
    {
     "t": "callout",
     "tone": "tip",
     "title": "Take your time",
     "text": "Say your total to yourself, look at the dealer's card, then choose. At the practice table the coach tells you after every decision if it was the best one, and why."
    }
   ],
   "check": [
    {
     "q": "What do you do?",
     "cards": [
      "9c",
      "7d"
     ],
     "up": "Kh",
     "options": [
      "Stand",
      "Hit",
      "Double"
     ],
     "answer": 1,
     "why": "12 to 16 against a 7 or higher: hit. You will bust often, and standing would lose even more often."
    },
    {
     "q": "What do you do?",
     "cards": [
      "8h",
      "8d"
     ],
     "up": "Tc",
     "options": [
      "Hit",
      "Stand",
      "Split"
     ],
     "answer": 2,
     "why": "Always split 8s. 16 is the worst total to hold, and 8 is a fair start for a new hand."
    },
    {
     "q": "What do you do?",
     "cards": [
      "As",
      "6c"
     ],
     "up": "2d",
     "options": [
      "Hit",
      "Stand",
      "Split"
     ],
     "answer": 0,
     "why": "A soft 17 can take a card without any danger. Stand on soft hands only from 18."
    },
    {
     "q": "What do you do?",
     "cards": [
      "Qs",
      "Qd"
     ],
     "up": "6h",
     "options": [
      "Split",
      "Stand",
      "Hit"
     ],
     "answer": 1,
     "why": "You have 20. Only a 21 beats it. Splitting would give away one of the best hands there is."
    },
    {
     "q": "What do you do?",
     "cards": [
      "6d",
      "4h"
     ],
     "up": "9s",
     "options": [
      "Hit",
      "Stand",
      "Double"
     ],
     "answer": 2,
     "why": "Double 10 against a 2 to 9. You hold the better start, so you want more money on the table."
    }
   ]
  }
 ],
 "spots": [
  {
   "id": "start-spot-fourteen",
   "title": "Fourteen and a weak dealer",
   "about": "hard",
   "difficulty": 1,
   "hero": [
    "Ts",
    "4d"
   ],
   "up": "5h",
   "bet": "$10",
   "story": "The dealer shows a 5. The player beside you says: \"You can't win with 14. Take a card!\"",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "Any 8, 9 or ten busts you, that is 6 of the 13 ranks. You would be doing the dealer's work."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "Twice the money on a hand that one card can ruin. Your loss would grow, and your chances would not."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "best",
     "why": "The dealer busts about 4 times in 10 with a 5. You win those hands without taking any risk."
    }
   ],
   "lesson": "start-first-hands"
  },
  {
   "id": "start-spot-eleven",
   "title": "Eleven against a 6",
   "about": "hard",
   "difficulty": 1,
   "hero": [
    "6d",
    "5c"
   ],
   "up": "6h",
   "bet": "$10",
   "story": "This is the kind of hand players wait for. The dealer's 6 is the weakest card to start with.",
   "options": [
    {
     "label": "Double",
     "act": "double",
     "grade": "best",
     "why": "A ten makes 21, and other high cards make 18 to 20. The dealer is weak at the same moment, so a second bet is worth a lot here."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "You are the favorite either way. But a plain hit wins only half as much as a double on average."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "11 can never bust with one card. Standing throws away a free chance to get a real hand."
    }
   ],
   "lesson": "start-first-hands"
  },
  {
   "id": "start-spot-eights",
   "title": "A pair of 8s",
   "about": "pair",
   "difficulty": 1,
   "hero": [
    "8h",
    "8s"
   ],
   "up": "7d",
   "bet": "$10",
   "story": "Two 8s against a 7. You have a second bet ready.",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "16 busts with every 6 or higher. You would lose about 40 cents of every dollar here."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "The dealer ends with 17 or more about 3 times in 4, and then your 16 loses."
    },
    {
     "label": "Split",
     "act": "split",
     "grade": "best",
     "why": "One terrible 16 becomes two hands that start with an 8. Each of them has a good chance to beat a dealer's 7."
    }
   ],
   "lesson": "start-moves"
  },
  {
   "id": "start-spot-soft-sixteen",
   "title": "An ace changes everything",
   "about": "soft",
   "difficulty": 1,
   "hero": [
    "Ac",
    "5h"
   ],
   "up": "9d",
   "bet": "$10",
   "story": "You have 16, but one of your cards is an ace. The dealer shows a 9.",
   "options": [
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "16 only wins when the dealer busts, and with a 9 that happens less than 1 time in 4."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "This is a soft 16. No card can bust you, and an ace to a 5 gives you 17 to 21 straight away."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "You would get only one card with twice the money, against a strong dealer. Take the card without the second bet."
    }
   ],
   "lesson": "start-soft-hard"
  },
  {
   "id": "start-spot-insurance",
   "title": "The dealer shows an ace",
   "about": "insurance",
   "difficulty": 1,
   "hero": [
    "Kh",
    "9d"
   ],
   "up": "As",
   "bet": "$10",
   "story": "You have 19. Before anyone may act, the dealer looks around and asks: \"Insurance?\"",
   "options": [
    {
     "label": "Say no",
     "act": "no",
     "grade": "best",
     "why": "Your 19 is good. If the dealer has blackjack, you lose $10. In all other cases you are in fine shape, and you saved $5."
    },
    {
     "label": "Take it for $5",
     "act": "insure",
     "grade": "mistake",
     "why": "You would bet that the hidden card is a ten. It pays 2 to 1, but it comes less than 1 time in 3, so this side bet loses on average."
    }
   ],
   "lesson": "start-payouts"
  },
  {
   "id": "start-spot-sixteen-ten",
   "title": "Sixteen against a 10",
   "about": "hard",
   "difficulty": 1,
   "hero": [
    "9s",
    "7d"
   ],
   "up": "Tc",
   "bet": "$10",
   "story": "An unpleasant hand. The dealer has checked and has no blackjack. This table has no surrender.",
   "options": [
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "Both choices lose more often than they win. Hitting loses a tiny bit less, because a small card can still save you."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "ok",
     "why": "It is almost a tie, less than one cent per dollar. The dealer busts 23 times in 100 here, and in all other cases your 16 loses."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "Never add money to a hand that is behind. More than half of all cards would bust you."
    }
   ],
   "lesson": "start-first-hands"
  },
  {
   "id": "start-spot-twenty",
   "title": "Twenty against a 5",
   "about": "pair",
   "difficulty": 1,
   "hero": [
    "Jd",
    "Qs"
   ],
   "up": "5c",
   "bet": "$10",
   "story": "A jack and a queen. Your neighbor smiles: \"Split them! The dealer has a 5.\"",
   "options": [
    {
     "label": "Split",
     "act": "split",
     "grade": "mistake",
     "why": "You would break up a hand that wins about 78 times in 100 here and start two ordinary ones. It costs 16 cents of every dollar."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "Only an ace helps you. Every other card busts a 20."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "best",
     "why": "20 is one of the best hands in the game. Enjoy it and let the dealer struggle with the 5."
    }
   ],
   "lesson": "start-first-hands"
  },
  {
   "id": "start-spot-thirteen",
   "title": "Small, but good enough",
   "about": "hard",
   "difficulty": 1,
   "hero": [
    "Td",
    "3c"
   ],
   "up": "6s",
   "bet": "$10",
   "story": "You have 13. The dealer shows a 6 and will have to draw most of the time.",
   "options": [
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "Doubling is for strong starts. Here 5 of the 13 ranks bust you at once."
    },
    {
     "label": "Stand",
     "act": "stand",
     "grade": "best",
     "why": "The goal is to beat the dealer, and a dealer who busts loses to every total. With a 6 that happens about 42 times in 100."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "mistake",
     "why": "You might improve, but the dealer is the one in trouble. Why take the risk first?"
    }
   ],
   "lesson": "start-goal"
  },
  {
   "id": "start-spot-nine",
   "title": "A small start",
   "about": "hard",
   "difficulty": 1,
   "hero": [
    "5s",
    "3h"
   ],
   "up": "9c",
   "bet": "$10",
   "story": "You have 8 and the dealer shows a 9.",
   "options": [
    {
     "label": "Stand",
     "act": "stand",
     "grade": "mistake",
     "why": "8 can only win if the dealer busts. You can take a card without any risk, so take it."
    },
    {
     "label": "Hit",
     "act": "hit",
     "grade": "best",
     "why": "With 11 or less one card never busts you. Take it, look at your new total and decide again."
    },
    {
     "label": "Double",
     "act": "double",
     "grade": "mistake",
     "why": "You would get one card only, and even a ten leaves you with 18 against a strong dealer."
    }
   ],
   "lesson": "start-first-hands"
  }
 ]
});
