// Opening lines, the user's repertoire, and spaced-repetition progress.
import { Chess } from '../vendor/chess.js';
import { OPENINGS } from './data/openings.js';
import { pstore, settings } from './settings.js';
import { track } from './track.js';
import { isGuest, GUEST_OPENINGS } from './access.js';

export const fenKey = fen => fen.split(' ').slice(0, 4).join(' ');

function parsePgnText(pgn) {
  const moves = [];
  const re = /\{([^}]*)\}|(\S+)/g;
  let m;
  const chess = new Chess();
  while ((m = re.exec(pgn))) {
    if (m[1] !== undefined) {
      if (moves.length) moves[moves.length - 1].comment = (moves[moves.length - 1].comment ? moves[moves.length - 1].comment + ' ' : '') + m[1].trim();
      continue;
    }
    const tok = m[2];
    if (/^\d+\.+$/.test(tok) || /^(1-0|0-1|1\/2-1\/2|\*)$/.test(tok)) continue;
    const before = chess.fen();
    let mv;
    try { mv = chess.move(tok); } catch { console.warn('Illegal move in library:', tok, pgn); break; }
    moves.push({ san: mv.san, from: mv.from, to: mv.to, promotion: mv.promotion, before, after: chess.fen(), color: mv.color });
  }
  return moves;
}

// Build all lines once.
const LINES = [];
const LINE_BY_ID = {};
for (const op of OPENINGS) {
  op.lineIds = [];
  op.lines.forEach((l, i) => {
    const id = `${op.id}#${i}`;
    const line = { id, opening: op, name: l.name, goal: l.goal || '', side: op.side, moves: parsePgnText(l.pgn) };
    LINES.push(line); LINE_BY_ID[id] = line; op.lineIds.push(id);
  });
}

export const getOpenings = () => OPENINGS;
export const getOpening = id => OPENINGS.find(o => o.id === id);
export const getLines = () => LINES;
export const getLine = id => LINE_BY_ID[id];

// ---------- Repertoire selection ----------
export function getRepertoireIds() {
  if (isGuest()) return GUEST_OPENINGS.filter(id => OPENINGS.some(o => o.id === id));
  const ids = pstore.get('repertoire', null);
  if (ids) return ids;
  return OPENINGS.filter(o => o.starter).map(o => o.id);
}
export function setRepertoireIds(ids) { pstore.set('repertoire', [...new Set(ids)]); }
export function inRepertoire(id) { return getRepertoireIds().includes(id); }
export function toggleRepertoire(id) {
  if (isGuest()) return; // guests always train the free openings
  const ids = getRepertoireIds();
  setRepertoireIds(ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]);
}
export function repertoireLines() {
  const ids = new Set(getRepertoireIds());
  return LINES.filter(l => ids.has(l.opening.id) && l.opening.category !== 'traps');
}

// Index: fenKey -> { mine: Set(san), lines: Set(lineId) } for positions where it's `color` to move.
export function repertoireIndex(color) {
  const idx = new Map();
  for (const l of repertoireLines()) {
    if (l.side !== color) continue;
    for (const mv of l.moves) {
      const k = fenKey(mv.before);
      if (!idx.has(k)) idx.set(k, { mine: new Set(), theirs: new Set(), lines: new Set() });
      const e = idx.get(k);
      (mv.color === color ? e.mine : e.theirs).add(mv.san);
      e.lines.add(l.id);
    }
  }
  return idx;
}

// Library-wide index (all openings, both sides) for naming positions / explorer.
let LIB_INDEX = null;
export function libraryIndex() {
  if (LIB_INDEX) return LIB_INDEX;
  LIB_INDEX = new Map();
  for (const l of LINES) {
    l.moves.forEach((mv, i) => {
      const k = fenKey(mv.before);
      if (!LIB_INDEX.has(k)) LIB_INDEX.set(k, new Map());
      const m = LIB_INDEX.get(k);
      if (!m.has(mv.san)) m.set(mv.san, { san: mv.san, lines: [], comment: mv.comment });
      m.get(mv.san).lines.push(l.id);
      if (!m.get(mv.san).comment && mv.comment) m.get(mv.san).comment = mv.comment;
    });
  }
  return LIB_INDEX;
}

// Find the library line that best matches a SAN sequence (longest common prefix).
export function matchLine(sans, { side = null, onlyRepertoire = false } = {}) {
  let best = null, bestLen = 0;
  const pool = onlyRepertoire ? repertoireLines() : LINES;
  for (const l of pool) {
    if (side && l.side !== side) continue;
    if (l.opening.category === 'traps') continue;
    let n = 0;
    while (n < l.moves.length && n < sans.length && l.moves[n].san === sans[n]) n++;
    if (n > bestLen) { bestLen = n; best = l; }
  }
  return best ? { line: best, depth: bestLen } : null;
}

// ---------- Spaced repetition (SM-2 lite) ----------
const DAY = 86400000;

// ---------- review schedule (adjustable in Settings) ----------
export const SRS_GROWTH = { slow: 0.75, normal: 1, fast: 1.25 };
export function srsConfig() {
  const first = Math.max(1, +settings.get('srsFirst') || 1);
  return {
    first,
    second: Math.max(first, +settings.get('srsSecond') || 3),
    growth: SRS_GROWTH[settings.get('srsGrowth')] || 1,
    retry: Math.max(1, +settings.get('srsRetry') || 10),
    max: Math.max(7, +settings.get('srsMax') || 180),
  };
}
// Days until the next review after a perfect practice. `ease` starts at 2.5 for every line,
// grows a little with each perfect practice and drops after mistakes (max 3.0, min 1.3).
export function nextInterval(interval, ease, cfg = srsConfig()) {
  if (!interval) return cfg.first;
  if (interval < cfg.second) return cfg.second;
  return Math.min(cfg.max, Math.max(interval + 1, Math.round(interval * Math.max(1.3, ease * cfg.growth))));
}
// The gaps a line gets if every practice is perfect, e.g. [1, 3, 8, 20, 52].
export function srsPreview(n = 6, cfg = srsConfig()) {
  const out = []; let iv = 0, ease = 2.5;
  for (let i = 0; i < n; i++) { iv = nextInterval(iv, ease, cfg); ease = Math.min(3, ease + 0.05); out.push(iv); }
  return out;
}
export const fmtDays = d => d < 1 ? `${Math.round(d * 24 * 60)} min` : d === 1 ? '1 day' : d < 60 ? `${d} days` : d < 365 ? `${Math.round(d / 30)} months` : `${Math.round(d / 365 * 10) / 10} years`;
export const fmtMinutes = m => m < 60 ? `${m} minutes` : m < 1440 ? `${m / 60} hour${m === 60 ? '' : 's'}` : `${m / 1440} day${m === 1440 ? '' : 's'}`;
export function getProgress() { return pstore.get('progress', {}); }
// the menu badges listen for this to update without a page reload
const changed = () => window.dispatchEvent(new Event('oc-progress'));
function saveProgress(p) { pstore.set('progress', p); changed(); }

export function cardState(id) {
  return getProgress()[id] || null;
}

export function recordReview(id, mistakes) {
  track('review', { line: id, mistakes });
  const p = getProgress();
  const s = p[id] || { reps: 0, interval: 0, ease: 2.5, lapses: 0, learned: Date.now() };
  const now = Date.now();
  const cfg = srsConfig();
  if (mistakes === 0) {
    s.reps += 1;
    s.interval = nextInterval(s.interval, s.ease, cfg);
    s.ease = Math.min(3.0, s.ease + 0.05);
  } else {
    s.lapses += 1;
    s.reps = 0;
    s.interval = 0;
    s.ease = Math.max(1.3, s.ease - 0.2 * Math.min(mistakes, 3));
  }
  s.last = now;
  // interval 0 => due again after the retry delay (10 minutes by default)
  s.due = s.interval === 0 ? now + cfg.retry * 60000 : now + s.interval * DAY;
  p[id] = s;
  saveProgress(p);
  logActivity(mistakes === 0);
  return s;
}

// After "learn" mode: schedule the first test right away (doesn't count as a review).
// How far you are with an opening: lines learned (seen in Learn mode or practised)
// and lines mastered (last practice from memory had no mistakes).
export function openingProgress(op) {
  let learned = 0, mastered = 0;
  for (const id of op.lineIds) {
    const s = cardState(id);
    if (!s) continue;
    learned++;
    if ((s.interval || 0) >= 1) mastered++;
  }
  return { total: op.lineIds.length, learned, mastered };
}

export function markLearned(id) {
  const p = getProgress();
  if (!p[id]) {
    p[id] = { reps: 0, interval: 0, ease: 2.5, lapses: 0, learned: Date.now(), due: Date.now() };
    saveProgress(p);
  }
}

export function isDue(id, now = Date.now()) {
  const s = cardState(id);
  return s && s.due <= now;
}

export function dueLines() {
  const now = Date.now();
  const p = getProgress();
  return repertoireLines().filter(l => p[l.id] && p[l.id].due <= now)
    .sort((a, b) => p[a.id].due - p[b.id].due);
}
export function newLines() {
  const p = getProgress();
  return repertoireLines().filter(l => !p[l.id]);
}
export function lineMastery(id) {
  const s = cardState(id);
  if (!s) return 0;
  return Math.min(1, (s.interval || 0) / 21 + (s.reps ? 0.15 : 0));
}

// ---------- Mistake cards (positions from your own games) ----------
export function getMistakeCards() { return pstore.get('mistakes', []); }
export function saveMistakeCards(c) { pstore.set('mistakes', c); changed(); }
export function addMistakeCard(card) {
  const cards = getMistakeCards();
  const id = 'pos:' + fenKey(card.fen) + '|' + card.best;
  const existing = cards.find(c => c.id === id);
  if (existing) { existing.count = Math.max(existing.count || 1, card.count || 1); saveMistakeCards(cards); return false; }
  cards.push({ ...card, id, added: Date.now() });
  saveMistakeCards(cards);
  return true;
}
export function removeMistakeCard(id) { saveMistakeCards(getMistakeCards().filter(c => c.id !== id)); }
export function dueMistakeCards() {
  const now = Date.now();
  const p = getProgress();
  return getMistakeCards().filter(c => !p[c.id] || p[c.id].due <= now);
}

// ---------- activity / streak ----------
function logActivity(correct) {
  const a = pstore.get('activity', {});
  const d = new Date().toISOString().slice(0, 10);
  a[d] = a[d] || { reviews: 0, correct: 0 };
  a[d].reviews++; if (correct) a[d].correct++;
  pstore.set('activity', a);
}
export function getActivity() { return pstore.get('activity', {}); }
export function streak() {
  const a = getActivity();
  let n = 0;
  const d = new Date();
  if (!a[d.toISOString().slice(0, 10)]) d.setDate(d.getDate() - 1);
  while (a[d.toISOString().slice(0, 10)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
