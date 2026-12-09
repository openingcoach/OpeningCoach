// Turning a list of game summaries into coaching information.
import { Chess } from '../vendor/chess.js';
import { fenKey, repertoireIndex, matchLine, getOpenings, libraryIndex } from './repertoire.js';
import { engine, scoreCp, winChance } from './engine.js';

export function filterGames(games, { timeClasses = null, rated = null, color = null } = {}) {
  return games.filter(g => (!timeClasses || timeClasses.includes(g.timeClass)) && (rated == null || g.rated === rated) && (!color || g.color === color));
}

function blank() { return { n: 0, w: 0, d: 0, l: 0, score: 0, opp: 0 }; }
function add(s, g) {
  s.n++; s.score += g.result; s.opp += g.oppRating || 0;
  if (g.result === 1) s.w++; else if (g.result === 0.5) s.d++; else s.l++;
}
export const pct = s => s.n ? Math.round(100 * s.score / s.n) : 0;

export function openingStats(games) {
  const byColor = { w: new Map(), b: new Map() };
  const totals = { w: blank(), b: blank() };
  for (const g of games) {
    add(totals[g.color], g);
    const m = byColor[g.color];
    if (!m.has(g.family)) m.set(g.family, { family: g.family, ...blank(), variations: new Map(), games: [] });
    const e = m.get(g.family);
    add(e, g); e.games.push(g);
    const v = g.variation || '(main)';
    if (!e.variations.has(v)) e.variations.set(v, { name: v, ...blank() });
    add(e.variations.get(v), g);
  }
  const list = c => [...byColor[c].values()].sort((a, b) => b.n - a.n);
  return { white: list('w'), black: list('b'), totals };
}

// First-move statistics, e.g. "as Black vs 1.e4 you play ...e5 (70%)"
export function firstMoves(games) {
  const asWhite = new Map(), asBlack = new Map();
  for (const g of games) {
    if (g.color === 'w' && g.sans[0]) {
      const k = g.sans[0];
      if (!asWhite.has(k)) asWhite.set(k, blank());
      add(asWhite.get(k), g);
    } else if (g.color === 'b' && g.sans[1]) {
      const k = `${g.sans[0]} ${g.sans[1]}`;
      if (!asBlack.has(k)) asBlack.set(k, blank());
      add(asBlack.get(k), g);
    }
  }
  const sort = m => [...m.entries()].map(([k, v]) => ({ move: k, ...v })).sort((a, b) => b.n - a.n);
  return { white: sort(asWhite), black: sort(asBlack) };
}

// Opening tree of the player's own games (SAN paths).
export function buildTree(games, color) {
  const root = { children: new Map(), ...blank() };
  for (const g of games) {
    if (g.color !== color) continue;
    let node = root;
    add(node, g);
    for (let i = 0; i < Math.min(20, g.sans.length); i++) {
      const san = g.sans[i];
      if (!node.children.has(san)) node.children.set(san, { san, children: new Map(), ...blank() });
      node = node.children.get(san);
      add(node, g);
    }
  }
  return root;
}

// Compare games with the repertoire. Returns aggregated deviations (you left the book)
// and gaps (opponent played something you have not prepared).
export function repertoireCheck(games) {
  const idx = { w: repertoireIndex('w'), b: repertoireIndex('b') };
  const deviations = new Map(), gaps = new Map();
  let followed = 0, checked = 0;
  for (const g of games) {
    const index = idx[g.color];
    if (!index.size) continue;
    checked++;
    const chess = new Chess();
    let inBook = false;
    for (let i = 0; i < g.sans.length && i < 30; i++) {
      const before = chess.fen();
      const k = fenKey(before);
      const entry = index.get(k);
      const myTurn = (i % 2 === 0) === (g.color === 'w');
      const san = g.sans[i];
      if (!entry) {
        // left our prepared positions
        break;
      }
      if (i >= 2) inBook = true;
      if (myTurn) {
        if (entry.mine.size && !entry.mine.has(san)) {
          const key = k + '|' + san;
          if (!deviations.has(key)) deviations.set(key, { fen: before, played: san, expected: [...entry.mine], count: 0, score: 0, games: [], ply: i, color: g.color });
          const d = deviations.get(key); d.count++; d.score += g.result; d.games.push(g);
          break;
        }
        if (!entry.mine.size) break;
      } else {
        if (entry.theirs.size && !entry.theirs.has(san)) {
          const key = k + '|' + san;
          if (!gaps.has(key)) gaps.set(key, { fen: before, played: san, known: [...entry.theirs], count: 0, score: 0, games: [], ply: i, color: g.color });
          const d = gaps.get(key); d.count++; d.score += g.result; d.games.push(g);
          break;
        }
        if (!entry.theirs.size) break;
      }
      try { chess.move(san); } catch { break; }
    }
    if (inBook) followed++;
  }
  const sort = m => [...m.values()].sort((a, b) => b.count - a.count);
  return { deviations: sort(deviations), gaps: sort(gaps), followed, checked };
}

// Suggest library openings that fit what this player already plays.
export function suggestRepertoire(games) {
  const counts = new Map();
  for (const g of games) {
    const m = matchLine(g.sans, { side: g.color });
    if (!m || m.depth < (g.color === 'w' ? 3 : 2)) continue;
    const id = m.line.opening.id;
    counts.set(id, (counts.get(id) || 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1])
    .map(([id, n]) => ({ opening: getOpenings().find(o => o.id === id), games: n }));
}

// Engine scan of the opening phase of recent games.
export async function engineScan(games, { maxGames = 25, maxPly = 24, depth = 11, onProgress = () => {}, isCancelled = () => false } = {}) {
  const sample = games.slice(0, maxGames);
  const mistakes = new Map();
  const perGame = [];
  let done = 0;
  for (const g of sample) {
    if (isCancelled()) break;
    onProgress(done, sample.length, g);
    const chess = new Chess();
    const fens = [chess.fen()];
    const moves = [];
    for (let i = 0; i < Math.min(maxPly, g.sans.length); i++) {
      try { const mv = chess.move(g.sans[i]); moves.push(mv); fens.push(chess.fen()); } catch { break; }
    }
    // For each of MY moves: compare the engine's best move with the move I played, both searched
    // from the same position (searchmoves). This avoids side-to-move evaluation bias.
    let losses = 0, myMoves = 0;
    const gameMistakes = [];
    for (let i = 0; i < moves.length; i++) {
      if (isCancelled()) break;
      const myTurn = (i % 2 === 0) === (g.color === 'w');
      if (!myTurn) continue;
      myMoves++;
      const fen = fens[i];
      const playedUci = moves[i].from + moves[i].to + (moves[i].promotion || '');
      const best = await engine.analyse(fen, depth);
      if (!best.best || best.best === playedUci) continue;
      // Moves from the opening library are established theory: never flag them.
      if (libraryIndex().get(fenKey(fen))?.get(moves[i].san)?.lines.some(id => !id.startsWith('trap-'))) continue;
      const played = await engine.analyse(fen, depth, { searchmoves: playedUci });
      const bestCp = scoreCp(best), playedCp = scoreCp(played);
      const drop = Math.max(0, winChance(bestCp) - winChance(playedCp));
      losses += drop;
      if (drop >= 0.1 && bestCp - playedCp >= 50) {
        let bestSan = best.best;
        try { bestSan = new Chess(fen).move({ from: best.best.slice(0, 2), to: best.best.slice(2, 4), promotion: best.best[4] }).san; } catch {}
        const type = drop >= 0.3 ? 'blunder' : drop >= 0.2 ? 'mistake' : 'inaccuracy';
        const key = fenKey(fen) + '|' + moves[i].san;
        if (!mistakes.has(key)) mistakes.set(key, { fen, played: moves[i].san, best: bestSan, bestUci: best.best, drop, type, count: 0, games: [], ply: i, color: g.color, family: g.family, evalBest: bestCp, evalPlayed: playedCp, pv: best.pv || [] });
        const m = mistakes.get(key);
        m.count++; m.games.push({ url: g.url, end: g.end, result: g.result, opp: g.opp });
        gameMistakes.push({ ply: i, type });
      }
    }
    perGame.push({ url: g.url, end: g.end, color: g.color, family: g.family, result: g.result, myMoves, avgLoss: myMoves ? losses / myMoves : 0, mistakes: gameMistakes, opp: g.opp, oppRating: g.oppRating });
    done++;
  }
  onProgress(done, sample.length, null);
  const list = [...mistakes.values()].sort((a, b) => (b.count * b.drop) - (a.count * a.drop));
  return { mistakes: list, perGame, scanned: done, date: Date.now(), depth, maxPly };
}

// Build coaching insights from everything we know.
export function coachInsights({ stats, firsts, check, scan, games }) {
  const out = [];
  if (!games || !games.length) return out;
  const minN = Math.max(5, Math.round(games.length * 0.03));

  for (const [color, list] of [['w', stats.white], ['b', stats.black]]) {
    const tot = stats.totals[color];
    const avg = pct(tot);
    const big = list.filter(o => o.n >= minN);
    const worst = [...big].sort((a, b) => pct(a) - pct(b))[0];
    const best = [...big].sort((a, b) => pct(b) - pct(a))[0];
    const colName = color === 'w' ? 'White' : 'Black';
    if (worst && pct(worst) < avg - 5) {
      out.push({ kind: 'weak', priority: (avg - pct(worst)) * Math.log(worst.n + 1), color, family: worst.family,
        title: `Weak spot as ${colName}: ${worst.family}`,
        text: `You score ${pct(worst)}% in ${worst.n} games here — below your ${avg}% average as ${colName}. Study a solid line and drill it.` });
    }
    if (best && pct(best) > avg + 5 && best !== worst) {
      out.push({ kind: 'strong', priority: 5, color, family: best.family,
        title: `Your weapon as ${colName}: ${best.family}`,
        text: `${pct(best)}% score over ${best.n} games. Keep playing it and deepen your knowledge of the main lines.` });
    }
    // too many different openings?
    if (list.length > 12 && list.slice(0, 3).reduce((s, o) => s + o.n, 0) < tot.n * 0.5) {
      out.push({ kind: 'focus', priority: 6, color,
        title: `Narrow down your ${colName} repertoire`,
        text: `You reached ${list.length} different openings as ${colName}. Choosing one main system and learning it well usually gains rating faster.` });
    }
  }

  if (check && check.deviations.length) {
    const d = check.deviations[0];
    out.push({ kind: 'deviation', priority: 8 + d.count, data: d,
      title: `You leave your repertoire with ${d.played}`,
      text: `${d.count} game(s) where you played ${d.played} instead of ${d.expected.join(' / ')}. Drill this position.` });
  }
  if (check && check.gaps.length) {
    const g = check.gaps[0];
    out.push({ kind: 'gap', priority: 6 + g.count, data: g,
      title: `Repertoire gap: opponents play ${g.played}`,
      text: `${g.count} opponent(s) played ${g.played} where your repertoire only covers ${g.known.join(' / ')}. Prepare an answer.` });
  }
  if (scan && scan.mistakes.length) {
    const repeated = scan.mistakes.filter(m => m.count > 1);
    const m = repeated[0] || scan.mistakes[0];
    out.push({ kind: 'mistake', priority: 10 + m.count * 3, data: m,
      title: repeated.length ? `Repeated opening ${m.type}: ${m.played}` : `Opening ${m.type}: ${m.played}`,
      text: `${m.count > 1 ? `You played this ${m.count} times.` : ''} Better was ${m.best}. Add it to your drills so it never happens again.` });
    const early = scan.mistakes.filter(x => x.type === 'blunder' && x.ply < 16).length;
    if (early >= 3) out.push({ kind: 'tactics', priority: 9, title: 'Early blunders',
      text: `${early} blunders in the first 8 moves of your scanned games. Before every move ask: what does my opponent's last move attack? Is any of my pieces undefended?` });
  }
  return out.sort((a, b) => b.priority - a.priority);
}
