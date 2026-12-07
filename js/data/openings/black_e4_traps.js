export default [
 {
  "id": "caro-kann",
  "name": "Caro-Kann Defense",
  "side": "b",
  "eco": "B10-B19",
  "category": "e4",
  "level": "Beginner",
  "summary": "1...c6 then ...d5: rock-solid, with a good light-squared bishop (it comes out to f5 before ...e6).",
  "ideas": [
   "...c6 supports ...d5.",
   "Develop the c8-bishop BEFORE ...e6.",
   "In the Advance, hit the center with ...c5.",
   "In isolated-pawn (Panov) positions, blockade d5 with a knight and trade pieces: the lone d-pawn gets weaker in the endgame.",
   "Against quiet setups (2.Nc3/3.Nf3 or 2.d3) a quick ...Bg4 or ...e5 gives you an easy game."
  ],
  "lines": [
   {
    "name": "Classical 4...Bf5",
    "goal": "You give up the center pawn for a moment to develop the light-squared bishop actively. White chases it with h4-h5, you keep it safe on h7, trade it on d3, and end up with a very solid position with no weaknesses. Later you break with ...c5.",
    "pgn": "e4 c6 {Prepares ...d5 so you can recapture on d5 with a pawn and keep a solid center.} d4 d5 {Challenges e4 at once: this is the whole point of ...c6.} Nc3 {Defends e4.} dxe4 {Release the tension to free your pieces; White's knight will recapture.} Nxe4 Bf5 {Develop the bishop actively. This is why you play the Caro-Kann and not the French.} Ng3 {Hits the bishop and gains time.} Bg6 {Keep the bishop on the b1-h7 diagonal.} h4 {White threatens h5 to chase or even trap your bishop.} h6 {Gives the bishop the h7 retreat square, so h5 never traps it.} Nf3 Nd7 {Covers e5 so a white knight cannot jump there, and prepares ...Ngf6.} h5 Bh7 {The bishop is safe here and still eyes White's position.} Bd3 {White offers a trade to remove your active bishop.} Bxd3 {Trade: you have no reason to retreat, and White's bishop was aiming at your king.} Qxd3 e6 {Now ...e6 is fine: your bishop already left the pawn chain.} Bd2 Ngf6 {Natural development that also watches e4.} O-O-O Be7 {Get ready to castle. Plan: ...Qc7, castle, then break with ...c5. Solid position with no weaknesses.}"
   },
   {
    "name": "Advance Variation",
    "goal": "White grabs space with e5. You develop the bishop to f5 first, then play ...e6 and strike at the base of the pawn chain with ...c5. Your pieces aim at d4, while White tries to use the extra space on the kingside.",
    "pgn": "e4 c6 {Prepares ...d5.} d4 d5 {Challenge e4.} e5 {Advance: White grabs space and locks the center.} Bf5 {Bishop out BEFORE ...e6 shuts it in.} Nf3 e6 {Now open the f8-bishop and support d5.} Be2 c5 {Attack the base of White's pawn chain (d4), just like in the French.} Be3 {Defends d4 once more.} Nd7 {Develops without blocking the c-pawn; the knight can go to b6 later and helps control e5.} O-O Ne7 {Heading for c6 to hit d4 again. Plan: ...Nc6, ...cxd4 and pile up on d4; keep your king safe from Nh4 ideas.}"
   },
   {
    "name": "Exchange Variation",
    "goal": "A quiet symmetrical structure (Carlsbad). You develop actively with ...Nc6 and ...Bg4/...Bf5, defend b7 simply, and later use the queenside minority attack ...b5-b4 to create a weakness on c3.",
    "pgn": "e4 c6 d4 d5 exd5 {The Exchange: quiet, symmetrical pawns.} cxd5 {Recapture with the pawn to keep a pawn in the center.} Bd3 Nc6 {Develop and hit d4.} c3 {Solid support for d4.} Nf6 {Develop and protect d5 and the kingside.} Bf4 Bg4 {Active bishop outside the pawn chain, hitting White's queen.} Qb3 {Attacks b7.} Qd7 {Simple defense of b7.} Nd2 e6 {Now open the f8-bishop. Plan: ...Bd6 to trade White's good bishop, castle, then the minority attack ...b5-b4.}"
   },
   {
    "name": "Advance 4.Bd3 (bishop trade)",
    "goal": "White trades off your good bishop. That is no problem: you get a French-type structure without the bad light-squared bishop and play ...c5, ...Nc6, ...Qb6 and ...Ne7-f5, piling up on d4.",
    "pgn": "e4 c6 d4 d5 e5 Bf5 {Bishop out before ...e6.} Bd3 {White offers a bishop trade.} Bxd3 {Take: avoiding the trade costs time.} Qxd3 e6 {French structure, but your problem bishop is already traded.} Nf3 c5 {Hit d4, the base of the chain.} O-O Nc6 {Second attacker on d4.} c3 Qb6 {Third attacker on d4, and pressure on b2.} Nbd2 cxd4 {Open the c-file before White can keep the chain with dxc5 tricks.} cxd4 Nge7 {The knight heads for f5, now free since your bishop is gone.} Nb3 Nf5 {Fourth attacker on d4. Plan: ...Be7, ...O-O and ...Rc8; White is tied to defending d4.}"
   },
   {
    "name": "Advance: Short System 6.O-O",
    "goal": "The modern Advance with Nf3, Be2 and quick castling. You hit d4 with ...c5 and ...Nc6, open the c-file and reroute your g8-knight via e7-c8 to b6 (f5 is taken by your bishop). Your pieces get the c-file and c4 square.",
    "pgn": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 {Open the bishop and support d5.} Be2 c5 {Strike at d4.} O-O {White just castles.} Nc6 {Develop and add pressure on d4.} c3 cxd4 {Open the c-file for your rook.} cxd4 Nge7 {The knight cannot use f5 (your bishop is there), so it goes on a longer trip.} Nc3 Nc8 {A standard maneuver: the knight heads for b6 to control c4 and d5.} Be3 Nb6 {The knight eyes c4.} Rc1 Be7 {Calm development.} a3 O-O {Solid. Plan: ...Rc8, ...Nc4 and pressure on the c-file. White's kingside play is slow.}"
   },
   {
    "name": "Panov Attack (2...cxd5 3.c4)",
    "goal": "White plays c4 for open, active piece play and ends up with an isolated d-pawn (IQP). You blockade d5 with a knight, develop calmly, and aim to trade pieces: in the endgame the isolated pawn is a weakness.",
    "pgn": "e4 c6 d4 d5 exd5 cxd5 {Pawn recapture.} c4 {Panov Attack: White wants open lines and fast development.} Nf6 {Develop and protect d5.} Nc3 e6 {Solid: supports d5 and opens your bishop.} Nf3 Be7 {Get ready to castle.} cxd5 Nxd5 {Recapture with the knight: d5 is the perfect blockade square in front of White's isolated d-pawn.} Bd3 Nc6 {Hit d4.} O-O O-O Re1 Bf6 {More pressure on d4. Plan: trade pieces, keep a knight on d5, and target the isolated pawn later.}"
   },
   {
    "name": "Two Knights (2.Nc3 3.Nf3)",
    "goal": "White avoids theory with two knights. You pin with ...Bg4, give up the bishop for the knight, and build a solid c6-d5-e6 triangle. Your dark-squared bishop becomes the good bishop; later you free yourself with ...e5 or ...Qb6.",
    "pgn": "e4 c6 Nc3 d5 Nf3 {Two Knights: White keeps options and avoids main lines.} Bg4 {Pin the knight; you are happy to trade it.} h3 Bxf3 {Trade before White gains time with g4.} Qxf3 e6 {Build a solid pawn triangle; your dark-squared bishop is now your good bishop.} d3 Nd7 {Flexible: the knight can support ...e5 or ...Ngf6.} Be2 Ngf6 O-O Bd6 {Active square for the bishop; it also stops White's queen from going to g3.} Bf4 Bxf4 {Trade the dark-squared bishops.} Qxf4 O-O {Equal position. Plan: ...Qb6 or ...e5 to free your game; you have no weaknesses.}"
   },
   {
    "name": "vs King's Indian Attack (2.d3)",
    "goal": "White plays slowly with d3, Nd2 and g3. You take the whole center with ...d5 and ...e5, develop naturally, and grab queenside space with ...a5. White's position is solid but passive.",
    "pgn": "e4 c6 d3 {King's Indian Attack setup: slow but solid.} d5 Nd2 e5 {White is passive, so take the center with both pawns.} Ngf3 Bd6 {Defends e5 and develops.} g3 Nf6 Bg2 O-O O-O Re8 {Supports e5 and prepares for any opening of the e-file.} Re1 Nbd7 {Second defender of e5.} c3 a5 {Grab queenside space. Plan: ...a4, ...Qc7, ...Nc5; your big center gives you the easier game.}"
   }
  ]
 },
 {
  "id": "french",
  "name": "French Defense",
  "side": "b",
  "eco": "C00-C19",
  "category": "e4",
  "level": "Intermediate",
  "summary": "1...e6 and 2...d5: a counter-punching defense. Black attacks White's pawn chain with ...c5 and ...f6.",
  "ideas": [
   "Attack the base of the chain (d4) with ...c5.",
   "...Qb6 and ...Nc6 pile up on d4.",
   "The second break is ...f6, hitting the head of the chain (e5).",
   "Your light-squared bishop is the problem piece: trade it or activate it via d7-b5 or ...b6/...Ba6."
  ],
  "lines": [
   {
    "name": "Advance Variation",
    "goal": "White grabs space with e5 and supports d4 with c3. You attack d4 with ...c5, ...Nc6 and ...Qb6. If White plays a3 and wants b4, you can close the queenside with ...c4 and use the b3 hole for your knight.",
    "pgn": "e4 e6 {Prepares ...d5 with pawn support.} d4 d5 {Challenge e4.} e5 {Advance: White grabs space.} c5 {Hit d4 immediately: always attack the base of the chain.} c3 {Supports d4 with a pawn.} Nc6 {Second attacker on d4.} Nf3 Qb6 {Triple attack on d4 and pressure on b2.} a3 {Prepares b4 to grab queenside space.} c4 {Close the queenside: if b4 now, ...cxb3 en passant leaves White with weaknesses.} Nbd2 Na5 {Aiming at b3: White cannot easily play b3 any more. Plan: ...Bd7, ...Ne7-c6 and a long, solid game.}"
   },
   {
    "name": "Exchange Variation",
    "goal": "Symmetrical pawns and an open e-file. Your light-squared bishop is free now. Develop mirror-style, pin with ...Bg4, and fight for the e-file with your rooks.",
    "pgn": "e4 e6 d4 d5 exd5 {Exchange: symmetrical and quiet.} exd5 {Recapture: your c8-bishop is now free!} Nf3 Nf6 Bd3 Bd6 {Mirror development.} O-O O-O Bg5 Bg4 {Pin the knight in return.} Nbd2 Nbd7 {Equal. Plan: ...c6, ...Qc7, ...Rfe8 and fight for the open e-file.}"
   },
   {
    "name": "Classical: Steinitz 4.e5 5.f4",
    "goal": "Against 3.Nc3 you play 3...Nf6 (Classical). After 4.e5 Nfd7 5.f4 White has a big center; you attack it with ...c5 and ...Nc6, then hit the d4 knight with ...Bc5. With kings on opposite sides, it's a race: your attack is ...a6-b5-b4.",
    "pgn": "e4 e6 d4 d5 Nc3 {Defends e4.} Nf6 {Classical: counter-attack e4.} e5 {Kick the knight.} Nfd7 {Retreat; now prepare ...c5.} f4 {Steinitz: supports e5 strongly.} c5 {Attack the base of the chain.} Nf3 Nc6 {More pressure on d4.} Be3 cxd4 {Open the c-file.} Nxd4 Bc5 {Attack the d4 knight, which is overloaded.} Qd2 O-O O-O-O a6 {Opposite-side castling: race with ...b5, ...b4 and ...Qa5 against White's king.}"
   },
   {
    "name": "Classical: 4.Bg5",
    "goal": "White pins your f6-knight. You calmly break the pin with ...Be7, trade the dark-squared bishops, castle and strike at d4 with ...c5. After White castles long, attack on the queenside with ...a6 and ...b5.",
    "pgn": "e4 e6 d4 d5 Nc3 Nf6 Bg5 {Pins the knight against your queen.} Be7 {Break the pin calmly.} e5 Nfd7 {The knight steps back and gets ready for ...c5.} Bxe7 Qxe7 {Recapture with the queen; the dark-squared bishops are traded, which is good for you.} f4 O-O {King to safety first.} Nf3 c5 {The standard break against d4.} dxc5 Nc6 {Develop first; the c5 pawn will not run away.} Qd2 Nxc5 {Win the pawn back; the knight on c5 eyes e4 and d3.} O-O-O a6 {Prepare ...b5.} Bd3 b5 {Attack where White's king lives. Plan: ...b4, ...Bb7, ...Rc8 and open lines.}"
   },
   {
    "name": "Tarrasch 3.Nd2",
    "goal": "White's knight on d2 avoids the pin and keeps c3 for a pawn. You play the same ...Nf6/...Nfd7 setup, hit d4 with ...c5, and then break the head of the chain with ...f6. You get active pieces; just watch the e6 pawn.",
    "pgn": "e4 e6 d4 d5 Nd2 {Tarrasch: avoids the pin ...Bb4.} Nf6 {Hit e4.} e5 Nfd7 Bd3 c5 {Attack d4.} c3 Nc6 Ne2 {The knight supports d4 from e2.} cxd4 cxd4 f6 {Second break: hit the head of the chain.} exf6 Nxf6 {Free piece play and a half-open f-file; in return e6 is a little weak.} O-O Bd6 {Aim at h2 and control e5.} Nf3 O-O {Plan: ...Qc7, ...e5 break or pressure on the f-file. Keep an eye on your e6 pawn.}"
   },
   {
    "name": "Advance 6.Bd3 (Milner-Barry trap)",
    "goal": "A dangerous gambit and a famous trap. Never grab d4 with the queen while Bb5+ can hit your king and queen: first ...Bd7. Then you can take the pawn and keep White's knights out with ...a6.",
    "pgn": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 {Triple attack on d4.} Bd3 {The Milner-Barry Gambit idea.} cxd4 {Open the c-file first.} cxd4 Bd7 {IMPORTANT: 8...Nxd4?? 9.Nxd4 Qxd4?? 10.Bb5+ wins your queen. ...Bd7 takes the b5 square away first.} O-O Nxd4 {Now it is safe to take.} Nxd4 Qxd4 {You are a pawn up.} Nc3 {White gives the pawn for fast development.} a6 {Keeps White's knight out of b5. Plan: finish development with ...Ne7-c6 and keep your king safe; you are a pawn up.}"
   },
   {
    "name": "Advance 6.Be2",
    "goal": "A quieter Advance. You trade on d4 and bring the g8-knight to f5 via h6 to hit d4 again. If White's knight chases your queen from a4, trade dark-squared bishops with ...Bb4 and grab queenside space with ...b5-b4.",
    "pgn": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Be2 cxd4 {Release the tension first.} cxd4 Nh6 {The knight heads for f5 to attack d4.} Nc3 Nf5 {Fourth attacker on d4.} Na4 {Hits your queen.} Qa5+ {Check and keep an eye on the a4 knight.} Bd2 Bb4 {Trade White's good bishop and pin.} Bc3 b5 {Kick the a4 knight.} a3 Bxc3+ Nxc3 b4 {Grab queenside space. Black is very comfortable with pressure on d4.}"
   },
   {
    "name": "vs King's Indian Attack (2.d3)",
    "goal": "White plays a slow setup with d3, Nd2 and g3, then e5 and a kingside attack. You grab space with ...c5, castle and attack on the queenside with ...b5-b4 and ...a5-a4. It is a race: be fast.",
    "pgn": "e4 e6 d3 {King's Indian Attack.} d5 Nd2 Nf6 Ngf3 c5 {Grab space in the center.} g3 Nc6 Bg2 Be7 O-O O-O Re1 b5 {Your attack is on the queenside, White's on the kingside.} e5 Nd7 {The knight steps back; it can later defend from f8.} Nf1 a5 {Keep pushing.} h4 b4 {Race! Plan: ...a4-a3 to open lines; bring a knight back to f8 if White's attack gets close.}"
   }
  ]
 },
 {
  "id": "scandinavian",
  "name": "Scandinavian Defense",
  "side": "b",
  "eco": "B01",
  "category": "e4",
  "level": "Beginner",
  "summary": "1...d5 immediately challenges e4. Simple to learn and leads to a solid Caro-Kann–like structure.",
  "ideas": [
   "Queen to a5 after Nc3.",
   "...c6 + ...Bf5 setup.",
   "With your queen on a5, beware Nd5 tricks when White's bishop is on d2: keep the queen safe (...Qd8 or ...Qc7)."
  ],
  "lines": [
   {
    "name": "3...Qa5 main line",
    "goal": "You recapture with the queen, put it safely on a5, and build a solid ...c6, ...Bf5, ...e6 structure. The bishop gets out before ...e6. Then ...Bb4 pins the c3-knight and you castle short.",
    "pgn": "e4 d5 {Hit e4 at once.} exd5 Qxd5 {Recapture with the queen.} Nc3 {Gains time by attacking the queen.} Qa5 {Safe square: pins the c3-knight and stays active.} d4 Nf6 {Develop.} Nf3 c6 {Gives the queen a retreat (c7 or d8) and supports the structure.} Bc4 Bf5 {Active bishop outside the pawn chain.} Bd2 {Unpins and prepares Nd5 tricks.} e6 {Solid; now ...Bb4 is possible.} Qe2 Bb4 {Pin c3 again. Plan: ...Nbd7, ...O-O, solid Caro-Kann-like position. Watch for Nd5 tricks.}"
   },
   {
    "name": "4.Nf3 with kingside castling",
    "goal": "White develops calmly and castles short. Same setup: ...Nf6, ...c6, ...Bf5, ...e6. Move the queen to c7 before White can use Nd5 discovered attacks, then castle and you have a solid, equal game.",
    "pgn": "e4 d5 exd5 Qxd5 Nc3 Qa5 Nf3 Nf6 {Develop.} Bc4 c6 {Gives the queen room.} O-O Bf5 {Active bishop.} d3 e6 Bd2 {Unpins: Nd5 tricks are in the air.} Qc7 {Move the queen off the a5-d2 line before any discovered attack.} Qe2 Be7 Ne4 {Threatens to break your kingside with Nxf6+.} Nbd7 {Covers f6 so you can recapture with a piece.} Nxf6+ Nxf6 Bc3 O-O {Equal. Solid structure; plan ...Rad8 and ...c5 or ...b5.}"
   },
   {
    "name": "5.Bd2 c6 6.Nd5? (punish it)",
    "goal": "With the bishop on d2, Nd5 uncovers an attack on your queen and looks scary. But the knight itself is loose: ...Qxd5 wins a piece because the queen escapes the attack and grabs the knight at the same time.",
    "pgn": "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bd2 {Unpins at once.} c6 {Gives the queen a retreat.} Nd5 {Looks like a trick: the bishop now attacks your queen. But the knight is unprotected.} Qxd5 {Simply take it! The knight on d5 was unprotected, and your queen leaves a5 where the bishop attacked it.} Be3 e5 {Hit the center: you are a full piece up, so open lines for your pieces.} Nf3 e4 Nd2 Qf5 {Keep the queen safe and the e4-pawn protected. Develop with ...Bd6 and ...O-O and you are winning.}"
   },
   {
    "name": "3.Nf3 (no Nc3)",
    "goal": "If White does not attack the queen with Nc3, it can stay on d5 for now. You develop ...Nf6, ...Bf5, ...e6, ...c6 and only retreat the queen when c4 hits it. Then ...Qb6 offers a queen trade.",
    "pgn": "e4 d5 exd5 Qxd5 Nf3 {White does not chase the queen.} Nf6 {Develop.} d4 Bf5 {Bishop out before ...e6.} Be2 e6 O-O c6 {Solid pawn chain.} c4 {Now the queen is attacked.} Qd8 {Safe retreat.} Nc3 Be7 Bf4 O-O Qb3 {Hits b7.} Qb6 {Defend b7 and offer a queen trade. Equal and solid.}"
   },
   {
    "name": "7.Ne5 main line",
    "goal": "The sharpest main line: White jumps to e5, pushes g4 and h4 to chase your bishop. You challenge the e5 knight with ...Nbd7 and let the bishop slip to e4 and g2. The knight lands on d5 and you are fine.",
    "pgn": "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Ne5 {Aggressive: aims at f7 and prepares g4.} e6 {Solid; opens your bishop.} g4 Bg6 h4 {Threatens h5 to trap the bishop.} Nbd7 {Challenge the strong e5 knight.} Nxd7 Nxd7 h5 Be4 {The bishop escapes forward.} Rh3 Bg2 {Attack the rook.} Re3 Nb6 {Heading for d5.} Bd3 Nd5 {A great knight on d5 hits c3 and e3. Black has a good game; White's kingside pawns are loose.}"
   },
   {
    "name": "7.O-O 8.Bg5",
    "goal": "White castles and pins your f6-knight. Break the pin with ...Be7, develop ...Nbd7, castle, and bring the rooks to the center. You have a solid position with no weaknesses.",
    "pgn": "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 O-O {White castles first.} e6 {Solid; your bishop is already out.} Bg5 {Pins the knight.} Be7 {Break the pin.} Re1 Nbd7 {Develop and support f6.} Qe2 O-O {King safe.} Rad1 Rfe8 {Rooks to the center. Plan: ...Bb4 or ...Qc7 and ...e5/...c5 later. Equal.}"
   }
  ]
 },
 {
  "id": "najdorf",
  "name": "Sicilian Najdorf",
  "side": "b",
  "eco": "B90-B99",
  "category": "e4",
  "level": "Advanced",
  "summary": "The sharpest and most respected answer to 1.e4. Fight for the win with an asymmetric pawn structure.",
  "ideas": [
   "...a6 controls b5 and prepares ...e5 or ...b5.",
   "Counter-attack on the queenside when White castles long.",
   "After ...e5, the d5 square is your weakness: fight for it with ...Be6, ...Nbd7-b6 and trades.",
   "Against 3.Bb5+ just block with ...Bd7 and trade: a calm game with ...e6 and ...d5."
  ],
  "lines": [
   {
    "name": "English Attack 6.Be3 e5",
    "goal": "White plays Be3, f3, Qd2, O-O-O and storms with g4-g5. You play ...e5, fight for d5 with ...Be6, castle short and race with ...b5-b4. Whoever opens lines first usually wins.",
    "pgn": "e4 c5 {Sicilian: fight for d4 with a flank pawn; an unbalanced game.} Nf3 d6 {Controls e5 and prepares ...Nf6.} d4 cxd4 {Trade a wing pawn for a center pawn.} Nxd4 Nf6 {Hit e4, forcing Nc3.} Nc3 a6 {The Najdorf move: controls b5 and prepares ...e5 or ...b5.} Be3 {English Attack.} e5 {Kick the knight and claim the center; d5 is a hole but you will fight for it.} Nb3 Be6 {Fight for d5.} f3 Be7 Qd2 O-O O-O-O Nbd7 {Heads for b6, or supports ...d5.} g4 b5 {Race: your queenside pawns against White's kingside storm. Plan: ...b4, ...Nb6, ...Rc8.}"
   },
   {
    "name": "Classical 6.Be2",
    "goal": "A quiet positional line. You play ...e5, develop with ...Be7, ...O-O and ...Be6, and fight for d5. If White grabs queenside space with a4-a5, your queen goes to c7 and rooks to the c-file.",
    "pgn": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 {Quiet and solid.} e5 {Kick the knight and take space.} Nb3 Be7 {Simple development.} O-O O-O Be3 Be6 {Fight for d5.} Qd2 Nbd7 {Heads for b6 and supports ...d5.} a4 Rc8 {Rook to the half-open c-file.} a5 Qc7 {Plan: ...Rfd8 and the freeing ...d5 when it works. Equal and rich.}"
   },
   {
    "name": "6.Bg5 with ...e6",
    "goal": "White pins your knight and prepares f4, Qf3 and long castling. You play ...e6, ...Be7, ...Qc7 and ...Nbd7, then attack with ...b5. It gets sharp: remember the ...Bf8 retreat when the g-file opens.",
    "pgn": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 {Pins the knight.} e6 {Solid answer: supports d5 and opens your bishop.} f4 Be7 {Break the pin.} Qf3 Qc7 {Controls e5 and the c-file.} O-O-O Nbd7 {Covers e5 and f6.} g4 b5 {Counter-attack at once.} Bxf6 Nxf6 g5 Nd7 {The knight goes to c5 next.} f5 Nc5 {Pressure on e4.} f6 gxf6 gxf6 Bf8 {The bishop retreats safely. Sharp, balanced fight: your play is ...b4 and ...Bb7 against e4.}"
   },
   {
    "name": "6.Bc4 (Fischer-Sozin)",
    "goal": "White aims the bishop at e6 and f7. You play ...e6 to blunt it, ...b5 to gain space, castle, and defend g7 with ...Ne8 if White's queen and bishop line up. Then counter-attack on the queenside.",
    "pgn": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 {Aims at f7 and e6.} e6 {Blunt the bishop.} Bb3 b5 {Gain queenside space and threaten ...b4.} O-O Be7 Qf3 {Eyes your kingside; White plans Qg3 against g7.} Qc7 {Develops the queen, guards the rook on a8 and eyes c4 and e5.} Qg3 O-O Bh6 {Threatens Qxg7 mate.} Ne8 {Defends g7 calmly.} Rad1 Bd7 {Plan: ...Nc6, ...b4 and ...Bf6. Solid, with queenside chances.}"
   },
   {
    "name": "6.g3 Fianchetto",
    "goal": "White fianchettoes the bishop and plays slowly. You play ...e5, castle and grab queenside space with ...b5-b4. If White's knight lands on d5, trade it off and cover a8 with ...Rb8.",
    "pgn": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 g3 {Fianchetto: slow and solid.} e5 {Kick the knight.} Nde2 Be7 Bg2 O-O O-O b5 {Grab queenside space.} h3 Nbd7 a4 b4 {Kick the c3 knight.} Nd5 Nxd5 Qxd5 Rb8 {Rook off the long diagonal. Plan: ...Nf6, ...Be6 and ...a5. Equal.}"
   },
   {
    "name": "vs 3.Bb5+ (Moscow)",
    "goal": "White avoids the Najdorf with a check. Block with ...Bd7, trade bishops and recapture with the queen. Then develop ...Nc6, ...Nf6, ...e6 and answer d4 with ...cxd4 and ...d5.",
    "pgn": "e4 c5 Nf3 d6 Bb5+ {Moscow Variation: avoids main-line theory.} Bd7 {Block; you are happy to trade the light-squared bishops.} Bxd7+ Qxd7 {Queen recapture keeps the b8-knight free to go to c6.} O-O Nc6 c3 Nf6 Re1 e6 {Solid; prepares ...d5.} d4 cxd4 cxd4 d5 {Strike back in the center.} e5 Ne4 {Strong outpost.} Nbd2 Nxd2 Bxd2 Be7 {Equal French-like structure. Plan: ...O-O, ...Rfc8 and use the c-file.}"
   }
  ]
 },
 {
  "id": "dragon",
  "name": "Sicilian Dragon",
  "side": "b",
  "eco": "B70-B79",
  "category": "e4",
  "level": "Advanced",
  "summary": "Fianchetto the bishop on g7 for a powerful long diagonal. Sharp attacking chess on both wings.",
  "ideas": [
   "The g7 bishop is your best piece – don't trade it lightly.",
   "Exchange sacrifice ...Rxc3 is a typical theme.",
   "Against the Yugoslav (Be3, f3, Qd2, O-O-O) move fast: ...Rc8, ...Ne5-c4 and ...h5 to slow White's pawns."
  ],
  "lines": [
   {
    "name": "Yugoslav Attack",
    "goal": "White castles long and storms with h4-h5. You put a rook on the c-file, jump the knight to e5-c4, and attack White's king. The g7-bishop is your most important piece.",
    "pgn": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 {The Dragon: bishop goes to g7.} Be3 Bg7 {The Dragon bishop on the long diagonal.} f3 O-O {King safe for now.} Qd2 Nc6 {Develop and hit d4.} Bc4 {Stops ...d5 and aims at f7.} Bd7 {Connects rooks and prepares ...Rc8.} O-O-O Rc8 {Rook to the half-open c-file, toward White's king.} Bb3 Ne5 {Knight to c4, pressure on the c-file.}"
   },
   {
    "name": "Yugoslav 9.O-O-O d5",
    "goal": "If White castles long before Bc4, you strike at once with ...d5. After the trades you get open lines and the g7-bishop becomes very strong; your queenside pawns are a bit loose but your pieces are active.",
    "pgn": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O {Castles before Bc4.} d5 {Strike in the center right away.} exd5 Nxd5 Nxc6 bxc6 {Open b-file for your rook.} Bd4 e5 {Gain time on the bishop.} Bc5 Be6 {Develop and protect.} Ne4 Re8 {Rook out of the attack. Plan: ...Rb8, ...Qc7 and attack down the b-file.}"
   },
   {
    "name": "Classical 6.Be2",
    "goal": "A calm line. White castles short and plays f4-f5. Your knight goes to a5 to trade White's light-squared bishop, then your rooks use the c-file. Remember the ...Rxc3 exchange sacrifice.",
    "pgn": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 {Quiet Classical line.} Bg7 Be3 Nc6 O-O O-O Nb3 Be6 {Develop and fight for c4 and d5.} f4 Na5 {Heads for c4 to trade the bishop.} f5 Bc4 {Trade bishops.} Nxa5 Bxe2 Qxe2 Qxa5 {Your queen is active on a5.} g4 Rfc8 {Pressure on c3; ...Rxc3 is a typical exchange sacrifice. Plan: ...Rc5 and ...Rac8.}"
   },
   {
    "name": "Yugoslav 10.h4 (Soltis ...h5)",
    "goal": "White pushes h4 before castling. You play ...Rc8, ...Ne5, and then ...h5 to stop White's h-pawn storm (the Soltis idea). Your rook on c5 defends along the rank and attacks the c-file.",
    "pgn": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 h4 {Attack begins at once.} Rc8 {Rook to the c-file.} Bb3 Ne5 {Knight heads for c4.} O-O-O h5 {Soltis: stop h5 so White's attack slows down.} Bg5 Rc5 {The rook defends along the 5th rank and joins the attack. Plan: ...b5, ...Qa5 and ...Nc4.}"
   },
   {
    "name": "6.g3 Fianchetto",
    "goal": "White fianchettoes too and plays positionally. You develop ...Nc6, ...Bg7, castle, and push ...b5 with the rook on b8 to open lines on the queenside.",
    "pgn": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 g3 {Quiet fianchetto.} Nc6 {Develop and hit d4.} Nde2 Bg7 Bg2 O-O O-O Rb8 {Prepare ...b5.} a4 a6 h3 b5 {Open the b-file.} axb5 axb5 {Plan: ...b4 to kick the c3 knight, then ...Bb7 or ...Bd7. Equal.}"
   },
   {
    "name": "vs 3.Bb5+ (Moscow)",
    "goal": "White avoids the Dragon with a check. Block with ...Bd7, trade bishops, develop ...Nc6, ...Nf6 and fianchetto your bishop with ...g6. When White plays d4 and e5, your knight jumps to e4.",
    "pgn": "e4 c5 Nf3 d6 Bb5+ {Moscow Variation.} Bd7 {Block and trade.} Bxd7+ Qxd7 O-O Nc6 c3 Nf6 Re1 g6 {Dragon-style fianchetto.} d4 cxd4 cxd4 d5 {Hit the center.} e5 Ne4 {Strong knight.} Nbd2 Nxd2 Bxd2 Bg7 {Plan: ...O-O, ...f6 to break the e5 pawn, and pressure on d4.}"
   }
  ]
 },
 {
  "id": "trap-legal",
  "name": "Légal's Mate",
  "side": "w",
  "eco": "C41",
  "category": "traps",
  "level": "Beginner",
  "summary": "A famous queen \"sacrifice\" that ends in mate with three minor pieces. Teaches you to beware of fake pins.",
  "ideas": [
   "A pinned knight to the queen is NOT pinned to the king.",
   "If Black does not take the queen, you simply win a pawn (5...dxe5 6.Qxg4).",
   "The mate works the same with h3 Bh5 inserted: look for f7 + Nd5 when Black's king is stuck."
  ],
  "lines": [
   {
    "name": "Légal's Mate",
    "goal": "Black pins your knight with ...Bg4. You ignore the pin with Nxe5: if Black grabs your queen, Bxf7+ and Nd5 is checkmate with three minor pieces.",
    "pgn": "e4 e5 Nf3 d6 {Philidor-style.} Bc4 {Aims at f7.} Bg4 {Pins your knight to the queen.} Nc3 g6 {A slow move; Black should develop with ...Nf6 or ...Nc6.} Nxe5 {Ignore the pin! The knight was only pinned to the queen, not the king.} Bxd1 {The mistake: Black grabs the queen. Correct was 5...dxe5, losing only a pawn.} Bxf7+ {Check: the king must go to e7.} Ke7 Nd5# {Checkmate with three minor pieces.}"
   },
   {
    "name": "Black declines: 5...dxe5",
    "goal": "If Black does not take the queen, simply grab the bishop on g4. You win a clean pawn and keep a good position: develop, castle and use your extra pawn.",
    "pgn": "e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 {A slow move.} Nxe5 {Ignore the pin!} dxe5 {Best for Black: no mate, but Black loses a pawn.} Qxg4 {Your queen is free and wins back the piece: you are a pawn up.} Nf6 Qe2 {Safe square, eyes e5.} Nc6 d3 Bg7 Be3 O-O {You are a healthy pawn up. Plan: O-O-O or O-O, then use your extra pawn.}"
   },
   {
    "name": "Légal with ...Nc6 and h3 Bh5",
    "goal": "The same pattern with ...Nc6 and h3 Bh5 inserted. You play Nxe5 again: if Black grabs the queen it is mate. The correct reply for Black is 6...Nxe5, after which you regain the material with Qxh5 and Qb5+.",
    "pgn": "e4 e5 Nf3 d6 Bc4 Nc6 {Natural development.} Nc3 Bg4 {The pin again.} h3 {Ask the bishop.} Bh5 {Keeping the pin (...Bxf3 was simpler).} Nxe5 {Ignore the pin!} Bxd1 {The mistake. Correct was 6...Nxe5 7.Qxh5 Nxc4 8.Qb5+ c6 9.Qxc4 with a pawn for White.} Bxf7+ Ke7 Nd5# {Same mate: the three minor pieces cover every square.}"
   }
  ]
 },
 {
  "id": "trap-scholar",
  "name": "Scholar's Mate",
  "side": "w",
  "eco": "C20",
  "category": "traps",
  "level": "Beginner",
  "summary": "Know it so it never happens to you: queen and bishop attack f7.",
  "ideas": [
   "f7 is defended only by the king at the start.",
   "If Black defends correctly (...g6, ...Qe7), don't keep chasing: develop your pieces normally."
  ],
  "lines": [
   {
    "name": "Scholar's Mate",
    "goal": "Queen and bishop both hit f7. If Black ignores the threat, Qxf7 is mate. Remember the defense: ...g6 or ...Qe7 stops it.",
    "pgn": "e4 e5 Bc4 {Aims at f7.} Nc6 Qh5 {Threatens Qxf7#.} Nf6 {The mistake: it attacks the queen but ignores the threat. Correct was 3...g6 or 3...Qe7.} Qxf7# {Mate.}"
   },
   {
    "name": "Black defends with ...g6",
    "goal": "Black blocks with ...g6. Your queen retreats to f3, still eyeing f7. When Black covers f7 again with ...Nf6, stop attacking and simply develop: Ne2, Nbc3, d3 and a solid game.",
    "pgn": "e4 e5 Bc4 Nc6 Qh5 {Threatens Qxf7#.} g6 {Correct defense: blocks the queen and kicks it.} Qf3 {Renews the threat on f7.} Nf6 {Correct: covers f7 with a piece.} Ne2 {Develop; don't keep chasing.} Bg7 Nbc3 d6 d3 O-O h3 {Stops ...Bg4.} Be6 Bg5 Bxc4 dxc4 h6 Be3 {Normal position. Plan: O-O-O or O-O; your queen must not become a target.}"
   },
   {
    "name": "Scholar's Mate vs 2...Bc5",
    "goal": "The same mate works after 2...Bc5: Qh5 hits f7 and e5. If Black answers with ...Nf6, Qxf7 is mate. The correct defense is ...Qe7, protecting both f7 and e5.",
    "pgn": "e4 e5 Bc4 Bc5 {Copying your bishop.} Qh5 {Double threat: Qxf7# and Qxe5+.} Nf6 {The mistake. Correct was 3...Qe7, which guards both f7 and e5.} Qxf7# {Mate: the king has no squares.}"
   }
  ]
 },
 {
  "id": "trap-petrov",
  "name": "Petrov Trap (4.Qe2)",
  "side": "w",
  "eco": "C42",
  "category": "traps",
  "level": "Beginner",
  "summary": "If Black copies you with 3...Nxe4?, the queen on e2 pins and then a discovered check wins the queen.",
  "ideas": [
   "Discovered checks on an open file.",
   "Black's correct 3rd move is 3...d6, kicking the knight before taking on e4.",
   "Against 4.Qe2, Black's only good reply is 4...Qe7."
  ],
  "lines": [
   {
    "name": "Petrov Trap",
    "goal": "After 3...Nxe4? your queen goes to e2 and pins along the e-file. If Black retreats the knight, your e5 knight moves away with a discovered check and wins the black queen.",
    "pgn": "e4 e5 Nf3 Nf6 {Petrov Defense.} Nxe5 {Take the pawn.} Nxe4 {The mistake: copying. Correct was 3...d6, kicking the knight first.} Qe2 {Pins the knight on the e-file.} Nf6 {Natural, but it loses. Correct was 4...Qe7.} Nc6+ {Discovered check from the queen, and the knight attacks the queen on d8: it falls.}"
   },
   {
    "name": "Black defends: 4...Qe7",
    "goal": "If Black finds 4...Qe7, the trap fails. After the trades on e4 and e5 you end up in an equal endgame. Just develop and keep pieces coordinated.",
    "pgn": "e4 e5 Nf3 Nf6 Nxe5 Nxe4 {Copying.} Qe2 {The pin.} Qe7 {Correct defense: Black pins back.} Qxe4 d6 {Attacks your knight.} d4 dxe5 dxe5 Nc6 {Hits e5.} Nc3 Qxe5 Qxe5+ Nxe5 {Queens are traded.} Bf4 Bd6 {Equal endgame. Plan: O-O-O, Nb5 ideas, and active pieces.}"
   },
   {
    "name": "Main line 3...d6 (correct)",
    "goal": "The correct Petrov: Black kicks your knight first with ...d6, then takes e4. You play d4 and Bd3, castle, and hit the e4 knight with c4 and Nc3. White keeps a small, safe edge.",
    "pgn": "e4 e5 Nf3 Nf6 Nxe5 d6 {Correct: kick the knight first.} Nf3 Nxe4 {Now Black can take.} d4 d5 Bd3 {Develop and hit e4.} Nc6 O-O Be7 c4 {Attack d5 to undermine the e4 knight.} Nb4 {Black goes after your bishop.} Be2 O-O Nc3 {Challenge the e4 knight.} Bf5 a3 Nxc3 bxc3 Nc6 {Plan: Re1, cxd5 and Bf4. White has a slight edge.}"
   }
  ]
 },
 {
  "id": "trap-blackburne",
  "name": "Blackburne Shilling Trap",
  "side": "b",
  "eco": "C50",
  "category": "traps",
  "level": "Beginner",
  "summary": "A cheeky trap in the Italian: if White grabs e5, Black's queen storms in.",
  "ideas": [
   "Greedy captures can open your king.",
   "If White doesn't take e5 (4.Nxd4 or 4.O-O), the trap is over: play normal chess."
  ],
  "lines": [
   {
    "name": "Blackburne Shilling",
    "goal": "3...Nd4 looks like a blunder, but if White grabs e5 your queen attacks g2 and e5 at the same time. After Nxf7, the queen crashes in and the d4 knight gives a smothered-style mate.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Nd4 {Looks like a blunder, but sets a trap.} Nxe5 {The mistake: greedy. Correct was 4.Nxd4 or 4.O-O.} Qg5 {Attacks e5 and g2.} Nxf7 {White goes for the fork, but...} Qxg2 {Hits the rook.} Rf1 Qxe4+ {Check!} Be2 Nf3# {Smothered-style mate.}"
   },
   {
    "name": "White plays 5.Bxf7+",
    "goal": "White checks first with Bxf7+, but your queen still wins the e5 knight. After the bishop is traded off, you are a knight up for two pawns.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Nd4 {The trap.} Nxe5 {The mistake. Correct was 4.Nxd4 or 4.O-O.} Qg5 {Double attack on e5 and g2.} Bxf7+ {Check, but it does not save the knight.} Ke7 {The only good move; your king is fine.} O-O Qxe5 {Win the knight.} Bxg8 Rxg8 {You are a piece up for two pawns.} c3 Nc6 {Retreat the knight safely. Plan: ...Kf7 or ...Kd8, ...d6 and bring your king to safety.}"
   },
   {
    "name": "White avoids it: 4.Nxd4",
    "goal": "If White simply trades on d4, the trap is gone. You recapture, play ...d6 and develop carefully. Black is a little worse, so the trap is best used only against greedy opponents.",
    "pgn": "e4 e5 Nf3 Nc6 Bc4 Nd4 {The trap.} Nxd4 {Correct: White does not fall for it.} exd4 {Recapture.} O-O d6 {Stop e5 and open your bishop.} c3 dxc3 Nxc3 Nf6 {Develop.} d4 Be7 h3 O-O Re1 c6 {Stop Nd5 and Bb5. Black is solid but a bit passive; play ...Re8 and ...Bf8.}"
   }
  ]
 },
 {
  "id": "trap-englund",
  "name": "Englund Gambit Trap",
  "side": "b",
  "eco": "A40",
  "category": "traps",
  "level": "Beginner",
  "summary": "The trap White must avoid in the Englund Gambit: Bc3?? walks into mate on c1.",
  "ideas": [
   "Back-rank weaknesses when the queen leaves d1.",
   "The key moment is White's 6th move: 6.Bc3?? loses, 6.Nc3! is correct.",
   "If White doesn't play Bf4, win the pawn back with ...Nxe5 and develop normally."
  ],
  "lines": [
   {
    "name": "Englund Trap",
    "goal": "You gambit a pawn and set up ...Qe7 and ...Qb4+. When your queen takes b2, the c1 square is weak. If White plays Bc3, the pin with ...Bb4 and then ...Qc1 is checkmate.",
    "pgn": "d4 e5 {Englund Gambit.} dxe5 Nc6 {Attack e5.} Nf3 Qe7 {More pressure on e5 and preparing ...Qb4+.} Bf4 Qb4+ {Check and attack b2.} Bd2 Qxb2 {Grab the pawn; the rook on a1 is attacked.} Bc3 {The mistake! Correct was 6.Nc3.} Bb4 {Pin!} Qd2 Bxc3 Qxc3 Qc1# {Checkmate.}"
   },
   {
    "name": "White plays 4.Nc3",
    "goal": "If White does not go for Bf4, simply win back the pawn with ...Nxe5. Your queen is centralized and you develop with ...Bb4, ...Nf6, ...d6 and castle. Equal.",
    "pgn": "d4 e5 dxe5 Nc6 Nf3 Qe7 {Pressure on e5.} Nc3 {White develops.} Nxe5 {Win back the pawn.} Nxe5 Qxe5 {Centralized queen.} e4 Bb4 {Pin the knight; e4 is under pressure.} Bd2 Nf6 {Develop and hit e4.} Bd3 d6 {Solid.} O-O O-O {Equal position. Plan: ...Bxc3 at a good moment and ...Be6.}"
   },
   {
    "name": "White avoids it: 6.Nc3!",
    "goal": "If White defends with 6.Nc3!, there is no mate. White is ahead in development and your queen is far away. Keep pinning and get the queen to safety; this is why the Englund is a trap, not a great opening.",
    "pgn": "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 {Grab the pawn.} Nc3 {Correct! White develops, avoids the Bc3 pin trick and prepares Rb1 to chase your queen.} Bb4 {Pin the knight.} Rb1 {Attacks your queen.} Qa3 {The queen escapes. White has a big lead in development: get your pieces out quickly and be careful.}"
   }
  ]
 },
 {
  "id": "trap-noahs-ark",
  "name": "Noah's Ark Trap",
  "side": "b",
  "eco": "C77",
  "category": "traps",
  "level": "Intermediate",
  "summary": "In the Ruy Lopez, White's bishop on b3 gets trapped by Black's queenside pawns.",
  "ideas": [
   "Bishops on a2/b3 can be trapped by ...c5-c4.",
   "After 8.Qxd4? the pawn on c5 gains time on the queen, then ...c4 closes the trap.",
   "White's correct move is 8.Bd5 (or 8.c3), keeping the bishop active."
  ],
  "lines": [
   {
    "name": "Noah's Ark",
    "goal": "After White trades on d4 and takes with the queen, ...c5 kicks the queen and ...c4 traps the bishop on b3: it has no squares left. You win a piece.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 {Steinitz Deferred.} d4 b5 {Kick the bishop.} Bb3 Nxd4 {Trade on d4.} Nxd4 exd4 {Recapture.} Qxd4 {Natural, but a mistake. Correct was 8.Bd5 or 8.c3.} c5 {Hits the queen.} Qd5 Be6 {Hit the queen again.} Qc6+ Bd7 Qd5 c4 {The bishop on b3 is trapped! It has no safe squares.}"
   },
   {
    "name": "White avoids it: 8.Bd5",
    "goal": "If White plays 8.Bd5, the bishop escapes and hits your rook. Move the rook to b8, trade the bishops, and get your pieces out. The position is equal.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 {Recapture.} Bd5 {Correct: the bishop escapes and hits a8.} Rb8 {Save the rook.} Bc6+ Bd7 {Block and offer a trade.} Bxd7+ Qxd7 Qxd4 Nf6 {Develop.} O-O Be7 Nc3 O-O {Equal. Plan: ...Rfe8, ...c5 and ...Bf8.}"
   },
   {
    "name": "Noah's Ark with 9.Qd3",
    "goal": "After 8.Qxd4 c5, if the queen goes to d3, ...c4 traps the bishop at once. White can only give it up for two pawns, and you are a piece up.",
    "pgn": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4 {The mistake. Correct was 8.Bd5 or 8.c3.} c5 {Hits the queen.} Qd3 {Another queen retreat.} c4 {Trap! The bishop on b3 has no squares.} Bxc4 bxc4 Qxc4 {White gets only two pawns for the bishop.} Nf6 Nc3 Be7 O-O O-O {You are a piece for two pawns up. Plan: ...Be6, ...Rb8 and use your extra piece.}"
   }
  ]
 },
 {
  "id": "trap-lasker",
  "name": "Lasker Trap (Albin)",
  "side": "b",
  "eco": "D08",
  "category": "traps",
  "level": "Intermediate",
  "summary": "A spectacular trap ending with an under-promotion to a knight!",
  "ideas": [
   "Under-promotion with check.",
   "The d4 pawn is a bone in White's throat: 4.e3? lets it become a monster.",
   "Against the correct 4.Nf3, play ...Nc6, ...Be6, ...Qd7 and ...O-O-O."
  ],
  "lines": [
   {
    "name": "Lasker Trap",
    "goal": "In the Albin Countergambit, if White hits the d4 pawn with e3, ...Bb4+ and ...dxe3 create threats. When White takes the bishop, the pawn runs through to f2 and promotes to a knight with check.",
    "pgn": "d4 d5 c4 e5 {Albin Countergambit.} dxe5 d4 {A strong pawn that cramps White.} e3 {The mistake: it opens lines to White's king. Correct was 4.Nf3.} Bb4+ {Check.} Bd2 dxe3 {Now everything attacks.} Bxb4 {A mistake: correct was 6.fxe3.} exf2+ {Check and fork.} Ke2 fxg1=N+ {Under-promotion to a knight with check!} Ke1 Qh4+ {Black wins.}"
   },
   {
    "name": "Main line 4.Nf3 (correct)",
    "goal": "With the correct 4.Nf3, White keeps everything safe. You develop with ...Nc6, ...Be6, ...Qd7, castle long and trade White's fianchetto bishop with ...Bh3. Then attack with ...h5-h4.",
    "pgn": "d4 d5 c4 e5 dxe5 d4 Nf3 {Correct: no e3 tricks.} Nc6 {Defend d4.} g3 Be6 {Develop and hit c4.} Nbd2 Qd7 {Prepare long castling.} Bg2 O-O-O O-O Bh3 {Trade White's best defender.} Bxh3 Qxh3 {Plan: ...h5-h4 and attack White's king.}"
   },
   {
    "name": "Lasker Trap: 8.Rxg1 Bg4+",
    "goal": "In the trap line, if White takes the new knight with the rook, ...Bg4+ skewers the king and the queen on d1. You win White's queen.",
    "pgn": "d4 d5 c4 e5 dxe5 d4 e3 {The mistake. Correct was 4.Nf3.} Bb4+ Bd2 dxe3 Bxb4 {A mistake. Correct was 6.fxe3.} exf2+ Ke2 fxg1=N+ {Under-promotion with check!} Rxg1 {White takes the knight.} Bg4+ {Skewer: check, and the queen on d1 is behind the king.} Ke1 Bxd1 {You win the queen. Black is winning.}"
   }
  ]
 }
];
