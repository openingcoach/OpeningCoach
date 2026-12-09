// Generated: more traps (set them, and defend against them). See js/data/openings.js.
export default [
 {
  "category": "traps",
  "id": "trap-fried-liver",
  "name": "Fried Liver Attack",
  "side": "w",
  "eco": "C57",
  "level": "Beginner",
  "summary": "In the Two Knights, if Black recaptures 5...Nxd5, White sacrifices a knight on f7 and drags Black's king into the open.",
  "ideas": [
   "f7 is Black's weakest square: only the king defends it.",
   "After Nxf7 Kxf7 Qf3+ the king must come forward to keep the d5 knight.",
   "Bring every piece (Nc3, d4, castle) before the king can escape.",
   "If Black knows 5...Na5!, play solid chess: you are not worse."
  ],
  "lines": [
   {
    "name": "Fried Liver: 7...Ke6",
    "goal": "Black recaptures on d5 with the knight, which is a mistake. You sacrifice the knight on f7, check with the queen, and Black's king has to walk to e6 to keep the pinned knight. You then attack d5 with everything and keep Black's king stuck in the center.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 {Aims at f7, the weakest point in Black's camp.} Nf6 {The Two Knights Defense: Black counter-attacks e4.} Ng5 {Two pieces now hit f7.} d5 {The only good way to block the bishop.} exd5 Nxd5 {The mistake. The knight on d5 will be pinned and the king becomes a target.} Nxf7 {The Fried Liver sacrifice: the knight gives itself up to pull the king out.} Kxf7 Qf3+ {Check, and the queen also attacks the d5 knight, which is pinned to Black's king.} Ke6 {The king must defend d5 itself. It is now in the middle of the board.} Nc3 {Attack the pinned knight a third time.} Nb4 {Black defends d5 and threatens Nxc2+.} Qe4 {Keep the pin and attack along the e-file. Black's king is very unsafe.} c6 a3 {Chase the b4 knight away.} Nxc2+ Qxc2 {You won back a pawn and Black's king is still in the middle. Plan: castle, d4 and open lines; the engine rates White clearly better.}"
   },
   {
    "name": "Fried Liver: 7...Qf6",
    "goal": "Black blocks the check with the queen instead of walking the king. You take on d5 with check, take the c6 knight and trade queens. You come out a pawn up, Black can no longer castle, and Black's pawns are broken.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 {The mistake.} Nxf7 Kxf7 Qf3+ {Check and attack on d5.} Qf6 {Blocks the check, but d5 is lost.} Bxd5+ {Take with check.} Ke8 Bxc6+ {Remove the defender.} Qxc6 Qxc6+ bxc6 {You are a pawn up, Black's pawns are broken and Black can no longer castle. Plan: castle, d3, Nc3 and push your extra pawn.}"
   },
   {
    "name": "Black knows the defense: 5...Na5",
    "goal": "The correct answer to 5.exd5 is 5...Na5!, which hits your bishop. Black gives a pawn for quick development. Do not be greedy: check on b5, retreat the bishop to e2, and finish your development. The position is about equal.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 {The best defense: attack the bishop instead of recapturing.} Bb5+ {Check first to disturb Black.} c6 dxc6 bxc6 {Black has given a pawn for fast development.} Be2 {The bishop goes home safely.} h6 Nf3 {The knight retreats; it was attacked.} e4 Ne5 {A good central square for the knight.} Bd6 {Black has activity for the pawn. Plan: d4, castle, and keep your extra pawn safe.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-damiano",
  "name": "Punish the Damiano Defense",
  "side": "w",
  "eco": "C40",
  "level": "Beginner",
  "summary": "2...f6? weakens Black's king. You sacrifice a knight on e5, and if Black takes it, your queen comes in with check and wins.",
  "ideas": [
   "2...f6 opens the e8-h5 diagonal: Qh5+ becomes possible.",
   "After Nxe5 fxe5 Qh5+, ...g6 drops the h8 rook and ...Ke7 walks into a mating attack.",
   "If Black does not take the knight (3...Qe7), retreat it and you are simply better."
  ],
  "lines": [
   {
    "name": "Damiano: 4...g6",
    "goal": "Black defends e5 with the f-pawn, which is a mistake. You take e5 with the knight anyway. If Black captures, Qh5+ comes and after ...g6 your queen takes e5 with check and then the h8 rook.",
    "pgn": "e4 e5 Nf3 f6 {The Damiano Defense: it defends e5 but weakens Black's king.} Nxe5 {Sacrifice! The knight cannot really be taken.} fxe5 {Black accepts.} Qh5+ {The diagonal to e8 is open.} g6 {Blocks the check, but leaves e5 and h8 hanging.} Qxe5+ {Fork: check, and the rook on h8 is attacked.} Qe7 Qxh8 {You win a whole rook. Plan: get your queen out (Qe5 or retreat), then develop normally.}"
   },
   {
    "name": "Damiano: 4...Ke7 runs into mate",
    "goal": "If Black walks with the king, keep giving checks and bring more pieces. The king gets hunted across the board and is mated.",
    "pgn": "e4 e5 Nf3 f6 Nxe5 fxe5 Qh5+ {Check.} Ke7 Qxe5+ {Check again, and a pawn back.} Kf7 Bc4+ {Bring another piece with check.} d5 Bxd5+ {Take it with check.} Kg6 h4 {Threatens h5+ to drive the king further.} h5 Bxb7 {Grab material and remove a defender.} Bxb7 Qf5+ Kh6 d4+ {The c1 bishop joins with check.} g5 Qf7 {Threatens hxg5 with mate ideas.} Qe7 hxg5+ Qxg5 Rxh5# {Checkmate! Every white piece took part.}"
   },
   {
    "name": "Black declines: 3...Qe7",
    "goal": "The best try for Black is 3...Qe7, attacking your knight and e4. Retreat the knight; Black wins back the pawn with check, but after Be2 you will gain lots of time by chasing the queen.",
    "pgn": "e4 e5 Nf3 f6 Nxe5 {Still correct.} Qe7 {Black's best: the queen attacks the knight.} Nf3 {Retreat.} Qxe4+ Be2 {Block the check. You will castle and hit the queen with Re1 and Nc3: White is clearly better.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-ck-smothered",
  "name": "Caro-Kann Smothered Mate",
  "side": "w",
  "eco": "B15",
  "level": "Beginner",
  "summary": "In the Caro-Kann, Qe2 sets a one-move trap: if Black plays the natural ...Ngf6, Nd6 is checkmate.",
  "ideas": [
   "With the queen on e2, the e7 pawn is pinned to the king.",
   "Nd6 is mate because the king is surrounded by its own pieces.",
   "If Black plays ...Ndf6 instead, trade knights and play normally."
  ],
  "lines": [
   {
    "name": "Smothered mate: 5...Ngf6??",
    "goal": "Your queen on e2 pins the e7 pawn. When Black develops the g8 knight to f6 (the most natural move!), the knight jumps to d6: the king cannot move and nothing can take the knight. Checkmate.",
    "pgn": "e4 c6 d4 d5 Nc3 dxe4 Nxe4 {Main line Caro-Kann.} Nd7 {Prepares ...Ngf6 so Black can take back with the d7 knight.} Qe2 {The trap: the queen faces the e7 pawn and the king behind it.} Ngf6 {Natural, but a blunder.} Nd6# {Smothered mate! The e7 pawn is pinned, so it cannot take the knight.}"
   },
   {
    "name": "Black avoids it: 5...Ndf6",
    "goal": "If Black develops the other knight, trade on f6 and develop normally. The queen on e2 is a little awkward, so play Nf3, g3 and Bg2 and castle.",
    "pgn": "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 {The trap.} Ndf6 {Correct: now Nd6+ is not possible.} Nxf6+ Nxf6 Nf3 {Develop. The position is equal; plan Bg5 or g3/Bg2 and castling.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-qga-b5",
  "name": "Queen's Gambit Accepted: ...b5 Trap",
  "side": "w",
  "eco": "D20",
  "level": "Beginner",
  "summary": "After 1.d4 d5 2.c4 dxc4, trying to keep the pawn with ...b5 fails: a4 and Qf3 win the rook on a8.",
  "ideas": [
   "In the QGA, don't fight to keep the c4 pawn as Black: you will get it back.",
   "a4 attacks the b5 pawn; when Black protects with ...c6, the long diagonal opens.",
   "Qf3 hits the rook on a8 and the knight on b8 can only block by losing itself."
  ],
  "lines": [
   {
    "name": "Trap: 3...b5? 4.a4 c6? 5.axb5 cxb5 6.Qf3",
    "goal": "Black tries to keep the extra pawn with ...b5 and ...c6. You open the a-file and the long diagonal: your queen goes to f3 and the rook on a8 cannot be saved.",
    "pgn": "d4 d5 c4 {The Queen's Gambit.} dxc4 {Black takes the pawn.} e3 {Prepares Bxc4.} b5 {Black tries to keep the pawn: a mistake.} a4 {Attack the b5 pawn at once.} c6 {Defends b5, but opens the a8-h1 diagonal.} axb5 cxb5 Qf3 {Double attack: the rook on a8 and ...Nc6 can be met by Qxc6+. You win material.}"
   },
   {
    "name": "Black plays correctly: 3...Nf6",
    "goal": "Black does not hang on to the pawn and just develops. Win the pawn back with Bxc4, develop and castle. You have a nice center and easy development.",
    "pgn": "d4 d5 c4 dxc4 e3 Nf6 {Correct: development first.} Bxc4 {You win the pawn back.} e6 Nf3 c5 {Black hits your center.} O-O a6 {Equal and comfortable. Plan: Qe2, Rd1, Nc3 and push e4 at the right moment.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-owen",
  "name": "Owen's Defense Trap",
  "side": "w",
  "eco": "B00",
  "level": "Beginner",
  "summary": "Against 1...b6, if Black plays ...f5 too early, you open the king with a queen check and mate with a bishop.",
  "ideas": [
   "...f5 weakens the e8-h5 diagonal and the g6 square.",
   "After exf5 Bxg2, Qh5+ comes; the f5 pawn then marches to g6 and h7.",
   "Bg6# finishes because the king is blocked by its own pieces."
  ],
  "lines": [
   {
    "name": "Trap: 3...f5? 4.exf5 Bxg2 5.Qh5+",
    "goal": "Black tries to hit e4 with ...f5 and wins the g2 pawn and the h1 rook... but your queen check and your passed f-pawn create a mating net around Black's king.",
    "pgn": "e4 b6 {Owen's Defense: the bishop goes to b7.} d4 Bb7 Bd3 {Protects e4.} f5 {Too early: it weakens Black's king.} exf5 Bxg2 {Black takes g2 and attacks the rook.} Qh5+ {Check on the weakened diagonal.} g6 fxg6 {Threatens g7+ and gxh7+.} Nf6 {Black attacks your queen... } gxh7+ {...but this check comes first, and opens the g6 square.} Nxh5 Bg6# {Checkmate with the bishop: the king has no squares.}"
   },
   {
    "name": "Black plays solidly: 3...e6",
    "goal": "If Black just plays ...e6, Nf6 and ...c5, play normal developing moves. You have a nice pawn center.",
    "pgn": "e4 b6 d4 Bb7 Bd3 e6 {Correct and solid.} Nf3 c5 c3 {Keep your center.} Nf6 Qe2 {Protect e4. Plan: castle, Nbd2 and keep the e4-d4 center. White is a little better.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-tarrasch",
  "name": "Tarrasch Trap (Open Ruy Lopez)",
  "side": "w",
  "eco": "C80",
  "level": "Intermediate",
  "summary": "In the Open Ruy Lopez, a natural ...Qd7 loses: Nxe6 and Rxe4! open the d-file and win Black's queen.",
  "ideas": [
   "The e4 knight is pinned on the e-file once the rook is on e1.",
   "Rxe4 dxe4 opens the d-file between your queen and Black's queen.",
   "If Black plays ...Nxd4, you are still a little better."
  ],
  "lines": [
   {
    "name": "Tarrasch Trap: 11...Qd7?",
    "goal": "Black defends the e6 bishop with the queen, which is a mistake. You take on e6 to open the f-file and e-file, give back the exchange on e4, and the d-file opens: your queen takes Black's queen.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O {The Ruy Lopez.} Nxe4 {The Open Variation: Black grabs the e4 pawn.} d4 {Open the center while Black's king is still in the middle.} b5 Bb3 d5 {Black supports the e4 knight.} dxe5 Be6 c3 Be7 Re1 {Pin the knight on e4 against the e7 bishop.} O-O Nd4 {Hit the bishop on e6.} Qd7 {The mistake: the queen and d5 pawn are lined up on the d-file.} Nxe6 fxe6 Rxe4 {Sacrifice the exchange!} dxe4 Qxd7 {The d-file is open: you win the queen for a rook. White is winning.}"
   },
   {
    "name": "Black plays 11...Nxd4",
    "goal": "If Black trades knights instead, recapture with the c-pawn. You keep a pleasant position with pressure on d5.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 c3 Be7 Re1 O-O Nd4 {The trap is set.} Nxd4 {Correct.} cxd4 c5 {Black attacks your center. Keep it with Be3 and Nc3, then f3 to chase the e4 knight: White is a little better.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-elephant",
  "name": "Elephant Trap (QGD)",
  "side": "b",
  "eco": "D51",
  "level": "Beginner",
  "summary": "In the Queen's Gambit Declined, if White grabs the d5 pawn with the knight, ...Nxd5! wins a piece: Bxd8 is met by ...Bb4+.",
  "ideas": [
   "The d5 pawn looks loose because the f6 knight is pinned, but it is not!",
   "After Nxd5 Nxd5! Bxd8 Bb4+ White must give the queen back.",
   "Count the material at the end: you are a piece up."
  ],
  "lines": [
   {
    "name": "Elephant Trap: 6.Nxd5?",
    "goal": "White thinks the f6 knight is pinned and takes the d5 pawn. But you take back on d5 and let White take your queen: the check on b4 wins White's queen back and you end up a knight ahead.",
    "pgn": "d4 d5 c4 e6 {The Queen's Gambit Declined.} Nc3 Nf6 Bg5 {Pins the f6 knight to the queen.} Nbd7 {Sets the trap: the knight defends f6, and ...Bb4+ is ready.} cxd5 exd5 Nxd5 {The mistake: White thinks the knight on f6 cannot move.} Nxd5 {It can! You offer your queen.} Bxd8 Bb4+ {Check! White must block with the queen.} Qd2 Bxd2+ Kxd2 Kxd8 {You have won a whole knight.}"
   },
   {
    "name": "White avoids it: 5.e3",
    "goal": "If White just develops, play the solid Cambridge Springs set-up with ...c6 and ...Qa5, pinning the c3 knight.",
    "pgn": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 {The trap is set.} e3 {Correct.} c6 Nf3 Qa5 {The Cambridge Springs: the queen pins c3 and eyes g5. Plan: ...Bb4 and ...Ne4.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-siberian",
  "name": "Siberian Trap (Smith-Morra)",
  "side": "b",
  "eco": "B21",
  "level": "Intermediate",
  "summary": "Against the Smith-Morra Gambit: ...Ng4 and ...Nd4 set up a queen mate on h2. If White plays h3?, ...Nd4! wins at once.",
  "ideas": [
   "Your queen on c7 and knight on g4 both aim at h2.",
   "If White chases the knight with h3, ...Nd4! deflects the queen from h2's defence.",
   "Nxd4 is met by ...Qh2#."
  ],
  "lines": [
   {
    "name": "Siberian Trap: 9.h3?",
    "goal": "Accept the gambit pawn, develop, then put the queen on c7 and the knight on g4. When White plays h3 to chase the knight, ...Nd4! attacks the queen; if it takes, ...Qh2 is mate.",
    "pgn": "e4 c5 d4 cxd4 c3 {The Smith-Morra Gambit.} dxc3 Nxc3 {White has given a pawn for quick development.} Nc6 Nf3 e6 Bc4 Qc7 {The queen eyes h2 along the diagonal.} O-O Nf6 Qe2 Ng4 {A second attacker on h2.} h3 {The mistake: White wants to chase the knight.} Nd4 {Hits the queen and frees the queen's path.} Nxd4 Qh2# {Checkmate!}"
   },
   {
    "name": "White defends with 9.g3",
    "goal": "If White covers h2 with g3, the trap is gone. You are a pawn up; bring the knight back and finish development.",
    "pgn": "e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Qe2 Ng4 {The trap.} g3 {Correct: h2 is safe.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-fishing-pole",
  "name": "Fishing Pole Trap (Ruy Lopez)",
  "side": "b",
  "eco": "C65",
  "level": "Beginner",
  "summary": "In the Berlin, ...Ng4 and ...h5 is the 'bait': if White takes the knight with hxg4, the h-file opens and your queen mates.",
  "ideas": [
   "The knight on g4 is the bait; the pawn on h5 is the fishing line.",
   "After hxg4 hxg4 the h-file is open for your rook and queen.",
   "If White ignores the bait, play normally: your position is fine."
  ],
  "lines": [
   {
    "name": "Fishing Pole: 6.hxg4? hxg4 7.Ne1?",
    "goal": "White takes the knight. You recapture toward the king: the h-file opens, the queen comes to h4 and the g-pawn joins. White cannot stop mate on h2 or h1.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 Nf6 {The Berlin Defense.} O-O Ng4 {The bait.} h3 h5 {The fishing pole! You let White take the knight.} hxg4 {White takes the bait.} hxg4 {Now the h-file is open for your rook.} Ne1 {The knight runs away.} Qh4 {Threatens Qh2#.} f3 g3 {Mate on h2 cannot be stopped.}"
   },
   {
    "name": "Fishing Pole: 7.Nh2",
    "goal": "If White blocks the h-file with the knight, take it with check and win White's queenside material too.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Ng4 h3 h5 hxg4 hxg4 {The trap works.} Nh2 {Blocks the h-file.} Qh4 {Attack h2 again.} Re1 Qxh2+ {Take with check.} Kf1 Qh1+ Ke2 Qxg2 {You won a lot of material and White's king is exposed.}"
   },
   {
    "name": "White ignores the bait: 6.d4",
    "goal": "If White does not take the knight, play ...exd4 and keep developing. The knight on g4 can return to f6 or e5.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Ng4 h3 h5 {The bait.} d4 {Correct: White ignores the knight.} exd4 Bg5 {White attacks your queen.} f6 {Defends. White is a little better; keep your king safe with ...Be7 and ...Kf8 if needed.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-kieninger",
  "name": "Kieninger Trap (Budapest Gambit)",
  "side": "b",
  "eco": "A52",
  "level": "Beginner",
  "summary": "In the Budapest Gambit, the bishop check and ...Qe7 set a trap: if White takes the bishop with a3xb4, ...Nd3 is mate.",
  "ideas": [
   "The knight on d2 blocks White's queen from defending d3.",
   "If axb4, the d3 square is a smothered mate.",
   "Win the e5 pawn back and develop normally if White avoids it."
  ],
  "lines": [
   {
    "name": "Kieninger Trap: 8.axb4??",
    "goal": "You gambit a pawn, check with the bishop and put the queen on e7. When White attacks the bishop with a3 and you win e5 back, White takes the bishop and walks into a smothered mate on d3.",
    "pgn": "d4 Nf6 c4 e5 {The Budapest Gambit.} dxe5 Ng4 {Attack the e5 pawn.} Nf3 Nc6 Bf4 Bb4+ {Check.} Nbd2 Qe7 {Pressure on e5 and the queen covers d3.} a3 {Attacks your bishop.} Ngxe5 {Ignore it! You win the pawn back.} axb4 Nd3# {Smothered mate: the king is surrounded by its own pieces.}"
   },
   {
    "name": "White avoids it: 7.e3",
    "goal": "If White plays e3, simply win back the pawn on e5. Material is equal and you have easy development.",
    "pgn": "d4 Nf6 c4 e5 dxe5 Ng4 Nf3 Nc6 Bf4 Bb4+ Nbd2 Qe7 {The trap is set.} e3 {Correct.} Ngxe5 Nxe5 Nxe5 Be2 {Equal. Plan: ...d6, castle, and ...a5 to keep the bishop on b4.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-stafford",
  "name": "Stafford Gambit Traps",
  "side": "b",
  "eco": "C42",
  "level": "Intermediate",
  "summary": "A tricky gambit against the Petrov's 3.Nxe5: you give a pawn for quick development and many traps against the king.",
  "ideas": [
   "After 4.Nxc6 dxc6 your bishops fly out to c5 and g4.",
   "f2 is the main target: Bc5, Ng4 and Qh4 all aim at it.",
   "Objectively the gambit is not good: against correct play, White is better. Use it as a surprise."
  ],
  "lines": [
   {
    "name": "Stafford: 6.Bg5?? Nxe4!",
    "goal": "White pins your knight to the queen, which looks natural. But you take e4 anyway and give up your queen: the bishop check on f2 and ...Bg4 give mate.",
    "pgn": "e4 e5 Nf3 Nf6 Nxe5 {The Petrov, White grabs e5.} Nc6 {The Stafford Gambit: you give a pawn.} Nxc6 dxc6 {Your bishops are open.} d3 Bc5 {Aims at f2.} Bg5 {Pins your knight... or does it?} Nxe4 {Sacrifice your queen!} Bxd8 Bxf2+ {Check.} Ke2 Bg4# {Checkmate! Two bishops and a knight did it.}"
   },
   {
    "name": "Stafford: 8.h3?? Nxf2",
    "goal": "White castles and plays h3 to chase the knight. You sacrifice on f2 and win the exchange and a pawn with a strong attack.",
    "pgn": "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 Nc3 Bc5 Bc4 {Natural development.} Ng4 O-O Qh4 {Threatens Qxh2#.} h3 {The mistake.} Nxf2 {Hit the queen and rook.} Rxf2 Qxf2+ Kh1 Be6 {Trade off White's best bishop. You are up the exchange and a pawn with the safer king.} Bxe6 fxe6 {Plan: castle queenside, and use the open f-file.}"
   },
   {
    "name": "White plays correctly: 6.Be2!",
    "goal": "The best answer is to keep calm: Be2 covers g4 and h5 squares, then c3 and d4. If you see this, White is clearly better and you must play carefully.",
    "pgn": "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 {Correct: the bishop covers g4.} h5 c3 {Prepares d4 to hit your bishop.} Ng4 d4 {White's center is strong; defend with ...Bd6 and castle queenside.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-from",
  "name": "From's Gambit Trap (vs Bird)",
  "side": "b",
  "eco": "A02",
  "level": "Beginner",
  "summary": "Against the Bird Opening 1.f4, From's Gambit ...e5 opens White's king. If White plays the natural Nc3, ...Qh4+ leads to mate.",
  "ideas": [
   "1.f4 weakens the e1-h4 diagonal.",
   "After exd6 Bxd6, the bishop aims at g3 and h2.",
   "If White plays Nf3, the trap is gone: develop and you have compensation."
  ],
  "lines": [
   {
    "name": "From's Gambit: 4.Nc3??",
    "goal": "You give a pawn to open lines. When White develops the queenside knight instead of protecting h4, your queen and bishop give mate on g3.",
    "pgn": "f4 e5 {From's Gambit.} fxe5 d6 exd6 Bxd6 {Your bishop aims at White's kingside.} Nc3 {The mistake: the h4 square is not covered.} Qh4+ g3 Qxg3+ {Sacrifice the queen.} hxg3 Bxg3# {Checkmate!}"
   },
   {
    "name": "White defends: 4.Nf3",
    "goal": "The knight on f3 covers h4. Keep attacking with ...g5 and ...g4 to chase it away.",
    "pgn": "f4 e5 fxe5 d6 exd6 Bxd6 Nf3 {Correct.} g5 d4 g4 Ne5 {About equal. Plan: ...Bxe5, ...Nc6 and ...Qe7: quick development makes up for the pawn.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-def-scholar",
  "name": "Defend vs Scholar's Mate",
  "side": "b",
  "eco": "C20",
  "level": "Beginner",
  "summary": "How to stop the early queen attack on f7, and how to punish White when the queen comes out too early.",
  "ideas": [
   "Protect f7 first: ...g6 against Qh5, ...Nf6 against Qf3.",
   "Then develop with tempo: ...Nf6 attacks the queen.",
   "Don't panic: an early queen is a target, not a danger."
  ],
  "lines": [
   {
    "name": "Against 2.Bc4 and 3.Qh5",
    "goal": "The queen and bishop both aim at f7. Block the queen with ...g6, then the knight comes to f6 with tempo and the bishop to g7.",
    "pgn": "e4 e5 Bc4 {Aims at f7.} Nc6 {Develop and protect e5.} Qh5 {Threatens Qxf7#.} g6 {Block the queen, and it must move again.} Qf3 {Threatens Qxf7# once more.} Nf6 {Block the f-file and develop.} Ne2 Bg7 {Bishop to its best diagonal.} Nbc3 d6 {Solid. Black is fine: castle next and play ...Na5 to trade White's dangerous bishop.}"
   },
   {
    "name": "Against 2.Qh5, punish 5.g4?",
    "goal": "When White's queen comes out on move 2, develop with tempo. If White then attacks with g4, ...Nd4! hits the queen and c2 and you win material.",
    "pgn": "e4 e5 Qh5 Nc6 {Defend e5 first.} Bc4 g6 {Block the attack on f7.} Qf3 Nf6 {Block again.} g4 {White tries to chase your knight.} Nd4 {Hits the queen and c2.} Qd1 d5 {Open lines while White is undeveloped.} exd5 Bxg4 {Win the g-pawn with tempo. Black is much better.}"
   },
   {
    "name": "Against Bc4 + Qf3",
    "goal": "If the queen goes to f3, the knight on f6 blocks it. Then trade off the dangerous bishop with ...Na5.",
    "pgn": "e4 e5 Bc4 Nc6 Qf3 {Threatens Qxf7#.} Nf6 {Simple.} Ne2 Na5 {Hunt the bishop.} Bb3 Nxb3 axb3 {You have the two bishops. Black is fine: ...d5 or ...Bc5 next.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-def-fried-liver",
  "name": "Defend vs the Fried Liver",
  "side": "b",
  "eco": "C57",
  "level": "Intermediate",
  "summary": "After 4.Ng5 in the Two Knights, the safe answer to 5.exd5 is 5...Na5!, not the natural 5...Nxd5.",
  "ideas": [
   "Never take back on d5 with the knight: Nxf7! is crushing.",
   "5...Na5 attacks the c4 bishop; you are a pawn down but develop fast.",
   "Push ...h6 and ...e4 to gain time against White's knights."
  ],
  "lines": [
   {
    "name": "5...Na5 6.Bb5+",
    "goal": "You give a pawn, but White's bishop and knight are chased around while your pieces come out quickly.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 {Two attackers on f7.} d5 {Block the bishop.} exd5 Na5 {Correct: hit the bishop. Never 5...Nxd5? 6.Nxf7!} Bb5+ c6 dxc6 bxc6 Be2 {The bishop retreats.} h6 {Kick the knight.} Nf3 e4 Ne5 Bd6 {Black has good compensation for the pawn: ...O-O, ...Qc7, and attack.}"
   },
   {
    "name": "5...Na5 6.d3",
    "goal": "If White protects the bishop with d3, chase the knight with ...h6 and ...e4, then trade the c4 bishop.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 {Hit the bishop.} d3 h6 Nf3 e4 {Kick the knight again.} Qe2 Nxc4 dxc4 Bc5 {You will win back the pawn or keep a strong initiative.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-def-stafford",
  "name": "Defend vs the Stafford Gambit",
  "side": "w",
  "eco": "C42",
  "level": "Intermediate",
  "summary": "How to stay safe against the Stafford Gambit: protect g4 and f2, and don't pin with Bg5.",
  "ideas": [
   "Never play Bg5 early: ...Nxe4! wins.",
   "Be2 stops ...Ng4 tricks; c3 and d4 then gain space.",
   "Against 5.Nc3 Bc5, the quiet h3 keeps the knight out of g4."
  ],
  "lines": [
   {
    "name": "5.d3 Bc5 6.Be2!",
    "goal": "The bishop on e2 covers g4. Then c3 and d4 kick Black's bishop. You are a pawn up with a strong center.",
    "pgn": "e4 e5 Nf3 Nf6 Nxe5 Nc6 {The Stafford Gambit.} Nxc6 dxc6 d3 {Protect e4.} Bc5 Be2 {Correct: not Bg5?? Nxe4!} h5 c3 {Prepare d4.} Ng4 d4 {Hit the bishop. White is clearly better.}"
   },
   {
    "name": "5.d3 Bc5 6.Be2 O-O",
    "goal": "If Black castles instead of ...h5, simply castle too. You are a clean pawn up with a safe king.",
    "pgn": "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 {Never 6.Bg5?? Nxe4!} O-O O-O {Your king is safe.} Re8 Nc3 {Defend e4 again. Plan: Bf4 or Be3, Qd2: White is a pawn up and better.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-def-blackburne",
  "name": "Defend vs the Blackburne Shilling",
  "side": "w",
  "eco": "C50",
  "level": "Beginner",
  "summary": "Against 3...Nd4 in the Italian, don't take e5! Trade knights or play c3 and you are better.",
  "ideas": [
   "4.Nxe5?? Qg5! is the trap.",
   "4.Nxd4 exd4 5.O-O gives you a simple advantage.",
   "4.c3 kicks the knight and gains time."
  ],
  "lines": [
   {
    "name": "4.Nxd4 exd4 5.O-O Bc5",
    "goal": "Trade knights first. Black's pawn on d4 is weak and you are ahead in development.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Nd4 {The trap.} Nxd4 {Correct: never 4.Nxe5?? Qg5!} exd4 O-O {Castle first.} Bc5 c3 {Attack d4 at once.} dxc3 Nxc3 {You are well ahead in development. Plan: d4, Bf4/Bg5, Qb3 aiming at f7: White is better.}"
   },
   {
    "name": "4.Nxd4 exd4 5.O-O Nf6",
    "goal": "If Black develops the knight to attack e4, defend it with the rook and then strike with c3.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O {Castle first.} Nf6 Re1 {Protect e4.} d6 c3 {Open lines against Black's king in the center. White is better.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-def-englund",
  "name": "Defend vs the Englund Gambit",
  "side": "w",
  "eco": "A40",
  "level": "Beginner",
  "summary": "Against 1.d4 e5, keep the extra pawn and watch out for ...Qb4+ ideas against b2 and your king.",
  "ideas": [
   "After ...Qe7 and ...Qb4+, block with Bd2 and give back b2 for development.",
   "Never play Bc3?? into ...Qc1#.",
   "Qd5 is another safe way to protect e5."
  ],
  "lines": [
   {
    "name": "5.Bf4 Qb4+ 6.Bd2",
    "goal": "Let Black take b2: your pieces come out with tempo and the black queen gets into trouble.",
    "pgn": "d4 e5 {The Englund Gambit.} dxe5 Nc6 Nf3 Qe7 {Hits e5.} Bf4 {Protect e5.} Qb4+ Bd2 {Correct: not Nbd2 or Qd2 tricks.} Qxb2 Nc3 {Develop with tempo; never Bc3?? Qc1#.} Bb4 Rb1 Qa3 Nd5 {Hit the bishop and c7. White is clearly better.}"
   },
   {
    "name": "5.Bf4 f6",
    "goal": "If Black tries to open lines with ...f6, take it: you keep an extra pawn and develop smoothly.",
    "pgn": "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 {Protect e5.} f6 exf6 Nxf6 e3 {Solid. Plan: Be2, O-O, Nc3: White is a pawn up.}"
   }
  ]
 },
 {
  "category": "traps",
  "id": "trap-def-fishing-pole",
  "name": "Defend vs the Fishing Pole",
  "side": "w",
  "eco": "C65",
  "level": "Beginner",
  "summary": "In the Ruy Lopez Berlin, ...Ng4 and ...h5 is a trap: don't take the knight! Play d4 instead.",
  "ideas": [
   "hxg4?? opens the h-file for Black's queen and rook.",
   "Ignore the knight and strike in the center with d4.",
   "Bg5 hits the queen and keeps the initiative."
  ],
  "lines": [
   {
    "name": "6.d4!",
    "goal": "Don't take the bait. Open the center: your king is safe as long as the h-file stays closed.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Ng4 {Black's knight jumps forward.} h3 h5 {The bait.} d4 {Correct: never hxg4? hxg4 with an attack on h2.} exd4 Bg5 {Hit the queen.} f6 {White is better: Bf4 or Bc1, then Re1 and Nxd4.}"
   }
  ]
 }
];
