/* The hands to watch: the source. node tools/build-watch.js turns this into site/content/watch.js and checks it.
   A round: t = the seats in the order they act, "Name bet/chips: cards" (bet 0 = stands behind the table), d = the dealer's two cards (one card with rules: { peek: false }, the second is in w), w = the cards that come after them in the order they leave the shoe,
   a = the moves of the players (hit, stand, double, split, surrender, "ins:0,5" for the insurance bets), y = your seat, rules, rc and left = the count and the decks before the round, on = 1 takes both from the round before.
   A step: h = which round, at = moves played so far (-2 = an empty table, -1 = the bets are out, 0 = dealt, "d0" = the hidden card is turned, "d1" = the dealer's first draw, "end"), say = what the voice says and the caption shows.
   A question: ask, opts, right (index), why. Extras: count = [[number, label]...] above the table, fig = [[number, label]...], list = [[text, 1 on the list | 0 crossed off]...]. */
module.exports = [
{
  id: "first-round", course: "blackjack-from-zero", lesson: "start-round", title: "Your first round", line: "From the bet to the payout, card by card", art: ["8s", "5h"],
  hands: [{ y: 1, t: "Ada 10: Th 8d | You 10: 8s 5h | Mona 10: Kc 4d", d: "9c 7h", w: "6d Qs 2c", a: "stand hit stand hit" }],
  steps: [
    { at: -2, say: "This is one whole round of blackjack, from the bet to the payout. You sit in the middle, with Ada on one side and Mona on the other. Now and then I will ask what you would do." },
    { at: -1, say: "Every round starts with a bet. You put $10 into the circle in front of you. Once the cards come, nobody may touch that bet any more." },
    { at: 0, say: "Everybody gets two open cards. The dealer gets two as well, but only one of them is open. This time it is a 9." },
    { at: 0, ask: "You have an 8 and a 5. What is your hand worth?", opts: ["8, because the highest card counts", "13", "85"], right: 1, why: "Number cards count what they show, so 8 and 5 make 13. You want to get closer to 21 than the dealer, without going over." },
    { at: 1, say: "The player on the dealer's left goes first. That is Ada, with a ten and an 8. 18 is a good total, so Ada stands. Standing means: no more cards." },
    { at: 1, say: "Now it is your turn. 13 is a weak hand, and the dealer's 9 is a strong card. With a 9 the dealer goes over 21 only about 23 times in 100." },
    { at: 1, ask: "What do you do with 13 against a 9?", opts: ["Hit", "Stand"], right: 0, why: "Hit means one more card. If you stand, you win only when the dealer goes over 21, and that is rare with a 9. A card can help you, and only a 9 or a card worth 10 takes you over 21." },
    { at: 2, say: "You tap the table, and the dealer gives you a 6. 13 and 6 make 19." },
    { at: 2, ask: "And now?", opts: ["Hit", "Stand"], right: 1, why: "19 wins more often than it loses. Nearly every card would take you over 21, only an ace or a 2 would not." },
    { at: 4, say: "Mona has a king and a 4, so 14. Mona takes a card too, and it is a queen: 24. Going over 21 is called a bust. The bet is gone at once, whatever the dealer does later." },
    { at: "d0", say: "Now everybody is finished, and the dealer turns over the hidden card. A 7. Together with the 9 that makes 16." },
    { at: "d0", ask: "What does the dealer do with 16?", opts: ["Take a card", "Stop", "Choose freely"], right: 0, why: "The dealer never chooses. With 16 or less the dealer must take a card, and from 17 on the dealer must stop." },
    { at: "d1", say: "It is a 2. That makes 18, so the dealer stops." },
    { at: "end", say: "Now the bets are settled. Your 19 beats 18, so you win $10. Ada has 18 as well. That is a push, and the bet comes back. Mona's bet is already gone." },
    { at: "end", say: "That was a whole round: bet, cards, your decisions, the dealer's turn, the payout. At a full table it takes about a minute." }
  ],
  keep: ["Closer to 21 than the dealer wins. Over 21 loses at once.", "You decide. The dealer only follows fixed rules.", "With the same total nobody wins, and you keep your bet."]
},
{
  id: "casino-round", course: "first-casino-visit", lesson: "casino-signals", title: "Chips and signals", line: "Your first minutes at a real table", art: ["6s", "5d"],
  hands: [{ y: 1, t: "Rosa 15/300: Tc 6h | You 15/200: 6s 5d", d: "6d Kh", w: "7c 9s", a: "stand double" }],
  steps: [
    { at: -2, say: "There is a free seat at a table with a $15 minimum, and the sign says that a blackjack pays 3 to 2. This is how a round goes with real chips and a real dealer." },
    { at: -2, ask: "You want to change $200 into chips. What do you do with the money?", opts: ["Hand it to the dealer", "Lay it on the felt between two rounds", "Put it into the betting circle"], right: 1, why: "Dealers may not take money from your hand, because the cameras have to see every payment. Lay it flat on the felt and say that you would like chips. In the circle it could count as a bet." },
    { at: -1, say: "The dealer counts your money in the open and pushes $200 in chips to you. You put $15 into your circle. From the first card on, your hands stay away from it." },
    { at: 0, say: "The cards lie face up, and you never touch them. You speak with your hands, because the cameras record pictures and no sound." },
    { at: 1, say: "Rosa has 16 against a 6 and waves a flat hand over the cards. That means: no more cards." },
    { at: 1, ask: "You have 11 against a 6 and want to double. How do you show it?", opts: ["Tap the table twice", "Put $15 next to your bet and show one finger", "Put $15 on top of your bet"], right: 1, why: "The second bet goes next to the first one, never on top of it. One finger means one card, and one card is all you get when you double." },
    { at: 2, say: "You get a 7 and have 18. Many dealers lay this card sideways, so that everybody can see that the hand is finished." },
    { at: "d0", say: "The dealer turns over a king. That makes 16, so the dealer must take a card." },
    { at: "d1", say: "A 9. That is 25, and the dealer busts. Everybody who is still in the round wins." },
    { at: "end", say: "You had $30 out, so the dealer puts $30 next to it. Wait until the dealer's hands have left your circle. Then take your chips and decide about the next bet." },
    { at: "end", ask: "After an hour you want to leave with a pile of small chips. What is the usual way?", opts: ["Carry all of them to the cashier", "Push them forward and ask to color up", "Leave the small ones behind"], right: 1, why: "The dealer changes them into a few big chips. The table keeps its small ones, and you carry less. The cashier then turns the chips into cash." }
  ],
  keep: ["Money and chips go on the felt, never from hand to hand.", "Tap for a card, wave to stand, second bet next to the first.", "Once the cards come, leave your bet and your cards alone."]
},
{
  id: "late-card", course: "first-casino-visit", lesson: "casino-europe", title: "The dealer's late card", line: "Three rounds where the dealer has only one card", art: ["7c", "4h"],
  hands: [
    { rules: { peek: false }, y: 1, t: "Jonas 20/200: 6s 5d | You 20/200: 7c 4h", d: "Ks", w: "Qd 9s Ah", a: "double hit stand" },
    { rules: { peek: false }, y: 1, t: "Jonas 20/160: Tc 7d | You 20/180: 8h 3c", d: "6c", w: "Td Jc 9h", a: "stand double" },
    { rules: { peek: false }, t: "You 20/220: 8s 8d", d: "Qh", w: "4c 9c", a: "hit stand" }
  ],
  steps: [
    { at: -1, say: "This table could stand in Berlin or in Baden-Baden. One thing is different here: the dealer starts with a single card. The second one comes when all players are done." },
    { at: 0, say: "The dealer's card is a king. Jonas has a 6 and a 5, you have a 7 and a 4. So both of you have 11." },
    { at: 1, say: "Jonas does not wait. Another $20 for the double, and exactly one card: a queen. 21!" },
    { at: 1, ask: "Now you. What do you do with 11 against a king at this table?", opts: ["Hit", "Stand", "Double"], right: 0, why: "Nobody knows yet if the dealer has a blackjack, and a late one takes both bets. So a hit is better here: it wins about $3 for every $100, a double only about $1. Where the dealer checks first, you double." },
    { at: 2, say: "You get a 9. That makes 20, and you stand." },
    { at: "d0", say: "Now the dealer takes the second card. It is an ace. Blackjack!" },
    { at: "end", ask: "Jonas has 21 with three cards. What happens to the two bets?", opts: ["They win", "It is a push", "Both are lost"], right: 2, why: "A blackjack beats every other 21. Jonas loses $40, and you lose $20. Where the dealer checks first, the round would have ended before Jonas could double." },
    { at: "end", fig: [["8 in 100", "with a ten in front"], ["31 in 100", "with an ace in front"]], say: "That is how often the late card completes a blackjack. It is rare with a ten, and quite frequent with an ace." },
    { h: 1, at: 1, say: "Next round. The dealer shows a 6. Jonas has 17 and stands, and you have 11 again." },
    { h: 1, at: 1, ask: "What do you do with 11 against a 6?", opts: ["Hit", "Stand", "Double"], right: 2, why: "A 6 can never become a blackjack, whatever comes next. So you play as at any other table, and this is one of the best moments for a second bet." },
    { h: 1, at: "end", say: "Your card is a ten: 21. The dealer takes a jack and a 9, and that is 25. Both bets win, plus $40 for you." },
    { h: 2, at: 0, ask: "Two eights against a queen. What is best at this table?", opts: ["Hit", "Stand", "Split"], right: 0, why: "Where the dealer checks first, you split. Here a late blackjack would take both bets. A hit loses about $57 for every $100 and a split about $59, so you take a card." },
    { h: 2, at: 1, say: "A 4. The worst hand of the game has become a 20, and you stand." },
    { h: 2, at: "end", say: "The late card is a 9, so the dealer has 19. You win $20." },
    { h: 2, at: "end", list: [["A 2 to a 9 in front: play the normal chart", 1], ["A ten or an ace in front: no second bet", 1], ["Two aces against a ten: still split them", 1]], say: "So you only have to change a few squares. The rule costs you about 11 cents for every $100, and you can live with that." }
  ],
  keep: ["If the dealer has one card, a blackjack can come late.", "Against a ten or an ace: do not double, and do not split eights.", "Against a 2 to a 9 you play the normal chart."]
},
{
  id: "odd-twelve", course: "basic-strategy-hard", lesson: "hard-twelve", title: "12 against a 2", line: "The right play that looks so wrong", art: ["Tc", "2d"],
  hands: [
    { t: "You 20: Tc 2d | Pavel 20: 9h 8h", d: "2s Jd", w: "Ks Qc", a: "hit stand" },
    { t: "You 20/180: 8c 4h | Pavel 20/220: Kd 7s", d: "4d 9c", w: "Th", a: "stand stand" }
  ],
  steps: [
    { at: -1, say: "Few hands start as many arguments as 12 against a 2. Many players stand on it every time. Let's see what that is worth." },
    { at: 0, say: "You have a ten and a 2, so 12. The dealer shows a 2. There is exactly one kind of card that can bust you." },
    { at: 0, ask: "How many of the 13 ranks bust a 12?", opts: ["2", "4", "6"], right: 1, why: "10, jack, queen and king: 4 of 13, about 31%. With every other rank you end up between 13 and 21." },
    { at: 0, ask: "What do you do with 12 against a 2?", opts: ["Hit", "Stand"], right: 0, why: "If you stand, you win only when the dealer busts. With a 2 that happens about 35% of the time, and that is too rare to wait for." },
    { at: 1, say: "You tap for a card. A king. That makes 22, and your bet is gone. It hurts, and it happens with 4 ranks of 13." },
    { at: 2, say: "Pavel has 17 and stands. With a hard 17 that is always right." },
    { at: "d0", say: "The dealer turns over a jack and has 12 too." },
    { at: "d1", say: "The next card is a queen. The dealer busts, and Pavel wins. If you had stood, your king would have busted the dealer, and you would have won as well." },
    { at: "end", ask: "So was it a mistake to hit?", opts: ["Yes, standing would have won", "No, the decision was right"], right: 1, why: "Nobody can know the next card. A decision is good when it costs less over very many rounds. One round says nothing about that." },
    { at: "end", fig: [["$25", "lost if you hit"], ["$29", "lost if you stand"]], say: "Here are the averages for every $100 you bet on 12 against a 2. Both choices lose, because 12 is simply a bad hand. Hitting loses less." },
    { h: 1, at: 0, say: "The next round brings a 12 again. This time the dealer shows a 4, and with a 4 the dealer busts about 4 times in 10." },
    { h: 1, at: 0, ask: "What now?", opts: ["Hit", "Stand"], right: 1, why: "Against a 4, a 5 and a 6 you stand with 12. The dealer gets into trouble often enough, so let the dealer take the risk." },
    { h: 1, at: "d1", say: "The dealer turns over a 9 and has 13. The next card is a ten, so 23. You win, although your hand never got any better." },
    { h: 1, at: "end", list: [["Hit against a 2 and a 3", 1], ["Stand against a 4, 5 and 6", 1], ["Hit against a 7 or higher", 1]], say: "So 12 has its own little rule. Against a 2 and a 3 you take a card. Against a 4, 5 and 6 you stand. From a 7 on you take a card again." }
  ],
  keep: ["Hit 12 against a 2 and a 3.", "Stand with 12 against a 4, 5 and 6.", "Judge the decision, and forget the one card that came."]
},
{
  id: "half-back", course: "basic-strategy-hard", lesson: "hard-surrender", title: "Half the bet back", line: "The move that almost nobody uses", art: ["9h", "7c"],
  hands: [
    { rules: { ls: true }, t: "You 20/200: 9h 7c", d: "Jd 8s", w: "", a: "surrender" },
    { rules: { ls: true }, y: 1, t: "Leo 20/200: Td 5c | You 20/190: Kc 5s", d: "Qs 9d", w: "6h", a: "hit surrender" },
    { rules: { ls: true }, t: "You 20/180: 8d 8c", d: "Ts 7h", w: "Td 9h", a: "split stand stand" }
  ],
  steps: [
    { at: -1, say: "The sign at this table says: surrender allowed. Many players read past that line. In this story you use it, and you see what it is worth." },
    { at: 0, say: "You have a 9 and a 7, so 16. The dealer shows a jack, looks at the hidden card and has no blackjack." },
    { at: 0, ask: "What do you do?", opts: ["Hit", "Stand", "Surrender"], right: 2, why: "16 against a ten is the classic. A hit loses about $53.50 for every $100, standing a little more. Surrender costs exactly $50." },
    { at: "end", say: "You say the word loud and clear: surrender. The dealer keeps $10 and gives you $10 back. The hand is over." },
    { at: "end", ask: "When may you surrender?", opts: ["Only as your first decision", "At any time", "Only after one more card"], right: 0, why: "Once you have taken a card, doubled or split, it is too late. So ask yourself this question first, before every other one." },
    { h: 1, at: 0, say: "Next round. Leo has 15, and so do you. The dealer shows a queen. Leo never gives up a hand and taps for a card." },
    { h: 1, at: 1, say: "A 6! That makes 21, and Leo smiles at you." },
    { h: 1, at: 1, ask: "And you, with 15 against a queen?", opts: ["Hit", "Stand", "Surrender"], right: 2, why: "It is very close: a hit loses $50.40 for every $100, so you save 40 cents. What Leo's card was says nothing about the next one." },
    { h: 1, at: "end", say: "The dealer has 19. Leo wins $20, and you have paid $10." },
    { h: 1, at: "end", ask: "Did you do something wrong?", opts: ["Yes, I should have taken a card", "No"], right: 1, why: "You both had the same bad hand. If you take a card, you lose about 72 of 100 such hands. This time it was one of the others." },
    { h: 2, at: 0, say: "Third round: two eights. That is a 16 again, and the dealer shows a ten." },
    { h: 2, at: 0, ask: "Do you surrender again?", opts: ["Surrender", "Split", "Hit"], right: 1, why: "Two eights are the exception. A split loses about $47.60 for every $100, and that is a little less than half. So put out a second bet." },
    { h: 2, at: 3, say: "A ten on the first eight makes 18, and a 9 on the second makes 17. You stand on both." },
    { h: 2, at: "end", say: "The dealer has 17. One win and one push: you are $20 up with a hand that most people hate." },
    { h: 2, at: "end", list: [["16 against a 9, a ten and an ace", 1], ["15 against a ten", 1], ["15 or 16 against a 7 or an 8", 0]], say: "Surrender is for four squares of the chart. Against a 7 or an 8 the hand looks just as sad, but a hit is cheaper there." },
    { h: 2, at: "end", say: "All together it is worth about 7 cents for every $100 you bet. That is small money, but it costs you nothing to take it." }
  ],
  keep: ["Surrender 16 against a 9, a ten and an ace, and 15 against a ten.", "It has to be your first decision.", "Two eights against a ten are split, not given up."]
},
{
  id: "eights", course: "soft-hands-and-pairs", lesson: "pair-always-never", title: "Splitting eights", line: "The pair that scares people, against a ten", art: ["8s", "8h"],
  hands: [{ t: "You 20/300: 8s 8h", d: "Td 9c", w: "3c Kh 8d Ks 5s 6d", a: "split double split stand hit stand" }],
  steps: [
    { at: -1, say: "This story is about the pair that scares most people: two eights against a ten. You have $20 in your circle." },
    { at: 0, say: "Here they are. Together they make 16, the worst total in blackjack. It is too high for a safe card and too low to win." },
    { at: 0, ask: "What do you do?", opts: ["Hit", "Stand", "Split"], right: 2, why: "You put out a second $20 and get two hands that each start with 8. Both are better than one 16. It is the cheapest way out of a bad spot." },
    { at: 1, say: "The dealer moves the eights apart. The first one gets its second card, a 3. So this hand is 11 now." },
    { at: 1, ask: "11 against a ten. What is best for the first hand?", opts: ["Hit", "Stand", "Double"], right: 2, why: "At this table you may double after a split. The dealer has already checked for a blackjack, and 4 ranks of 13 turn 11 into 21. This is the time for more money." },
    { at: 2, say: "Another $20, and exactly one card: a king. 21! Then the second 8 gets its card, and it is another 8." },
    { at: 2, ask: "A new pair of eights. And now?", opts: ["Hit", "Stand", "Split"], right: 2, why: "16 is as bad as it was a minute ago, so split again. At this table you may have up to four hands." },
    { at: 4, say: "You have three hands now. The one in the middle gets a king, so 18, and you stand. The last 8 gets a 5. That is 13 against a ten, and the chart says: take a card." },
    { at: 6, say: "A 6 makes 19, and you stand. Now all three hands are finished." },
    { at: "d0", say: "The dealer turns over a 9. That makes 19." },
    { at: "end", say: "Your 21 wins, and it was doubled: plus $40. Your 18 loses $20. Your 19 is a push. In the end you are $20 ahead, with a hand that started as 16." },
    { at: "end", fig: [["$48", "lost if you split"], ["$54", "lost if you hit"], ["$54", "lost if you stand"]], say: "It does not always end like this. On average a pair of eights against a ten loses, whatever you do. These are the averages for every $100 of your first bet." },
    { at: "end", ask: "Why do you split if it still loses on average?", opts: ["It loses less than every other choice", "The dealer is often weak with a ten", "Two bets win twice as often"], right: 0, why: "You cannot choose your cards. You can only choose how much they cost. Against a weak card it looks brighter: against a 6, splitting eights wins about $41 for every $100." }
  ],
  keep: ["Always split eights. Always split aces.", "After a split, play each hand as if it were new.", "Losing less is a good reason for a decision."]
},
{
  id: "soft-eighteen", course: "soft-hands-and-pairs", lesson: "soft-eighteen", title: "Soft 18, three ways", line: "Ace and 7 against a 6, an 8 and a 9", art: ["As", "7d"],
  hands: [
    { t: "You 20/200: As 7d", d: "6h 9c", w: "Tc Qd", a: "double" },
    { t: "You 20/240: Ah 7c", d: "8s Kd", w: "", a: "stand" },
    { t: "You 20/240: Ad 7s", d: "9c Kh", w: "5h 7h", a: "hit hit stand" }
  ],
  steps: [
    { at: -1, say: "An ace and a 7 look finished. 18 is a good total, so why would you do anything? In this story you get the same hand three times, and you play it in three different ways." },
    { at: 0, say: "First time: the dealer shows a 6. That is the weakest card a dealer can have. It busts about 42 times in 100." },
    { at: 0, ask: "What do you do with soft 18 against a 6?", opts: ["Hit", "Stand", "Double"], right: 2, why: "You are ahead, and one card cannot bust a soft hand. Doubling wins about $38 for every $100 of your first bet. Standing wins about $28." },
    { at: 1, say: "Your one card is a ten. The ace counts 1 now, so you still have 18." },
    { at: "end", say: "The dealer turns over a 9, has 15, takes a card and gets a queen. That is 25. You win $40." },
    { h: 1, at: 0, say: "Second time: the same hand, and the dealer shows an 8." },
    { h: 1, at: 0, ask: "What do you do now?", opts: ["Hit", "Stand", "Double"], right: 1, why: "With an 8 the dealer's most frequent total is 18, and then you push. A card would make your 18 worse with 6 ranks and better with only 3." },
    { h: 1, at: "end", say: "There is a king under the 8. 18 against 18 is a push. You keep your bet, and that is fine." },
    { h: 2, at: 0, say: "Third time: a 9. Now your 18 is behind. Every ten under that 9 gives the dealer 19." },
    { h: 2, at: 0, ask: "And now?", opts: ["Hit", "Stand", "Double"], right: 0, why: "Against a 9 your 18 loses more often than it wins, and one card cannot bust you. Hitting loses about $10 for every $100, standing about $18." },
    { h: 2, at: 1, say: "A 5. The ace turns into a 1, and you have a hard 13. That looks worse than before." },
    { h: 2, at: 1, ask: "Hard 13 against a 9. What now?", opts: ["Hit", "Stand"], right: 0, why: "Now it is an ordinary stiff hand. 13 wins only if the dealer busts, and with a 9 that happens about 23 times in 100. Take one more card." },
    { h: 2, at: 3, say: "A 7. That makes 20, and you stand." },
    { h: 2, at: "end", say: "The dealer has a king under the 9, so 19. Your 20 wins. The 18 would have lost." },
    { h: 2, at: "end", list: [["Double against 3 to 6", 1], ["Stand against 2, 7 and 8", 1], ["Hit against 9, 10 and ace", 1]], say: "So the same two cards have three right answers. The dealer's open card decides which one it is." }
  ],
  keep: ["18 is only good when the dealer is weaker.", "One card can never bust a soft hand.", "Double against 3 to 6, stand against 2, 7 and 8, hit the rest."]
},
{
  id: "nines", course: "soft-hands-and-pairs", lesson: "pair-nines", title: "Nines stay home", line: "The same pair against a 7, a 9 and a ten", art: ["9c", "9h"],
  hands: [
    { t: "You 20/200: 9c 9h", d: "7s Jc", w: "", a: "stand" },
    { t: "You 20/220: 9d 9c", d: "9s Kd", w: "Tc 5h 7d", a: "split stand hit" },
    { t: "You 20/240: 9h 9s", d: "Th 9d", w: "", a: "stand" }
  ],
  steps: [
    { at: -1, say: "Two nines are 18, and 18 looks like a finished hand. In this story you get that pair three times, and you do not always leave it alone." },
    { at: 0, say: "First time: the dealer shows a 7. If a ten lies under it, the dealer has exactly 17." },
    { at: 0, ask: "What do you do with two nines against a 7?", opts: ["Hit", "Stand", "Split"], right: 1, why: "17 is the dealer's most frequent total with a 7, in 37 of 100 rounds, and your 18 beats it by one point. Standing wins about $40 for every $100, splitting about $37." },
    { at: "end", say: "A jack: 17. You win $20 with the smallest lead there is." },
    { h: 1, at: 0, say: "Second time: a 9. Now a ten under it makes 19, and your 18 is behind." },
    { h: 1, at: 0, ask: "What is best here?", opts: ["Hit", "Stand", "Split"], right: 2, why: "With 18 you lose about $19 for every $100. Two hands that each start with a 9 lose only about $8 together. You still lose on average, but less than half as much." },
    { h: 1, at: 1, say: "The first 9 gets a ten. 19 is a good total, so you stand." },
    { h: 1, at: 2, ask: "The second 9 gets a 5. What do you do with 14 against a 9?", opts: ["Hit", "Stand"], right: 0, why: "Against a strong card a stiff hand has to move. If you stand, you win only when the dealer busts, and with a 9 that happens about 23 times in 100." },
    { h: 1, at: 3, say: "A 7. That makes 21!" },
    { h: 1, at: "end", say: "There is a king under the 9, so the dealer has 19. One push and one win: plus $20. The 18 would have lost." },
    { h: 2, at: 0, say: "Third time: a ten. You are behind again, just like against the 9." },
    { h: 2, at: 0, ask: "And now?", opts: ["Hit", "Stand", "Split"], right: 1, why: "Here a second bet makes it worse. Splitting loses about $29 for every $100, standing about $17. A ten is too strong for hands that start with a 9." },
    { h: 2, at: "end", say: "The dealer turns over a 9: 19. You lose $20. The play was still right, because every other choice loses more on average." },
    { h: 2, at: "end", list: [["Stand against a 7, a ten and an ace", 1], ["Split against 2 to 6, an 8 and a 9", 1]], say: "There is a sentence that helps: nines stay home on seven, ten and ace. Against everything else you split them." }
  ],
  keep: ["Split nines against 2 to 6, 8 and 9.", "Stand against a 7, a ten and an ace.", "Ask what your total beats, and if each card alone is a better start."]
},
{
  id: "same-cards", course: "rules-and-side-bets", lesson: "rules-six-five", title: "Same cards, two tables", line: "What the small print on the felt costs", art: ["Ah", "Jc"],
  hands: [
    { t: "You 20/200: Ah Jc", d: "7d Ts", w: "", a: "" },
    { rules: { bj: 1.2, s17: false }, t: "You 20/200: Ah Jc", d: "7d Ts", w: "", a: "" },
    { t: "You 20/230: Ts 8c", d: "6h Ac", w: "", a: "stand" },
    { rules: { bj: 1.2, s17: false }, t: "You 20/224: Ts 8c", d: "6h Ac", w: "3d", a: "stand" }
  ],
  steps: [
    { at: -2, say: "Two tables stand side by side, with the same minimum bet. Only the sign on the felt is different. Let's deal exactly the same cards at both of them." },
    { at: -1, ask: "This is the first table. Read the sign. What does a blackjack pay here?", opts: ["3 to 2", "6 to 5", "2 to 1"], right: 0, why: "3 to 2 is the good payout: $3 for every $2 you bet. The 2 to 1 belongs to insurance, which is another bet." },
    { at: 0, say: "Your first hand is an ace and a jack. Blackjack! The dealer shows a 7, so nothing can take it away from you." },
    { at: "end", say: "You bet $20, and you get $30. Remember that number." },
    { h: 1, at: 0, say: "Now the table next door. The same ace, the same jack, the same $20. Here the sign says 6 to 5." },
    { h: 1, at: 0, ask: "How much do you get at this table?", opts: ["$30", "$24", "$20"], right: 1, why: "6 to 5 means $6 for every $5 you bet, so $24. That is $6 less for the best hand in the game." },
    { h: 1, at: "end", say: "A blackjack comes about once in 21 hands, so 3 or 4 times in an hour. At $20 a hand this one line on the felt costs you about $20 an hour." },
    { h: 2, at: 1, say: "Back at the first table. You have 18 against a 6, and you stand." },
    { h: 2, at: "d0", say: "The dealer turns over an ace. An ace and a 6 are a soft 17, and this sign says: dealer stands on all 17s." },
    { h: 2, at: "end", say: "So the dealer stops, and your 18 wins $20." },
    { h: 3, at: "d0", say: "And next door, the same cards again. The same soft 17. But here the sign says: dealer hits soft 17." },
    { h: 3, at: "d0", ask: "Is that extra card good or bad for you?", opts: ["Good, because the dealer may bust", "Bad on average", "It makes no difference"], right: 1, why: "17 is a weak total for the dealer, and one card cannot bust a soft hand. The extra card helps the dealer more often than it hurts. This rule costs you about 0.2% of every bet." },
    { h: 3, at: "end", say: "This time it is a 3. The dealer has 20, and your 18 loses." },
    { h: 3, at: "end", fig: [["$0.40", "lost at the first table"], ["$2.00", "lost at the second"]], say: "These are the averages for every $100 you bet, with perfect play. The second table costs five times as much, although both look the same from a distance." }
  ],
  keep: ["Read the sign before you sit down.", "Look for 3 to 2, and leave a 6 to 5 table alone.", "It is better for you when the dealer stands on soft 17."]
},
{
  id: "insurance", course: "rules-and-side-bets", lesson: "rules-insurance", title: "Insurance, anyone?", line: "A careful-sounding bet and what it really costs", art: ["Ad", "Ks"],
  hands: [
    { y: 1, t: "Bruno 20/200: 9c 7s | You 20/200: Ks Qh", d: "Ad 6c", w: "8h", a: "ins:10,0 hit stand" },
    { y: 1, t: "Bruno 20/170: Tc 5d | You 20/220: Ac Kd", d: "As Jh", w: "", a: "ins:0,0" }
  ],
  steps: [
    { at: -1, say: "There is one question that every dealer asks sooner or later: insurance? It sounds careful and sensible. This story shows what it really is." },
    { at: 0, say: "You have 20, a great hand. The dealer shows an ace and stops the round for a moment. Insurance, anyone?" },
    { at: 0, say: "Insurance is a bet of its own. You may put up half of your bet, so $10, on one thing: the hidden card is worth 10. If it is, you get 2 to 1." },
    { at: 0, ask: "How many of the 13 ranks are worth 10?", opts: ["3", "4", "6"], right: 1, why: "10, jack, queen and king: 4 of 13, about 31%. A bet that pays 2 to 1 has to win 1 time in 3 to come out even. So this one loses in the long run." },
    { at: 0, ask: "Do you insure your 20?", opts: ["Yes, a great hand needs protection", "No"], right: 1, why: "Two of the tens are already in your own hand, so even fewer are left for the dealer. With 20 this bet loses about 9 cents of every dollar you put on it." },
    { at: 1, say: "Bruno has 16 and pays $10 for insurance. The dealer looks under the ace: no blackjack. The $10 are lost, and Bruno still has to play the 16." },
    { at: 2, say: "Bruno takes a card, gets an 8 and busts. That round cost Bruno $30." },
    { at: "d0", say: "You stand with your 20. The dealer turns over a 6. That is a soft 17, and at this table the dealer stands on it." },
    { at: "end", say: "Your 20 wins $20, and it never needed any insurance." },
    { h: 1, at: 0, say: "Next round. An ace and a king: blackjack! But the dealer shows an ace again and makes you an offer: even money. You would get $20 at once, whatever is under the ace." },
    { h: 1, at: 0, ask: "Do you take the offer?", opts: ["Yes, a sure win is a win", "No, keep the blackjack"], right: 1, why: "Even money is insurance with a friendlier name. If you refuse, you get $30 about 69 times in 100, and otherwise a push. On average that is more than a sure $20." },
    { h: 1, at: "end", say: "This time the dealer has it: a jack under the ace. Blackjack against blackjack is a push. You get your bet back and nothing more." },
    { h: 1, at: "end", ask: "Did you do something wrong?", opts: ["Yes, I gave away $20", "No"], right: 1, why: "For a bet of $100 the offer pays $100, and the blackjack is worth about $104 on average. Take the offer every time, and you give away about $4 each time." },
    { h: 1, at: "end", say: "There is one exception: people who count cards. When very many tens are left, insurance turns into a good bet. Everybody else says no, every time." }
  ],
  keep: ["Insurance is a bet that the hidden card is worth 10.", "It has to win 1 time in 3 and wins about 31%.", "Even money is the same bet with a friendlier name."]
},
{
  id: "bad-evening", course: "odds-made-simple", lesson: "odds-swings", title: "A bad evening", line: "Five good decisions, and not one win", art: ["Tc", "9d"],
  hands: [
    { t: "You 20/300: Tc 9d", d: "5s Kh", w: "6c", a: "stand" },
    { t: "You 20/280: 7h 4c", d: "6d Qs", w: "2h 4s", a: "double" },
    { t: "You 20/240: Td 6c", d: "9s 8d", w: "Jc", a: "hit" },
    { t: "You 20/220: 9c 9d", d: "6s 5h", w: "Th 8s Kc", a: "split stand stand" },
    { t: "You 20/180: As Kd", d: "Th Ah", w: "", a: "" }
  ],
  steps: [
    { at: -1, say: "Five rounds for $20 each, and you will play every one of them perfectly. Let's see what good play looks like on a bad evening." },
    { at: 0, ask: "19 against a 5. What do you do?", opts: ["Hit", "Stand"], right: 1, why: "19 is a very good hand, and the dealer shows a weak card. On average you win about $44 for every $100 here." },
    { at: "end", say: "The dealer turns over a king and has 15. Then comes a 6: 21. You lose $20 with a great hand." },
    { h: 1, at: 0, ask: "Next round: 11 against a 6. And now?", opts: ["Hit", "Stand", "Double"], right: 2, why: "There are few better moments for more money. Doubling wins about $68 for every $100 of your first bet." },
    { h: 1, at: "end", say: "Your card is a 2, so you have 13. The dealer has 16 and draws a 4: 20. That round cost $40." },
    { h: 2, at: 0, ask: "16 against a 9, and this table has no surrender. What do you do?", opts: ["Hit", "Stand"], right: 0, why: "Both choices lose a lot. Hitting loses a little less: about $50 instead of $54 for every $100." },
    { h: 2, at: "end", say: "A jack. That makes 26, and another $20 are gone." },
    { h: 3, at: 0, ask: "Two nines against a 6. What is best?", opts: ["Stand", "Split", "Double"], right: 1, why: "18 is a decent hand, but two hands that start with 9 are better against a 6. Splitting wins about $46 for every $100 of your first bet, standing about $28." },
    { h: 3, at: "end", say: "You make 19 and 17. The dealer turns over a 5, has 11 and draws a king: 21. Both hands lose, so that is $40." },
    { h: 4, at: 0, say: "And then, finally, a blackjack! But the dealer has a ten, looks at the hidden card and turns over an ace. Blackjack against blackjack: a push." },
    { h: 4, at: "end", ask: "You started with $300 and have $180 left. Which decision was wrong?", opts: ["Doubling the 11", "Splitting the nines", "None of them"], right: 2, why: "Every one of them was the best choice, and three of them even win money on average. This time the cards fell badly." },
    { h: 4, at: "end", fig: [["5", "rounds"], ["$120", "lost"], ["0", "mistakes"]], say: "Evenings like this belong to the game. Six losses in a row, with ties left out, turn up in almost half of all hours at the table." },
    { h: 4, at: "end", ask: "What is the best thing to do now?", opts: ["Double the bet to win it back", "Try another strategy", "Keep the same bet, or stop at your limit"], right: 2, why: "The cards do not remember the last five rounds. A bigger bet only makes the swings bigger. The limit you set before you sat down is the one that counts." },
    { h: 4, at: "end", say: "Good play cannot save every evening. It makes the game cheap over a whole year: about 40 cents for every $100 you bet, at a table with good rules." }
  ],
  keep: ["A good decision can lose, and it is still a good decision.", "Losing streaks are normal and say nothing about the next round.", "Keep your bet and your limit, whatever just happened."]
},
{
  id: "double-up", course: "odds-made-simple", lesson: "odds-systems", title: "Double until you win", line: "A system that works, until it does not", art: ["7d", "4s"],
  hands: [
    { t: "You 10/640: Td 8c", d: "9s Kh", w: "", a: "stand" },
    { t: "You 20/630: Qc Kd", d: "8d Th", w: "", a: "stand" },
    { t: "You 80/640: Ts 4d", d: "7c Td", w: "Kh", a: "hit" },
    { t: "You 160/560: 7d 4s", d: "6h Tc", w: "5s 4h", a: "double" }
  ],
  steps: [
    { at: -2, say: "A friend tells you about a system. Bet $10. If you lose, bet $20, then $40, and so on. The first win brings everything back, plus $10. You take $640 and try it." },
    { at: 0, say: "First bet: $10. You have 18 and stand, as the chart says." },
    { at: "end", say: "The dealer has 19. You are $10 down, so the next bet is $20." },
    { h: 1, at: 0, say: "A queen and a king: 20 against an 8. You stand." },
    { h: 1, at: "end", say: "You win $20. Minus the $10 from before, you are $10 ahead. It feels like a machine that prints money." },
    { h: 2, at: -2, fig: [["+$70", "seven small wins"], ["−$70", "three losses in a row"]], say: "An hour later you have won seven times, and you are $70 ahead. Then three losses in a row come. Now you have $640 again, and the system asks for $80." },
    { h: 2, at: 0, ask: "14 against a 7, with $80 in the circle. What do you do?", opts: ["Hit", "Stand"], right: 0, why: "The size of your bet changes nothing about the hand. Against a 7 you take a card with 14, even when it hurts." },
    { h: 2, at: 1, say: "A king: 24. Four losses in a row. The next bet is $160, for a system that started with $10." },
    { h: 3, at: 0, say: "And now you have 11 against a 6, one of the best moments in the whole game." },
    { h: 3, at: 0, ask: "What do you do?", opts: ["Hit", "Stand", "Double"], right: 2, why: "Doubling wins about $68 for every $100 of your first bet. But the system has taken away your choice: now $320 depend on one card." },
    { h: 3, at: 1, say: "A 5. You have 16 and may not take another card." },
    { h: 3, at: "end", say: "The dealer turns over a ten, has 16 as well and draws a 4. That is 20. The $320 are gone." },
    { h: 3, at: "end", ask: "This run has cost $470. How much would you have to bet now to be $10 ahead?", opts: ["$320", "$480", "$640"], right: 1, why: "$470 to get even and $10 on top. But you have only $240 left. The system is over, and it ended long before the win that had to come." },
    { h: 3, at: "end", fig: [["+$70", "seven small wins"], ["−$470", "one bad run"]], say: "Such a run is not bad luck. Six losses in a row, enough to eat $630, turn up within an hour in about half of all tries." },
    { h: 3, at: "end", ask: "What did the system change?", opts: ["How often you win a hand", "The house edge", "How your wins and losses are spread"], right: 2, why: "You get many small wins and one crash. The price stays the same: all your bets together, times the house edge. And doubling puts more money on the table." }
  ],
  keep: ["One win brings $10. One bad run takes hundreds.", "The cards do not know what you lost before.", "The same small bet every round costs the least."]
},
{
  id: "count-climbs", course: "counting-cards", lesson: "count-table", title: "A count climbs", line: "Three rounds with the count in your head", art: ["5d", "4s"],
  hands: [
    { y: 1, rc: 0, left: 6, t: "Ada 10/300: 5h 6c | You 10/1000: Td 7s | Finn 10/200: 3c 4s", d: "5d Ts", w: "8c 6h 4d", a: "double stand hit stand" },
    { y: 1, on: 1, t: "Ada 10/300: Ks 6h | You 10/990: 9c 3d | Finn 10/190: 5c 2c", d: "4h 6s", w: "Qd 5s 3h", a: "stand stand hit stand" },
    { y: 1, rc: 12, left: 2.5, t: "Ada 10/240: 9d 8h | You 60/950: Kc Ad | Finn 10/130: Tc 2h", d: "6c Td", w: "5d", a: "stand stand" }
  ],
  steps: [
    { at: -1, say: "The six decks have just been shuffled. You count along in your head, and nobody knows. A card from 2 to 6 counts plus 1. A ten, a face card or an ace counts minus 1. 7, 8 and 9 count nothing." },
    { at: 0, ask: "Seven cards are open. What is the running count?", opts: ["+2", "+4", "+6"], right: 1, why: "Both fives, the 6, the 3 and the 4 count plus 1. The ten counts minus 1, and the 7 counts nothing. 5 minus 1 is 4." },
    { at: 4, count: [["+5", "Running count"]], say: "Ada doubles 11 and gets an 8, which counts nothing. You stand with 17. Finn takes a 6 and stands. The count goes up to 5." },
    { at: "d1", ask: "The dealer turns over a ten and draws a 4. Where is the count now?", opts: ["+4", "+5", "+6"], right: 1, why: "The ten takes 1 away, and the 4 brings it back. Two cards like these cancel each other, so you can skip them as a pair." },
    { at: "end", count: [["+5", "Running count"]], say: "The dealer has 19, and your 17 loses. The count does not help you in this round. It tells you something about the rounds to come." },
    { h: 1, at: 0, ask: "The next round begins at 5. Take your time. Where is the count after these seven cards?", opts: ["+7", "+8", "+9"], right: 2, why: "The king takes 1 away. The 6, the 3, the 5, the 2 and the dealer's 4 bring 1 each, and the 9 counts nothing. That is 4 more, so 9." },
    { h: 1, at: "end", count: [["+11", "Running count"], ["5.5", "Decks left"]], say: "The round goes on. Finn gets a queen, and the dealer draws to 18. The whole table loses. But look at the count: many low cards are gone, and you stand at 11." },
    { h: 1, at: "end", ask: "Running count 11, five and a half decks left. What is the true count?", opts: ["+1", "+2", "+11"], right: 1, why: "You divide the running count by the decks that are left. 11 divided by 5.5 is 2. Only now do you know how good the shoe really is." },
    { h: 2, at: -1, count: [["+12", "Running count"], ["2.5", "Decks left"], ["+4", "True count"]], say: "An hour later. The running count is 12, and only two and a half decks are left. That is a true count of 4. Your plan says six units, so you bet $60 instead of $10." },
    { h: 2, at: 0, say: "A king and an ace. Blackjack! Ada has 17, and Finn has 12 against a 6. Both stand." },
    { h: 2, at: "end", say: "The dealer makes 21 with three cards. A blackjack beats that, so you get $90." },
    { h: 2, at: "end", ask: "Did the count promise you this blackjack?", opts: ["Yes, at +4 one was due", "No, good cards were only a little more likely"], right: 1, why: "At a true count of 4 you are ahead by about 2.2% of your bet. In 100 rounds of $60 that is about $130. In the same time, luck easily moves you by $690 up or down." },
    { h: 2, at: "end", say: "That is counting: patience for many small bets, then a few bigger ones when the shoe is good. It works over tens of thousands of rounds. On a single evening, luck is louder." }
  ],
  keep: ["Low cards leave: the count goes up. High cards leave: it goes down.", "Divide the running count by the decks that are left.", "Raise your bet only when the true count is high."]
},
{
  id: "sixteen", course: "playing-the-count", lesson: "edge-sixteen", title: "16 against a ten, twice", line: "The same hand, and the count decides", art: ["Tc", "6d"],
  hands: [
    { rc: -6, left: 4, t: "You 10/1000: Tc 6d", d: "Kh 7c", w: "5s", a: "hit" },
    { rc: 10, left: 3, t: "You 40/980: Jd 6s", d: "Qs 5c", w: "9h", a: "stand" }
  ],
  steps: [
    { at: -1, say: "With 16 against a ten, hitting and standing are almost equally bad. That is why the count can tip the balance. Watch the same hand twice." },
    { at: 0, count: [["-7", "Running count"], ["4", "Decks left"], ["-2", "True count"]], say: "First time. The running count is minus 7, and four decks are left. That makes a true count of minus 2. Many low cards are still in the shoe." },
    { at: 0, ask: "This table has no surrender. What do you do with 16 against a ten?", opts: ["Hit", "Stand"], right: 0, why: "More small cards than usual are left, and those are the cards that help 16. Hitting loses about $52 for every $100, and standing about $53." },
    { at: 1, say: "A 5. That makes 21!" },
    { at: "end", say: "The dealer turns over a 7 and stops with 17. You win. Enjoy it, because most cards would have ended differently." },
    { h: 1, at: -1, count: [["+10", "Running count"], ["3", "Decks left"], ["+3", "True count"]], say: "Another shoe, another time. The running count is plus 10, and three decks are left. That is a true count of 3, so you bet four units: $40." },
    { h: 1, at: 0, count: [["+9", "Running count"], ["3", "Decks left"], ["+3", "True count"]], say: "And there it is again: a jack and a 6 against a queen. The true count is still 3." },
    { h: 1, at: 0, ask: "What do you do this time?", opts: ["Hit", "Stand"], right: 1, why: "Now more tens than usual are left. They bust your 16, and they bust the dealer's weak hands too. Standing loses about $55 for every $100, and hitting about $57." },
    { h: 1, at: "d0", say: "You wave the card away. The dealer turns over a 5 and has 15." },
    { h: 1, at: "end", say: "The next card is a 9. That makes 24, and the dealer busts. If you had asked for a card, that 9 would have been yours, and it would have busted you." },
    { h: 1, at: "end", ask: "From which true count on do you stand with 16 against a ten?", opts: ["From 0", "From +3", "From +5"], right: 0, why: "At 0 or higher you stand, and below 0 you hit. After insurance this is the most valuable of all the plays that change with the count." },
    { h: 1, at: "end", say: "Do not expect miracles from it. You still lose this hand more often than you win it. The count tells you which way is a little cheaper, and it counts most when your bet is big." }
  ],
  keep: ["16 against a ten: stand from a true count of 0, hit below it.", "Low cards left in the shoe help your 16. Tens bust it.", "Learn this play first, together with insurance from +3."]
},
{
  id: "back-count", course: "playing-the-count", lesson: "edge-penetration", title: "Behind the table", line: "Sit down only when the shoe is good", art: ["Jc", "Td"],
  hands: [
    { y: 2, rc: 0, left: 6, t: "Rosa 10/200: Kh Qd | Pavel 10/300: Ah 9s | You 0/500:", d: "Tc 7d", w: "", a: "stand stand" },
    { y: 2, rc: 9, left: 3.5, t: "Rosa 10/140: 8h 5d | Pavel 10/310: 9c 2d | You 20/500: Td Jc", d: "7h Ks", w: "4c 9d", a: "hit stand hit stand stand" },
    { y: 2, rc: -3, left: 2.5, t: "Rosa 10/120: 2h 3h | Pavel 10/330: 4h 5c | You 0/540:", d: "8c 9h", w: "", a: "" }
  ],
  steps: [
    { at: -2, say: "This time you do not sit down at all. You stand behind the table and watch. The shoe is fresh, six decks, and you count from the first card." },
    { at: 0, ask: "Rosa and Pavel play. Where is the count after these five cards?", opts: ["-4", "0", "+4"], right: 0, why: "The king, the ace, the queen and the dealer's ten count minus 1 each. The 9 counts nothing. So the good cards are leaving the shoe." },
    { at: "end", count: [["-4", "Running count"]], say: "Both have 20 and win against 17. The table is happy. You see something else: four good cards are gone, and the count is minus 4. You keep watching, and it costs you nothing." },
    { at: "end", ask: "What is the point of standing here?", opts: ["You skip the rounds in which the house is ahead", "You see more of the dealer's cards", "The casino pays you better"], right: 0, why: "In most rounds the house is ahead. A counter at the table sits through them with the smallest bet. From behind the table you leave them out." },
    { h: 1, at: -2, count: [["+9", "Running count"], ["3.5", "Decks left"], ["+2", "True count"]], say: "Twenty minutes later. The running count is 9, and three and a half decks are left. 9 divided by 3.5 is a little more than 2.5. You round down, so the true count is 2." },
    { h: 1, at: -2, ask: "What do you do now?", opts: ["Sit down and bet two units", "Wait for +5", "Look for another table"], right: 0, why: "At +2 you are ahead by about 1% of your bet, and the plan says two units. A count of +5 is rare, and the shoe does not wait. With units of $10 you bet $20." },
    { h: 1, at: 0, say: "You take the free seat at the end. A ten and a jack, so 20 against a 7." },
    { h: 1, at: "end", say: "Rosa and Pavel take their cards, and you stand. The dealer has 17. You win $20." },
    { h: 2, at: -2, count: [["-3", "Running count"], ["2.5", "Decks left"], ["-2", "True count"]], say: "A few rounds later many tens and aces have come out. The running count has dropped to minus 3, with two and a half decks left." },
    { h: 2, at: -2, ask: "And now?", opts: ["Stay and hope for better cards", "Take a break until the shuffle"], right: 1, why: "The house is ahead again, and every further round costs you money on average. Say that you need some fresh air, and come back for the next shoe." },
    { h: 2, at: -2, say: "It sounds perfect, but there are two catches. Some tables have a sign that says: no mid-shoe entry. And casinos know this trick. Somebody who sits down only at the best moments is noticed quickly." },
    { h: 2, at: -2, say: "Then a casino may ask you to stop playing. Stay friendly, take your chips and go. There is always another table, and an argument never pays." }
  ],
  keep: ["From behind the table you skip the bad rounds for free.", "Sit down when the true count is positive, leave when it drops.", "Look for the sign: no mid-shoe entry."]
},
{
  id: "third-base", course: "the-complete-player", lesson: "pro-myths", title: "Blame the last seat", line: "One round, dealt in two orders", art: ["9c", "3s"],
  hands: [
    { y: 2, t: "Bruno 20: Tc 9h | Mona 20: 8d Ts | You 20: 9c 3s", d: "3d Kh", w: "Qs 8c", a: "stand stand hit" },
    { y: 2, t: "Bruno 20: Tc 9h | Mona 20: 8d Ts | You 20: 9c 3s", d: "3d Kh", w: "8c Qs", a: "stand stand hit stand" }
  ],
  steps: [
    { at: -1, say: "You sit in the last seat, right before the dealer. Players call it third base, and some of them believe that this seat decides the whole round." },
    { at: 2, say: "Bruno has 19 and Mona has 18. Both stand. You have a 9 and a 3, so 12, and the dealer shows a 3. Bruno whispers: don't take the bust card!" },
    { at: 2, ask: "What do you do with 12 against a 3?", opts: ["Hit", "Stand"], right: 0, why: "The chart says: hit 12 against a 2 and a 3. Nobody at the table knows which card comes next, and that includes Bruno." },
    { at: 3, say: "A queen. That makes 22, and you bust." },
    { at: "d1", say: "The dealer turns over a king and has 13. The next card is an 8, so 21. Bruno and Mona lose too." },
    { at: "end", say: "Now Bruno is angry. That was the dealer's bust card! If you had stood, the queen would have busted the dealer, and everybody would have won." },
    { at: "end", ask: "Is it your fault?", opts: ["Yes, I cost everybody money", "No"], right: 1, why: "Afterwards the story is easy to tell. Before the card came, nobody could know it. Let's deal the same round again, with the last two cards in the other order." },
    { h: 1, at: 2, say: "The same hands, the same dealer, and you make the same decision. You tap for a card." },
    { h: 1, at: 4, say: "This time the 8 comes first. You have 20, and you stand." },
    { h: 1, at: "d1", say: "The dealer turns over the king, has 13 and draws the queen. 23. The dealer busts." },
    { h: 1, at: "end", say: "Everybody wins, because you took a card. And nobody says thank you. Most people do not even notice it." },
    { h: 1, at: "end", ask: "Which order is more likely: first the queen or first the 8?", opts: ["First the queen", "First the 8", "Both are the same"], right: 2, why: "The cards were shuffled before anybody played. Each order is equally likely, so your card saves the table as often as it hurts it." },
    { h: 1, at: "end", fig: [["0.4%", "lost next to a perfect player"], ["0.4%", "lost next to a terrible one"]], say: "We checked it with 12 million simulated rounds for each case. Your average result is the same, whoever sits next to you." },
    { h: 1, at: "end", say: "So play your own hand, stay friendly and let Bruno grumble. If it gets unpleasant, change the table." }
  ],
  keep: ["Nobody knows the next card, and neither do you.", "The last seat saves the table as often as it hurts it.", "Play your own hand by the chart and stay friendly."]
},
{
  id: "last-round", course: "the-complete-player", lesson: "pro-tournaments", title: "The last round", line: "A small tournament, and you bet last", art: ["Tc", "9s"],
  hands: [
    { y: 2, t: "Leo 100/1000: Kd 8s | Rosa 400/400: 9d 6c | You 225/900: Tc 9s", d: "7d Th", w: "Qh", a: "stand hit stand" },
    { y: 2, t: "Leo 300/1000: Td 5h | Rosa 400/400: 8c 6h | You 25/900: 9h 4c", d: "Kc 9d", w: "8d 5s Js", a: "hit hit stand hit" }
  ],
  steps: [
    { at: -2, say: "This is the last round of a small tournament. Whoever has the most chips afterwards wins, and second place gets nothing. Leo has 1,000 chips, you have 900, and Rosa has 400." },
    { at: -2, say: "Leo has to bet first and puts out 100. Rosa needs a miracle and bets all 400. You bet last, and that is a real advantage." },
    { at: -2, ask: "How much do you bet?", opts: ["25", "100", "225"], right: 2, why: "If Leo wins, Leo has 1,100. With a win of 225 you get to 1,125, and that is just enough. If Leo loses, any win of yours is enough." },
    { at: 0, say: "Leo has 18, Rosa has 15, and you have 19. The dealer shows a 7." },
    { at: 2, say: "Leo stands. Rosa takes a card and gets a queen: 25. Rosa is out." },
    { at: 2, ask: "19 against a 7. What do you do?", opts: ["Hit", "Stand", "Double"], right: 1, why: "A normal win is all you need. More money or another card would only add risk." },
    { at: "end", say: "The dealer has 17. Leo wins 100 and you win 225. That makes 1,100 against 1,125: you win the tournament by 25 chips." },
    { h: 1, at: -2, say: "Another evening, another final. Leo has 1,000 again, you have 900, and Rosa has 400. But this time Leo starts with a big bet: 300. Rosa bets everything again." },
    { h: 1, at: -2, ask: "How much do you bet now?", opts: ["25", "300", "500"], right: 0, why: "If Leo loses, Leo has 700. With a small bet you keep at least 875 and win, whatever your own hand does. Leo loses more often than you would win a big bet." },
    { h: 1, at: 0, say: "Leo has 15, Rosa has 14, and you have 13. The dealer shows a king. Nobody at this table is happy." },
    { h: 1, at: 1, say: "Leo has to take a card. It is an 8, so 23. Leo is left with 700 chips." },
    { h: 1, at: 3, say: "Rosa gets a 5 and stands on 19. With a win Rosa would have 800." },
    { h: 1, at: 3, ask: "What do you still need from your own hand?", opts: ["A win", "At least a push", "Nothing at all"], right: 2, why: "If you lose your 25, you have 875. Leo has 700, and Rosa can reach 800 at most. You have already won." },
    { h: 1, at: "end", say: "You take a card, get a jack and bust. The dealer has 19, so Rosa keeps 400. You win the tournament with a hand that lost." },
    { h: 1, at: "end", list: [["The leader bets small: bet enough to pass", 1], ["The leader bets big: bet small", 1], ["Just bet the same as the leader", 0]], say: "So if you are just behind, do the opposite of the leader. The same bet would only keep the distance as it is." }
  ],
  keep: ["In a tournament only the order at the end counts.", "Work out what the leader has after a win and after a loss.", "Just behind? Do the opposite of what the leader does."]
},
{
  id: "time-to-go", course: "the-complete-player", lesson: "pro-head", title: "Time to go", line: "The hardest decision of the evening", art: ["Qd", "6c"],
  hands: [
    { t: "You 10/120: Qd 6c", d: "9h Td", w: "5s", a: "hit" },
    { t: "You 10/130: Ah 7s", d: "5c Tc", w: "Th 6h", a: "double" }
  ],
  steps: [
    { at: -2, say: "You came with $200 for three hours. At home you decided: at eleven o'clock the evening ends. Now it is ten to eleven, you have $120 left, and your eyes are tired." },
    { at: 0, ask: "16 against a 9, and this table has no surrender. What do you do?", opts: ["Hit", "Stand"], right: 0, why: "Tired players start to play by feeling, and the feeling says: do not bust. The chart is never tired. A hit loses about $50 for every $100, standing about $54." },
    { at: "end", say: "A 5! 21 against 19. You win $10 and have $130." },
    { at: "end", ask: "Mona says: you are getting lucky, stay a little longer! What do you do?", opts: ["Stay until I have my $200 back", "Stay as long as I win", "Go at eleven, as planned"], right: 2, why: "The cards do not know what you have lost or what time it is. If you move a limit, it is no longer a limit." },
    { h: 1, at: 0, say: "One round before eleven. An ace and a 7 against a 5." },
    { h: 1, at: 0, ask: "What does the chart say?", opts: ["Hit", "Stand", "Double"], right: 2, why: "Soft 18 against a 3 to a 6 is worth a second bet. One card cannot bust you, and with a 5 the dealer busts about 42 times in 100." },
    { h: 1, at: "end", say: "You get a ten and still have 18. The dealer has 15, draws a 6 and makes 21. That was $20, so you have $110." },
    { h: 1, at: "end", ask: "You wanted to go home with a win. What now?", opts: ["One more, with a bigger bet", "One more, just a small one", "Get up"], right: 2, why: "After a loss you want one more hand to win it back. After a win you want one more because it goes so well. There is always a reason for one more." },
    { h: 1, at: "end", say: "You wait until the round is over, push your chips forward and say: color up, please. The dealer changes the small chips into a few big ones." },
    { h: 1, at: "end", fig: [["$200", "your limit"], ["$90", "what it cost"], ["3 hours", "with friends"]], say: "At the cash desk you get $110. The evening has cost you $90, and you knew before that it could cost $200. That is what a good evening looks like, too." },
    { h: 1, at: "end", list: [["An alarm on the phone", 1], ["A plan for afterwards", 1], ["The bank card stays at home", 1], ["Winning it back", 0]], say: "Three things make it easier to get up. The fourth one never does." }
  ],
  keep: ["Decide about money and time at home, while you are calm.", "There is always a reason for one more hand.", "Between two rounds: color up, say thank you, and go."]
}
];
