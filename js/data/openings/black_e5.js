export default [
 {
  "id": "giuoco-black",
  "name": "Italian: Giuoco Piano (as Black)",
  "side": "b",
  "eco": "C50-C54",
  "category": "e4",
  "level": "Beginner",
  "starter": true,
  "summary": "Against the Italian (3.Bc4), 3...Bc5 is safe, logical and avoids the Fried Liver chaos. Develop, castle, and strike with ...d5 when White over-extends. Avoid the passive 3...h6?!: it develops nothing and gives White a free move for c3 and d4.",
  "ideas": [
   "...Bc5 mirrors White and targets f2.",
   "After c3-d4, the check ...Bb4+ is your key resource.",
   "Play ...a6 so the bishop can retreat to a7 and keep its diagonal.",
   "Don't play 3...h6?!: it wastes a move. 3...Bc5 develops a piece AND fights for d4.",
   "Against the slow c3 + d3 setup: ...d6, ...a6, ...Ba7, castle, ...h6, then ...Be6 or the freeing break ...d5.",
   "If White jumps with Ng5 early, just castle: the rook defends f7 and White has wasted time."
  ],
  "lines": [
   {
    "name": "4.c3 Nf6 5.d4 (main line)",
    "goal": "White builds a big pawn center with c3 and d4. You break it up at once: take on d4, give the check ...Bb4+, trade the dark-squared bishops and hit back with ...d5. The result is an equal position where White's d-pawn is isolated and becomes a long-term target.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 {The Italian: the bishop aims at f7, the weakest square near your king.} Bc5 {Develop and aim at f2 too. Much better than 3...h6?!, which develops nothing.} c3 {Prepares d4 to build a big center.} Nf6 {Counter-attack e4 instead of defending passively.} d4 {White strikes in the center and hits your bishop.} exd4 {Take, so White's big center gets broken up.} cxd4 {White now has two strong center pawns and threatens d5 or e5.} Bb4+ {This check breaks White's rhythm. Don't retreat to b6: d5 or e5 would come with tempo.} Bd2 {The calm reply: White offers a trade.} Bxd2+ {Trade bishops: fewer attackers near your king.} Nbxd2 {The knight recaptures.} d5 {Strike back in the center at once! This stops e5 and breaks up the pawn duo.} exd5 {White trades, and the d4 pawn is now isolated.} Nxd5 {Your knight takes a great central square.} Qb3 {White attacks d5 again and eyes b7.} Na5 {Hit the queen with tempo.} Qa4+ {Check, keeping an eye on the a5 knight.} c6 {Block the check and support the d5 knight.} Bxd5 {White trades bishop for knight.} Qxd5 {Equal position: your queen is centralized and also guards a5. Castle next and aim your pieces at the isolated d4 pawn.}"
   },
   {
    "name": "4.d3 (Giuoco Pianissimo)",
    "goal": "White plays slowly with d3 and c3 and keeps everything protected. You copy the calm approach: ...d6, ...a6 and ...Ba7 to keep your good bishop, castle, then challenge White's c4 bishop with ...Be6. Doubled e-pawns after Bxe6 fxe6 are fine: they control d5 and f5 and open the f-file.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 {The Italian: the bishop aims at f7, the weakest square near your king.} Bc5 {Develop and aim at f2.} d3 {The quiet Giuoco Pianissimo: White protects e4 and plans c3, O-O and Re1.} Nf6 {Develop and pressure e4.} c3 {Prepares d4 later and gives the bishop a retreat on c2.} d6 {Hold e5 solidly and open the c8 bishop.} O-O {White castles.} a6 {Give your bishop a retreat on a7 before White plays d4 or b4 to chase it.} Re1 {Protects e4 so d4 becomes possible.} Ba7 {The bishop stays on the a7-g1 diagonal, still eyeing f2, and is safe from d4 or b4.} h3 {Stops ...Bg4 and ...Ng4.} O-O {King to safety.} Nbd2 {The knight heads for f1 and g3.} Be6 {Challenge White's best attacking piece.} Bxe6 {White trades.} fxe6 {Doubled pawns, but they control d5 and f5, and your rook gets the half-open f-file. Plans: ...Qe8-g6 or ...Nh5-f4.}"
   },
   {
    "name": "4.b4 Evans Gambit",
    "goal": "White sacrifices the b-pawn to gain time for c3 and d4. Take the pawn, keep the bishop on a5 and hold e5 with ...d6. Against the queen attack on f7 (Qb3), ...Qd7 holds. Then finish development; you can return the pawn if needed.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 {The Italian: the bishop aims at f7, the weakest square near your king.} Bc5 {Develop and aim at f2 too. Much better than 3...h6?!, which develops nothing.} b4 {The Evans Gambit: White gives a pawn to build a fast center with c3 and d4.} Bxb4 {Accept it: this is the most principled answer.} c3 {Gains time on your bishop.} Ba5 {The bishop stays active and pins the c3 pawn against the e1 king.} d4 {White opens the center.} d6 {Hold e5 solidly. Grabbing with ...exd4 would open lines toward your king.} Qb3 {Queen and bishop both attack f7.} Qd7 {Protects f7. This is the only good move here.} dxe5 {White opens more lines.} Bb6 {Black is fine: the bishop returns to the a7-g1 diagonal. Next ...Na5 to hit the queen and trade the c4 bishop, then ...dxe5 and castle.}"
   },
   {
    "name": "4.O-O Nf6 5.d3",
    "goal": "Another quiet Pianissimo move order. Same plan as always: ...d6, ...a6, ...Ba7, castle, then ...h6 to stop the Bg5 pin. Later play ...Re8, ...Be6 or ...Ne7-g6.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 {The Italian: the bishop aims at f7, the weakest square near your king.} Bc5 {Develop and aim at f2 too. Much better than 3...h6?!, which develops nothing.} O-O {White castles first.} Nf6 {Develop with pressure on e4.} d3 {Protects e4.} d6 {Solid: supports e5 and opens the c8 bishop.} c3 {Preparing d4 one day.} a6 {Same idea: keep the bishop with ...Ba7.} a4 {White grabs queenside space and stops ...b5.} Ba7 {Retreat in advance, before d4 or b4 hits the bishop.} Re1 {Protects e4.} O-O {King to safety.} h3 {Stops ...Bg4 and ...Ng4.} h6 {Stops Bg5 pinning your f6 knight. Next: ...Re8, ...Be6 to trade White's c4 bishop, or ...Ne7-g6 toward the kingside.}"
   },
   {
    "name": "4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ 7.Nc3 d5!",
    "goal": "Instead of trading bishops, White blocks the check with the knight and hopes for the wild Moller Attack after ...Nxe4. Avoid it with the calm 7...d5!: trade pieces until White is left with an isolated d-pawn, then break the e-file pin with ...f6 and ...Kf7. You are solid and White's d4 pawn is weak.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 {The Italian: the bishop aims at f7, the weakest square near your king.} Bc5 {Develop and aim at f2 too. Much better than 3...h6?!, which develops nothing.} c3 {Prepares d4 to build a big center.} Nf6 {Counter-attack e4 instead of defending passively.} d4 {White strikes in the center and hits your bishop.} exd4 {Take, so White's big center gets broken up.} cxd4 {White now has two strong center pawns and threatens d5 or e5.} Bb4+ {This check breaks White's rhythm. Don't retreat to b6: d5 or e5 would come with tempo.} Nc3 {White blocks with the knight, ready to sacrifice for an attack.} d5 {Calm and strong: hit the center and the c4 bishop. Taking on e4 leads to sharp theory you don't need.} exd5 {White trades in the center.} Nxd5 {Your knight sits on a great square.} O-O {White castles and keeps tension.} Be6 {Protect the d5 knight a second time and develop.} Bg5 {Attacks your queen on d8.} Be7 {Block and offer a trade. Each trade makes White's isolated pawn weaker.} Bxd5 {White trades.} Bxd5 {Recapture with the bishop to keep a perfect pawn structure.} Nxd5 {White trades again.} Qxd5 {Your queen is beautifully centralized.} Bxe7 {The last trade of bishops.} Nxe7 {Now the d4 pawn is isolated. Careful: your e7 knight is pinned to your king on the e-file.} Re1 {Pins the knight.} f6 {Controls e5 and g5 and prepares ...Kf7 to step out of the pin.} Qe2 {Adds pressure on e7.} Qd7 {Defends the knight a second time.} Rac1 {White uses the c-file.} Kf7 {The king guards e7 and your rooks connect. Next ...Rhe8 and ...Nd5: the isolated d4 pawn is your long-term target.}"
   },
   {
    "name": "4.c3 Nf6 5.d4 exd4 6.e5 d5!",
    "goal": "White pushes past your knight instead of recapturing. Answer with the counter-strike ...d5!, put the knight on e4 and give the check ...Bb4+. After the trades you castle and pin with ...Bg4. Later ...f6 attacks White's e5 pawn and opens the f-file for your rook.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 {The Italian: the bishop aims at f7, the weakest square near your king.} Bc5 {Develop and aim at f2 too. Much better than 3...h6?!, which develops nothing.} c3 {Prepares d4 to build a big center.} Nf6 {Counter-attack e4 instead of defending passively.} d4 {White strikes in the center and hits your bishop.} exd4 {Take, so White's big center gets broken up.} e5 {White kicks your knight.} d5 {The key counter: attack the bishop and open lines. Never retreat the knight passively.} Bb5 {The bishop pins your c6 knight. If 7.exf6 dxc4, your bishops become very active.} Ne4 {A strong central knight, hard to kick.} cxd4 {White regains the pawn and attacks your c5 bishop.} Bb4+ {Check! Forces White to block.} Bd2 {White offers a trade.} Nxd2 {Take the bishop: no more pressure on your e4 knight.} Nbxd2 {White recaptures.} O-O {King to safety; now develop the light bishop.} O-O {White castles too.} Bg4 {Pin the f3 knight and add pressure on d4. Plan ...f6 to break White's e5 pawn and open the f-file.}"
   },
   {
    "name": "Evans Gambit: 7.O-O Bb6 (Lasker endgame)",
    "goal": "The most common Evans line. Retreat the bishop to b6 in advance; after the queen trade on d8 White's attack is gone. White wins the pawn back, but you reach a comfortable endgame where White's queenside pawns are isolated and weak.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 {The Italian: the bishop aims at f7, the weakest square near your king.} Bc5 {Develop and aim at f2 too. Much better than 3...h6?!, which develops nothing.} b4 {The Evans Gambit: White gives a pawn to build a fast center with c3 and d4.} Bxb4 {Accept it: this is the most principled answer.} c3 {Gains time on your bishop.} Ba5 {The bishop stays active and pins the c3 pawn against the e1 king.} d4 {White opens the center.} d6 {Hold e5.} O-O {White develops first and dares you to take on d4.} Bb6 {Retreat in advance: the bishop is safe on b6 and still eyes f2. This is the solid Lasker Defense.} dxe5 {Opening lines.} dxe5 {Recapture. The d-file opens and queens come off.} Qxd8+ {White trades queens.} Nxd8 {Recapture with the knight; it will come back via e6.} Nxe5 {White wins the pawn back: material is equal.} Be6 {Block the attack on f7 and challenge the c4 bishop.} Bxe6 {White trades.} Nxe6 {The knight comes to a great square.} Nd2 {White develops.} Nf6 {Develop and attack e4.} Re1 {White protects e4 again. Note f3 is impossible: your b6 bishop pins the f2 pawn.} O-O {Your king is safe and your pawns are healthier: White's a- and c-pawns are isolated. If Nc4 hits your bishop and takes it, ...axb6 opens the a-file for your rook.}"
   },
   {
    "name": "4.d3 Nf6 5.Ng5?! O-O!",
    "goal": "Beginners love Ng5 to attack f7. Just castle: the rook now defends f7 and your bishop hits f2. If White sacrifices on f7 anyway, you get two pieces for a rook and a pawn, which is usually good for you in the middlegame. Put the king on g8 and use your active pieces.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 {The Italian: the bishop aims at f7, the weakest square near your king.} Bc5 {Develop and aim at f2 too. Much better than 3...h6?!, which develops nothing.} d3 {The quiet Giuoco Pianissimo: White protects e4 and plans c3, O-O and Re1.} Nf6 {Develop and pressure e4.} Ng5 {Attacks f7 a second time with knight and bishop.} O-O {Simply castle! f7 is defended by the rook and the king. Avoid ...d5?!, which opens lines for White.} Nxf7 {White grabs anyway.} Rxf7 {Take the knight.} Bxf7+ {White takes the rook.} Kxf7 {You have two minor pieces for a rook and a pawn: a good deal while many pieces are on the board.} O-O {White castles.} d6 {Open the c8 bishop.} Nc3 {White develops.} Kg8 {Tuck the king away; the f-file is yours.} Bg5 {Pins your f6 knight against the queen.} h6 {Ask the bishop.} Bh4 {The pin stays.} Be6 {Develop. Next ...Qd7 or ...Qe8 and ...Rf8; your two active minor pieces are stronger than White's rook.}"
   },
   {
    "name": "4.Nc3 Nf6 (Italian Four Knights) 6.Bg5",
    "goal": "A quiet White setup with Nc3 and d3. When White pins with Bg5, ask the bishop with ...h6; after Bxf6 you get the bishop pair. Challenge the d5 knight with ...Ne7, keep your bishop with ...Bb6 and castle. Equal position with a small long-term plus for you (two bishops).",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 {The Italian: the bishop aims at f7, the weakest square near your king.} Bc5 {Develop and aim at f2 too. Much better than 3...h6?!, which develops nothing.} Nc3 {Quiet development.} Nf6 {Develop with pressure on e4.} d3 {Protects e4.} d6 {Solid and opens the c8 bishop.} Bg5 {Pins your f6 knight against your queen.} h6 {Ask the bishop at once. If it retreats to h4, continue with ...a6 and ...Be6.} Bxf6 {White gives up the bishop.} Qxf6 {Recapture with the queen; you now have the bishop pair.} Nd5 {Hits your queen and c7.} Qd8 {Retreat and keep c7 defended.} c3 {Prepares d4 or b4.} Ne7 {Challenge the strong d5 knight.} Nxe7 {White trades.} Qxe7 {No more annoying knight on d5.} d4 {White hits your bishop.} Bb6 {Keep the bishop on its great diagonal.} O-O {White castles.} O-O {Equal position, and you own the bishop pair. Plans: ...Bg4 or ...Be6, then ...Kh8 and ...f5 later.}"
   },
   {
    "name": "4.c3 Nf6 5.d3: slow build-up with Bb3 and Nf1",
    "goal": "The modern slow Italian: White plays c3, d3, Bb3, Nbd2-f1-g3 and waits. You mirror with ...d6, ...a6, ...Ba7, castle, ...h6 and ...Re8, then challenge with ...Be6 and break with ...d5 when the e5 pawn is well supported. If White ever plays d4, usually take on d4.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 {The Italian: the bishop aims at f7, the weakest square near your king.} Bc5 {Develop and aim at f2 too. Much better than 3...h6?!, which develops nothing.} c3 {Prepares d4 to build a big center.} Nf6 {Counter-attack e4 instead of defending passively.} d3 {The modern slow Italian.} d6 {Solid.} O-O {White castles.} a6 {Your usual move: prepare ...Ba7.} Bb3 {White retreats in advance too, keeping the bishop on the a2-g8 diagonal.} Ba7 {Same idea: safe from d4 and b4.} Nbd2 {The knight heads for f1 and g3.} O-O {King to safety.} h3 {Stops ...Bg4.} h6 {Stops Ng5 and Bg5 ideas.} Re1 {Protects e4.} Re8 {Supports e5 and prepares ...Be6 and ...d5.} Nf1 {The knight continues its journey.} Be6 {Challenge the b3 bishop. If Bxe6, recapture with the rook or pawn.} Bc2 {White avoids the trade.} d5 {The freeing break! With Re8 supporting e5, you are ready to open the center.} exd5 {White trades.} Nxd5 {Your pieces are active and the a7 bishop hits f2. Next ...Qd7 and ...Rad8; meet a later d4 push by taking.}"
   }
  ]
 },
 {
  "id": "two-knights-black",
  "name": "Two Knights Defense (as Black)",
  "side": "b",
  "eco": "C55-C59",
  "category": "e4",
  "level": "Intermediate",
  "summary": "The aggressive 3...Nf6: counter-attack e4 immediately. You must know how to defend against 4.Ng5 (answer: ...d5 and ...Na5!). Against 4.d4 take and hit back with ...d5; against 4.Nc3 use the fork trick ...Nxe4.",
  "ideas": [
   "Against 4.Ng5 play 4...d5 5.exd5 Na5! – never 5...Nxd5?! (Fried Liver).",
   "Against 4.d3 play like the Pianissimo with ...Be7 or ...Bc5.",
   "In the 4.Ng5 lines you are a pawn down: your compensation is faster development and the bishop pair. Keep kicking White's pieces with ...h6 and ...e4.",
   "Against 4.d4 or 4.O-O: take, then free yourself with ...d5 and develop quickly (...Qa5, ...Be6, ...O-O-O).",
   "Against 4.Nc3, the fork trick 4...Nxe4! 5.Nxe4 d5 regains the piece with a fine center."
  ],
  "lines": [
   {
    "name": "4.Ng5 d5 5.exd5 Na5!",
    "goal": "White attacks f7; you block with ...d5 and after exd5 play ...Na5! to kick the c4 bishop instead of recapturing. You give a pawn but gain time: ...c6, ...h6 and ...e4 chase White's pieces backward, and your development is much faster.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 Nf6 {The Two Knights: counter-attack e4 at once.} Ng5 {Attacks f7 with knight and bishop.} d5 {Block the bishop's diagonal. This is the best way to defend f7.} exd5 {White takes, and the d5 pawn now hits your c6 knight.} Na5 {The correct move! Hit the bishop. Never 5...Nxd5?!, which allows the Fried Liver attack Nxf7.} Bb5+ {White keeps the bishop with check.} c6 {Block with a pawn that also attacks d5 and b5.} dxc6 {White grabs.} bxc6 {Recapture. You are a pawn down but gain time on the bishop.} Be2 {The bishop retreats.} h6 {Chase the g5 knight.} Nf3 {The knight goes back.} e4 {Kick the knight again! Each tempo helps your development.} Ne5 {The knight finds a central square.} Bd6 {Typical Two Knights compensation: space, active pieces and castling next. Plans: ...O-O, ...Qc7, ...c5 and ...Nc6 to hit e5.}"
   },
   {
    "name": "4.d3",
    "goal": "White avoids complications. Develop quietly with ...Be7, castle and play ...d6. Then ...Na5 chases the bishop and gains the bishop pair or space, followed by ...a6, ...b5 and ...c5 like a Ruy Lopez.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 Nf6 {The Two Knights: counter-attack e4 at once.} d3 {A quiet, very popular move: White protects e4.} Be7 {Simple and solid. f7 is safe because d3 doesn't threaten anything.} O-O {White castles.} O-O {You castle too.} Re1 {Protects e4.} d6 {Supports e5 and opens the c8 bishop.} c3 {White prepares d4 and a retreat square for the bishop.} Na5 {Attack the c4 bishop to win the bishop pair.} Bb5 {The bishop dodges.} a6 {Ask it again.} Ba4 {Retreat.} b5 {Gain queenside space with tempo.} Bc2 {The bishop is safe on c2.} c5 {You have queenside space and a solid center. Plans: ...Nc6, ...Re8, ...Bf8, just like a Ruy Lopez.}"
   },
   {
    "name": "4.Ng5 d5 5.exd5 Na5 6.d3 h6",
    "goal": "With 6.d3 White protects the bishop with a pawn. Chase the knight with ...h6 and ...e4, take the c4 bishop for the bishop pair and develop fast. Watch the trick: if White takes on e4 too early, ...Re8 pins and wins the queen. You are a pawn down but very active.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 Nf6 {The Two Knights: counter-attack e4 at once.} Ng5 {Attacks f7 with knight and bishop.} d5 {Block the bishop's diagonal. This is the best way to defend f7.} exd5 {White takes, and the d5 pawn now hits your c6 knight.} Na5 {The correct move! Hit the bishop. Never 5...Nxd5?!, which allows the Fried Liver attack Nxf7.} d3 {White protects the c4 bishop with a pawn.} h6 {Kick the knight.} Nf3 {The knight goes back.} e4 {Kick it again and open the e-file.} Qe2 {White pins your e4 pawn against your king.} Nxc4 {Take the bishop pair.} dxc4 {White recaptures.} Bc5 {Develop actively; the bishop aims at f2.} Nfd2 {White attacks your e4 pawn.} O-O {Castle. Trap: if 11.Nxe4? Nxe4 12.Qxe4, then 12...Re8! pins and wins the queen.} Nb3 {Attacks your c5 bishop.} Bg4 {Develop with tempo on the queen! (12.Nxc5?? Bxe2.)} Qf1 {The queen must leave.} Bb4+ {The bishop escapes with check.} c3 {White blocks.} Be7 {You are a pawn down, but White's king is stuck in the center and the queen on f1 is clumsy. Plans: ...Qd6, ...Rad8 and pressure on the d-file.}"
   },
   {
    "name": "4.Ng5 d5 5.exd5 Na5 6.Bb5+ c6 7.dxc6 bxc6 8.Qf3 Rb8!",
    "goal": "8.Qf3 pins your c6 pawn against the a8 rook. Don't take the b5 bishop (8...cxb5?? 9.Qxa8). Play 8...Rb8!, then ...h6 and ...Nd5: you get fast development, the long diagonal for your bishop after ...g6 and ...Bg7, and good play for the pawn.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 Nf6 {The Two Knights: counter-attack e4 at once.} Ng5 {Attacks f7 with knight and bishop.} d5 {Block the bishop's diagonal. This is the best way to defend f7.} exd5 {White takes, and the d5 pawn now hits your c6 knight.} Na5 {The correct move! Hit the bishop. Never 5...Nxd5?!, which allows the Fried Liver attack Nxf7.} Bb5+ {White keeps the bishop with check.} c6 {Block with a pawn that also attacks d5 and b5.} dxc6 {White grabs.} bxc6 {Recapture. You are a pawn down but gain time on the bishop.} Qf3 {Pins your c6 pawn against the a8 rook.} Rb8 {Unpin the rook and attack the b5 bishop. Never 8...cxb5?? 9.Qxa8, losing a rook.} Bd3 {The bishop retreats.} h6 {Kick the g5 knight.} Ne4 {The knight comes to the center to trade.} Nd5 {Avoid the trade and centralize: the knight is excellent on d5.} Ng3 {The knight eyes f5.} g6 {Keep the knight out of f5 and prepare ...Bg7.} O-O {White castles.} Bg7 {The bishop on the long diagonal is very strong.} Re1 {White pressures e5.} O-O {You are a pawn down but have a strong center, active pieces and the open b-file. Plans: ...f5, ...Nb4 or ...c5.}"
   },
   {
    "name": "4.d4 exd4 5.e5 d5",
    "goal": "White opens the center and pushes past your knight. Counter in the center with ...d5!, put the knight on e4 and develop with ...Bd7 and ...Bc5. Your strong e4 knight and active bishops balance White's space; later ...f6 or ...c5 challenges White's center.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 Nf6 {The Two Knights: counter-attack e4 at once.} d4 {White opens the center immediately.} exd4 {Take: White must spend time to win the pawn back.} e5 {Attacks your f6 knight.} d5 {The key counter-hit: attack the bishop instead of retreating the knight.} Bb5 {Pins the c6 knight.} Ne4 {Strong central post.} Nxd4 {White regains the pawn.} Bd7 {Unpin your c6 knight.} Bxc6 {White trades.} bxc6 {Your structure is fine and the b-file opens for a rook.} O-O {White castles.} Bc5 {Develop actively, hitting the d4 knight.} f3 {Kicks your e4 knight.} Ng5 {The knight is safe here.} Be3 {White defends d4 again.} Bb6 {Step away so no discovered attack on c5 is possible.} f4 {Kicks the knight again.} Ne4 {The knight returns to its great square. Next ...O-O and ...c5 or ...f6 to challenge e5.}"
   },
   {
    "name": "4.d4 exd4 5.O-O Nxe4",
    "goal": "White gambits a pawn and castles. Take on e4, then return material with ...d5, put your queen on a5 and develop with ...Be6 and long castling. After the trades on e6, material is equal, your pieces are active and your d4 pawn cramps White.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 Nf6 {The Two Knights: counter-attack e4 at once.} d4 {White opens the center immediately.} exd4 {Take: White must spend time to win the pawn back.} O-O {White gambits and gets ready to open the e-file.} Nxe4 {Take the second pawn; your knight will be supported by ...d5.} Re1 {Pins the knight against your king.} d5 {Protect the knight and block the c4 bishop.} Bxd5 {White gives back the bishop to keep the pin.} Qxd5 {Your queen recaptures and guards e4.} Nc3 {Attacks your queen.} Qa5 {The queen steps to a safe square from where it watches the c3 knight and the queenside.} Nxe4 {White wins the piece back.} Be6 {Develop and block the e-file.} Neg5 {Attacks your e6 bishop twice.} O-O-O {Castle long: your king is safe and your rook hits the d-file.} Nxe6 {White takes the bishop.} fxe6 {The f-file opens for your rook.} Rxe6 {White regains the pawn.} Bd6 {Material is equal, your pieces are active and the d4 pawn cramps White. Plans: ...Rhe8, ...h6 and ...Qh5.}"
   },
   {
    "name": "4.Nc3 Nxe4 (fork trick)",
    "goal": "Against the quiet 4.Nc3, use the fork trick: take on e4, and after Nxe4 the pawn fork ...d5 wins the piece back. You get a free center and the bishop pair. Trade knights on d4, castle, and your position is very comfortable.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 Nf6 {The Two Knights: counter-attack e4 at once.} Nc3 {The Italian Four Knights.} Nxe4 {The fork trick! The knight looks loose, but ...d5 is coming.} Nxe4 {White takes.} d5 {Pawn fork: bishop and knight are both attacked, so you win the piece back.} Bd3 {White saves the bishop and keeps the knight protected for one move.} dxe4 {Take the knight.} Bxe4 {White recaptures.} Bd6 {Defend e5 and develop. You have the bishop pair and a fine center.} d4 {White opens the center.} Nxd4 {Trade the knights: simple and good.} Nxd4 {White recaptures.} exd4 {Recapture with the pawn.} Qxd4 {White's queen comes to the center and hits g7.} O-O {Castle and protect g7. Next ...Re8 and ...Qe7 or ...Qh4 with active play against White's uncastled king.}"
   },
   {
    "name": "4.O-O Nxe4",
    "goal": "White castles and leaves e4 hanging. Take it! After 5.Re1 d5 6.Bxd5? Qxd5 7.Nc3? White hopes to win the e4-knight back, but ...Nxc3 removes the attacker and keeps you a piece up. Trade queens and win the endgame.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bc4 Nf6 {The Two Knights: counter-attack e4 at once.} O-O {White offers the e4 pawn.} Nxe4 {Take it. The knight will be defended by ...d5.} Re1 {Attacks your knight.} d5 {Protect the knight and block the c4 bishop.} Bxd5 {White gives up the bishop for the pawn.} Qxd5 {Recapture; the queen guards the knight.} Nc3 {Attacks your queen and knight together.} Nxc3 {Take the attacker! White gave a bishop for one pawn on move 6, and now it cannot win your knight back.} dxc3 Qxd1 {Trade queens: when you are a piece up, trades make it easy.} Rxd1 Bf5 {Develop and guard c2 and the long diagonal.} Ne1 Bd6 {Protect e5 and connect your pieces.} Be3 O-O-O {Castle long and use the d-file. You are a piece for a pawn up: activate your rooks and push your kingside pawns.}"
   }
  ]
 },
 {
  "id": "ruy-black",
  "name": "Ruy Lopez: Morphy Defense (as Black)",
  "side": "b",
  "eco": "C65-C99",
  "category": "e4",
  "level": "Intermediate",
  "starter": true,
  "summary": "3...a6 asks the bishop a question right away. Solid, classical, and the most trusted way for Black to meet the Spanish. Develop with ...Nf6, ...Be7, ...b5, ...d6 and castle; know the Exchange Variation ideas and a couple of tactical tricks against early d4.",
  "ideas": [
   "...a6 and ...b5 kick the bishop.",
   "Against the Exchange (Bxc6), answer 5.Nxe5? with ...Qd4! forking.",
   "The Chigorin plan: ...Na5, ...c5, ...Qc7.",
   "In the Exchange Variation, your trump is the bishop pair; avoid trading both bishops and keep the position open.",
   "Noah's Ark trap: if White grabs on d4 with the queen while the bishop sits on b3, ...c5 and ...c4 trap the bishop.",
   "If White plays d4 without h3, ...Bg4 pins the f3 knight and adds pressure on d4."
  ],
  "lines": [
   {
    "name": "Closed: Chigorin setup",
    "goal": "The main Closed Ruy Lopez. You develop calmly, kick the bishop with ...b5, castle and then chase the dangerous b3 bishop with ...Na5. With ...c5 and ...Qc7 you hold e5 solidly and gain queenside space.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bb5 {The Ruy Lopez: pressure on the knight that defends e5.} a6 {Morphy Defense: question the bishop right away.} Ba4 {The bishop keeps the pin.} Nf6 {Develop and attack e4.} O-O {White castles; e4 is indirectly protected.} Be7 {Calm development. If Bxc6 dxc6 Nxe5, then ...Qd4 wins the pawn back.} Re1 {Protects e4. Now Bxc6 and Nxe5 really threatens to win e5.} b5 {Kick the bishop first, so the threat disappears.} Bb3 {The bishop stays on the a2-g8 diagonal, aiming at f7.} d6 {Solid support for e5 and opens the c8 bishop.} c3 {Prepares d4 and a retreat square on c2.} O-O {King to safety.} h3 {Stops ...Bg4 so d4 can be played.} Na5 {Chase the dangerous b3 bishop.} Bc2 {The bishop retreats.} c5 {Queenside space and pressure on d4.} d4 {White builds the center.} Qc7 {The Chigorin: solid control of e5 and queenside space. Plans: ...Nc6, ...Bd7, ...Rac8 or ...cxd4 to open the c-file.}"
   },
   {
    "name": "Exchange Variation 4.Bxc6",
    "goal": "White gives up the bishop to damage your pawn structure. Recapture toward the center with ...dxc6, which opens lines for your bishops. Hold e5 with ...f6, trade queens calmly, and use your bishop pair in the endgame.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bb5 {The Ruy Lopez: pressure on the knight that defends e5.} a6 {Morphy Defense: question the bishop right away.} Bxc6 {The Exchange Variation: White doubles your pawns.} dxc6 {Recapture this way: the d-file opens and your c8 bishop is free.} O-O {White castles and now really threatens Nxe5.} f6 {Solidly protects e5.} d4 {White opens the center.} exd4 {Take.} Nxd4 {White recaptures.} c5 {Kick the knight.} Nb3 {Offers a queen trade.} Qxd1 {Trade queens.} Rxd1 {White recaptures.} Bg4 {Develop with tempo on the rook.} f3 {White blocks the attack.} Be6 {You have the bishop pair; next ...Bd6, ...Ne7 and ...O-O-O.}"
   },
   {
    "name": "Exchange trap: 5.Nxe5? Qd4!",
    "goal": "After 4.Bxc6 dxc6, grabbing the e5 pawn too early is a mistake: the fork ...Qd4! wins the pawn back with a check on e4. You end up with the bishop pair in an equal endgame.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bb5 {The Ruy Lopez: pressure on the knight that defends e5.} a6 {Morphy Defense: question the bishop right away.} Bxc6 {The Exchange Variation: White doubles your pawns.} dxc6 {Recapture toward the open d-file.} Nxe5 {Looks like it wins a pawn...} Qd4 {Fork! Hits the e5 knight and the e4 pawn.} Nf3 {The knight retreats.} Qxe4+ {Take the pawn with check.} Qe2 {White offers a trade.} Qxe2+ {Trade queens.} Kxe2 {Pawn regained, White's king is in the middle and you have the bishop pair. Develop with ...Bf5 and ...O-O-O.}"
   },
   {
    "name": "Center Attack 6.d4",
    "goal": "White opens the center before castling the rook to e1. Take on d4, and after e5 put your knight on e4. Castle quickly; next ...d5 and ...Nxd4 give you a solid, active position.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bb5 {The Ruy Lopez: pressure on the knight that defends e5.} a6 {Morphy Defense: question the bishop right away.} Ba4 {The bishop keeps the pin.} Nf6 {Develop and attack e4.} O-O {White castles; e4 is indirectly protected.} Be7 {Calm development. If Bxc6 dxc6 Nxe5, then ...Qd4 wins the pawn back.} d4 {The Center Attack.} exd4 {Take the pawn.} e5 {Kicks your knight.} Ne4 {The knight is safe and active on e4.} Nxd4 {White regains the pawn.} O-O {Complete development. Next ...Nxd4 and ...d5 to support your e4 knight.}"
   },
   {
    "name": "Closed: 9.d4 Bg4 (no h3)",
    "goal": "If White plays d4 without first preparing it with h3, pin the f3 knight with ...Bg4. It adds pressure on d4. After the exchange on d4, ...Na5 and ...Nc4 chase the bishops and ...c5 attacks White's center.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bb5 {The Ruy Lopez: pressure on the knight that defends e5.} a6 {Morphy Defense: question the bishop right away.} Ba4 {The bishop keeps the pin.} Nf6 {Develop and attack e4.} O-O {White castles; e4 is indirectly protected.} Be7 {Calm development. If Bxc6 dxc6 Nxe5, then ...Qd4 wins the pawn back.} Re1 {Protects e4. Now Bxc6 and Nxe5 really threatens to win e5.} b5 {Kick the bishop first, so the threat disappears.} Bb3 {The bishop stays on the a2-g8 diagonal, aiming at f7.} d6 {Solid support for e5 and opens the c8 bishop.} c3 {Prepares d4 and a retreat square on c2.} O-O {King to safety.} d4 {White skips h3 and pushes d4 at once.} Bg4 {Pin the f3 knight: it can no longer defend d4 comfortably.} Be3 {White protects d4.} exd4 {Release the tension.} cxd4 {White keeps a pawn center.} Na5 {Chase the b3 bishop.} Bc2 {Retreat.} Nc4 {Now hit the e3 bishop.} Bc1 {White keeps the bishop.} c5 {Attack White's center. Your pieces are active: plans ...Rc8, ...cxd4 and ...Nd7.}"
   },
   {
    "name": "Trap: 8.d4?! Nxd4 9.Nxd4 exd4 10.Qxd4?? c5! (Noah's Ark)",
    "goal": "If White plays d4 too early, take on d4. Should White recapture with the queen, the famous Noah's Ark trap follows: ...c5 kicks the queen and ...c4 traps the bishop on b3, because b5 covers a4 and White's own pawns block a2 and c2.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bb5 {The Ruy Lopez: pressure on the knight that defends e5.} a6 {Morphy Defense: question the bishop right away.} Ba4 {The bishop keeps the pin.} Nf6 {Develop and attack e4.} O-O {White castles; e4 is indirectly protected.} Be7 {Calm development. If Bxc6 dxc6 Nxe5, then ...Qd4 wins the pawn back.} Re1 {Protects e4. Now Bxc6 and Nxe5 really threatens to win e5.} b5 {Kick the bishop first, so the threat disappears.} Bb3 {The bishop stays on the a2-g8 diagonal, aiming at f7.} d6 {Solid support for e5 and opens the c8 bishop.} d4 {Too early: the d4 square is attacked by your knight and e-pawn.} Nxd4 {Take the pawn and trade a pair of knights. (If 9.Bxf7+ Kxf7 10.Nxe5+ dxe5 11.Qxd4, White has only two pawns for a piece.)} Nxd4 {White trades knights.} exd4 {Recapture.} Qxd4 {A blunder! White wins the pawn back... for a moment.} c5 {Kick the queen. Note that 11.Qd5?? loses the queen to ...Nxd5.} Qd1 {The queen retreats.} c4 {Noah's Ark! The b3 bishop is trapped: a4 is covered by b5, and a2 and c2 are blocked by White's own pawns. White will get only one or two pawns for the bishop.}"
   },
   {
    "name": "8.d4 Nxd4 9.Nxd4 exd4 10.c3 (gambit)",
    "goal": "The better try for White after 8.d4 Nxd4: gambit a pawn with c3. Take it, castle and develop. When White opens the e-file, remember to defend the e7 bishop twice with ...Re8 so there are no tricks against it.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bb5 {The Ruy Lopez: pressure on the knight that defends e5.} a6 {Morphy Defense: question the bishop right away.} Ba4 {The bishop keeps the pin.} Nf6 {Develop and attack e4.} O-O {White castles; e4 is indirectly protected.} Be7 {Calm development. If Bxc6 dxc6 Nxe5, then ...Qd4 wins the pawn back.} Re1 {Protects e4. Now Bxc6 and Nxe5 really threatens to win e5.} b5 {Kick the bishop first, so the threat disappears.} Bb3 {The bishop stays on the a2-g8 diagonal, aiming at f7.} d6 {Solid support for e5 and opens the c8 bishop.} d4 {Too early: the d4 square is attacked by your knight and e-pawn.} Nxd4 {Take the pawn and trade a pair of knights. (If 9.Bxf7+ Kxf7 10.Nxe5+ dxe5 11.Qxd4, White has only two pawns for a piece.)} Nxd4 {White trades knights.} exd4 {Recapture.} c3 {White offers a pawn for quick development.} dxc3 {Take it: you are a pawn up.} Nxc3 {White develops with tempo.} O-O {King to safety.} Bg5 {Pins your f6 knight to the e7 bishop.} Be6 {Challenge White's b3 bishop.} Nd5 {The knight jumps in.} Bxd5 {Trade it off.} exd5 {The e-file opens, hitting your e7 bishop.} Re8 {Defend the e7 bishop a second time. Don't play ...Nd7?, because Bxe7 Qxe7 Rxe7 wins. You are a pawn up with a solid position.}"
   },
   {
    "name": "5.d3 (quiet Spanish)",
    "goal": "A very common club setup: White protects e4 with d3 and plays slowly with c3, Re1 and Nbd2-f1-g3. You do the same: ...d6, ...Be7, castle, ...b5, then ...Re8, ...Bf8, ...h6 and ...g6 with ...Bg7. Solid and flexible; later ...d5 or ...Na5 and ...c5 give you play.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bb5 {The Ruy Lopez: pressure on the knight that defends e5.} a6 {Morphy Defense: question the bishop right away.} Ba4 {The bishop keeps the pin.} Nf6 {Develop and attack e4.} d3 {White protects e4 calmly.} d6 {Solid: support e5.} c3 {Gives the bishop a retreat on c2.} Be7 {Simple development.} O-O {White castles.} O-O {You castle too.} Re1 {Protects e4.} b5 {Gain space and chase the bishop.} Bc2 {The bishop retreats to c2 at once.} Re8 {Support e5 and prepare ...Bf8.} Nbd2 {The knight starts its trip to g3.} Bf8 {The bishop defends the king and frees e7.} Nf1 {Heading to g3.} h6 {Stop Bg5 and Ng5.} Ng3 {The knight eyes f5.} g6 {Keep the knight out of f5.} h3 {White prepares d4.} Bg7 {A rock-solid setup. Plans: ...Bb7, ...d5 or ...Na5 and ...c5.}"
   },
   {
    "name": "Center Attack 6.d4 exd4 7.Re1 b5 8.e5",
    "goal": "A sharper Center Attack. Kick the bishop with ...b5 first. If White pushes e5, take the pawn with the knight and attack the rook with ...d6; then capture the bishop on a4. You come out a pawn up (with doubled a-pawns) and a safe position after castling.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bb5 {The Ruy Lopez: pressure on the knight that defends e5.} a6 {Morphy Defense: question the bishop right away.} Ba4 {The bishop keeps the pin.} Nf6 {Develop and attack e4.} O-O {White castles; e4 is indirectly protected.} Be7 {Calm development. If Bxc6 dxc6 Nxe5, then ...Qd4 wins the pawn back.} d4 {The Center Attack.} exd4 {Take the pawn.} Re1 {White puts the rook behind the e4 pawn.} b5 {Kick the bishop first, so e5 won't hit a pinned knight.} e5 {White pushes, hitting your f6 knight.} Nxe5 {Take the pawn with the knight.} Rxe5 {White wins the knight.} d6 {Attack the rook.} Re1 {The rook retreats.} bxa4 {Take the bishop: you have won back your piece.} Nxd4 {White regains a pawn.} Bd7 {Develop and protect against Nc6 ideas. Note Qf3 would hit a8, but your queen defends it.} Qf3 {White eyes the long diagonal.} O-O {You are a pawn up (with doubled a-pawns) and safe. Plans: ...Re8, ...Bf8 and ...c5.}"
   },
   {
    "name": "Exchange Variation 5.Nc3",
    "goal": "In the Exchange Variation White may develop with Nc3 and open the center with d4. Hold e5 with ...f6, trade queens and kick the knight with ...c5. Castle long, develop with ...Bd7 and ...Ne7-g6. Your bishop pair gives you a pleasant endgame.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} Bb5 {The Ruy Lopez: pressure on the knight that defends e5.} a6 {Morphy Defense: question the bishop right away.} Bxc6 {The Exchange Variation: White doubles your pawns.} dxc6 {Recapture this way: the d-file opens and your c8 bishop is free.} Nc3 {White develops first.} f6 {Protect e5 solidly.} d4 {White opens the center.} exd4 {Take.} Qxd4 {White recaptures with the queen.} Qxd4 {Trade queens.} Nxd4 {White recaptures.} c5 {Kick the knight with tempo.} Nde2 {The knight retreats.} Bd7 {Develop and prepare long castling.} Bf4 {White hits c7.} O-O-O {Castle long, which also protects c7.} O-O-O {White castles long too.} Ne7 {Next ...Ng6 hitting the f4 bishop. Your bishop pair gives you the better endgame.}"
   }
  ]
 },
 {
  "id": "scotch-black",
  "name": "Scotch Game (as Black)",
  "side": "b",
  "eco": "C44-C45",
  "category": "e4",
  "level": "Beginner",
  "starter": true,
  "summary": "Against 3.d4, take the pawn and develop actively with ...Bc5 and ...Qf6. Against the Scotch Gambit (4.Bc4), ...Nf6 is safe and strong; against the Göring Gambit (4.c3), hit back with ...d5.",
  "ideas": [
   "...Bc5 + ...Qf6 put pressure on d4 and f2.",
   "After 5.Nxc6, ...Qf6! threatens mate on f2.",
   "After 5.Be3 Qf6, the d4 knight is attacked three times: White must protect it with c3. 6.Nc3? loses a piece.",
   "Against 4.c3 (Göring), 4...d5! opens the center while White is still undeveloped.",
   "Against 4.Bc4 Nf6 5.O-O, take on e4 and give back the piece with ...d5, then ...Qa5, ...Be6 and ...O-O-O."
  ],
  "lines": [
   {
    "name": "Classical 4...Bc5 5.Be3",
    "goal": "White's main line. Add pressure on d4 with ...Qf6, develop the knight to e7, then use ...Ne5 and ...Qg6 to attack e4 and g2. With ...d6 you finish development. Your pieces are active and White must watch e4.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} d4 {The Scotch: White opens the center at once.} exd4 {Take; you can't keep e5 anyway.} Nxd4 {White recaptures.} Bc5 {Attack the d4 knight and aim at f2.} Be3 {White protects the knight.} Qf6 {Adds pressure on d4: three attackers now.} c3 {White defends d4 a third time.} Nge7 {Develop the knight to e7, so the queen keeps f6 and the f-pawn stays free.} Bc4 {White develops.} Ne5 {Hits the c4 bishop.} Be2 {The bishop retreats.} Qg6 {Hits e4 and g2. Black has active pieces.} O-O {White castles. Don't take on e4 now: Nb5 gives White tricks.} d6 {Solid: finish development with ...O-O and ...Bh3 or ...Bd7 ideas.}"
   },
   {
    "name": "5.Nxc6 Qf6!",
    "goal": "After 5.Nxc6, recapture is not urgent: first threaten mate on f2 with ...Qf6! White must defend, and then you recapture on c6 toward the center and develop quickly with ...Be6 and ...O-O-O.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} d4 {The Scotch: White opens the center at once.} exd4 {Take; you can't keep e5 anyway.} Nxd4 {White recaptures.} Bc5 {Attack the d4 knight and aim at f2.} Nxc6 {White trades knights.} Qf6 {Threatens Qxf2 mate!} Qd2 {White defends f2.} dxc6 {Recapture toward the center; your c8 bishop is free.} Nc3 {White develops.} Be6 {Black is comfortable: quick development, ...O-O-O and ...Rd8 next.}"
   },
   {
    "name": "5.Nb3",
    "goal": "White retreats the knight to hit your bishop. Keep it on the a7-g1 diagonal with ...Bb6, and answer a4 with ...a6 so the bishop can drop to a7. Develop normally and castle.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} d4 {The Scotch: White opens the center at once.} exd4 {Take; you can't keep e5 anyway.} Nxd4 {White recaptures.} Bc5 {Attack the d4 knight and aim at f2.} Nb3 {Hits your bishop.} Bb6 {Stay on the diagonal aiming at f2.} a4 {Threatens a5 to trap the bishop.} a6 {If a5, the bishop goes to a7.} Nc3 {White develops.} Nf6 {Develop and pressure e4.} Bg5 {White pins the knight.} O-O {Castle; plan ...h6, ...d6 and ...Re8 with an easy position.}"
   },
   {
    "name": "Scotch Gambit 4.Bc4 Nf6",
    "goal": "In the Scotch Gambit White develops instead of taking back on d4. Counter-attack e4 with ...Nf6. If White pushes e5, strike with ...d5! and put the knight on e4. Unpin with ...Bd7 and develop the bishop to c5.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} d4 {The Scotch: White opens the center at once.} exd4 {Take; you can't keep e5 anyway.} Bc4 {The Scotch Gambit.} Nf6 {Counter-attack e4.} e5 {White kicks the knight.} d5 {Hit the bishop and the center.} Bb5 {Pins the c6 knight.} Ne4 {A great central knight.} Nxd4 {White regains the pawn.} Bd7 {Unpin.} Bxc6 {White trades.} bxc6 {Recapture.} O-O {White castles.} Bc5 {Active pieces and a strong center knight. Next ...O-O and ...f6 or ...Qe7.}"
   },
   {
    "name": "5.Nxc6 Qf6 6.Qf3",
    "goal": "White defends f2 with the queen and offers a queen trade. Recapture ...dxc6 and accept the trade: in the endgame your bishops are active, you castle long and put rooks on d8 and e8. Very comfortable for Black.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} d4 {The Scotch: White opens the center at once.} exd4 {Take; you can't keep e5 anyway.} Nxd4 {White recaptures.} Bc5 {Attack the d4 knight and aim at f2.} Nxc6 {White trades knights.} Qf6 {Threatens Qxf2 mate!} Qf3 {White defends f2 and offers a trade.} dxc6 {Recapture toward the center: the d-file opens for your rook.} Qxf6 {White trades queens.} Nxf6 {Recapture and develop at the same time.} Bd3 {White protects e4.} Be6 {Develop and prepare long castling.} Nd2 {White develops.} O-O-O {Your rook lands on the open d-file.} Nb3 {Hits your bishop.} Bb6 {Keep it on the diagonal.} O-O {White castles.} Rhe8 {Both rooks are active and e4 is under pressure. Black is at least equal.}"
   },
   {
    "name": "Trap: 5.Nxc6 Qf6 6.Bc4?? Qxf2#",
    "goal": "A very common club blunder: after 5.Nxc6 Qf6, White recaptures nothing and simply develops. But f2 is defended only by the king, and your queen and bishop together give mate. Always check what ...Qf6 threatens!",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} d4 {The Scotch: White opens the center at once.} exd4 {Take; you can't keep e5 anyway.} Nxd4 {White recaptures.} Bc5 {Attack the d4 knight and aim at f2.} Nxc6 {White trades knights.} Qf6 {Threatens mate on f2.} Bc4 {Natural, but it ignores the threat.} Qxf2# {Checkmate! The bishop on c5 protects the queen and the king has no escape.}"
   },
   {
    "name": "Trap: 5.Be3 Qf6 6.Nc3? Bxd4!",
    "goal": "After 5.Be3 Qf6, the d4 knight is attacked three times (bishop, knight, queen) and defended only twice. If White develops with Nc3 instead of protecting it with c3, take on d4 and win a piece. After Nd5, ...Qe5 keeps everything protected.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} d4 {The Scotch: White opens the center at once.} exd4 {Take; you can't keep e5 anyway.} Nxd4 {White recaptures.} Bc5 {Attack the d4 knight and aim at f2.} Be3 {White protects the knight.} Qf6 {Third attack on d4.} Nc3 {A mistake: d4 is now attacked three times and defended twice.} Bxd4 {Start the trades on d4.} Bxd4 {White recaptures.} Nxd4 {You win a piece: 8.Qxd4?? Qxd4 loses the queen.} Nd5 {White attacks your queen and threatens Nxc7+.} Qe5 {The queen protects both c7 and your d4 knight.} c3 {Kicks the knight.} Ne6 {The knight is safe and guards c7. You are a full piece up: castle and develop.}"
   },
   {
    "name": "5.Nb3 Bb6 6.Nc3",
    "goal": "White develops quickly and may castle long. Keep the bishop on b6, develop with ...Nf6, ...h6, ...d6 and ...Be6, then castle short. Your queenside pawn storm with ...a5-a4 comes fast against a long-castled king and kicks the b3 knight.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} d4 {The Scotch: White opens the center at once.} exd4 {Take; you can't keep e5 anyway.} Nxd4 {White recaptures.} Bc5 {Attack the d4 knight and aim at f2.} Nb3 {Hits your bishop.} Bb6 {Stay on the diagonal aiming at f2.} Nc3 {White develops.} Nf6 {Develop and pressure e4.} Bg5 {Pins your knight.} h6 {Ask the bishop.} Bh4 {The pin stays.} d6 {Protect against e5 tricks and open your c8 bishop.} Qd2 {White prepares long castling.} Be6 {Develop and fight for d5.} O-O-O {White castles long.} O-O {Castle on the other side and attack first.} f3 {White supports e4.} a5 {Start the pawn storm: ...a4 will kick the b3 knight and open lines toward White's king.}"
   },
   {
    "name": "Göring Gambit 4.c3 d5!",
    "goal": "White offers a pawn with 4.c3. Don't grab greedily: hit the center with 4...d5!. After the queen recapture, ...Bg4 and ...Bb4+ develop with tempo and ...Qc4 stops White from castling. After the queen trade you have a comfortable endgame.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} d4 {The Scotch: White opens the center at once.} exd4 {Take; you can't keep e5 anyway.} c3 {The Göring Gambit: White offers a pawn for development.} d5 {The best antidote: open the center while White is undeveloped.} exd5 {White trades.} Qxd5 {The queen is safe in the center: White has no Nc3 yet.} cxd4 {White builds a center.} Bg4 {Pin and pressure d4.} Be2 {White breaks the pin.} Bb4+ {Develop with check.} Nc3 {White blocks.} Bxf3 {Remove a defender of d4.} Bxf3 {White recaptures.} Qc4 {Hits d4 and stops White from castling.} Qb3 {White offers a queen trade.} Qxb3 {Trade.} axb3 {White recaptures.} Nge7 {Develop the last piece.} Be3 {White protects d4.} O-O {Comfortable endgame: White's d4 pawn is isolated and the b-pawns are doubled.}"
   },
   {
    "name": "Scotch Gambit 4.Bc4 Nf6 5.O-O Nxe4",
    "goal": "If White castles instead of pushing e5, take on e4 and give back material with ...d5. Bring the queen to a5, develop with ...Be6 and castle long. After the trades on e6, material is equal and your active pieces and d4 pawn give you a fine game.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nc6 {Defends e5 and develops a knight toward the center.} d4 {The Scotch: White opens the center at once.} exd4 {Take; you can't keep e5 anyway.} Bc4 {The Scotch Gambit.} Nf6 {Counter-attack e4.} O-O {White gambits more material.} Nxe4 {Take the e4 pawn.} Re1 {Pins the knight.} d5 {Protect the knight and block the bishop.} Bxd5 {White keeps the pin.} Qxd5 {Recapture; the queen guards e4.} Nc3 {Hits your queen.} Qa5 {Safe square, eyeing the c3 knight.} Nxe4 {White wins the piece back.} Be6 {Develop and block the e-file.} Neg5 {Attacks the e6 bishop twice.} O-O-O {Castle long: safe king and an active rook.} Nxe6 {White takes.} fxe6 {Open the f-file.} Rxe6 {White regains the pawn.} Bd6 {Equal material, very active pieces and the d4 pawn cramps White. Plans: ...Rhe8 and ...Qh5.}"
   }
  ]
 },
 {
  "id": "vienna-black",
  "name": "Vienna Game (as Black)",
  "side": "b",
  "eco": "C25-C29",
  "category": "e4",
  "level": "Beginner",
  "starter": true,
  "summary": "Meet 2.Nc3 with 2...Nf6. Against the Vienna Gambit (3.f4) answer ...d5! Against 3.Bc4 use the \"fork trick\" ...Nxe4. Against 3.Nf3 play ...Nc6 and you are in a calm Four Knights.",
  "ideas": [
   "3.f4 d5! is the principled reply.",
   "The fork trick: ...Nxe4, and if Nxe4 then ...d5 regains the piece.",
   "After 3.Bc4 Nxe4 4.Qh5, ...Nd6 blocks and defends f7; don't panic, White's attack is not real.",
   "In the Vienna Gambit, your e4 knight is the key piece: support it with ...f5 or trade it on c3 when attacked."
  ],
  "lines": [
   {
    "name": "Vienna Gambit 3.f4 d5!",
    "goal": "White's aggressive 3.f4. Answer in the center with ...d5!, put your knight on e4 and develop quickly with ...Be7 and castling. Support the strong e4 knight with ...f5.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nc3 {The Vienna: White prepares f4.} Nf6 {Develop and pressure e4.} f4 {The Vienna Gambit.} d5 {Open the center while White's king is uncastled.} fxe5 {White grabs space.} Nxe4 {Your knight takes a great central square.} Nf3 {White develops.} Be7 {Simple development, ready to castle.} d4 {White builds a center.} O-O {King to safety.} Bd3 {White hits your e4 knight.} f5 {Support the e4 knight. Plans: ...c5, ...Nc6 and ...Be6.}"
   },
   {
    "name": "3.Bc4 Nxe4 (fork trick)",
    "goal": "The fork trick: take on e4, and if White takes back, ...d5 forks bishop and knight and wins the piece back. You get a free center and an easy game.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nc3 {The Vienna: White prepares f4.} Nf6 {Develop and pressure e4.} Bc4 {The bishop aims at f7.} Nxe4 {The fork trick!} Nxe4 {White takes.} d5 {Pawn fork regains the piece with a great center.} Bd3 {White saves the bishop.} dxe4 {Take the knight.} Bxe4 {White recaptures.} Bd6 {Black is comfortable: castle next and play ...Nd7-f6 or ...Re8.}"
   },
   {
    "name": "3.Bc4 Nxe4 4.Qh5",
    "goal": "White threatens mate on f7. Block with ...Nd6, which also hits the bishop. Develop with ...Be7 and ...Nc6 and castle: you are a pawn up and White's queen will be chased.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nc3 {The Vienna: White prepares f4.} Nf6 {Develop and pressure e4.} Bc4 {The bishop aims at f7.} Nxe4 {The fork trick!} Qh5 {Threatens Qxf7#.} Nd6 {Blocks the bishop and defends f7.} Bb3 {The bishop retreats.} Be7 {Calm and safe.} Nf3 {White attacks e5.} Nc6 {Black is a pawn up; protect e5, castle and play ...Nf5 or ...g6 to chase the queen.}"
   },
   {
    "name": "3.Nf3 Four Knights",
    "goal": "A calm Four Knights. Mirror White with ...Bb4, castle and ...d6. When White pins with Bg5, take on c3 and unpin with ...Qe7 followed by ...Nd8-e6.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nc3 {The Vienna: White prepares f4.} Nf6 {Develop and pressure e4.} Nf3 {Four Knights.} Nc6 {Defend e5.} Bb5 {White pins.} Bb4 {Mirror White.} O-O {White castles.} O-O {You too.} d3 {White protects e4.} d6 {Solid.} Bg5 {Pins your f6 knight.} Bxc3 {Double White's pawns.} bxc3 {White recaptures.} Qe7 {Unpin with ...Qe7 and ...Nd8-e6 to chase the g5 bishop.}"
   },
   {
    "name": "Vienna Gambit 5.Qf3 Nc6!",
    "goal": "5.Qf3 hits your e4 knight a second time. Defend with tempo by developing ...Nc6, then trade on c3 and give checks with the queen to force a queen trade. You get the bishop pair in an equal endgame.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nc3 {The Vienna: White prepares f4.} Nf6 {Develop and pressure e4.} f4 {The Vienna Gambit.} d5 {Open the center while White's king is uncastled.} fxe5 {White grabs space.} Nxe4 {Your knight takes a great central square.} Qf3 {Attacks your e4 knight a second time.} Nc6 {Develop and prepare ...Nd4 hitting the queen and c2.} Bb5 {White pins the c6 knight.} Nxc3 {Trade the knight before it gets trapped.} bxc3 {White recaptures.} Qh4+ {Check!} g3 {White blocks.} Qe4+ {Check again, offering a queen trade and hitting the h1 rook.} Qxe4 {White must trade.} dxe4 {Recapture.} Bxc6+ {White gives up the bishop.} bxc6 {Recapture.} Ne2 {White develops.} Bf5 {Protect e4. You have the bishop pair and an equal endgame.}"
   },
   {
    "name": "3.Bc4 Nxe4 4.Qh5 Nd6 5.Qxe5+",
    "goal": "If White wins the pawn back with check, block with ...Qe7 and trade queens. In the endgame, chase the bishop, keep White's knights out with ...c6 and ...d5, and castle. Black is fully equal.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nc3 {The Vienna: White prepares f4.} Nf6 {Develop and pressure e4.} Bc4 {The bishop aims at f7.} Nxe4 {The fork trick!} Qh5 {Threatens Qxf7#.} Nd6 {Blocks the bishop and defends f7.} Qxe5+ {White regains the pawn with check.} Qe7 {Block and offer a queen trade.} Qxe7+ {White trades.} Bxe7 {Recapture.} Bb3 {The bishop escapes your knight.} Nf5 {The knight eyes d4 and frees your d-pawn.} Nf3 {White develops.} c6 {Keep White's knights out of d5 and b5.} O-O {White castles.} d5 {Take the center.} Re1 {White pins the e7 bishop.} O-O {Castle and the pin is gone. Equal endgame with a good center.}"
   },
   {
    "name": "3.Bc4 Nxe4 4.Nxe4 d5 5.Bxd5",
    "goal": "If White gives up the bishop for your d-pawn, recapture with the queen. When White kicks it with Nc3, take the g2-pawn with tempo on the h1-rook: you get a pawn, the bishop pair and an open g-file against White's king.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nc3 {The Vienna: White prepares f4.} Nf6 {Develop and pressure e4.} Bc4 {The bishop aims at f7.} Nxe4 {The fork trick!} Nxe4 {White takes.} d5 {Pawn fork regains the piece with a great center.} Bxd5 {White gives the bishop back for a pawn.} Qxd5 {Recapture; the queen also hits the e4 knight.} Nc3 {Kicks your queen.} Qxg2 {Grab the g2-pawn: the queen also attacks the h1-rook, so White has no time to chase it.} Qf3 {White offers a queen trade.} Qg6 {Keep the queens on: White's king has no safe home now that the g-file is open.} d3 Nc6 Be3 f5 {Gain space; ...f4 will kick the e3-bishop.} Nge2 f4 {You are a pawn up with the bishop pair and more space. Plans: ...Bd6, ...Be6 and long castling.}"
   },
   {
    "name": "3.Nf3 Nc6 4.d4 (Scotch Four Knights)",
    "goal": "White opens the center. Take on d4, pin with ...Bb4 and after Nxc6 recapture toward the center. Strike with ...d5, castle, and answer the Bg5 pin with ...c6 to protect d5. Solid and equal.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nc3 {The Vienna: White prepares f4.} Nf6 {Develop and pressure e4.} Nf3 {Four Knights.} Nc6 {Defend e5.} d4 {White opens the center.} exd4 {Take.} Nxd4 {White recaptures.} Bb4 {Pin the c3 knight and pressure e4.} Nxc6 {White trades.} bxc6 {Recapture toward the center.} Bd3 {White protects e4.} d5 {Strike in the center.} exd5 {White trades.} cxd5 {You have a nice center.} O-O {White castles.} O-O {You castle.} Bg5 {Pins your f6 knight.} c6 {Support d5 so Nxd5 tricks don't work. Plans: ...Bd6, ...h6 and ...Rb8.}"
   },
   {
    "name": "3.g3 d5 (Mieses)",
    "goal": "White fianchettoes the bishop. Strike at once with ...d5, trade on c3 to double White's pawns, then develop with ...Bd6, castle and ...Nc6. Solid, easy development.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nc3 {The Vienna: White prepares f4.} Nf6 {Develop and pressure e4.} g3 {White fianchettoes the bishop.} d5 {Strike in the center at once.} exd5 {White trades.} Nxd5 {Recapture.} Bg2 {The bishop pressures your d5 knight.} Nxc3 {Trade and double White's pawns.} bxc3 {White recaptures.} Bd6 {Protect e5 and develop.} Nf3 {White develops.} O-O {King to safety.} O-O {White castles.} Nc6 {Develop. Your knight is safe because the f3 knight blocks the g2 bishop.} d3 {White develops.} Re8 {Support e5.} Rb1 {White eyes b7.} Rb8 {Protect b7. Solid position; plans ...Bf5 or ...h6 and ...Be6.}"
   }
  ]
 },
 {
  "id": "kings-gambit-black",
  "name": "King's Gambit (as Black)",
  "side": "b",
  "eco": "C30-C39",
  "category": "e4",
  "level": "Beginner",
  "starter": true,
  "summary": "Two good answers: accept with 2...exf4 and strike back with ...d5, or decline with 2...Bc5 which sets a nasty trap. Pick one as your main weapon; both are covered here.",
  "ideas": [
   "After 2...exf4 3.Nf3, the counter ...d5 frees your game.",
   "2...Bc5 stops White from castling short; if 3.fxe5?? Qh4+ wins.",
   "Against the Bishop's Gambit (3.Bc4), hit the bishop with 3...d5 and develop with ...Nf6 and ...Bb4.",
   "When White wins the f4 pawn back with Bxf4, check that your c7 pawn is not hanging."
  ],
  "lines": [
   {
    "name": "Accepted: 3.Nf3 d5 (Modern)",
    "goal": "Take the gambit pawn, then give it back with ...d5 for quick development. Your pieces come out fast and the f4 pawn still bothers White.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} f4 {The King's Gambit: White offers a pawn to open the f-file.} exf4 {Take the gambit pawn.} Nf3 {Stops ...Qh4+.} d5 {Return the pawn for fast development.} exd5 {White takes.} Nf6 {Develop and attack d5.} Bb5+ {White protects d5 with a check.} c6 {Block and attack d5 and b5.} dxc6 {White takes.} Nxc6 {Recapture and develop.} d4 {White builds a center.} Bd6 {Active pieces, and the f4 pawn still bothers White. Castle next.}"
   },
   {
    "name": "Declined: 2...Bc5",
    "goal": "Decline with ...Bc5: the bishop stops White from castling short. Develop with ...d6 and ...Nf6, and when White builds a center with c3 and d4, take, check on b4, trade bishops and strike with ...d5.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} f4 {The King's Gambit: White offers a pawn to open the f-file.} Bc5 {The bishop stops White from castling.} Nf3 {White develops.} d6 {Solidly protect e5.} c3 {White prepares d4.} Nf6 {Develop and attack e4.} d4 {White builds the center.} exd4 {Take.} cxd4 {White recaptures.} Bb4+ {Check.} Bd2 {White offers a trade.} Bxd2+ {Trade.} Nbxd2 {White recaptures.} d5 {Strike the center. White's e4 pawn is attacked and White's king is still in the center.}"
   },
   {
    "name": "Trap: 2...Bc5 3.fxe5?? Qh4+",
    "goal": "If White takes on e5 after 2...Bc5, the queen check wins material: ...Qh4+ and ...Qxe4+ forks king and rook.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} f4 {The King's Gambit: White offers a pawn to open the f-file.} Bc5 {The bishop stops White from castling.} fxe5 {A blunder!} Qh4+ {Check.} g3 {White must block.} Qxe4+ {Fork! Check and attack on the h1 rook.} Qe2 {White blocks.} Qxh1 {Black is a full rook up.}"
   },
   {
    "name": "Accepted: 3.Nf3 d5 4.exd5 Nf6 5.Bc4",
    "goal": "White develops the bishop instead of checking. Recapture on d5 with the knight, develop with ...Be7 and castle. If White wins the f4 pawn back with Bxf4, cover c7 with ...Bd6. Equal and easy.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} f4 {The King's Gambit: White offers a pawn to open the f-file.} exf4 {Take the gambit pawn.} Nf3 {Stops ...Qh4+.} d5 {Return the pawn for fast development.} exd5 {White takes.} Nf6 {Develop and attack d5.} Bc4 {White protects d5 with the bishop.} Nxd5 {Recapture. Your knight is strong on d5.} O-O {White castles.} Be7 {Develop and get ready to castle.} Bxd5 {White trades.} Qxd5 {Recapture.} Nc3 {Kicks your queen.} Qd8 {Back home safely.} d4 {White builds a center.} O-O {King to safety.} Bxf4 {White regains the pawn and eyes c7.} Bd6 {Cover c7 and challenge the bishop. Equal position; develop with ...Nc6 and ...Bg4.}"
   },
   {
    "name": "Bishop's Gambit 3.Bc4 d5!",
    "goal": "Against 3.Bc4, hit the bishop at once with ...d5. After Bxd5, develop with ...Nf6 and ...Bb4, castle and trade on c3. Then ...c6 and ...Qb6+ gain time so you can win the e4 pawn. You stay a pawn up with active pieces.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} f4 {The King's Gambit: White offers a pawn to open the f-file.} exf4 {Take the gambit pawn.} Bc4 {The Bishop's Gambit.} d5 {Hit the bishop and open lines.} Bxd5 {White takes.} Nf6 {Develop with tempo on the bishop.} Nc3 {White protects the bishop and e4.} Bb4 {Pin the knight that defends e4.} Nf3 {White develops.} O-O {King to safety.} O-O {White castles.} Bxc3 {Remove the defender of e4.} dxc3 {White recaptures.} c6 {Kick the bishop.} Bc4 {The bishop retreats.} Qb6+ {Check on the open diagonal.} Kh1 {The king steps aside.} Nxe4 {You win the e4 pawn and stay a pawn up. If Bxf7+ Rxf7 Qd8+ Rf8 Qxb6 axb6, White just lost a piece.}"
   },
   {
    "name": "Declined: 2...Bc5 3.Nf3 d6 4.Bc4",
    "goal": "White develops the bishop to c4. Develop normally with ...Nf6 and ...Nc6, pin with ...Bg4 and take the f3 knight. Then ...Nd4 hits the queen and c2. After fxe5 dxe5, White's king is stuck in the center.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} f4 {The King's Gambit: White offers a pawn to open the f-file.} Bc5 {The bishop stops White from castling.} Nf3 {White develops.} d6 {Solidly protect e5.} Bc4 {White develops and aims at f7.} Nf6 {Develop.} Nc3 {White develops.} Nc6 {Develop and support e5.} d3 {White protects e4.} Bg4 {Pin the f3 knight.} h3 {White asks the bishop.} Bxf3 {Take the knight.} Qxf3 {White recaptures.} Nd4 {Hit the queen and threaten ...Nxc2+.} Qg3 {The queen eyes g7. If Qxg7, ...Rg8 and ...Rxg2 is strong for you.} Qe7 {Protect everything.} fxe5 {White opens the f-file.} dxe5 {Recapture.} Kd1 {White guards c2 against the knight fork.} c6 {White's king is stuck in the center. Plans: ...O-O-O, ...b5 and ...Nh5.}"
   },
   {
    "name": "Accepted: 3.Nf3 d5 4.exd5 Nf6 5.Nc3",
    "goal": "White develops the knight. Trade on d5, develop with ...Be7 and use the queen check on e4 to force a queen trade. Watch the trick: if White plays Bxf4 too early, ...Qe4+ forks king and bishop. The endgame is equal.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} f4 {The King's Gambit: White offers a pawn to open the f-file.} exf4 {Take the gambit pawn.} Nf3 {Stops ...Qh4+.} d5 {Return the pawn for fast development.} exd5 {White takes.} Nf6 {Develop and attack d5.} Nc3 {White protects d5.} Nxd5 {Recapture.} Nxd5 {White trades.} Qxd5 {Recapture; the queen is strong in the center.} d4 {White builds a center.} Be7 {Develop. If 8.Bxf4?, then 8...Qe4+ forks king and bishop.} c4 {Kicks your queen.} Qe4+ {Check.} Qe2 {White offers a trade.} Qxe2+ {Trade.} Bxe2 {White recaptures.} Nc6 {Develop and hit d4.} Bxf4 {White regains the pawn and hits c7.} Bd6 {Cover c7 and offer a trade.} Bxd6 {White trades.} cxd6 {Recapture.} d5 {White kicks your knight.} Ne5 {A strong central knight.} Nxe5 {White trades.} dxe5 {Equal endgame: your king can come to e7 and your bishop is good.}"
   }
  ]
 },
 {
  "id": "early-queen-black",
  "name": "Beating Early Queen Attacks",
  "side": "b",
  "eco": "C20-C23",
  "category": "e4",
  "level": "Beginner",
  "starter": true,
  "summary": "How to stop Scholar's Mate and early Qh5/Qf3 attacks — and punish them with development.",
  "ideas": [
   "Defend f7, then develop while gaining time on the queen.",
   "Never play ...Nf6?? when Qh5 and Bc4 aim at f7.",
   "Once the knight is on f6 blocking the f-file, don't move it while Qf3 and Bc4 aim at f7.",
   "Chase the White queen with your pieces (...Nd4, ...Bg4) and take the c4 bishop with ...Na5."
  ],
  "lines": [
   {
    "name": "Scholar's Mate defense",
    "goal": "White aims queen and bishop at f7 for a quick mate. Block with ...g6, which also attacks the queen, then block the f-file with ...Nf6. Develop with ...Bg7 and castle: White's queen will be kicked again.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Bc4 {The bishop aims at f7.} Nc6 {Develop and protect e5.} Qh5 {Threatens Qxf7#.} g6 {Block and attack the queen.} Qf3 {Threatens f7 again.} Nf6 {Now the knight blocks the f-file.} Ne2 {White develops.} Bg7 {Develop the bishop on the long diagonal.} d3 {White develops.} O-O {Black has a great position: the queen will be kicked again with ...Nd4 or ...Na5.}"
   },
   {
    "name": "2.Qh5 Nc6 3.Bc4",
    "goal": "The Wayward Queen. Defend e5 with ...Nc6, block the Scholar's Mate with ...g6 (never ...Nf6?? Qxf7#), then develop ...Nf6 when the queen moves to f3.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Qh5 {The Wayward Queen: attacks e5 and f7.} Nc6 {Defend e5.} Bc4 {Threatens Qxf7#.} g6 {Not ...Nf6?? Qxf7#.} Qf3 {Threatens f7 again.} Nf6 {Block the f-file.} Ne2 {White develops.} d6 {Then ...Bg7, ...O-O and ...Na5 to grab the bishop.}"
   },
   {
    "name": "Bishop's Opening 2.Bc4",
    "goal": "Against the quiet Bishop's Opening, counter-attack e4 with ...Nf6, prepare ...d5 with ...c6 and build a strong center.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Bc4 {The Bishop's Opening.} Nf6 {Counter-attack e4.} d3 {White protects e4.} c6 {Prepare ...d5.} Nf3 {White develops.} d5 {Take the center.} Bb3 {The bishop retreats.} Bd6 {Strong center: castle next.}"
   },
   {
    "name": "Napoleon 2.Qf3 Nf6",
    "goal": "2.Qf3 eyes f7. Block the f-file with ...Nf6 and keep it there. Develop with ...Nc6, ...Bc5 and ...d6, then grab White's bishop with ...Na5. The bishop pair and quick development give you an easy game.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Qf3 {The Napoleon: the queen eyes f7.} Nf6 {Develop and block the f-file. This knight must stay on f6 while Qf3 and Bc4 aim at f7.} Bc4 {Now f7 is attacked twice, but your knight blocks the queen.} Nc6 {Develop and protect e5.} Ne2 {White develops.} Bc5 {Develop actively.} d3 {White protects e4.} d6 {Solid.} Nbc3 {White develops.} Na5 {Grab the bishop pair.} Bb3 {The bishop retreats.} Nxb3 {Take it.} axb3 {White recaptures.} Be6 {Develop.} O-O {White castles.} O-O {King to safety.} h3 {White stops ...Bg4.} c6 {Prepare ...d5. You have the bishop pair and a good center.}"
   },
   {
    "name": "Scholar's Mate defense 5.Nc3 Nd4!",
    "goal": "When the White queen sits on f3 and the knight comes to c3, jump with ...Nd4! hitting the queen and c2. After the queen retreats, develop with ...Bg7, castle and play ...c6 and ...d5 for a big center.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Bc4 {The bishop aims at f7.} Nc6 {Develop and protect e5.} Qh5 {Threatens Qxf7#.} g6 {Block and attack the queen.} Qf3 {Threatens f7 again.} Nf6 {Now the knight blocks the f-file.} Nc3 {White develops but the queen is exposed.} Nd4 {Hit the queen and threaten ...Nxc2+.} Qd1 {The queen goes home: a big loss of time. (If 6.Qg3?, ...Nxc2+ wins the rook.)} Bg7 {Develop.} d3 {White develops.} O-O {King to safety.} Nge2 {White challenges your knight.} d6 {Solid.} O-O {White castles.} c6 {Prepare ...d5.} Nxd4 {White trades.} exd4 {Recapture and kick the c3 knight.} Ne2 {The knight moves.} d5 {Take the center.} exd5 {White trades.} cxd5 {A big pawn center.} Bb3 {The bishop retreats.} Bg4 {Develop with pressure. You are clearly better.}"
   },
   {
    "name": "Scholar's Mate defense 6.Nbc3: grab the bishop",
    "goal": "White develops normally after the failed queen attack. Finish development with ...d6, take the c4 bishop with ...Na5, castle and prepare ...d5. You have the bishop pair and an easy game.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Bc4 {The bishop aims at f7.} Nc6 {Develop and protect e5.} Qh5 {Threatens Qxf7#.} g6 {Block and attack the queen.} Qf3 {Threatens f7 again.} Nf6 {Now the knight blocks the f-file.} Ne2 {White develops.} Bg7 {Develop the bishop on the long diagonal.} Nbc3 {White develops.} d6 {Solid.} d3 {White develops.} Na5 {Go after the bishop.} Bb3 {The bishop retreats.} Nxb3 {Take it: the bishop pair is yours.} axb3 {White recaptures.} O-O {King to safety.} h3 {White prevents ...Bg4.} c6 {Prepare ...d5.} Bg5 {White pins your knight.} h6 {Ask the bishop.} Be3 {The bishop retreats.} Be6 {Develop. Next ...d5 with a strong center.}"
   },
   {
    "name": "Bishop's Opening 2.Bc4 Nf6 3.d3 c6 4.Nf3 d5 5.exd5",
    "goal": "If White trades on d5, recapture with the c-pawn and you get a big center. Block the check with ...Bd7, develop with ...Nbd7 and ...Bd6, castle and support e5 with ...Re8 and ...Qc7.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Bc4 {The bishop aims at f7.} Nf6 {Counter-attack e4.} d3 {White protects e4.} c6 {Prepare ...d5.} Nf3 {White develops.} d5 {Take the center.} exd5 {White trades.} cxd5 {Recapture: two big center pawns.} Bb5+ {Check.} Bd7 {Block and offer a trade.} Bxd7+ {White trades.} Nbxd7 {Recapture.} O-O {White castles.} Bd6 {Protect e5 and develop.} Re1 {Pressure on e5.} O-O {King to safety.} Nbd2 {White develops.} Re8 {Protect e5.} c3 {White prepares d4.} Qc7 {Strong center and active pieces. Plans: ...Rad8 and ...Nc5 or ...h6.}"
   }
  ]
 },
 {
  "id": "petrov-black",
  "name": "Petrov Defense (as Black)",
  "side": "b",
  "eco": "C42-C43",
  "category": "e4",
  "level": "Intermediate",
  "summary": "2...Nf6: counter-attack e4 instead of defending e5. Very solid, used by world champions. Key rule: after 3.Nxe5 play 3...d6 first!",
  "ideas": [
   "3.Nxe5 d6! first, then ...Nxe4.",
   "3...Nxe4?? loses to 4.Qe2.",
   "Against 3.d4, take on e4 and play ...d5 to support the knight.",
   "Against 5.Nc3, trade knights and develop with ...Be7, ...Nc6, ...Be6 and ...Qd7."
  ],
  "lines": [
   {
    "name": "Main line 3.Nxe5 d6",
    "goal": "The main Petrov. After 3.Nxe5, kick the knight with ...d6 first, then take on e4. Support the knight with ...d5, develop with ...Nc6 and ...Be7 and castle. Solid and symmetrical.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks e5.} Nf6 {The Petrov: counter-attack e4 instead of defending.} Nxe5 {White takes.} d6 {First kick the knight. Never 3...Nxe4?? 4.Qe2.} Nf3 {The knight retreats.} Nxe4 {Now take the pawn safely.} d4 {White takes the center.} d5 {Support the e4 knight.} Bd3 {White hits the knight.} Nc6 {Develop.} O-O {White castles.} Be7 {Solid and symmetrical. Castle next.}"
   },
   {
    "name": "Trap to avoid: 3...Nxe4?? 4.Qe2",
    "goal": "After 4...Nxe4, White's Qe2 pins your knight on the e-file. Answer calmly with ...Qe7, retreat the knight and trade queens. The endgame is equal.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nf6 {The Petrov: counter-attack e4 instead of defending.} Nxe5 {White takes.} d6 {First kick the knight. Never 3...Nxe4?? 4.Qe2.} Nf3 {The knight retreats.} Nxe4 {Now take the pawn safely.} Qe2 {Pins your knight against your king.} Qe7 {Pin on the e-file? No problem: you have ...Qe7.} d3 {White attacks the knight.} Nf6 {Retreat.} Bg5 {White develops.} Qxe2+ {Trade queens.} Bxe2 {White recaptures.} Be7 {Equal endgame: develop with ...Nbd7, ...O-O and ...h6.}"
   },
   {
    "name": "5.Nc3 Nxc3 6.dxc3",
    "goal": "A very popular club line. Trade knights; White gets quick development and may castle long. Develop with ...Be7, ...Nc6, ...Be6 and ...Qd7, then castle on the same side as White to avoid a pawn storm.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nf6 {The Petrov: counter-attack e4 instead of defending.} Nxe5 {White takes.} d6 {First kick the knight. Never 3...Nxe4?? 4.Qe2.} Nf3 {The knight retreats.} Nxe4 {Now take the pawn safely.} Nc3 {White offers a knight trade.} Nxc3 {Trade knights.} dxc3 {White recaptures and opens lines.} Be7 {Develop.} Be3 {White prepares Qd2 and long castling.} Nc6 {Develop.} Qd2 {White connects.} Be6 {Develop.} O-O-O {White castles long.} Qd7 {Connect your rooks.} Kb1 {White tucks the king away.} O-O-O {Castle on the same side: no pawn storm against your king. Equal and solid.}"
   },
   {
    "name": "3.d4 Nxe4 4.Bd3 d5",
    "goal": "With 3.d4 White opens the center. Take on e4, support the knight with ...d5 and trade a pair of knights with ...Nd7. Develop with ...Bd6 and castle. If White's queen goes to h5, block with ...f5.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nf6 {The Petrov: counter-attack e4 instead of defending.} d4 {The Steinitz Attack.} Nxe4 {Take the pawn.} Bd3 {White hits the knight.} d5 {Support the knight.} Nxe5 {White wins the pawn back.} Nd7 {Challenge the e5 knight.} Nxd7 {White trades.} Bxd7 {Recapture and develop.} O-O {White castles.} Bd6 {Develop.} c4 {White attacks d5.} c6 {Support d5.} cxd5 {White trades.} cxd5 {Recapture.} Nc3 {White attacks your knight.} Nxc3 {Trade.} bxc3 {White recaptures.} O-O {Equal position. If Qh5, block with ...f5 to protect h7 and d5.}"
   },
   {
    "name": "3.d4 Nxe4 4.dxe5 d5",
    "goal": "White pushes past your knight. Support the knight with ...d5, trade it on d2, then develop with ...Be7, ...Nc6 and ...Bg4. Castle and you have a solid, comfortable position.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nf6 {The Petrov: counter-attack e4 instead of defending.} d4 {The Steinitz Attack.} Nxe4 {Take the pawn.} dxe5 {White grabs space.} d5 {Support the knight.} Nbd2 {White challenges the knight.} Nxd2 {Trade.} Bxd2 {White recaptures.} Be7 {Develop.} Bd3 {White develops.} Nc6 {Develop and attack e5.} O-O {White castles.} Bg4 {Pin the knight that defends e5.} Re1 {White protects e5.} Qd7 {Connect your rooks.} c3 {White prepares Qc2.} O-O {Comfortable position. Plans: ...Rad8 and ...f6 to challenge e5.}"
   },
   {
    "name": "3.Nc3 Nc6 (Four Knights)",
    "goal": "If White plays 3.Nc3, transpose to the Four Knights with ...Nc6. Against 4.d4 take on d4, pin with ...Bb4, recapture toward the center and strike with ...d5. Solid and equal.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nf6 {The Petrov: counter-attack e4 instead of defending.} Nc3 {Three Knights.} Nc6 {Defend e5: a Four Knights.} d4 {White opens the center.} exd4 {Take.} Nxd4 {White recaptures.} Bb4 {Pin and pressure e4.} Nxc6 {White trades.} bxc6 {Recapture toward the center.} Bd3 {White protects e4.} d5 {Strike in the center.} exd5 {White trades.} cxd5 {A nice center.} O-O {White castles.} O-O {You castle.} Bg5 {Pins your knight.} c6 {Protect d5. Plans: ...Bd6, ...h6 and ...Rb8.}"
   },
   {
    "name": "Main line with c4: 7.c4 Nb4",
    "goal": "White attacks your center with c4. Hit the d3 bishop with ...Nb4, castle, develop with ...Bf5, and trade on c3 when White plays a3. Bring the knight back to c6 and the rook to e8. Classical, solid Petrov.",
    "pgn": "e4 e5 {Claim your share of the center and open lines for your bishop and queen.} Nf3 {Attacks your e5 pawn.} Nf6 {The Petrov: counter-attack e4 instead of defending.} Nxe5 {White takes.} d6 {First kick the knight. Never 3...Nxe4?? 4.Qe2.} Nf3 {The knight retreats.} Nxe4 {Now take the pawn safely.} d4 {White takes the center.} d5 {Support the e4 knight.} Bd3 {White hits the knight.} Nc6 {Develop.} c4 {White attacks d5.} Nb4 {Hit the d3 bishop.} Be2 {The bishop retreats.} Be7 {Develop.} O-O {White castles.} O-O {You castle.} Nc3 {White attacks your e4 knight.} Bf5 {Protect the knight.} a3 {White kicks your b4 knight.} Nxc3 {Trade first.} bxc3 {White recaptures.} Nc6 {The knight returns.} Re1 {White uses the e-file.} Re8 {Classical, solid Petrov: equal position. Plans: ...Bf8 and ...Qd7.}"
   }
  ]
 }
];
