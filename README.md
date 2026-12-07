# Opening Coach ♞

A personal chess-opening trainer. Anyone can type their **chess.com username** to have their games analyzed, then learn and drill openings with spaced repetition.

## Start

Double-click **`start.bat`** (or run `py server.py`). It opens <http://localhost:8765>.
Requires Python 3 (already installed on this PC). Everything else is included; no installs needed.

## What it does

| Page | What you get |
|---|---|
| **Coach** | Enter any chess.com username. Shows ratings, today's training plan, coach insights (weak/strong openings, repeated mistakes, repertoire gaps), a repertoire suggested from *your* games, and a Stockfish scan. |
| **Train** | Spaced-repetition review (like Anki/Chessreps). **Learn** mode guides you move by move with arrows and explanations; **Practice** mode makes you play from memory. Mistake positions from your own games become drills too. |
| **Puzzles** | 12,000+ puzzles rated 300–3000 (from the Lichess puzzle database). **Rated** mode adapts to your puzzle rating. **Practice** lets you pick a difficulty (Beginner up to Master 2600+) and a theme (mate in 2, fork, pin, endgame, …). **Streak** gets harder after every solved puzzle until your first mistake. **My stats** shows your rating history and weakest themes. |
| **Play vs Coach** | Play a real game against the coach (Beginner, Club or Strong opponent, and optionally a specific opening to practice). On **your move** you see the top 3 engine moves with their lines, plus the book moves. After you move, it rates the move (Book, Best, Good, Inaccuracy, Mistake or Blunder). On the **opponent's move** (in Study mode) you see a table: *if they play X → your best answer is Y*, with the evaluation, the line, and your repertoire's answer. Click any row to make the opponent play that move. Backspace takes back a move. |
| **Library** | 30+ openings and 200+ lines. Every line has a goal (the plan behind it) with explanations for every key move, for White and Black, plus a Traps section. Star (★) an opening to add it to your repertoire. |
| **My Games** | Score per opening as White and as Black, repertoire check (where *you* left your prep and where *opponents* surprised you), engine-found opening mistakes, your personal opening tree, and the game list. |
| **Explorer** | Free analysis board with library moves, your own results from each position, and live Stockfish (top 3 lines plus an eval bar). |
| **Settings** | 5 app themes (Chess.com-style dark by default), 9 board colors, 4 piece sets, sound, coordinates, animation, engine depth, backup/restore. |

## Putting it online (accounts and admin dashboard)

See **[DEPLOY.md](DEPLOY.md)**. It covers free hosting on GitHub Pages with Supabase accounts: email-code sign-up, progress synced across devices, and an admin dashboard showing users, activity and feature usage. With `js/config.js` left empty, the app runs locally without accounts.

## Android app

The site is an installable app (PWA): in Chrome on Android choose **Install app**, and it works offline. A real Android APK (and an AAB for Google Play) is built for free by GitHub Actions on every push. See **[ANDROID.md](ANDROID.md)**.

## How the analysis works

- Games come from the public **chess.com Published-Data API**; no password needed. Downloaded months are cached in the browser.
- **Stockfish** runs locally in the browser (WebAssembly). For each move you made in the opening, it compares your move against its best move from the same position. Moves that cost a lot of winning chances are marked as inaccuracy, mistake or blunder; standard book moves are never flagged.
- Progress, repertoire and mistakes are stored **per player** in the browser's localStorage. Use *Settings → Export backup* to save them.

## Files

```
index.html, css/style.css     UI
js/app.js                     router / shell
js/board.js                   chessboard (drag & click, arrows, themes)
js/data/openings.js           opening library: edit or add your own lines here
js/repertoire.js              repertoire + spaced repetition
js/chesscom.js, state.js      chess.com API + app state
js/analysis.js, engine.js     statistics, repertoire check, Stockfish scan
js/puzzles.js                 puzzle rating + stats (data in data/puzzles.json)
js/cloud.js, config.js        accounts, cloud sync, analytics (Supabase); see DEPLOY.md
js/views/*.js                 pages (admin.js = admin dashboard, login.js = sign-in)
supabase/schema.sql           database tables, security rules, admin functions
server.py                     local web server (+ fallback proxy for the chess.com API)
vendor/                       chess.js (BSD-2), Stockfish 10 (GPLv3)
data/puzzles.json             puzzles from the Lichess puzzle database (CC0)
assets/pieces/                piece sets from lichess (cburnett, merida, alpha, california)
```

### Adding your own lines

The openings live in `js/data/openings/*.js` (white.js, black_e5.js, black_e4_traps.js, black_d4.js). Add new lines at the **end** of an opening's `lines` array, because progress is stored by line position:

```js
{ name: 'My line', goal: 'What this line is trying to achieve', pgn: 'e4 e5 Nf3 Nc6 Bc4 {comment shown after this move} Bc5' }
```
