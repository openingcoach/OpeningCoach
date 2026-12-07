export default [
 {
  "id": "qgd-black",
  "name": "Queen's Gambit Declined (as Black)",
  "side": "b",
  "eco": "D30-D69",
  "category": "d4",
  "level": "Beginner",
  "starter": true,
  "summary": "...d5 and ...e6: the most solid defense to the Queen's Gambit. Hold the center, develop, castle, and free your game with ...c5 or ...e5.",
  "ideas": [
   "Keep the pawn on d5.",
   "Capablanca's freeing manoeuvre: ...dxc4 and ...Nd5 to trade pieces.",
   "Watch out for the Elephant Trap — it is YOUR trap!",
   "Your problem piece is the c8-bishop: free it with ...e5, ...c5, ...b6/...Bb7, or ...Bf5 in the Exchange structure.",
   "When you have less space, every trade helps you breathe.",
   "Castle early: in the QGD your king is safe before anything opens."
  ],
  "lines": [
   {
    "name": "Orthodox: Capablanca freeing line",
    "goal": "The classic Orthodox QGD. Black stays solid, castles, then frees the cramped position with ...dxc4, ...Nd5 (trading pieces) and finally ...e5 to release the c8-bishop. Remember: in the QGD every trade helps Black.",
    "pgn": "d4 d5 {Claim the center and stop e4 for now.} c4 {The Queen's Gambit: White offers a wing pawn to pull your d-pawn away from the center.} e6 {Declined: e6 supports d5 so you never give up the center. The price: your c8-bishop is shut in for a while.} Nc3 {More pressure on d5.} Nf6 {Defend d5 a second time and get ready to castle.} Bg5 {Pins the f6 knight to your queen, weakening its defence of d5.} Be7 {Break the pin calmly: now the knight is only pinned to a bishop.} e3 O-O {King safety first: castle before anything opens.} Nf3 Nbd7 {Supports f6 and prepares ...c5 or ...e5. It blocks the c8-bishop for now, but it will move again.} Rc1 {The rook goes to the c-file, eyeing c7 for when the file opens.} c6 {Rock-solid: d5 now has pawn support and the c-file stays closed.} Bd3 {White develops the bishop...} dxc4 {...and you take at once: White's bishop must move a second time to recapture, so you gain a tempo.} Bxc4 Nd5 {Capablanca's idea: offer trades. Each trade gives your cramped pieces more room.} Bxe7 Qxe7 {Recapture with the queen; she also supports the coming ...e5.} O-O Nxc3 {Trade again before White can avoid it.} Rxc3 e5 {The key freeing move: the c8-bishop finally sees daylight. Equal game: next ...exd4 and ...Nf6 or ...Nb6, then develop the bishop.}"
   },
   {
    "name": "Exchange Variation",
    "goal": "In the Exchange Variation the pawns are fixed (the Carlsbad structure). White usually pushes b4-b5 on the queenside (the minority attack); Black regroups with ...Re8 and ...Nf8 and looks for kingside play or a knight on e4. Your light-squared bishop is free, so use it.",
    "pgn": "d4 d5 c4 e6 Nc3 Nf6 cxd5 {The Exchange Variation: White fixes the pawn structure early.} exd5 {Always recapture with the e-pawn: you keep a pawn on d5 and your c8-bishop is free.} Bg5 {Pins the knight again.} Be7 {Unpin by developing.} e3 c6 {Solid: supports d5 and opens the d8-a5 diagonal for your queen. This is the Carlsbad structure.} Bd3 Nbd7 Qc2 {Queen and bishop line up on h7.} O-O {Castle: h7 is defended by the f6 knight.} Nf3 Re8 {Rook to the half-open e-file; it also makes room for ...Nf8.} O-O Nf8 {Defends h7 and heads for g6 or e6. White's plan is the minority attack (b4-b5); yours is kingside play with ...Ne4, ...Ng6 and an active c8-bishop.}"
   },
   {
    "name": "Elephant Trap",
    "goal": "The Elephant Trap. With 4...Nbd7 you invite White to grab the d5 pawn. If they take, the bishop check on b4 wins White's queen back and you finish a piece up. If White doesn't bite, your move order is perfectly normal.",
    "pgn": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 {Sets the trap. It looks like the f6 knight is pinned and d5 is weak.} cxd5 exd5 {Recapture with the pawn as usual.} Nxd5 {Greedy! White thinks the f6 knight cannot move because of the pin.} Nxd5 {The pin is fake! Just take the knight.} Bxd8 {White takes your queen...} Bb4+ {...and this check is the point: the only block costs White the queen back.} Qd2 {Forced: nothing else blocks the check.} Bxd2+ {Take the queen with check.} Kxd2 Kxd8 {Count it up: queens traded, and you have won a knight for a pawn. Develop and win the endgame.}"
   },
   {
    "name": "3.Nf3 / Catalan-ish",
    "goal": "Against the Catalan (g3 and Bg2), Black grabs c4 and uses the time White spends recovering it to play ...a6, ...b5 and ...Bb7. Your b7-bishop neutralises White's strong g2-bishop; ...Nbd7 and ...c5 then finish your development.",
    "pgn": "d4 d5 c4 e6 Nf3 Nf6 g3 {The Catalan: White's bishop will press along the long diagonal toward your queenside.} Be7 {Simple development; castle quickly.} Bg2 O-O O-O dxc4 {Take the pawn now; White must spend moves to win it back.} Qc2 {Heading to recapture on c4.} a6 {Prepares ...b5 with tempo on the queen.} Qxc4 b5 {Gain queenside space and kick the queen.} Qc2 Bb7 {The bishop takes the long diagonal and fights White's g2-bishop. Next ...Nbd7 and ...c5 complete your development.}"
   },
   {
    "name": "Elephant Trap declined: 5.e3",
    "goal": "If White avoids the Elephant Trap, simply return to normal QGD development (...Be7, ...O-O). After ...dxc4 and ...c5, White often gets an isolated d-pawn: put a knight on d5 in front of it and trade pieces so the pawn becomes a weakness.",
    "pgn": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 {Setting the Elephant Trap.} e3 {White sensibly avoids grabbing d5.} Be7 {Back to normal development; the trap move order cost you nothing.} Nf3 O-O {Castle: same position as the Orthodox line.} Bd3 {White develops the bishop before Rc1.} dxc4 {The bishop has just moved; now it must move again to recapture, so you gain time.} Bxc4 c5 {The freeing break: challenge d4 while your pieces are ready.} O-O a6 {Prepares ...b5 with tempo against the bishop.} a4 {Stops ...b5.} cxd4 {Release the tension: White is left with an isolated d-pawn.} exd4 Nb6 {Hits the bishop and watches d5, the square in front of the isolated pawn.} Bb3 Bd7 {Next ...Bc6 and ...Nbd5: blockade the isolated pawn. Trade pieces and the d4 pawn becomes a long-term target.}"
   },
   {
    "name": "5.Bf4 system",
    "goal": "Against the modern 5.Bf4, strike with ...c5, develop the bishop actively on c5 and pin with ...Qa5. The central break ...e5, prepared by ...Re8, gains time on the f4-bishop and frees your whole position.",
    "pgn": "d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 {Calm development; Be7 avoids any pin.} Bf4 {The 5.Bf4 system: the bishop sits outside the pawn chain and can't be traded easily.} O-O {Castle first.} e3 c5 {Hit the center now: with the bishop on f4, White's queenside is lightly guarded.} dxc5 Bxc5 {Recapture: the bishop is active on c5 and your king is safe.} Qc2 {Eyes h7 and c5.} Nc6 {Develop and control e5 and d4.} a3 {Prepares b4 to chase your bishop.} Qa5 {Pins the c3 knight and pressures it. White has not castled yet.} Rd1 {Rook to the d-file, eyeing your d5 pawn.} Re8 {Prepare ...e5: the rook backs up the push.} Nd2 {Unpins and prepares Nb3 to hit your queen and bishop.} e5 {The central break with tempo on the f4-bishop. Your c8-bishop is free, your pieces are active: a fully playable, dynamic position.}"
   },
   {
    "name": "Exchange Variation: 5.Bf4",
    "goal": "When White exchanges on d5 and puts the bishop on f4, Black gets the c8-bishop out to f5 at once. If White trades queens with Qb3, recapture toward the center with ...axb6: the open a-file and the b6 pawn controlling c5 give you an easy game.",
    "pgn": "d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 {Recapture with the e-pawn: it frees your c8-bishop.} Bf4 {White prefers f4 to g5.} c6 {Support d5 and give the queen the b6 square.} e3 Bf5 {In this structure the c8-bishop is no longer bad: get it out before ...e6 could block it.} Qb3 {Attacks b7.} Qb6 {Defend b7 and offer a queen trade; an endgame is fine for you.} Qxb6 axb6 {Capture toward the center: your rook gets the open a-file and the b6 pawn controls c5.} Nf3 Nbd7 Be2 Be7 O-O O-O {Comfortable equality. Plan ...Rfc8 or ...b5-b4, and use the a-file to press on a2.}"
   },
   {
    "name": "Orthodox: 7.cxd5 transposition",
    "goal": "If White exchanges on d5 later in the Orthodox, you reach the Exchange-Variation structure. Use the same plan: ...c6, ...Re8, ...Nf8, and meet the minority attack with ...a5 so the a-file opens for your rook when White plays b4.",
    "pgn": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 {Normal Orthodox development.} cxd5 {White fixes the structure now.} exd5 {Recapture with the pawn: the c8-bishop is free.} Bd3 c6 {The Carlsbad structure again: d5 is solid.} Qc2 {Battery against h7.} Re8 {Rook to the e-file, making room for ...Nf8.} O-O Nf8 {Defends h7 and heads for g6.} Rab1 {White prepares b4-b5, the minority attack.} a5 {Make b4 harder: if b4, axb4 opens the a-file for your rook. Next ...Ne4 or ...Ng6 with kingside play.}"
   }
  ]
 },
 {
  "id": "vs-london-black",
  "name": "vs London & Colle (as Black)",
  "side": "b",
  "eco": "D02-D05",
  "category": "d4",
  "level": "Beginner",
  "starter": true,
  "summary": "Against system players: challenge d4 with ...c5, neutralize the Bf4 with ...Bd6, and develop your c8-bishop before ...e6 when you can.",
  "ideas": [
   "...c5 is the most testing reply to the London.",
   "Meet Bf4 with ...Bd6 to trade the strong bishop.",
   "Against the Colle (e3 without Bf4), get the bishop out to f5 first.",
   "If White plays Nf3 before c3, ...Qb6 hits the weak b2 pawn.",
   "After the London bishop is traded, prepare ...e5 to take over the center."
  ],
  "lines": [
   {
    "name": "vs London: ...c5 and ...Bd6",
    "goal": "Against the London, hit d4 with ...c5, develop with ...Nc6, ...e6 and ...Bd6 to offer a trade of White's f4-bishop, then prepare ...e5 to take over the center.",
    "pgn": "d4 d5 Bf4 {The London System: White develops the bishop outside the pawn chain before e3.} Nf6 e3 c5 {Challenge d4 at once: the most testing reply.} c3 {Solid support of d4.} Nc6 {More pressure on d4.} Nd2 e6 {Solid: your center is secure and the f8-bishop can come out.} Ngf3 Bd6 {Offer to trade White's best piece, the f4-bishop.} Bg3 {White avoids the trade.} O-O {Castle first.} Bd3 Qe7 {Prepare ...e5: the queen supports the push and clears d8 for a rook.} Ne5 {White occupies e5 before ...e5 can come.} Nd7 {Challenge the e5 knight: trade it off or push it back, then ...f6 and ...e5 free your game.}"
   },
   {
    "name": "vs London: ...Qb6 idea",
    "goal": "If White plays Nf3 before c3, ...Qb6 hits the weak b2-pawn (the London bishop has left c1). After ...c4 and a slow move like Be2, the pawn really can be taken: ...Qxb2 wins material.",
    "pgn": "d4 d5 Bf4 Nf6 e3 c5 {Strike the center.} Nf3 {Natural, but b2 is now unprotected: the London bishop has left c1 and c3 was not played.} Qb6 {Hits b2, the London's weak spot.} Nc3 {White offers the pawn to develop quickly.} c4 {Gain queenside space and keep the threat on b2 alive. Grabbing right away is risky because of Nb5.} Be2 {Too slow: it does nothing for b2.} Qxb2 {Now take it! There is no Nb5 trick any more, and the queen also eyes c3.} Na4 {White attacks the queen.} Qa3 {A safe square that keeps hitting a2 and c3.} c3 b5 {Kick the knight; your queenside pawns roll forward.} Nc5 Qxc3+ {Another pawn, with check.} Kf1 Qa3 Qc1 Qxc1+ Rxc1 e6 {Two pawns up in a queenless middlegame. Develop with ...Nbd7, ...Bxc5 or ...Bd6 and castle.}"
   },
   {
    "name": "vs Colle/Zukertort: ...Bf5",
    "goal": "Versus the Colle, develop the c8-bishop to f5 before playing ...e6, then trade it for White's dangerous d3-bishop. Without that bishop White's kingside attack loses its bite, and you prepare ...e5 or ...c5 at leisure.",
    "pgn": "d4 d5 Nf3 Nf6 e3 {The Colle/Zukertort setup: White plans Bd3, O-O and a later e4.} Bf5 {Bishop out before ...e6 so it doesn't get locked in.} Bd3 {Offers a bishop trade.} Bxd3 {Take: White's d3-bishop is its best attacking piece.} Qxd3 e6 O-O Bd6 {Natural development; the bishop eyes h2.} b3 {Zukertort: the other bishop goes to b2.} O-O Bb2 Nbd7 c4 c6 {Solid: d5 is secure. Plan ...Qe7 and ...e5 to free your game.}"
   },
   {
    "name": "vs London: 7.Bxd6 trade",
    "goal": "If White lets you trade the f4-bishop, recapture with the queen and play ...e5 at once. Without its best piece the London has little punch, and Black's freed pieces give a comfortable game.",
    "pgn": "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 {Offer the trade.} Bxd6 {White accepts.} Qxd6 {Recapture with the queen: now she supports ...e5.} Bd3 O-O {Castle before opening the center.} O-O e5 {The freeing break: you take over the center.} dxe5 Nxe5 {Recapture with the knight and offer more trades.} Nxe5 Qxe5 {Active queen, open lines for the c8-bishop. The London bishop is gone and Black is very comfortable.}"
   },
   {
    "name": "vs London: 5.Nf3 Qb6",
    "goal": "When White plays c3 but puts the knight on f3, ...Qb6 still pesters b2. If White offers a queen trade with Qb3, kick the queen with ...c4 to gain queenside space, develop the bishop to g4 before ...e6, and later expand with ...b5-b4.",
    "pgn": "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nf3 {The knight goes to f3 instead of d2, so it no longer covers b3 and c4.} Qb6 {Hit b2: White's queen must come to its defence.} Qb3 {Offers a queen trade.} c4 {Kick the queen with tempo and gain queenside space.} Qc2 {The queen stays on the b1-h7 diagonal. Careful: ...Bf5 now would simply hang the bishop to Qxf5.} Bg4 {Develop the bishop outside the pawn chain, pinning the f3 knight.} Nbd2 e6 {Now ...e6 is fine: your bishop is already outside.} Be2 Be7 O-O O-O {You have a space advantage on the queenside. Plan: move the queen (...Qa5 or ...Qc7), then ...b5-b4 to open lines there.}"
   },
   {
    "name": "vs London: 4.Nf3 Qb6 5.Qc1",
    "goal": "If White defends b2 with Qc1, the queen is passive. Develop the c8-bishop outside the pawn chain, finish development and use the c-file with ...Rac8 and ...cxd4 or ...c4.",
    "pgn": "d4 d5 Bf4 Nf6 e3 c5 Nf3 Qb6 {Hit b2.} Qc1 {The calm way to defend b2, but the queen is passive.} Nc6 {Develop and add pressure on d4.} c3 Bf5 {Develop the light bishop before ...e6.} Nbd2 e6 Be2 Be7 O-O O-O {Castle; development is complete.} h3 {Gives the f4-bishop a retreat square on h2.} Rac8 {Rook to the c-file: ...cxd4 or ...c4 will make it useful. Black is comfortable.}"
   },
   {
    "name": "vs Colle: 4.c4",
    "goal": "When the Colle player switches to c4, set up like a Slav with ...e6 and ...c6. Your bishop is already outside, so trade it for White's d3-bishop. If White breaks with e4, trade pieces: the position frees up nicely for Black.",
    "pgn": "d4 d5 Nf3 Nf6 e3 Bf5 {Bishop out first.} c4 {White switches to a Queen's Gambit setup.} e6 Nc3 c6 {Slav-style: d5 is rock solid and your bishop is already active.} Bd3 Bxd3 {Trade off White's attacking bishop.} Qxd3 Nbd7 O-O Bd6 {Develop and prepare to castle.} e4 {White breaks in the center.} dxe4 {Take: this opens lines for your well-placed pieces.} Nxe4 Nxe4 {Trade knights.} Qxe4 O-O {Equal. Next ...Qc7 or ...Nf6 and the ...c5 or ...e5 break to challenge White's d4 pawn.}"
   },
   {
    "name": "vs Jobava London: 2.Nc3",
    "goal": "The Jobava London (Nc3 + Bf4) hopes for quick tricks like Nb5. Cover c7 with ...Na6, then kick the knight with ...c6: White has wasted moves. Trade the f4-bishop with ...Bd6 and free your game with ...c5.",
    "pgn": "d4 d5 Nc3 {The Jobava London: knight to c3 before Bf4.} Nf6 Bf4 e6 {Solid; it opens the way for your f8-bishop.} Nb5 {Threatens Nxc7+, forking king and rook.} Na6 {Simplest: c7 is covered, and ...c6 will soon kick the knight.} e3 Be7 Nf3 O-O {Castle quickly.} Be2 c6 {Kick the knight: it has moved three times and achieved nothing.} Nc3 Nc7 {The a6 knight comes back toward the center.} O-O Bd6 {Offer to trade the strong f4-bishop.} Bxd6 Qxd6 Ne5 c5 {The freeing break. Black is equal: develop with ...b6 and ...Bb7 next.}"
   }
  ]
 },
 {
  "id": "kid",
  "name": "King's Indian Defense",
  "side": "b",
  "eco": "E60-E99",
  "category": "d4",
  "level": "Advanced",
  "summary": "Let White build a big center, then attack it with ...e5 and a kingside pawn storm.",
  "ideas": [
   "Fianchetto on g7.",
   "Strike with ...e5, then ...f5 for the kingside attack.",
   "When White closes the center with d5, race: White attacks on the queenside, you attack the king.",
   "Against a fianchetto setup, play ...Nc6, ...a6, ...Rb8 and ...b5 (the Panno plan).",
   "Your g7-bishop is the soul of the KID: avoid trading it cheaply."
  ],
  "lines": [
   {
    "name": "Classical Mar del Plata",
    "goal": "The Classical/Mar del Plata. Once White closes the center with d5, the game is a race: White pushes c5 on the queenside, you push ...f5-f4 and ...g5-g4 against White's king. Speed matters more than a pawn here.",
    "pgn": "d4 Nf6 {Flexible: control e4 and keep your options open.} c4 g6 {Prepare the fianchetto.} Nc3 Bg7 {The bishop aims down the long diagonal.} e4 {White grabs a big center. Let them: you will attack it.} d6 {Stops e5 and prepares your own ...e5.} Nf3 O-O {King safe before the fight.} Be2 e5 {The key King's Indian strike: fight for the dark squares in the center.} O-O Nc6 {Pressure d4, forcing White to decide.} d5 {White closes the center and gains queenside space.} Ne7 {The knight heads to the kingside. Next ...Nd7 (or ...Ne8) and ...f5: White attacks on the queenside, you attack the king.}"
   },
   {
    "name": "Exchange Variation 7.dxe5",
    "goal": "The Exchange Variation trades queens early. It's a solid endgame, not a dead draw: move the rook to e8, trade off White's d5 knight, and play ...c6 to remove White's central pawn. Your g7-bishop and e5 pawn give you a fine game.",
    "pgn": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 {Your standard strike.} dxe5 {Exchange Variation: White heads for an early endgame.} dxe5 Qxd8 Rxd8 {Recapture with the rook; your king is already castled.} Bg5 {Pins the f6 knight to the d8 rook.} Re8 {Unpin by moving the rook; it also protects e5.} Nd5 {Threatens Nxc7, forking your rooks.} Nxd5 {Remove the strong knight.} cxd5 c6 {Challenge the d5 pawn at once.} Bc4 cxd5 Bxd5 {Recapture; the bishop eyes f7 and b7.} Nd7 {Develop, protect e5 and keep f6 covered. Equal endgame: follow up with ...Nf6 or ...Nb6 and ...Be6.}"
   },
   {
    "name": "Petrosian 7.d5",
    "goal": "When White closes the center early with 7.d5 and pins with Bg5, stop White's queenside play with ...a5, route a knight to c5, then unpin with ...Qe8 and ...Nh7 so you can play the thematic ...f5.",
    "pgn": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 d5 {Petrosian: White closes the center immediately.} a5 {Slow White's queenside play: b4 now needs preparation, and c5 becomes a safe home for your knight.} Bg5 {Pins the f6 knight, trying to stop ...f5.} h6 {Ask the bishop.} Bh4 Na6 {Heading for c5, the ideal square, supported by the a5 pawn.} Nd2 {Covers c4 and e4.} Qe8 {Unpin: the queen leaves the d8-h4 diagonal and will support ...f5.} O-O Nh7 {The knight steps out of the pin and clears the f-pawn. Plan ...f5, and ...Bf6 or ...h5 to deal with the h4-bishop.}"
   },
   {
    "name": "Gligoric 7.Be3",
    "goal": "Against 7.Be3, jump at the bishop with ...Ng4. After Bg5 f6 Bh4, gain space with ...g5 and reroute the knight via h6 to f7, then prepare ...f5 for kingside play.",
    "pgn": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 Be3 {Gligoric System: White keeps the tension in the center.} Ng4 {Hit the e3-bishop, which is an important defender.} Bg5 {Avoids the trade and attacks your queen.} f6 {Block the attack on the queen.} Bh4 g5 {Kick the bishop again and gain kingside space.} Bg3 Nh6 {The g4 knight reroutes toward f7, where it defends and supports ...f5. Kingside play is coming.}"
   },
   {
    "name": "Samisch 5.f3",
    "goal": "In the Samisch, White supports e4 with f3 and often castles queenside to storm your king. Hit back in the center with ...e5, prepare ...b5 with ...c6, ...Nbd7 and ...a6, and attack where White's king lives.",
    "pgn": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 {The Samisch: f3 supports e4 and prepares Be3, Qd2 and a kingside pawn storm.} O-O Be3 e5 {Strike the center the King's Indian way.} Nge2 c6 {Prepares ...b5 and keeps ...cxd5 ready if White closes the center.} Qd2 Nbd7 O-O-O {Opposite-side castling: a race of attacks.} a6 {Prepare ...b5.} Kb1 b5 {Your attack is where White's king lives: open lines with ...b4 or ...bxc4.}"
   },
   {
    "name": "Four Pawns Attack 5.f4",
    "goal": "The Four Pawns Attack builds a huge center that can become a target. Hit it from the side with ...c5, open the e-file with ...e6 and ...exd5, then trade White's f3 knight (the guardian of e5) and put a rook on e8.",
    "pgn": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 {Four Pawns Attack: a huge center, but White is behind in development.} O-O {Castle first, then attack the center.} Nf3 c5 {Hit the big center from the side.} d5 e6 {Open lines while White's king is still in the center.} Be2 exd5 cxd5 Bg4 {Pin, and plan to trade the f3 knight that supports the e5 push.} O-O Nbd7 {Develop and control e5.} h3 Bxf3 Bxf3 Re8 {Rook on the open e-file pressing e4. White's center is now a target; plan ...c4, ...Qa5 or ...b5.}"
   },
   {
    "name": "Fianchetto 3.Nf3 and 4.g3",
    "goal": "Against the quiet Fianchetto Variation, use the Panno plan: ...Nc6, ...a6, ...Rb8 and ...b5. If White closes with d5, the knight goes to a5 to pressure c4, and ...c5 and ...b5 open the b-file for your rook.",
    "pgn": "d4 Nf6 c4 g6 Nf3 Bg7 g3 {Fianchetto: White plays quietly, aiming the bishop at your queenside.} O-O Bg2 d6 O-O Nc6 {The Panno setup: ...a6 and ...Rb8 next, then ...b5.} Nc3 a6 {Prepares ...b5.} d5 {Kicks the knight.} Na5 {From a5 the knight pressures c4.} Nd2 {Protects c4.} c5 {Keep the knight safe and claim space.} Qc2 Rb8 {Rook behind the b-pawn.} b3 b5 {Open the b-file for your rook: active queenside counterplay.}"
   },
   {
    "name": "vs London setup",
    "goal": "Against a London setup with Bf4, don't just play automatic moves: ...c5 and ...Qb6 hit b2. If White offers a queen trade with Qb3, gain time with ...Be6 and recapture toward the center with ...axb6 for an open a-file.",
    "pgn": "d4 Nf6 Nf3 g6 Bf4 {A London setup against your King's Indian.} Bg7 e3 O-O Be2 d6 h3 {Gives the bishop a retreat square on h2.} c5 {Hit d4, the London's backbone.} c3 Qb6 {Pressure b2: the London bishop no longer guards it.} Qb3 {Offers a queen trade.} Be6 {Develop with tempo on White's queen.} Qxb6 axb6 {Capture toward the center: the a-file opens for your rook.} Nbd2 Nc6 {Comfortable equality. Plan ...Nd5 or ...Nh5 to trade the f4-bishop, and pressure on the a-file.}"
   }
  ]
 },
 {
  "id": "nimzo",
  "name": "Nimzo-Indian Defense",
  "side": "b",
  "eco": "E20-E59",
  "category": "d4",
  "level": "Intermediate",
  "summary": "...Bb4 pins the c3 knight to control e4. Flexible and highly respected.",
  "ideas": [
   "Control e4 with pieces.",
   "Trade on c3 to give White doubled pawns when useful.",
   "After ...Bxc3, play on the light squares: ...b6, ...Bb7/...Ba6 and ...Ne4.",
   "Doubled c-pawns are a long-term target: hit c4 with ...Ba6, ...Na5 and ...Rc8.",
   "If White avoids the pin with 3.Nf3, give the check anyway with ...Bb4+ (Bogo-Indian)."
  ],
  "lines": [
   {
    "name": "Rubinstein 4.e3",
    "goal": "The Rubinstein main line. Black develops fast, castles, and strikes with ...d5 and ...c5. If White plays a3, take on c3 so White's queenside pawns are weakened.",
    "pgn": "d4 Nf6 c4 e6 Nc3 Bb4 {The Nimzo-Indian: pin the knight so it can't support e4.} e3 {Rubinstein: quiet, solid development.} O-O {Castle first and keep options open.} Bd3 d5 {Claim the center; e4 is now hard for White to achieve.} Nf3 c5 {Hit d4: the standard double strike with ...d5 and ...c5.} O-O Nc6 {More pressure on d4. Next comes ...dxc4 and ...Bxc3 when White plays a3.}"
   },
   {
    "name": "Classical 4.Qc2",
    "goal": "Against 4.Qc2 Black castles, takes on c3 when White plays a3, and fights for the light squares (especially e4) with ...b6 and ...Bb7. White has the two bishops; Black has quick development and control of e4.",
    "pgn": "d4 Nf6 c4 e6 Nc3 Bb4 Qc2 {Classical: White wants to recapture on c3 with the queen and avoid doubled pawns.} O-O {Castle first.} a3 {Forces the question.} Bxc3+ {Give up the bishop pair: this is the point of the Nimzo.} Qxc3 b6 {Prepare ...Bb7 to fight for e4.} Bg5 {Pins the f6 knight.} Bb7 {Control of e4. Next ...d6, ...Nbd7 and ...h6, or ...Ne4 hitting the queen.}"
   },
   {
    "name": "Rubinstein main line: 8.a3",
    "goal": "When White plays a3 in the Rubinstein, take on c3 and then on c4 so White's bishop loses time. ...Qc7 prepares the central break ...e5. Black has easy development and White's c-pawn is a lasting weakness.",
    "pgn": "d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Nf3 d5 Bd3 c5 O-O Nc6 {The main position of the Rubinstein.} a3 {White asks the bishop to decide.} Bxc3 {Take: White's pawn structure is damaged.} bxc3 dxc4 {Now the d3-bishop must spend a move recapturing.} Bxc4 Qc7 {Prepares ...e5, hitting the center.} Bd3 e5 {The central break: open the game for your pieces.} Qc2 Re8 {The rook supports e5. Balanced: White has the bishops, you target the weak c-pawn and the light squares.}"
   },
   {
    "name": "Samisch 4.a3",
    "goal": "In the Samisch White gets the bishop pair at once, but doubled c-pawns. Fix them with ...c5, attack c4 with ...b6 and ...Ba6, and when White pushes e4, use Capablanca's ...Ne8 and ...f5 to stop the kingside attack.",
    "pgn": "d4 Nf6 c4 e6 Nc3 Bb4 a3 {Samisch: White asks for the bishop immediately.} Bxc3+ {Take: doubled pawns for White.} bxc3 c5 {Fix the c4 pawn as a target and pressure d4.} e3 Nc6 {Develop and add pressure on d4.} Bd3 O-O Ne2 b6 {Prepares ...Ba6 against c4.} e4 {White wants e5 and a kingside attack.} Ne8 {Capablanca's idea: avoid the Bg5 pin and prepare ...f5 to stop White's pawns.} O-O Ba6 {Attack c4: the doubled pawn is your long-term target.} f4 f5 {Stop f5 cold. Plan ...Na5 and ...Rc8 to win the c4 pawn.}"
   },
   {
    "name": "Classical 4.Qc2: 7.Nf3",
    "goal": "With the light squares under control after ...b6 and ...Bb7, plant a knight on e4 and support it with ...f5. This gives Black a firm grip on the center and chances for a kingside attack with ...Rf6 or ...Qe8-h5.",
    "pgn": "d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6 {Prepare ...Bb7.} Nf3 Bb7 {Control e4.} e3 d6 {Keep e5 under control and open d7 for the knight.} Be2 Nbd7 O-O Ne4 {The knight lands on e4, the square you've fought for, and hits the queen.} Qc2 f5 {Support the knight. Plan ...Rf6 or ...Qe8-h5 for kingside play.}"
   },
   {
    "name": "Leningrad 4.Bg5",
    "goal": "In the Leningrad White pins with Bg5. Ask the bishop with ...h6, hit d4 with ...c5, double White's pawns with ...Bxc3+, then close the center with ...d6 and ...e5. Keep the position closed: White's doubled c-pawns are a long-term weakness.",
    "pgn": "d4 Nf6 c4 e6 Nc3 Bb4 Bg5 {Leningrad: White pins the f6 knight.} h6 {Ask the bishop.} Bh4 c5 {Hit d4.} d5 {White gains space.} d6 {Hold e5 and prepare ...e5.} e3 Bxc3+ {Double White's pawns.} bxc3 e5 {Close the center on dark squares.} Bd3 Nbd7 {Develop; the knight can go to f8-g6 later.} Ne2 Qe7 {Plan ...Nf8-g6 or ...g5 to break the pin. Keep the position closed and aim at White's weak c-pawns.}"
   },
   {
    "name": "Bogo-Indian vs 3.Nf3: 4.Bd2",
    "goal": "When White avoids the Nimzo with 3.Nf3, give the check anyway with ...Bb4+ (the Bogo-Indian). Against 4.Bd2 the simplest is to trade bishops, then build a solid ...d5, ...c6 center and complete development.",
    "pgn": "d4 Nf6 c4 e6 Nf3 {White avoids the Nimzo pin.} Bb4+ {The Bogo-Indian: give the check anyway.} Bd2 Bxd2+ {Simplest: trade bishops.} Qxd2 O-O {Castle.} Nc3 d5 {Classical center.} e3 Nbd7 cxd5 exd5 {Recapture with the pawn: your c8-bishop is free.} Bd3 c6 {Solid structure.} O-O Re8 {Rook to the e-file. Next ...Nf8 and ...Bg4 or ...Ne4. Equal and comfortable.}"
   },
   {
    "name": "Bogo-Indian vs 3.Nf3: 4.Nbd2",
    "goal": "Against 4.Nbd2 retreat the bishop to e7 once White plays a3: the d2 knight blocks White's dark-squared bishop. After e4-e5 you get a French-style structure; attack the base of White's chain with ...c5 and ...Nc6.",
    "pgn": "d4 Nf6 c4 e6 Nf3 Bb4+ Nbd2 {Avoids doubled pawns, but the knight blocks the c1-bishop.} O-O a3 {Asks the bishop.} Be7 {Retreat: the Nd2 is awkward, so you have nothing to gain by trading.} e4 d5 {Hit e4 at once.} e5 Nfd7 {A French-style structure.} Bd3 c5 {Attack the base of White's pawn chain: d4.} O-O Nc6 {More pressure on d4. Your Be7 guards g5, which takes most of the sting out of a Bxh7+ sacrifice.} Re1 cxd4 {Open the c-file and win the d4 square for your pieces. Next ...Qb6 and ...f6 to challenge e5.}"
   }
  ]
 },
 {
  "id": "slav",
  "name": "Slav Defense",
  "side": "b",
  "eco": "D10-D19",
  "category": "d4",
  "level": "Intermediate",
  "summary": "...c6 supports d5 while keeping the c8-bishop free to develop to f5 or g4.",
  "ideas": [
   "The c8-bishop is never locked in.",
   "After ...dxc4, hold the pawn only when safe.",
   "Develop the bishop to f5 BEFORE playing ...e6.",
   "If White chases the bishop with Nh4, retreat to g6: hxg6 opens the h-file for your rook.",
   "In the Exchange Slav, copy development but watch Qb3 hitting b7."
  ],
  "lines": [
   {
    "name": "Main line 4...dxc4",
    "goal": "The main line Slav. Take c4 when White can't regain it easily, develop the bishop to f5 before ...e6, then pin with ...Bb4 to slow e4. Plan ...O-O, ...Qe7 and the ...e5 or ...c5 break.",
    "pgn": "d4 d5 c4 c6 {The Slav: support d5 with a pawn and keep the c8-bishop free (no ...e6 yet).} Nf3 Nf6 Nc3 dxc4 {Now the pawn grab is good: White must spend time winning it back, and you get ...Bf5 in.} a4 {Stops ...b5, which would hold the pawn.} Bf5 {The Slav bishop comes out before ...e6.} e3 e6 {Now ...e6 is fine: the bishop is already outside.} Bxc4 Bb4 {Pin the knight to slow down e4.} O-O Nbd7 {Solid. Plan ...O-O, ...Qe7 and ...e5 or ...c5. If White pushes e4, your bishop drops back to g6.}"
   },
   {
    "name": "5.e3 b5",
    "goal": "If White plays 5.e3 instead of 5.a4, ...b5 holds the pawn for a while and forces the c3 knight away to a2, where it is offside. White regains the pawn, but Black has comfortable queenside play.",
    "pgn": "d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e3 {White defends c4 with the bishop later, but blocks his own c1-bishop.} b5 {Without a4, you can support the extra pawn.} a4 {Attacks the b5 pawn.} b4 {Kick the knight away.} Na2 {The knight is offside on a2.} e6 {Open the way for your f8-bishop.} Bxc4 {White wins back the pawn.} Be7 {The bishop also guards b4.} O-O O-O Qe2 a5 {Hold b4 firmly. Plan ...Bb7, ...Nbd7 and ...c5: White's a2 knight is still out of play.}"
   },
   {
    "name": "Exchange Slav 3.cxd5",
    "goal": "The Exchange Slav is symmetrical. Copy development sensibly: ...Nc6, ...Bf5, ...e6, ...Be7 and castle. The first side to use the open c-file gets the edge, so don't be passive.",
    "pgn": "d4 d5 c4 c6 cxd5 {The Exchange Slav: White makes the position symmetrical.} cxd5 {Recapture: open c-file for both sides.} Nc3 Nf6 Bf4 Nc6 {Develop and fight for e5 and d4.} e3 Bf5 {Your bishop is out before ...e6 blocks it.} Nf3 e6 Bb5 {Pins the c6 knight.} Nd7 {Stops Ne5 and keeps the knight ready for b6.} O-O Be7 Rc1 O-O {Equal. Plan ...Rc8, ...a6 and ...Nb6 or ...Qb6. Fight for the c-file.}"
   },
   {
    "name": "Slow Slav 4.e3: 6.Bd3",
    "goal": "Against the quiet 4.e3, get the bishop to f5 before ...e6, trade it for White's d3-bishop, and meet the e4 break by trading pieces. The position frees up and Black is fully equal.",
    "pgn": "d4 d5 c4 c6 Nf3 Nf6 e3 {Solid: White defends c4 but blocks his own c1-bishop.} Bf5 {The point of the Slav: bishop out before ...e6.} Nc3 e6 Bd3 {Offers a bishop trade.} Bxd3 {Take: it removes White's best attacking piece.} Qxd3 Nbd7 O-O Bd6 {Develop and prepare to castle.} e4 {White breaks in the center.} dxe4 Nxe4 Nxe4 Qxe4 O-O {Equal. Next ...Qc7 or ...Nf6 and the ...c5 or ...e5 break.}"
   },
   {
    "name": "Slow Slav 4.e3: 6.Nh4",
    "goal": "If White chases the Slav bishop with Nh4, retreat to g6. After Nxg6 hxg6 White has the bishop pair, but you get a strong pawn structure and the open h-file. Develop calmly and castle short; the g6 pawn shields your king.",
    "pgn": "d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 e6 Nh4 {Chases the bishop to win the bishop pair.} Bg6 {Keep the bishop.} Nxg6 hxg6 {Capture toward the center: your rook gets the open h-file.} Bd3 Nbd7 {Solid; protect your center and prepare ...Bd6.} O-O Bd6 {Aim at h2 along with the h-file rook.} h3 {Stops ...Bxh2+ ideas.} O-O {Solid and equal. Plan ...Qe7 and ...dxc4 with ...e5, or ...Re8 and ...e5.}"
   },
   {
    "name": "Main line: 6.Nh4",
    "goal": "In the main line, if White plays Nh4 to hunt your bishop, you can allow Nxf5 exf5. The doubled f-pawns control e4, your pieces develop fast, and you castle with a solid, active position.",
    "pgn": "d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Nh4 {White hunts the f5-bishop.} e6 {Develop; if Nxf5, you recapture with the e-pawn.} Nxf5 exf5 {Doubled pawns, but your f5 pawn controls e4 and the e-file opens.} e3 Bd6 {Active bishop.} Bxc4 O-O {Castle.} O-O Nbd7 {Plan ...Nb6, ...Re8 and ...Qe7. Black's pieces are active and e4 is firmly controlled.}"
   }
  ]
 },
 {
  "id": "vs-flank-black",
  "name": "vs English & Réti (as Black)",
  "side": "b",
  "eco": "A04-A29",
  "category": "flank",
  "level": "Beginner",
  "starter": true,
  "summary": "Simple, classical replies to 1.c4 and 1.Nf3: occupy the center and develop.",
  "ideas": [
   "Against 1.c4, 1...e5 gives a reversed Sicilian.",
   "Against 1.Nf3, 1...d5 and a solid ...c6/...Bg4 setup.",
   "In the reversed Dragon, support e5 with ...f6 and meet b4 with ...a5.",
   "A knight on d4 is a monster: White can only challenge it with e3 or a trade."
  ],
  "lines": [
   {
    "name": "1.c4 e5",
    "goal": "Against the English with g3, play the 'reversed Dragon': ...e5, ...Nc6, ...d5 and ...Nb6. Your strong center gives a comfortable game; later support e5 with ...f6 or ...Be6 and stop b4 with ...a5.",
    "pgn": "c4 {The English Opening.} e5 {Take the center: you are playing a Sicilian with colours reversed.} Nc3 Nf6 Nf3 Nc6 {Four Knights: develop and defend e5.} g3 d5 {Claim the center while White is busy with the fianchetto.} cxd5 Nxd5 Bg2 Nb6 {Retreat before Nxd5; from b6 the knight watches c4 and d5.} O-O Be7 d3 O-O {Solid. Plan ...Be6, ...f6 to support e5, and ...a5 against b4.}"
   },
   {
    "name": "1.Nf3 d5",
    "goal": "Against the Réti/King's Indian Attack, build a classical center with ...d5, ...c6, ...Bg4 and ...e5. Your pawns blunt the g2-bishop; meet White's e4 break calmly.",
    "pgn": "Nf3 {The Réti: flexible.} d5 {Occupy the center.} g3 Nf6 Bg2 c6 {Blunt the g2-bishop's long diagonal.} O-O Bg4 {Develop the bishop outside the pawn chain before ...e6.} d3 Nbd7 Nbd2 {White prepares e4.} e5 {Take the center: you have the classical d5-e5 duo. If White plays e4, keep calm and develop with ...Bd6/...Bc5 and ...O-O.}"
   },
   {
    "name": "1.c4 e5: 8.a3 and b4",
    "goal": "When White expands with a3 and b4, support e5 with ...Be6 and ...f6, stop the b-pawn with ...a5, and when it reaches b5, jump into d4 with the knight. The d4 outpost gives Black a great game.",
    "pgn": "c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O Be7 a3 {White prepares b4, the typical English expansion.} O-O b4 Be6 {Develop and protect the c4 square.} Rb1 f6 {Support e5 so your knights can move freely.} d3 a5 {Question the b4 pawn before it advances.} b5 Nd4 {The d4 outpost: a strong central knight that only e3 can challenge.}"
   },
   {
    "name": "1.c4 e5: 4.e3",
    "goal": "Against 4.e3 (preparing d4), pin with ...Bb4 and trade on c3 when White plays Qc2. Protect e5 with ...Qe7 and ...d6, stop b4 with ...a5, and later aim for ...e4 to gain space.",
    "pgn": "c4 e5 Nc3 Nf6 Nf3 Nc6 e3 {Quiet: prepares d4.} Bb4 {Pin the knight; it can't support d5 or e4.} Qc2 {Avoids doubled pawns.} Bxc3 {Trade to stop d5 tricks and gain time.} Qxc3 Qe7 {Protect e5, which is attacked by the f3 knight and the queen.} a3 a5 {Stop b4.} b3 d6 {Solid: e5 is secure.} Bb2 O-O Be2 Re8 {Both sides are developed. Plan ...e4 to kick the f3 knight and gain space.}"
   },
   {
    "name": "1.c4 e5: 4.d4",
    "goal": "When White opens with 4.d4, take, pin with ...Bb4 and double White's pawns. Then hunt with the knights: ...Ne5-g6 hits the h4-bishop, ...Ne4 hits c3 and g3. White ends up with weak pawns everywhere.",
    "pgn": "c4 e5 Nc3 Nf6 Nf3 Nc6 d4 {White opens the center.} exd4 Nxd4 Bb4 {Pin, and get ready to double White's pawns.} Bg5 h6 {Ask the bishop.} Bh4 Bxc3+ {Double the c-pawns.} bxc3 Ne5 {Eyes the weak c4 pawn and heads to g6.} e3 Ng6 {Hit the h4-bishop.} Bg3 Ne4 {Attack c3 and the g3-bishop at once.} Qc2 Nxg3 hxg3 d6 {Solid. White has weak pawns on c3, c4 and doubled g-pawns. Castle and develop with ...Re8.}"
   },
   {
    "name": "Réti Gambit 2.c4",
    "goal": "When White plays c4 against your d5, support the pawn Slav-style with ...c6, develop the bishop to f5 before ...e6, and build a solid center. After cxd5 cxd5 the position is symmetrical: develop and fight for the c-file.",
    "pgn": "Nf3 d5 c4 {Réti Gambit: White attacks d5 from the side.} c6 {Slav-style: hold d5 with a pawn.} g3 Nf6 Bg2 Bf5 {Bishop out before ...e6.} O-O e6 cxd5 cxd5 {Recapture with the pawn: keep your center.} Nc3 Nc6 {Develop and control d4 and e5.} d3 Be7 {Calm development.} Bf4 O-O Rc1 Rc8 {Rook to the open c-file. Equal; plan ...Nd7 and ...a6.}"
   },
   {
    "name": "King's Indian Attack: 4.d3",
    "goal": "Against the King's Indian Attack, use the same setup: ...d5, ...c6, ...Bg4, ...Nbd7. When White plays e4, take and build a classical e5 center. Develop the bishop to c5 and castle: equal and comfortable.",
    "pgn": "Nf3 d5 g3 Nf6 Bg2 c6 d3 {The King's Indian Attack setup: White prepares e4.} Bg4 {Develop the bishop outside the pawn chain.} Nbd2 Nbd7 {Support e5.} e4 {White's planned break.} dxe4 {Release the tension.} dxe4 e5 {Claim your share of the center.} h3 Bh5 {Keep the pin.} O-O Bc5 {Active bishop eyeing f2.} Qe1 O-O {Both sides are developed. Plan ...Re8, ...a5 and ...Qc7. Equal.}"
   }
  ]
 }
];
