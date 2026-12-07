// Puzzle data + per-player puzzle rating/statistics.
// Puzzles come from the Lichess puzzle database (CC0): data/puzzles.json, rows of
// [id, fen, uciMoves, rating, themes, openingFamily]. The FEN is the position BEFORE the
// opponent's move; the first move of the solution is the opponent's, then the player alternates.
import { pstore } from './settings.js';
import { track } from './track.js';

let loading = null;
export function loadPuzzles() {
  if (!loading) {
    loading = fetch('data/puzzles.json').then(r => {
      if (!r.ok) throw new Error('Could not load puzzles (' + r.status + ')');
      return r.json();
    }).then(rows => rows.map(([id, fen, moves, rating, themes, opening]) =>
      ({ id, fen, moves: moves.split(' '), rating, themes: themes ? themes.split(' ') : [], opening })))
      .catch(e => { loading = null; throw e; });
  }
  return loading;
}

export const LEVELS = [
  { id: 'all', label: 'Any difficulty', min: 0, max: 9999 },
  { id: 'beginner', label: 'Beginner (< 1000)', min: 0, max: 999 },
  { id: 'easy', label: 'Easy (1000–1399)', min: 1000, max: 1399 },
  { id: 'medium', label: 'Medium (1400–1799)', min: 1400, max: 1799 },
  { id: 'hard', label: 'Hard (1800–2199)', min: 1800, max: 2199 },
  { id: 'vhard', label: 'Very hard (2200–2599)', min: 2200, max: 2599 },
  { id: 'master', label: 'Master (2600+)', min: 2600, max: 9999 },
];

// theme id -> label. Groups expand to several lichess themes.
export const THEMES = {
  mateIn1: 'Mate in 1', mateIn2: 'Mate in 2', mateIn3plus: 'Mate in 3+', mate: 'Any checkmate',
  fork: 'Fork', pin: 'Pin', skewer: 'Skewer', discoveredAttack: 'Discovered attack', doubleCheck: 'Double check',
  sacrifice: 'Sacrifice', deflection: 'Deflection', attraction: 'Attraction', clearance: 'Clearance',
  interference: 'Interference', intermezzo: 'In-between move', capturingDefender: 'Remove the defender',
  hangingPiece: 'Hanging piece', trappedPiece: 'Trapped piece', xRayAttack: 'X-ray', backRankMate: 'Back-rank mate',
  smotheredMate: 'Smothered mate', kingsideAttack: 'Kingside attack', queensideAttack: 'Queenside attack',
  exposedKing: 'Exposed king', attackingF2F7: 'Attack on f2/f7', quietMove: 'Quiet move', defensiveMove: 'Defensive move',
  zugzwang: 'Zugzwang', advancedPawn: 'Advanced pawn', promotion: 'Promotion', enPassant: 'En passant',
  opening: 'Opening', middlegame: 'Middlegame', endgame: 'Endgame', pawnEndgame: 'Pawn endgame',
  rookEndgame: 'Rook endgame', bishopEndgame: 'Bishop endgame', knightEndgame: 'Knight endgame', queenEndgame: 'Queen endgame',
  long: 'Long (3+ moves)', veryLong: 'Very long (4+ moves)', master: 'From master games',
};
const GROUPS = { mateIn3plus: ['mateIn3', 'mateIn4', 'mateIn5'], long: ['long', 'veryLong'] };
// labels for the raw lichess tags shown after a puzzle is finished
const EXTRA_LABELS = {
  oneMove: 'One move', short: 'Short', crushing: 'Crushing', advantage: 'Advantage', equality: 'Equality',
  mateIn3: 'Mate in 3', mateIn4: 'Mate in 4', mateIn5: 'Mate in 5', masterVsMaster: 'Master vs master',
  superGM: 'Super-GM game', operaMate: "Opera mate", pillsburysMate: "Pillsbury's mate", epauletteMate: 'Epaulette mate',
  hookMate: 'Hook mate', arabianMate: 'Arabian mate', anastasiaMate: "Anastasia's mate", morphysMate: "Morphy's mate",
  bodenMate: "Boden's mate", doubleBishopMate: 'Double-bishop mate', dovetailMate: 'Dovetail mate', swallowstailMate: "Swallow's-tail mate",
  killBoxMate: 'Kill-box mate', vukovicMate: 'Vuković mate', blindSwineMate: 'Blind-swine mate', cornerMate: 'Corner mate',
  triangleMate: 'Triangle mate', balestraMate: 'Balestra mate', queenRookEndgame: 'Queen + rook endgame',
  castling: 'Castling', underPromotion: 'Under-promotion', collinearMove: 'Collinear move',
};
export const themeLabel = t => THEMES[t] || EXTRA_LABELS[t] || t.replace(/([A-Z])/g, ' $1').toLowerCase();
const SKIP_TAGS = new Set(['short', 'long', 'veryLong', 'oneMove', 'crushing', 'advantage', 'equality', 'master', 'masterVsMaster', 'superGM', 'middlegame', 'endgame', 'opening', 'mate']);
// the "interesting" themes of a puzzle (for stats + display)
export const keyThemes = p => p.themes.filter(t => !SKIP_TAGS.has(t));

export function matches(p, { level = 'all', theme = 'any' } = {}) {
  const L = LEVELS.find(l => l.id === level) || LEVELS[0];
  if (p.rating < L.min || p.rating > L.max) return false;
  if (theme && theme !== 'any') {
    const want = GROUPS[theme] || [theme];
    if (!want.some(t => p.themes.includes(t))) return false;
  }
  return true;
}

// ---------- player stats ----------
const DEFAULT = { rating: 1200, n: 0, ok: 0, hist: [], seen: {}, themes: {}, streakBest: 0, chosenStart: false };
export function getStats() { return { ...DEFAULT, ...pstore.get('puzzles', {}) }; }
function save(s) { pstore.set('puzzles', s); }

export function setStartRating(r) { const s = getStats(); if (s.n === 0) { s.rating = r; s.chosenStart = true; save(s); } }

export function expected(user, puzzle) { return 1 / (1 + Math.pow(10, (puzzle - user) / 400)); }
export function kFactor(n) { return Math.max(16, 60 - 2 * n); }
export function ratingDelta(s, puzzleRating, ok) {
  return Math.round(kFactor(s.n) * ((ok ? 1 : 0) - expected(s.rating, puzzleRating)));
}

// Record an attempt. rated=false keeps the rating unchanged (practice/streak).
export function recordAttempt(p, ok, { rated = true } = {}) {
  const s = getStats();
  const delta = rated ? ratingDelta(s, p.rating, ok) : 0;
  s.rating = Math.max(100, s.rating + delta);
  s.n += 1; if (ok) s.ok += 1;
  s.seen[p.id] = ok ? 1 : 0;
  s.hist.push([p.id, p.rating, ok ? 1 : 0, Date.now(), s.rating, rated ? 1 : 0]);
  if (s.hist.length > 600) s.hist = s.hist.slice(-600);
  for (const t of new Set([...keyThemes(p), ...p.themes.filter(t => /^mateIn|endgame$|^opening$|^middlegame$/i.test(t))])) {
    const v = s.themes[t] || [0, 0]; v[1] += 1; if (ok) v[0] += 1; s.themes[t] = v;
  }
  save(s);
  track('puzzle', { id: p.id, rating: p.rating, ok: !!ok, mode: rated ? 'rated' : 'practice', userRating: s.rating });
  return { delta, rating: s.rating };
}
export function saveStreak(n) { const s = getStats(); if (n > s.streakBest) { s.streakBest = n; save(s); return true; } return false; }

export function puzzlesToday() {
  const d0 = new Date(); d0.setHours(0, 0, 0, 0);
  return getStats().hist.filter(x => x[3] >= d0.getTime()).length;
}

// Pick a random puzzle near `target` rating that the player has not seen yet.
export function pickNear(puzzles, target, filter = {}, seen = {}) {
  for (let w = 60; w <= 3200; w *= 1.6) {
    const c = puzzles.filter(p => !(p.id in seen) && Math.abs(p.rating - target) <= w && matches(p, filter));
    if (c.length) return c[Math.floor(Math.random() * c.length)];
  }
  const c = puzzles.filter(p => matches(p, filter));
  return c.length ? c[Math.floor(Math.random() * c.length)] : null;
}
export function pickRandom(puzzles, filter = {}, seen = {}) {
  let c = puzzles.filter(p => !(p.id in seen) && matches(p, filter));
  if (!c.length) c = puzzles.filter(p => matches(p, filter));
  return c.length ? c[Math.floor(Math.random() * c.length)] : null;
}
