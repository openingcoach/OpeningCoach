export default [
 {
  "id": "london",
  "name": "London System",
  "side": "w",
  "eco": "D02",
  "category": "d4",
  "level": "Beginner",
  "starter": true,
  "summary": "A solid, easy-to-learn system: d4, Bf4, e3, c3, Nd2, Ngf3, Bd3. The same setup works against almost everything Black does, so you spend less time memorising and more time understanding plans.",
  "ideas": [
   "Develop the dark-squared bishop to f4 BEFORE playing e3.",
   "Pawn triangle c3-d4-e3 makes your center very hard to break.",
   "Knight to e5 + f4 or Qf3/h4 are typical attacking plans on the kingside.",
   "Answer ...Bd6 with Bg3: if Black trades, hxg3 opens the h-file for your rook.",
   "When Black's queen hits b2 with ...Qb6, do not panic: Qb3 (offering a trade) or Qc1 (calm defence) keeps everything safe.",
   "Against a ...g6 fianchetto, put your bishop on e2 rather than d3 and play h3 so the f4-bishop always has a home on h2.",
   "If Black copies you with ...Bf5, play c4 and Qb3: the b7-pawn has lost its bishop protection."
  ],
  "lines": [
   {
    "name": "Main line vs ...d5, ...c5, ...Nc6",
    "goal": "This is your basic London set-up: pawns on c3-d4-e3, bishops on f4 and d3, knights on d2 and f3. Once everything is developed, a knight jumps to e5 and f4 supports it, giving you a kingside attack with Qf3 and Rf3-h3.",
    "pgn": "d4 {Take the center and free the c1-bishop.} d5 Bf4 {The London bishop comes out before e3 would block it in.} Nf6 e3 {Now the f1-bishop can develop too; the f4-bishop is already outside the pawn chain.} c5 {Black attacks your d4 pawn, the most common plan.} c3 {Supports d4 with a pawn so ...cxd4 can be met with exd4 or cxd4.} Nc6 Nd2 {Nd2, not Nc3: keeps the c3-pawn and supports a later e4.} e6 Ngf3 {The other knight develops; it guards d4 and eyes e5.} Bd6 {Black offers a trade of your strong bishop.} Bg3 {Meet ...Bd6 with Bg3. If ...Bxg3 then hxg3 opens the h-file for your rook.} O-O Bd3 {Classic London square: the bishop aims at h7.} b6 Ne5 {A strong outpost knight. Plans: f4, Qf3, Rf3-h3 attacking.} Bb7 f4 {Supports the e5 knight. You now have a Stonewall-like attacking setup: next O-O, Qf3 and Rf3-h3 against the black king.}"
   },
   {
    "name": "vs early ...Qb6 (attacking b2)",
    "goal": "After c3 your b2-pawn loses the f4-bishop's protection, so Black hits it with ...Qb6. Offer the queen trade with Qb3; if Black pushes ...c4, retreat to c2, finish development and then break with b3 to destroy Black's queenside space.",
    "pgn": "d4 d5 Bf4 Nf6 e3 c5 c3 Qb6 {Black attacks b2, which your bishop no longer guards.} Qb3 {Simplest: offer a queen trade. If ...Qxb3 axb3 your a-file opens for the rook and the b-pawn controls c4.} c4 {Black avoids the trade, gains space and attacks your queen.} Qc2 {The queen steps back but keeps an eye on e4 and on the b1-h7 diagonal. Watch out: if Black now plays ...Bf5?, the bishop is unprotected and Qxf5 simply wins a piece.} e6 {Black closes in the c8-bishop but now a later ...Bd7 or ...Bd6 is solid.} Nd2 {Normal London development: supports e4 and keeps c3 solid.} Nc6 Ngf3 {Knight to its best square, controlling e5.} Be7 Be2 {Be2 is modest but safe: the bishop is not a target for ...Nb4 or ...Bd6 ideas.} O-O O-O {Both kings are safe. Now the key plan.} Bd7 b3 {Undermine Black's c4-pawn. After ...cxb3 axb3 your a-rook gets an open file and Black's queenside space disappears.}"
   },
   {
    "name": "vs King's Indian setup (...g6, ...Bg7)",
    "goal": "Against the King's Indian fianchetto you play calmly: Nf3, e3, Be2, h3, c3 and castle. Your f4-bishop gets a safe home on h2 and you keep a rock-solid center; later Nbd2, a4 and maybe e4 give you space.",
    "pgn": "d4 Nf6 Bf4 {Same first moves as always.} g6 e3 Bg7 Nf3 {Develop and stop ...e5.} O-O Be2 {Against a fianchetto, Be2 is safer than Bd3 (the d3 bishop would bite on granite).} d6 {Black prepares ...e5 or ...Nh5 to hit your bishop.} h3 {Gives your bishop a home on h2 if Black plays ...Nh5.} c5 c3 {The usual pawn triangle: d4 stays rock solid.} Nc6 O-O {Calm development. Plans: Nbd2, a4, and Bh2 if needed.} Qb6 {The familiar hit at b2.} Qb3 {Again offering the trade on b3: if ...Qxb3 axb3 your rook gets the a-file, otherwise continue with Nbd2 and a4.}"
   },
   {
    "name": "vs Old Benoni (1...c5)",
    "goal": "When Black plays 1...c5 you push d5 and grab space instead of playing a London. Build a big center with e4, Nc3, Nf3, Bd3 and h3, then castle; later you can expand on the queenside with a4 or attack with Nh2 and f4.",
    "pgn": "d4 c5 d5 {Grab space! This is the principled answer.} e5 {Black closes the center.} e4 {Take even more space; your center is now huge.} d6 Nc3 {Prepare Nf3, Be2/Bd3 and h3. Your space advantage gives you a comfortable game.} Nf6 Nf3 {Natural development, also eyeing g5.} Be7 h3 {Stops ...Bg4 trading off your good knight.} O-O Bd3 {Develops and keeps e4 strongly protected.} Na6 {The knight heads for c7 or b4.} a3 {Stops ...Nb4 hitting your bishop.} Nc7 O-O {Everything is safe. Plans: g4 and Ng3-f5 on the kingside, or Rb1 and b4 to break Black's queenside.}"
   },
   {
    "name": "vs Englund Gambit (1...e5?!)",
    "goal": "The Englund Gambit is full of traps. Take the pawn, protect it with Nf3 and Bf4, and after ...Qb4+ block with Bd2. When the queen grabs b2, play Nc3! and chase the queen with your rook: you win lots of time.",
    "pgn": "d4 e5 {The Englund Gambit: dubious, but full of traps.} dxe5 {Take the pawn; Black has little for it.} Nc6 Nf3 {Defends e5 and develops.} Qe7 {Black piles up on e5 and prepares the ...Qb4+ trick.} Bf4 {Defends the e5 pawn.} Qb4+ Bd2 {Correct. Never Nbd2?? or Qd2?.} Qxb2 Nc3 {The key move! NOT 6.Bc3?? Bb4! 7.Qd2 Bxc3 8.Qxc3 Qc1#. Now Rb1 is a threat to trap Black's queen and you are far ahead in development.} Bb4 Rb1 {Kick the queen with tempo.} Qa3 Rb3 {Chases the queen again; White is clearly better with a big lead in development and Black's queen running around.}"
   },
   {
    "name": "vs Dutch Defense (1...f5)",
    "goal": "Against the Dutch keep your London development (Bf4, e3, Nf3, h3, Bd3, Nbd2, c3). Then prepare the e4 break with Qe2: opening the center punishes Black's loosened kingside (the e6 and e5 squares are weak after ...f5).",
    "pgn": "d4 f5 Bf4 {Same London development.} Nf6 e3 e6 Nf3 {Controls e5, the hole Black created with ...f5.} Be7 h3 {Gives the bishop a retreat square and prepares Bd3 without ...Nh5 or ...Bg4 annoyances.} O-O Bd3 {Points at f5 and h7 and supports the e4 break.} d6 Nbd2 {Another piece supports e4.} b6 c3 {Keeps d4 solid and gives your queen the c2 square.} Bb7 Qe2 {Next: e4 to open the center against Black's weakened e6/e5 squares, then castle on whichever side is safer.}"
   },
   {
    "name": "vs symmetrical ...Bf5 (c4 and Qb3)",
    "goal": "When Black copies you with ...Bf5, the b7-pawn is left without its bishop guard. Play c4, Nc3 and Qb3 to attack b7. If the queens come off with ...Qxb3 axb3, you get a nice endgame: the half-open a-file for your rook and a queenside pawn push with b4-b5.",
    "pgn": "d4 d5 Bf4 Nf6 e3 Bf5 {Black copies your London bishop. Now b7 is no longer defended by a bishop.} c4 {Attack Black's center at once; this also opens the way for Qb3.} e6 Nc3 {Pile up on d5.} c6 {Black makes d5 rock solid.} Qb3 {Hits b7, the weak spot left by ...Bf5.} Qb6 {Black defends b7 and offers a queen trade.} c5 {Gains time and space: the queen is kicked from b6.} Qxb3 axb3 {Capture toward the center... with the a-pawn! Your rook on a1 now attacks along the open a-file.} Nbd7 b4 {Your queenside pawns roll forward; next b5 to open lines.} Be7 h3 {A safe home on h2 for your bishop if Black plays ...Nh5.} O-O Nf3 {Develop the last minor piece.} a6 {Black stops b5 for now.} Be2 {Finish development and castle. Plan: Nd2, Kd2 or O-O, then Ra3 and b5 to attack Black's queenside where you have more space.}"
   },
   {
    "name": "vs ...Bf5 and ...dxc4",
    "goal": "If Black answers c4 by taking with ...dxc4, simply recapture with the bishop: you have quick development and a strong center. Castle, play Qe2 and push e4 with gain of time against the f5-bishop.",
    "pgn": "d4 d5 Bf4 Nf6 e3 Bf5 c4 e6 Nc3 dxc4 {Black gives up the center to win time.} Bxc4 {Recapture: your bishop is now active on c4 and you have a free hand in the center.} Nbd7 Nf3 {Develop and get ready to castle.} Bd6 Bg3 {Same rule as always: answer ...Bd6 with Bg3.} O-O O-O {King safe; now you can think about the center.} Qe7 Qe2 {Prepares e4, which will hit Black's f5-bishop.} Bxg3 hxg3 {Recapture toward the center; the g3-pawn guards f4 and h4.} c6 e4 {Gains space with tempo on the f5-bishop.} Bg6 Rad1 {Rooks behind the center pawns: next e5 or d5 opens the position in your favour.}"
   },
   {
    "name": "vs early ...c5 and ...Qb6 (calm Qc1)",
    "goal": "If Black plays ...c5 and ...Qb6 before you have played c3, the b2-pawn is attacked and Qb3 is not possible yet. Defend calmly with Qc1, then c3, Nd2, Ngf3 and Be2, and castle: you get your normal London. The same plan works if Black starts with 1...d5 2...c5.",
    "pgn": "d4 Nf6 Bf4 c5 {Black attacks d4 straight away.} e3 {Calm: support d4 and open the bishop's path.} Qb6 {Hits b2. Taking with ...Qxb2 would win a pawn.} Qc1 {Simple and solid: the queen guards b2 and c3 comes next.} Nc6 c3 {Pawn triangle: d4 is now very solid.} d5 Nd2 {Same London development as always.} Bf5 Ngf3 e6 Be2 {Be2 instead of Bd3 because Black's f5-bishop would trade it.} Be7 O-O O-O Ne5 {The knight jumps to its favourite square.} Nxe5 Bxe5 {Recapture with the bishop, now hitting f6 and the queenside.} Nd7 Bg3 {Keep the strong bishop. Plans: dxc5 and b4 to gain queenside space, or Nf3, Ne5 and f4 again.}"
   },
   {
    "name": "vs ...c5 and ...cxd4 (Exchange Caro reversed)",
    "goal": "If Black exchanges with ...cxd4, recapture with the e-pawn: the e-file opens and your bishop on d3 points at h7. With c3, Bd3, Qb3 (hitting b7) and Nd2-f3 you get an improved version of the Caro-Kann Exchange; later Rfe1 and Ne5 give you pressure.",
    "pgn": "d4 Nf6 Bf4 c5 e3 cxd4 {Black releases the tension early.} exd4 {Recapture with the e-pawn: the e-file opens and your f1-bishop can go to d3.} d5 c3 {Supports d4 for good.} Nc6 Bd3 {The bishop aims at h7, the most typical London target.} Bg4 Qb3 {Attacks b7: the black bishop has left the queenside.} Qc8 {Black defends b7.} Nd2 {Develops and supports Ngf3; c3 and d4 stay protected.} e6 Ngf3 {Develop and control e5.} Be7 {Careful: ...Bd6 here would simply hang the bishop to Bxd6, since Black has no c-pawn to recapture.} O-O {King safe; your pieces are all pointing at the kingside.} O-O Rfe1 {The rook takes the open e-file. Plan: Ne5 to trade Black's g4-bishop or attack, and Bh4 to pin the f6-knight.}"
   },
   {
    "name": "vs ...Nh5 chasing the bishop",
    "goal": "Black sometimes plays ...Nh5 to trade off your London bishop. Answer with Bg5, which attacks the queen; after ...Be7 trade bishops and continue with Bd3, castling and Ne5. The knight on h5 was a waste of time and usually has to go back to f6.",
    "pgn": "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Nh5 {Black hunts your bishop.} Bg5 {Attacks Black's queen! The bishop stays active instead of being captured.} Be7 {Black offers a trade of bishops.} Bxe7 Qxe7 Bd3 {Develop the last minor piece, aiming at h7.} Nf6 {The knight goes back: Black has lost two moves with it.} O-O O-O Ne5 {The usual outpost. Next f4, Qf3 and Rf3-h3 to attack.} Nd7 f4 {Supports e5 and joins the attack: the same plan as in the main line, with a free tempo for you.}"
   },
   {
    "name": "vs ...Bd6 and ...Bxg3 (open h-file)",
    "goal": "If Black trades on g3, recapture hxg3: your h1-rook suddenly has the open h-file against Black's king. Keep your king in the center for now, play Bd3, Ne5 and Qf3 or Qh5, and only castle (often long) when you know where Black's king is.",
    "pgn": "d4 d5 Bf4 Nf6 e3 e6 Nd2 {Support e4 and keep the c-pawn free to go to c3.} Bd6 {Black challenges your bishop.} Bg3 {Same rule: Bg3 against ...Bd6.} Bxg3 {Black trades.} hxg3 {Now the h-file is half-open for your rook on h1 without even moving it.} c5 c3 Nc6 Ngf3 {Develop and control e5.} O-O {Black castles into the open h-file.} Bd3 {The bishop aims at h7, where your h1-rook also points.} Qe7 Ne5 {Knight to e5. Plans: Qf3 or Qh5 and the rook on h1 attack h7. Do not hurry to castle short: your rook is already attacking.}"
   },
   {
    "name": "vs Queen's Indian setup (...e6, ...b6)",
    "goal": "Against ...b6 and ...Bb7 Black controls e4. Play Nf3, h3, c3, Nbd2, Bd3, castle and Qe2, then push e4 to take the center and close the b7-bishop's diagonal.",
    "pgn": "d4 Nf6 Bf4 e6 e3 b6 {Black plans ...Bb7 to control e4.} Nf3 Bb7 h3 {A safe home for the bishop on h2 and no ...Nh5 or ...Bg4 tricks.} c5 c3 {Keep d4 solid with the pawn triangle.} Be7 Nbd2 {This knight supports the e4 break.} O-O Bd3 {Aims at h7 and fights for e4.} d6 O-O Nbd7 Qe2 {The last piece to support e4.} a6 e4 {The key break: you take the center and block the b7-bishop. Next Rfe1 and e5 or d5 for a space advantage.}"
   }
  ]
 },
 {
  "id": "queens-gambit",
  "name": "Queen's Gambit",
  "side": "w",
  "eco": "D06-D69",
  "category": "d4",
  "level": "Intermediate",
  "summary": "The most classical way to play 1.d4: c4 attacks Black's center immediately. Rich positional play and long-term pressure on Black's queenside.",
  "ideas": [
   "c4 is not a real gambit: if ...dxc4 you usually regain the pawn.",
   "Pressure on d5 with Nc3, Nf3, Bg5.",
   "The minority attack (b4-b5) in the Exchange Variation.",
   "Beware the Elephant Trap: in the ...Nbd7 lines never grab on d5 with your knight while your g5-bishop can be hit with ...Bb4+ tricks.",
   "Against ...e5 gambits (Albin) do not play e3: the Lasker Trap punishes it. Use Nf3, g3 and Bg2 instead."
  ],
  "lines": [
   {
    "name": "QGD: Orthodox with Bg5",
    "goal": "Pin the f6-knight with Bg5 to increase pressure on d5. After the exchanges on d5 and e7 Black gets hanging pawns or an isolated pawn; you put your rook on the c-file and attack them.",
    "pgn": "d4 d5 c4 {Attack the d5 pawn.} e6 Nc3 {More pressure on d5.} Nf6 Bg5 {Pin the f6 knight, increasing pressure on d5.} Be7 e3 {Opens the way for your f1-bishop.} O-O Nf3 h6 Bh4 {Keep the pin.} b6 {Tartakower: Black fianchettoes the problem bishop.} cxd5 Nxd5 {Black frees his position by trading.} Bxe7 Qxe7 Nxd5 exd5 Rc1 {Pressure on the c-file against Black's c-pawn; if it ever goes to c5, you attack the hanging pawns on c5 and d5.}"
   },
   {
    "name": "QGD: Exchange Variation (minority attack)",
    "goal": "Exchange on d5 to fix Black's pawns, then push your b-pawn (b4-b5) against Black's c6-pawn: the minority attack. You aim to leave Black with a weak pawn on c6 or d5 to attack for the rest of the game.",
    "pgn": "d4 d5 c4 e6 Nc3 Nf6 cxd5 {Fix Black's pawn structure.} exd5 Bg5 {Pin the knight and develop.} Be7 e3 c6 Bd3 {Best square: the bishop eyes h7.} Nbd7 Qc2 {Stops ...Bf5 trading your good bishop... and keeps an eye on h7.} O-O Nge2 {Knight on e2 keeps f3 free for the f-pawn and supports a later f3/e4 plan.} Re8 O-O Nf8 Rab1 {Prepare b4-b5: the minority attack, creating a weak pawn on c6.}"
   },
   {
    "name": "Queen's Gambit Accepted",
    "goal": "Black takes on c4 but cannot keep the pawn. Stop ...e5 with Nf3, play e3 and win the pawn back with Bxc4; you get free development and a nice center. If Black hits back with ...c5, trading queens gives you a comfortable endgame.",
    "pgn": "d4 d5 c4 dxc4 {Black takes the pawn but cannot keep it.} Nf3 {Stops ...e5.} Nf6 e3 {Opens the bishop to recapture on c4.} e6 Bxc4 {Pawn regained with a nice center.} c5 O-O a6 dxc5 {or a4. Trading on c5 leads to a pleasant endgame.} Qxd1 Rxd1 Bxc5 {Your king is ready, Black's is still in the center and your rook owns the d-file: a small but safe edge. Next Nbd2-b3 or Be2 and Bd2.}"
   },
   {
    "name": "Slav: 4...dxc4 5.a4",
    "goal": "In the Slav Black takes on c4 and wants to keep the pawn with ...b5. a4 stops that, then e3 and Bxc4 regain it. Castle, play Qe2 and push e4 to gain the center with tempo.",
    "pgn": "d4 d5 c4 c6 {The Slav: Black supports d5 with a pawn and keeps the c8-bishop free.} Nf3 {Flexible development; stops ...e5.} Nf6 Nc3 {More pressure on d5.} dxc4 {Black takes and hopes to keep the pawn with ...b5.} a4 {Stops ...b5. You will win the pawn back.} Bf5 e3 {Opens your f1-bishop to recapture.} e6 Bxc4 {Pawn back, and the bishop is active.} Bb4 {Black pins your knight.} O-O O-O Qe2 {Prepares e4.} Nbd7 e4 {Gain the center with tempo on the f5-bishop.} Bg6 Bd3 {Protects e4. Plan: e5 to kick the f6-knight, then attack on the kingside with Nh4 or Qe3.}"
   },
   {
    "name": "Semi-Slav: 5.e3 and Qc2",
    "goal": "Against the Semi-Slav (...c6 and ...e6) play solid: e3, Qc2, Bd3 and castle. When Black takes on c4, recapture with the bishop and push e4 to gain the center.",
    "pgn": "d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 {The Semi-Slav: a very solid wall of pawns.} e3 {Calm and solid: the f1-bishop is ready to develop.} Nbd7 Qc2 {The queen supports e4 and eyes h7.} Bd6 Bd3 {Develop, aim at h7.} O-O O-O dxc4 Bxc4 {Recapture; the bishop is active again.} b5 {Black gains time on your bishop.} Bd3 {Back to the good diagonal toward h7.} Bb7 e4 {Your big center pawn break. Plans: e5 to push the f6-knight away and then attack on the kingside.}"
   },
   {
    "name": "QGA: Black tries to keep the pawn with ...b5",
    "goal": "If Black holds on to the c4-pawn with ...b5, strike at once with a4 and b3: the pawn chain falls apart and you win the pawn back with a better position. Remember: c4 is not a real gambit.",
    "pgn": "d4 d5 c4 dxc4 Nf3 Nf6 e3 b5 {Greedy: Black tries to protect the extra pawn.} a4 {Attack the b5 support at once.} c6 axb5 cxb5 b3 {Strike the base of the chain: c4 can no longer be held.} cxb3 Bxb5+ {Regain the pawn with check.} Bd7 Qxb3 {Material is equal, your pieces are active and Black's a-pawn is isolated.} e6 O-O Be7 Nc3 {Develop the last minor piece. Plan: Rd1, Ne5 and e4 with clear pressure on the queenside.}"
   },
   {
    "name": "Albin Countergambit (2...e5)",
    "goal": "Take the pawn and keep it. Develop with Nf3, g3, Bg2 and Nbd2 and do not play e3 (Lasker Trap). Black usually castles long; you attack him there with Qa4, b4 and b5 while the d4-pawn becomes weak.",
    "pgn": "d4 d5 c4 e5 {The Albin Countergambit.} dxe5 {Take the pawn.} d4 {This pawn cramps you; do not try to win it at once.} Nf3 {Correct. Avoid 4.e3?? Bb4+ 5.Bd2 dxe3! 6.Bxb4 exf2+ 7.Ke2 fxg1=N+!, the Lasker Trap.} Nc6 g3 {Fianchetto: the g2-bishop will hit the queenside where Black's king is going.} Be6 Nbd2 {The knight can later go to b3 to attack d4.} Qd7 Bg2 O-O-O O-O {King safe; Black's king is on the queenside, your target.} Bh3 {Black wants to trade your strong bishop.} Bxh3 Qxh3 Qa4 {The queen attacks a7 and supports the b4-b5 pawn storm. Your attack is faster than Black's ...h5-h4.}"
   },
   {
    "name": "Tarrasch Defense (3...c5)",
    "goal": "In the Tarrasch Black accepts an isolated pawn on d5 for active pieces. Take on d5, fianchetto with g3 and Bg2 to hit d5, trade on d4 and blockade: the long-term weakness of d5 gives you the edge.",
    "pgn": "d4 d5 c4 e6 Nc3 c5 {The Tarrasch: Black hits back in the center.} cxd5 {Exchange to give Black an isolated pawn.} exd5 Nf3 Nc6 g3 {The bishop on g2 will hit the d5-pawn, the target.} Nf6 Bg2 Be7 O-O O-O Bg5 {Pressure on f6, the knight that guards d5.} cxd4 Nxd4 {Your knight blockades in front of the isolated pawn.} h6 Be3 {Keep the bishop, controlling d4.} Re8 a3 {Stops ...Bb4 and ...Nb4. Plan: Rc1, Qa4 or Qd3 and Rfd1, piling up on the weak d5-pawn.}"
   },
   {
    "name": "QGD with ...Nbd7: avoid the Elephant Trap",
    "goal": "After 4.Bg5 Nbd7 you can transpose to the Exchange Variation with cxd5, but never take the d5-pawn with your knight: the Elephant Trap costs you a piece. Develop with e3, Bd3, Qc2, Nge2 and castle, then start the minority attack.",
    "pgn": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 {Sets the Elephant Trap.} cxd5 exd5 {The d5-pawn looks like it is hanging...} e3 {Not 6.Nxd5?? Nxd5! 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8 and Black wins a piece. Just develop.} c6 Bd3 {Best square for the bishop, aiming at h7.} Be7 Qc2 {Stops ...Ne4 and ...Bf5 ideas.} O-O Nge2 {Same Exchange Variation set-up.} Re8 O-O Nf8 Rab1 {Prepare b4-b5, the minority attack.} a5 a3 {Prepare b4 anyway. If ...axb4 axb4 the a-file opens and b4-b5 still comes, leaving Black with a weak c6 or d5 pawn.}"
   }
  ]
 },
 {
  "id": "italian-white",
  "name": "Italian Game",
  "side": "w",
  "eco": "C50-C54",
  "category": "e4",
  "level": "Beginner",
  "summary": "Develop fast, put the bishop on c4 aiming at f7, castle and build up slowly with c3 and d3 (the Giuoco Pianissimo) – the main choice of top players today.",
  "ideas": [
   "Bc4 targets the f7 square, the weakest point in Black's camp.",
   "c3 + d4 to build a big center, or c3 + d3 for a slow, safe build-up.",
   "The b1-knight goes d2-f1-g3 to join the kingside attack.",
   "Against 3...Nf6, 4.Ng5 attacks f7; after 4...d5 5.exd5 Na5 check with Bb5+ and keep the extra pawn.",
   "Never play Nxe5?? against the Blackburne Shilling Gambit (3...Nd4): ...Qg5! wins material."
  ],
  "lines": [
   {
    "name": "Giuoco Pianissimo (slow build-up)",
    "goal": "A slow, safe build-up: c3, d3, castle, Re1, h3 and the knight manoeuvre Nbd2-f1-g3. You keep everything protected and prepare d4 or a kingside attack with Nh4-f5 later.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 {Aims at f7.} Bc5 c3 {Prepares d4 and gives the bishop a retreat square on c2.} Nf6 d3 {The calm version. You keep everything protected.} d6 O-O O-O Re1 {Supports e4 and prepares d4 later.} a6 Bb3 {Avoids ...Na5 trading your good bishop.} Ba7 h3 {Stops ...Bg4 pins.} h6 Nbd2 {The knight starts its trip to g3.} Re8 Nf1 {The classic manoeuvre: Nd2-f1-g3.} Be6 Ng3 {The knight is ready for Nf5 or Nh4-f5. Plans: Bc2 and d4, or a kingside attack.}"
   },
   {
    "name": "Italian with c3 and d4 (center)",
    "goal": "The direct approach: c3 and d4 build a big center. After the trades you often get an isolated d-pawn but active pieces; use them with Qb3, castling and rooks to e1 and c1.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 {Build a big center now.} exd4 cxd4 {Two center pawns side by side.} Bb4+ Bd2 {Simple and safe.} Bxd2+ Nbxd2 d5 {Black hits back in the center.} exd5 Nxd5 Qb3 {Pressure on d5 and b7.} Nce7 O-O O-O Rfe1 {You have the isolated d-pawn but active pieces. Plan: Ne4, Rac1 and pressure on the e- and c-files.}"
   },
   {
    "name": "Fried Liver Attack vs 4...d5?!",
    "goal": "If Black answers 4.Ng5 with ...d5 and ...Nxd5, sacrifice the knight on f7 to drag Black's king into the center. Then pile up on the pinned d5-knight and open lines with d4: White has a very dangerous attack.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 {Attacks f7 twice.} d5 {Black blocks the bishop: the only good way.} exd5 {Take the pawn: now the d5-knight trick is possible.} Nxd5 {Natural but risky. (4...Na5 is best.)} Nxf7 {The Fried Liver sacrifice!} Kxf7 Qf3+ {Check, and the queen also attacks the d5-knight.} Ke6 {The king must defend the d5 knight.} Nc3 {Pile up on the pinned knight.} Nb4 Qe4 {Pressure on the d5-knight and the e5-pawn.} c6 a3 {Kick the b4-knight away from its defensive job.} Na6 d4 {Open lines toward the exposed king. White has a dangerous attack: next Bf4 and O-O-O.}"
   },
   {
    "name": "Two Knights: 5...Na5 main line",
    "goal": "Black's best reply to 4.Ng5 is to give a pawn with ...Na5. Keep the pawn with Bb5+, retreat the knight to f3 and later e5, and develop calmly with d4, b3 and Bb2. Black has activity for the pawn, so finish development before grabbing more.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 {Best: Black attacks your bishop instead of recapturing.} Bb5+ {Check first, so the bishop is not traded.} c6 dxc6 bxc6 Be2 {The bishop goes back; you are a pawn up.} h6 {Black kicks your knight.} Nf3 e4 {Black gains space with tempo.} Ne5 {A good central square.} Bd6 d4 {Attack the e4-pawn's base. Black can take en passant.} exd3 Nxd3 {Your knight is safe and controls key squares.} Qc7 b3 {Prepare Bb2 to control the long diagonal.} O-O Bb2 {You are a pawn up with a solid position. Plan: Nd2, O-O, and slowly use the extra pawn.}"
   },
   {
    "name": "Blackburne Shilling Gambit (3...Nd4) - do not take e5",
    "goal": "3...Nd4 sets a trap: 4.Nxe5?? Qg5! wins material. Simply trade knights with Nxd4 and hit the d4-pawn with c3. If Black then plays the natural ...Bc5?, Bxf7+ and Qh5+ win material because the bishop on c5 is loose.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Nd4 {The Blackburne Shilling trap.} Nxd4 {Correct! Never 4.Nxe5?? Qg5 hitting e5 and g2.} exd4 c3 {Attack the d4-pawn at once.} Bc5 {Natural, but a mistake: the bishop and the f7-pawn are both unprotected.} Bxf7+ {Punish it! ...Bc5 left both the f7-pawn and the c5-bishop unprotected.} Kxf7 Qh5+ {Check, and the queen also attacks the loose c5-bishop: a fork.} g6 Qxc5 {You won a pawn and Black's king can no longer castle.} Nf6 Qxd4 {Grab the weak d4-pawn too: two pawns up.} Re8 d3 {Protect e4 against the knight and rook. Next: O-O, Nc3 and Bf4. You are two pawns up with the safer king.}"
   },
   {
    "name": "Hungarian Defense (3...Be7)",
    "goal": "Black plays passively with ...Be7. Grab the center with d4, recapture with the knight and develop quickly (O-O, Nc3, h3). You keep a space advantage and free development.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Be7 {The Hungarian: solid but passive.} d4 {Take the center now that Black is not attacking e4.} exd4 Nxd4 {Your knight is strong in the center.} d6 O-O Nf6 Nc3 {Develop and protect e4.} O-O h3 {Stops ...Bg4 and ...Ng4.} Re8 Re1 Bf8 Bf4 {All your pieces are developed and you have more space. Plan: Qd2, Rad1 and maybe Nf5 or a kingside attack.}"
   },
   {
    "name": "Giuoco Pianissimo vs ...d5",
    "goal": "If Black strikes with ...d5 in the slow Italian, take on d5, castle and play Re1 to attack the e5-pawn. Then h3 and Nbd2-e4-g3 bring the knight to the kingside, kicking the black bishops around.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 {Slow and solid.} d5 {Black opens the center.} exd5 Nxd5 O-O {Castle before doing anything else.} O-O Re1 {The rook hits e5.} Bg4 {Black pins your knight.} h3 {Ask the bishop to decide.} Bh5 Nbd2 {The knight is heading for e4 or g3.} Kh8 {Black prepares ...f5.} Ne4 {Strong central knight that hits the c5-bishop.} Bb6 Ng3 {Hits the h5-bishop and pushes it away from your king. Plan: Bb3, Ng5 or Nf5 with kingside pressure.}"
   },
   {
    "name": "Semi-Italian (3...d6)",
    "goal": "Against 3...d6 keep the slow c3-d3 set-up. If Black hunts your bishop with ...Na5, go back to b5 and a4 and drop it on c2, Ruy Lopez style, then bring the knight round via d2-f1-g3.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 d6 {Solid but passive.} c3 {Prepares d4 and a retreat square on c2 for the bishop.} Nf6 d3 Be7 O-O O-O Re1 {Supports e4 and prepares Nbd2-f1.} Na5 {Black wants to trade your good bishop.} Bb5 {Avoid the trade.} a6 Ba4 b5 Bc2 {The bishop is safe on c2 and still aims at the kingside.} c5 Nbd2 {Next Nf1-g3 and d4: a comfortable Ruy-Lopez-like position.}"
   }
  ]
 },
 {
  "id": "ruy-white",
  "name": "Ruy Lopez (Spanish)",
  "side": "w",
  "eco": "C60-C99",
  "category": "e4",
  "level": "Intermediate",
  "summary": "Bb5 pressures the knight that defends e5. One of the oldest and deepest openings; leads to long strategic battles.",
  "ideas": [
   "Indirect pressure on e5.",
   "c3 + d4 to build the ideal center.",
   "The bishop often retreats to c2 after ...a6 and ...b5.",
   "Do not grab d4 too early against ...d6 lines: Noah's Ark Trap (...b5, ...c5, ...c4) can trap your bishop on b3.",
   "h3 before d4 stops the annoying ...Bg4 pin."
  ],
  "lines": [
   {
    "name": "Closed Ruy Lopez",
    "goal": "The main line: castle, Re1, Bb3, c3, h3 and d4 build the ideal center. Then the knight goes Nbd2-f1-g3 and you slowly prepare a kingside attack while Black looks for queenside play.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 {Pressure on the e5 defender.} a6 Ba4 {Keep the pin-like pressure; the bishop stays on the diagonal.} Nf6 O-O {e4 is \"attacked\" but you can afford it: Nxe4 Re1/d4 regains it.} Be7 Re1 {Protects e4 for real.} b5 Bb3 {The bishop stays on the a2-g8 diagonal toward f7.} d6 c3 {Prepare d4.} O-O h3 {Stops ...Bg4 so d4 can be played.} Na5 {Black chases the bishop.} Bc2 {The bishop's safe home, still aiming at the kingside.} c5 d4 {The big center is in place.} Qc7 Nbd2 {Next Nf1-g3 joins the kingside: a long strategic fight where your extra space counts.}"
   },
   {
    "name": "Berlin Defense (endgame)",
    "goal": "Against the Berlin you open the center at once with d4. After the queen trade Black's king is stuck in the middle and has the bishop pair, while you have a healthy kingside majority to push forward (f4-f5 later). Develop with Nc3, h3, Bf4 and Rad1.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 Nf6 {The Berlin.} O-O {Ignore the attack on e4: you can get the pawn back.} Nxe4 d4 {Open the center while Black's king is still in the middle.} Nd6 Bxc6 dxc6 dxe5 {Kick the knight.} Nf5 Qxd8+ Kxd8 {The famous Berlin endgame. Black has lost castling rights; you have a kingside pawn majority.} Nc3 {Develop; Ne4 or Rd1 next.} Ke8 h3 {Stops ...Bg4 and ...Nh4 ideas and prepares g4. Plan: Bf4, Rad1 and a slow kingside pawn advance.}"
   },
   {
    "name": "Exchange Variation",
    "goal": "Give up the bishop to damage Black's pawn structure. Open the center with d4 and trade queens: in the endgame your healthy 4-vs-3 kingside majority can make a passed pawn, while Black's doubled c-pawns cannot.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 {Give up the bishop to damage Black's pawn structure.} dxc6 O-O {Not 5.Nxe5? Qd4! forking e5 and e4.} f6 {Black protects e5.} d4 {Open the center.} exd4 Nxd4 c5 Nb3 {Safe square; the knight can come back to d2 or c3 later.} Qxd1 Rxd1 {Your healthy 4-vs-3 kingside majority can create a passed pawn in the endgame.}"
   },
   {
    "name": "Open Ruy Lopez (5...Nxe4)",
    "goal": "In the Open Ruy Black takes e4. Hit back with d4, push dxe5 and support the e5-pawn. Then attack Black's e4-knight with Bc2 and Nbd2, and use the d4 square for your knights.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 {The Open Ruy: Black grabs e4.} d4 {Strike back at once while Black's king is in the center.} b5 Bb3 d5 {Black gives back the pawn to keep the knight strong.} dxe5 {Now the e5-pawn cramps Black.} Be6 c3 {Gives the bishop a retreat square on c2 and supports d4.} Be7 Nbd2 {Challenge the e4-knight.} O-O Bc2 {Another attacker on e4.} f5 {Black supports the knight.} Nb3 {Heading for d4, the best square in the position.} Qd7 Nfd4 {A super knight on d4. Plan: f3 to kick the e4-knight, or Nxe6 to win the bishop pair.}"
   },
   {
    "name": "Anti-Marshall (8.a4)",
    "goal": "If Black castles early (hinting at the Marshall Gambit), avoid it with 8.a4 and play quietly with d3. You pressure the b5-pawn, gain queenside space with a5, and keep a comfortable, low-theory game.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O {Black is ready for the Marshall Gambit after c3 d5.} a4 {Avoid the Marshall: attack the b5-pawn instead.} b4 d3 {Calm: protect e4; no gambits for Black.} d6 a5 {Gain space and fix Black's queenside pawns.} Be6 Nbd2 {Develop; the knight can go to c4.} Rb8 Bxe6 {Trade the bishops.} fxe6 Nc4 {The knight is strong on c4, eyeing b6 and e5. Plan: c3 to open lines against b4, and Bd2.}"
   },
   {
    "name": "Steinitz Deferred (4...d6) - avoid Noah's Ark",
    "goal": "Against 4...d6 play c3 before d4 so your bishop always has the c2 retreat. This avoids the Noah's Ark Trap. Then castle, Re1, Nbd2-f1-g3: a typical slow Spanish where your extra space counts.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 {The Steinitz Deferred.} c3 {Careful! 5.d4?! b5 6.Bb3 Nxd4 7.Nxd4 exd4 8.Qxd4?? c5! and ...c4 traps your bishop: Noah's Ark. c3 first is safe.} Bd7 d4 {Now build the center.} Nf6 O-O Be7 Re1 {Protect e4.} O-O Nbd2 {Next Nf1-g3.} Re8 Nf1 Bf8 Ng3 {Classic set-up: more space for you. Plans: h3, Bc2 and a kingside push, or d5 to gain more space.}"
   },
   {
    "name": "Schliemann Gambit (3...f5) - 4.d3",
    "goal": "The Schliemann is a sharp gambit. Avoid the heavy theory with 4.d3: you protect e4, develop calmly and later use the f7 weakness and the light squares around Black's king.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 f5 {The Schliemann: a counter-gambit.} d3 {Simple: protect e4 and keep it solid.} fxe4 dxe4 {Recapture; the d-file opens for your queen.} Nf6 O-O {Castle quickly.} d6 Nc3 Be7 Bc4 {Now the bishop aims at the weak g8-a2 diagonal: Black can no longer castle easily.} Bg4 h3 {Ask the bishop.} Bxf3 Qxf3 {You have the bishop pair.} Nd4 Qd3 {The queen protects c2 and stays active.} c6 Ne2 {Challenge the d4-knight. Plan: Nxd4, Be3, and use your bishops on the light squares.}"
   },
   {
    "name": "Classical Defense (3...Bc5)",
    "goal": "Against 3...Bc5 play c3 and d4 to build a big center while gaining time on the bishop. Then Re1, h3 and Na3. Watch the b5-bishop's diagonal toward e8: when Black's rook sits on e8, d5 kicking the c6-knight can win the exchange.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 Bc5 {The Classical: the bishop is active.} c3 {Prepare d4, gaining time on the bishop.} Nf6 O-O O-O d4 {Build the ideal center.} Bb6 Re1 {Protect e4.} d6 h3 {Stop ...Bg4.} h6 Na3 {The knight heads for c4 or c2.} Re8 d5 {Kick the knight! If it goes to e7, the e8-rook is exposed to your b5-bishop.} Ne7 Bxe8 {Wins the exchange: your bishop for Black's rook.} Nxe8 Nc4 {Trade off Black's best piece, the b6-bishop.} c6 Nxb6 Qxb6 c4 {Keep the d5-pawn strong. You are an exchange up with more space: finish development with Be3 and Qd3, then use the c-file.}"
   },
   {
    "name": "Bird's Defense (3...Nd4)",
    "goal": "Trade knights on d4: Black's doubled d-pawn on d4 is a long-term target. Castle, play Bc4, Re1 and c3, and open the c-file against Black.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 Nd4 {Bird's Defense: Black moves the knight twice.} Nxd4 exd4 O-O {Castle first; the d4-pawn will not run away.} c6 Bc4 {The bishop goes to the f7 diagonal.} Nf6 Re1 {Protect e4.} d6 c3 {Attack the d4-pawn.} Be7 cxd4 {You win the center.} O-O Nc3 {Big center, quick development. Plan: d3 or d5 to cramp Black, then Bf4 and Qb3.}"
   }
  ]
 },
 {
  "id": "scotch-white",
  "name": "Scotch Game",
  "side": "w",
  "eco": "C44-C45",
  "category": "e4",
  "level": "Beginner",
  "summary": "Open the center immediately with 3.d4. Clear, active play with less theory than the Ruy Lopez.",
  "ideas": [
   "Trade the e5 pawn early to get open lines.",
   "After Nxc6 bxc6 e5, gain space and kick Black's knight.",
   "Watch the e4-pawn: Black's queen often attacks it (...Qh4, ...Qf6, ...Qg6).",
   "Against ...d6 setups, pin with Bb5 and beware of castling traps (Tarrasch Trap)."
  ],
  "lines": [
   {
    "name": "Mieses Variation",
    "goal": "Trade on c6 and push e5 to kick Black's knight. Protect e5 with Qe2 and chase the knight with c4. Black's queenside pawns are broken; you have more space.",
    "pgn": "e4 e5 Nf3 Nc6 d4 {Strike the center at once.} exd4 Nxd4 {Recapture with the knight in the center.} Nf6 {Black attacks e4.} Nxc6 {Trade first to weaken Black's pawns.} bxc6 e5 {Gain space and kick the knight.} Qe7 Qe2 {Pins the e5 pawn defence – the queen protects it.} Nd5 c4 {Kick the knight again.} Ba6 b3 {Protects c4. You have more space and Black's pawns are split; next Bb2, g3 and Bg2.}"
   },
   {
    "name": "Classical 4...Bc5",
    "goal": "Against 4...Bc5 support the d4-knight with Be3 and c3. Develop with Bc4 or Be2 and castle, always watching the e4-pawn; then f4 gains space and attacks.",
    "pgn": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 {Black attacks the d4-knight.} Be3 {Trade off Black's active bishop.} Qf6 {Black piles up on d4.} c3 {The d4-knight is now defended by a pawn.} Nge7 Bc4 Ne5 {Black hits your bishop.} Be2 {The bishop steps back and protects the knight route.} Qg6 {Black attacks e4 and g2.} O-O {Castle: g2 is safe.} d6 {Watch out for ...Qxe4: keep e4 protected.} f4 {Gain space and kick the e5-knight. Plan: Nd2, Bf3 and Kh1.}"
   },
   {
    "name": "Mieses with 8...Nb6",
    "goal": "If the d5-knight retreats to b6, develop with Nc3, keep e5 protected with the queen (Qe4) and meet the pins calmly. Black's queenside pawns stay weak.",
    "pgn": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Nb6 {The knight retreats here instead of moving the bishop.} Nc3 {Develop and protect e4/d5.} Qe6 {Black attacks c4 and eyes e5.} Qe4 {Centralise the queen and protect e5.} Bb4 {Black pins your knight.} Bd2 {Unpin calmly.} Ba6 {Black attacks c4.} b3 {Protect c4. You keep the space and a sound extra center; next Bd3 and O-O.}"
   },
   {
    "name": "Steinitz 4...Qh4",
    "goal": "4...Qh4 attacks e4. Develop with Nc3 and Be2 and give the pawn if needed: after Nb5 and castling your development lead is huge and Black's king is stuck in the center.",
    "pgn": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 {Black attacks e4 at once.} Nc3 {Develop and protect e4.} Bb4 {Pins the knight; now e4 is attacked twice.} Be2 {Develop and allow castling. The e4-pawn is a gambit.} Qxe4 {Black grabs the pawn.} Nb5 {Threatening Nxc7+ forking king and rook.} Bxc3+ bxc3 Kd8 {The king has to stay in the center.} O-O {Castle: you have a huge lead in development for the pawn.} Nf6 Bd3 {Attacks the queen with tempo. Next Re1 and Ba3: Black's king will be in big danger.}"
   },
   {
    "name": "4...Nxd4 (early queen centralisation)",
    "goal": "If Black trades knights on d4, recapture with the queen: it is strong in the center and cannot be easily attacked. Develop quickly with Bc4, Nc3, castle, Bf4 and Rad1.",
    "pgn": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 {Black trades knights.} Qxd4 {A centralised queen; nothing can kick it easily.} d6 Bc4 {Develop with an eye on f7.} Nf6 Nc3 {Protect e4.} Be7 O-O O-O Bf4 {Develop the last minor piece.} c6 Rad1 {Rooks behind the queen on the d-file. Plan: e5 to open the position, with pressure on d6.}"
   },
   {
    "name": "3...d6: pin with Bb5",
    "goal": "Against 3...d6 pin the c6-knight with Bb5 and develop. When Black finally gives up the center with ...exd4, recapture, trade on c6 and pin the f6-knight with Bg5: you have more space and Black has weak pawns.",
    "pgn": "e4 e5 Nf3 Nc6 d4 d6 {Black defends e5 instead of taking.} Bb5 {Pin the knight that defends e5.} Bd7 Nc3 {Develop; e5 is under pressure.} Nf6 O-O Be7 Re1 {Protect e4 and keep the pressure on e5.} exd4 {Black gives up the center. (7...O-O? falls into the Tarrasch Trap.)} Nxd4 O-O Bxc6 {Damage Black's pawns.} bxc6 Bg5 {Pin the f6-knight.} Re8 Qd3 {Next Rad1 and maybe f4: you have more space and Black's c-pawns are weak.}"
   },
   {
    "name": "Tarrasch Trap (3...d6 and an early ...O-O)",
    "goal": "A famous trap: if Black castles before taking on d4, trade on c6, win the e5-pawn and after a few forced moves Be7 wins the exchange. Learn the sequence: Bxc6, dxe5, Qxd8, Nxe5, Nd3, f3, Bg5 and Be7.",
    "pgn": "e4 e5 Nf3 Nc6 d4 d6 Bb5 Bd7 Nc3 Nf6 O-O Be7 Re1 O-O {A mistake: Black castles too early.} Bxc6 {Remove the defender of e5.} Bxc6 dxe5 dxe5 Qxd8 Raxd8 Nxe5 {You win a pawn.} Bxe4 {Black tries a counter-trick.} Nxe4 Nxe4 Nd3 {The e4-knight is attacked by Re1 and will be trapped by f3.} f5 f3 Bc5+ {Black gives up the bishop to save the knight.} Nxc5 Nxc5 Bg5 {Attacks the d8-rook.} Rd5 Be7 {Forking the f8-rook and the c5-knight: you win the exchange and the game.}"
   }
  ]
 },
 {
  "id": "vienna-white",
  "name": "Vienna Game",
  "side": "w",
  "eco": "C25-C29",
  "category": "e4",
  "level": "Intermediate",
  "summary": "2.Nc3 followed by f4: an aggressive, surprise-value opening that avoids the Petrov and much Ruy theory.",
  "ideas": [
   "f4 to open the f-file.",
   "Bc4 + Qh5 tricks against careless defence.",
   "After f4 and fxe5, the e5-pawn cramps Black's kingside: support it with Nf3, d4 and Qe2.",
   "Against 2...Nc6 develop with Bc4 and play d3, then f4 later (a King's Gambit with an extra move)."
  ],
  "lines": [
   {
    "name": "Vienna Gambit 3.f4 d5",
    "goal": "Black answers the gambit with ...d5. Take on e5 and build a strong center with Nf3 and d4; the e5-pawn cramps Black. Develop with Bd3 and castle, and use the open f-file.",
    "pgn": "e4 e5 Nc3 {Protect e4 and prepare f4.} Nf6 f4 {The Vienna Gambit.} d5 {Best response.} fxe5 {Take on e5: the pawn kicks Black's knight.} Nxe4 Nf3 {Protects e5 and develops.} Be7 d4 {A big center.} O-O Bd3 {Challenge the strong e4-knight.} f5 exf6 {Open the f-file.} Bxf6 O-O {Castle: your rook on f1 now uses the half-open f-file. Plan: Nxe4 and Bg5 or Qe1.}"
   },
   {
    "name": "2...Nc6 3.Bc4",
    "goal": "Against 2...Nc6 develop the bishop to c4. If Black copies with ...Bc5, Qg4 hits g7 and the bishop at once. The line is tricky: White's king walks but Black's king is also stuck and you have strong threats.",
    "pgn": "e4 e5 Nc3 Nc6 Bc4 {Aim at f7.} Bc5 Qg4 {A fork: hits g7 and the bishop on c5.} Qf6 {Black defends g7 and attacks f2.} Nd5 {Threatens Nxc7+ and Qxg7.} Qxf2+ Kd1 {The king walks, but White has huge threats.} Kf8 {Black protects g7 and c7 indirectly.} Nh3 {Attacks the queen and develops. White has strong threats (Rf1, d3), and Black's queen is in danger.}"
   },
   {
    "name": "Vienna Gambit 3...exf4",
    "goal": "If Black takes the gambit pawn, push e5 to kick the f6-knight back home. Then Nf3, d4 and Qe2 give you a big center, and you win the f4-pawn back with Bxf4 with a lead in development and the open d-file.",
    "pgn": "e4 e5 Nc3 Nf6 f4 exf4 {Black takes the gambit pawn.} e5 {Kick the knight back.} Ng8 {The only safe square.} Nf3 {Develop and stop ...Qh4+.} d6 d4 {Build the center.} dxe5 Qe2 {Pin the e-file: Black cannot easily keep e5.} Be7 dxe5 Nc6 Bxf4 {Pawn back, and you are much better developed.} Be6 Rd1 {Your rook takes the open d-file and hits Black's queen. Black is behind in development: plan a3, Nd5 or Nb5 and kingside castling.}"
   },
   {
    "name": "2...Bc5 3.Nf3",
    "goal": "Against 2...Bc5 simply develop: Nf3 and d4 open the center. Recapture with the knight, castle, and push the bishop back with Nb3; then Bg5 pins the f6-knight.",
    "pgn": "e4 e5 Nc3 Bc5 {Black develops the bishop to the active c5-square.} Nf3 {Develop and attack e5.} d6 d4 {Open the center while Black's knights are at home.} exd4 Nxd4 {A strong central knight.} Nf6 Be2 {Simple development, ready to castle.} O-O O-O Re8 Nb3 {Kick the bishop off its good diagonal.} Bb6 Bf3 {Protect e4.} Nc6 Bg5 {Pin the f6-knight. Plan: Qd2, Rad1 and Nd5.}"
   },
   {
    "name": "Vienna Gambit 3...d6",
    "goal": "If Black defends with ...d6, develop with Nf3 and Bb5 (pinning the c6-knight). After ...exf4 recapture with the bishop, castle and bring the queen to g3 via e1: a direct attack on the kingside.",
    "pgn": "e4 e5 Nc3 Nf6 f4 d6 {Black supports e5.} Nf3 {Develop and attack e5.} Nc6 Bb5 {Pin the knight that defends e5.} Bd7 d3 {Protect e4.} exf4 Bxf4 {Pawn back, and the bishop is active.} Be7 O-O {Your rook is on the half-open f-file.} O-O Qe1 {The queen is heading for g3 or h4.} a6 Bxc6 Bxc6 Qg3 {Attack the kingside: the queen hits g7 and supports Bh6 ideas. Next Nd4 and Rf2-Raf1.}"
   },
   {
    "name": "2...Nc6 3.Bc4 Nf6 4.d3",
    "goal": "If Black plays ...Nf6 against Bc4, play d3 to protect e4. Against ...Bb4 pin back with Bg5 and take the f6-knight: then castle and push f4-f5 to attack.",
    "pgn": "e4 e5 Nc3 Nc6 Bc4 Nf6 {Black attacks e4.} d3 {Protect e4 calmly.} Bb4 {Pins the c3-knight.} Bg5 {Pin Black's knight too.} h6 Bxf6 {Trade before Black kicks you.} Bxc3+ bxc3 {The doubled pawns are fine: they control d4.} Qxf6 Ne2 {Keep the f-pawn free to advance.} d6 O-O O-O f4 {Open the f-file.} Qe7 f5 {Gain space and lock Black's bishop. Plan: Ng3, Qh5 and g4-g5 to attack the black king.}"
   }
  ]
 },
 {
  "id": "alapin",
  "name": "Sicilian Alapin (2.c3)",
  "side": "w",
  "eco": "B22",
  "category": "e4",
  "level": "Intermediate",
  "summary": "The practical anti-Sicilian: c3 prepares d4 so you get a classical center without learning Open Sicilian theory.",
  "ideas": [
   "c3 prepares d4, recapturing with the c-pawn.",
   "Against ...d5, Nc3 or Be3 gains time on Black's queen.",
   "Against 2...Nf6 push e5 to kick the knight, then d4 and Nf3.",
   "You often get an isolated d-pawn: use the active pieces (Bd3, Re1, Ne5) before the endgame."
  ],
  "lines": [
   {
    "name": "2...d5",
    "goal": "After 2...d5 3.exd5 Qxd5 you play d4 and develop quickly (Nf3, Be2, O-O). After the exchanges on d4 you usually get an isolated d-pawn but you gain time with Nc3 against Black's queen.",
    "pgn": "e4 c5 c3 {Prepares d4.} d5 exd5 Qxd5 {The queen comes out early.} d4 {Build the center; c3 keeps the queen off b4.} Nf6 Nf3 {Develop and control e5.} e6 Be2 {Simple development; ready to castle.} Nc6 O-O {King safe.} cxd4 cxd4 {You have an isolated d-pawn but free development.} Be7 Nc3 {Gains time on the queen.} Qd6 {The queen goes back. Plan: Be3 or Bg5, Qb3 or Qd2 and Rad1; the d4-pawn gives you space and the e5 square.}"
   },
   {
    "name": "2...Nf6",
    "goal": "Against 2...Nf6 push e5 to kick the knight, then d4 and Nf3. After the trades you have a big center; keep e5 under control, develop with Bc4 or Bb5 and castle.",
    "pgn": "e4 c5 c3 Nf6 {Black attacks e4 at once.} e5 {Kick the knight.} Nd5 d4 {Build the center; the knight on d5 is useful for Black but you have space.} cxd4 Nf3 {Develop first; you will recapture with the c-pawn.} Nc6 cxd4 {Big center.} d6 Bc4 {Hit the d5-knight.} Nb6 Bb5 {Pin the c6-knight, keeping pressure on e5.} dxe5 Nxe5 {Recapture with the knight; it is very active.} Bd7 Nxd7 Qxd7 Nc3 {Develop and castle next. You have an isolated pawn but good piece play; plan O-O, Qe2 or Qg4 and Rd1.}"
   },
   {
    "name": "2...e6 3.d4 d5",
    "goal": "Against ...e6 and ...d5 exchange on d5 and play Nf3, Bb5 and dxc5: Black gets an isolated pawn on d5. Blockade it with a knight on d4 and pile up on it.",
    "pgn": "e4 c5 c3 e6 {French-style set-up.} d4 {Center first.} d5 exd5 {Open the position.} exd5 Nf3 {Develop and watch d4.} Nc6 Bb5 {Pin the c6-knight, adding pressure on d4 and d5.} Bd6 dxc5 {Black gets an isolated d5-pawn.} Bxc5 O-O Ne7 Nbd2 {This knight goes to b3 and d4.} O-O Nb3 {Hits the c5-bishop and eyes d4.} Bb6 Re1 {Plan: Nbd4 to blockade the isolated pawn, Be3 and Qd2: play against d5.}"
   },
   {
    "name": "2...Nc6 3.d4 d5",
    "goal": "Against ...Nc6 and ...d5, take on d5, develop with Nf3 and Be2 and break the ...Bg4 pin with h3. Then castle, Be3, and gain queenside space with a3 and b4.",
    "pgn": "e4 c5 c3 Nc6 {A natural developing move.} d4 {Take the center.} d5 exd5 Qxd5 Nf3 {Develop; d4 is protected.} Bg4 {Black pins your knight.} Be2 {Unpin and prepare to castle.} cxd4 cxd4 e6 h3 {Ask the bishop.} Bh5 Nc3 {Gain time on the black queen.} Qa5 O-O Nf6 Be3 {Protect d4 and develop.} Be7 a3 {Prepare b4 to kick the queen.} O-O b4 {Gain queenside space with tempo. Next Qb3 and Rfd1: your space and active pieces matter more than the isolated d4-pawn.}"
   },
   {
    "name": "2...d6 3.d4 Nf6 4.dxc5 Nxe4? 5.Qa4+!",
    "goal": "If Black plays ...d6 and ...Nf6, take on c5. The greedy ...Nxe4? loses a piece to the Qa4+ fork (check plus attack on the e4-knight). Black should play ...Qa5+ or ...dxc5 instead.",
    "pgn": "e4 c5 c3 d6 {Black waits.} d4 {Take the center.} Nf6 {Attacks e4.} dxc5 {Open the position.} Nxe4 {A mistake: the knight on e4 is unprotected.} Qa4+ {Punish it! The check forks the king and the loose e4-knight.} Nd7 Qxe4 {You are a full piece up.} Nxc5 Qf3 {Step away from the knight and keep the queen active.} Bd7 b4 {Kick the c5-knight and gain space.} Bc6 Qe3 {A safe square. Next: Nf3, Be2 and O-O. You are a piece up: develop and trade pieces.}"
   },
   {
    "name": "2...g6 (Dragon-style)",
    "goal": "Against ...g6 play d4 and recapture with the c-pawn. If Black hits with ...d5, push e5: the g7-bishop is blocked and you have more space. Develop with Nc3, Nf3 and Be2, kick the g4-bishop with h3, castle, and chase the f5-knight with Bg4.",
    "pgn": "e4 c5 c3 g6 {Black wants a Dragon-like set-up.} d4 {Take the center.} cxd4 cxd4 {Two center pawns.} d5 {Black attacks e4.} e5 {Push past: the g7-bishop's diagonal is blocked.} Nc6 Nc3 {Develop and pressure d5.} Bg7 Nf3 {Develop and protect e5 and d4.} Bg4 {Black pins your knight and pressures d4.} Be2 {Unpin and get ready to castle.} Nh6 {The knight heads for f5 to hit d4.} h3 {Ask the bishop.} Bxf3 Bxf3 {Now you have the bishop pair and pressure on d5.} e6 O-O Nf5 Ne2 {Protects d4 a second time.} O-O Bg4 {Attack the f5-knight at once.} Nh6 Be3 {Develop and protect d4.} Nxg4 hxg4 {Black gets the bishop pair, but your g4-pawn takes the f5 square away and the h-file can open for your rook.} f6 exf6 Qxf6 Rc1 {Rook to the open c-file. Plans: Qd2, Nf4 and pressure on d5 and e6. You have more space and an easy game.}"
   },
   {
    "name": "2...Nf6 with ...e6",
    "goal": "If Black plays ...e6 instead of ...Nc6, take on d4 with the c-pawn and develop with Bc4, castle and Qe2. After ...Nxc3 bxc3 your center gets stronger; plan Bd3 and a kingside attack.",
    "pgn": "e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 e6 {A more solid set-up for Black.} cxd4 {Big center.} d6 Bc4 {Hit the d5-knight.} Nc6 O-O {Castle; your king is safe.} Be7 Qe2 {Protect e5 and support the attack.} O-O Nc3 {Develop and challenge the d5-knight.} Nxc3 bxc3 {Your center gets stronger. Plan: Bd3, Qe4 and a kingside attack with Ng5 or Qe4-g4.}"
   },
   {
    "name": "2...d5 with ...Bg4",
    "goal": "If Black pins your knight with ...Bg4, unpin with Be2, kick the bishop with h3, castle, and gain time on the queen with Be3 and Nc3. A calm position where your center gives you a small edge.",
    "pgn": "e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 {Black pins your knight.} Be2 {Unpin and develop.} e6 h3 {Ask the bishop.} Bh5 O-O Nc6 Be3 {Protect d4.} cxd4 cxd4 Be7 Nc3 {Gain time on the queen. Plan: Qb3, Rfd1 and Ne5 to trade the h5-bishop or hit c6.}"
   }
  ]
 },
 {
  "id": "english-white",
  "name": "English Opening",
  "side": "w",
  "eco": "A20-A29",
  "category": "flank",
  "level": "Intermediate",
  "summary": "1.c4: a flexible flank opening. Against 1...e5 you play a reversed Sicilian with an extra tempo.",
  "ideas": [
   "Fianchetto the bishop on g2 for long-diagonal pressure.",
   "Control d5 with c4 and Nc3.",
   "Queenside expansion with Rb1, a3 and b4-b5 is the typical plan.",
   "Against a King's Indian set-up you can switch to e4 and Nge2 (Botvinnik set-up) to stop ...e5 tricks."
  ],
  "lines": [
   {
    "name": "Four Knights 4.g3",
    "goal": "A reversed Sicilian Dragon with an extra move. Fianchetto on g2, take on d5 to open the long diagonal and castle. Then a3 and b4 give you queenside expansion.",
    "pgn": "c4 e5 Nc3 {Controls d5.} Nf6 Nf3 {Attack e5.} Nc6 g3 {Fianchetto: the g2 bishop will rake the long diagonal.} d5 {Black takes the center.} cxd5 Nxd5 Bg2 {Now the bishop hits the d5-knight and the queenside.} Nb6 O-O Be7 d3 O-O a3 {Prepare b4 for queenside expansion.}"
   },
   {
    "name": "Closed English (2...Nc6 3.g3)",
    "goal": "In the Closed English both sides fianchetto. Your plan is on the queenside: Rb1, a3, b4-b5 to kick the c6-knight and open lines. Keep the center closed with d3.",
    "pgn": "c4 e5 Nc3 Nc6 {Natural development.} g3 {Fianchetto first.} g6 Bg2 {The bishop controls the long diagonal.} Bg7 d3 {Keep the center closed and solid.} d6 Rb1 {Start the queenside plan.} a5 a3 {Prepare b4 anyway.} Nf6 b4 {Gain space.} axb4 axb4 O-O b5 {Kick the c6-knight.} Ne7 Nf3 {Develop and castle.} h6 O-O {Plan: Nd2, Bb2 or Qb3 and pressure on the queenside open a-file.}"
   },
   {
    "name": "Four Knights with ...Bb4 and ...e4",
    "goal": "If Black pins with ...Bb4 and pushes ...e4, retreat Ne1, recapture dxc3 to open your c1-bishop's diagonal, and bring the knight to c2 and e3, aiming at d5 and the e4-pawn. Your bishop pair is a long-term plus.",
    "pgn": "c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4 {Black pins your knight.} Bg2 O-O O-O {Castle before the center opens.} e4 {Black kicks your knight.} Ne1 {The knight will go to c2 and e3.} Bxc3 dxc3 {Opens your c1-bishop: the bishop pair is your plus.} h6 Nc2 {Heading for e3 and d5.} Re8 Ne3 {The knight eyes d5 and helps attack the e4-pawn. Plan: Nd5, Qc2, b3 and Bb2, then the f3 break to open lines for your two bishops.}"
   },
   {
    "name": "Symmetrical English (1...c5)",
    "goal": "In the Symmetrical English both sides fianchetto. You play Nf3, castle, d3 and Bd2, then Rb1, a3 and b4 to open the queenside.",
    "pgn": "c4 c5 {Black copies.} Nc3 {Control d5.} Nc6 g3 g6 Bg2 Bg7 Nf3 {Develop and get ready to castle.} e6 O-O Nge7 d3 {Keep the center solid.} O-O Bd2 {Prepare Rb1 and b4.} d5 a3 {Prepare b4.} b6 Rb1 Bb7 b4 {Open the queenside where your rooks and the g2-bishop can attack.}"
   },
   {
    "name": "vs King's Indian set-up (Botvinnik with e4)",
    "goal": "Against a King's Indian set-up, put pawns on c4 and e4 (Botvinnik set-up) with Nge2: you control d5 and keep the f-pawn free for f4. Later a4 or f4 give you play.",
    "pgn": "c4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O e4 {The Botvinnik set-up: strong control of d5.} d6 Nge2 {Keeps the f-pawn free for f4.} e5 O-O c6 d3 {Solid; the center is under control.} a6 a4 {Stop ...b5.} a5 h3 {Prepare Be3 without ...Ng4.} Na6 Be3 {Plan: Qd2, f4 and a kingside push.}"
   },
   {
    "name": "1...Nf6 2.Nc3 d5 (reversed Grunfeld)",
    "goal": "If Black plays ...d5, take on d5 and fianchetto: the g2-bishop hits the queenside. After ...Nxc3 bxc3 your rook goes to b1 to pressure b7.",
    "pgn": "c4 Nf6 Nc3 d5 {Black challenges at once.} cxd5 Nxd5 g3 {Fianchetto: the bishop will hit the d5-knight.} g6 Bg2 Nxc3 bxc3 {Your center gets bigger and the b-file opens.} Bg7 Rb1 {Pressure on b7.} Nd7 Nf3 O-O O-O Nb6 d4 {Take the center and block the g7-bishop's diagonal (d3? would leave c3 hanging). Plan: a4-a5, Qb3 and pressure on the b-file.}"
   }
  ]
 }
];
