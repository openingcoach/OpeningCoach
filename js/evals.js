// Position evaluations for the opening lines + the evaluation bar.
// data/evals.json holds deep engine evaluations (Lichess cloud analysis, else Stockfish) for every
// position of every library line, so the bar is instant and steady. Other positions use the local engine.
import { Chess } from '../vendor/chess.js';
import { engine, scoreCp, winChance } from './engine.js';
import { h } from './ui.js';

const key = fen => fen.split(' ').slice(0, 4).join(' ');
let table = null, loading = null;
export function loadEvals() {
  return loading || (loading = fetch('data/evals.json').then(r => r.json()).then(j => (table = j)).catch(() => (table = {})));
}

// Evaluation in centipawns from WHITE's point of view (mate = ±10000 minus the moves to mate × 10).
export async function evalWhite(fen) {
  await loadEvals();
  const k = table[key(fen)];
  if (k != null) return k;
  const c = new Chess(fen);
  if (c.isCheckmate()) return c.turn() === 'w' ? -10000 : 10000;
  if (c.isDraw()) return 0;
  const r = await engine.analyse(fen, 16);
  let cp = scoreCp(r);
  if (r.mate == null) cp -= 30; // this Stockfish build over-rates the side to move by ~0.3 pawns
  return fen.split(' ')[1] === 'w' ? cp : -cp;
}

const isMate = cp => Math.abs(cp) >= 9000;
export function fmtEval(cp) {
  if (isMate(cp)) return (cp > 0 ? '+' : '-') + 'M' + Math.max(0, Math.round((10000 - Math.abs(cp)) / 10));
  const v = cp / 100;
  return (v > 0 ? '+' : v < 0 ? '' : '') + v.toFixed(1);
}
// Winning chances (0-100) for the side whose point of view `cp` is (Lichess formula).
export const winPct = cp => Math.round(50 + 50 * winChance(cp));

// Plain-language verdict for `side` ('w' / 'b'), given a White-POV evaluation.
export function verdict(cpWhite, side) {
  const cp = side === 'b' ? -cpWhite : cpWhite;
  const a = Math.abs(cp), you = cp > 0;
  if (isMate(cp)) return you ? 'you have a forced checkmate' : 'your opponent has a forced checkmate';
  if (a <= 35) return 'the position is equal';
  const how = a <= 90 ? 'slightly better' : a <= 150 ? 'better' : a <= 300 ? 'clearly better' : 'winning';
  return you ? `you are ${how}` : `your opponent is ${how}`;
}

// One-line summary of where a line leads, for the side that plays it.
export function outcomeText(cpWhite, side) {
  const cp = side === 'b' ? -cpWhite : cpWhite;
  const v = verdict(cpWhite, side);
  return `${fmtEval(cpWhite)}: ${v[0].toUpperCase() + v.slice(1)}. Your winning chances ≈ ${winPct(cp)}%`;
}

// Vertical evaluation bar (white part grows from White's side of the board).
export function createEvalBar() {
  const fill = h('div.fill'), label = h('span.ev');
  const el = h('div.evalbar', { title: 'Engine evaluation (+ = White is better, − = Black is better)' }, fill, label);
  let cp = 0, flipped = false, seq = 0;
  function draw() {
    const white = isMate(cp) ? (cp > 0 ? 100 : 0) : 50 + 50 * winChance(cp);
    fill.style.height = white + '%';
    el.classList.toggle('flipped', flipped);
    el.classList.toggle('black-ahead', cp < 0);
    label.textContent = fmtEval(cp).replace(/^\+/, '');
  }
  draw();
  return {
    el,
    setOrientation(o) { flipped = o === 'black'; draw(); },
    set(v) { cp = v; draw(); },
    // evaluate a position (latest call wins); onValue gets the White-POV value
    async show(fen, onValue) {
      const my = ++seq;
      el.classList.add('busy');
      try {
        const v = await evalWhite(fen);
        if (my !== seq) return;
        cp = v; draw(); onValue?.(v);
      } catch (e) { console.warn(e); }
      finally { if (my === seq) el.classList.remove('busy'); }
    },
  };
}

// Small text version for under the board / phones, where the bar is hidden.
export function evalChip() { return h('div.eval-chip'); }
export function setEvalChip(chip, cpWhite, side) {
  chip.textContent = `📊 ${fmtEval(cpWhite)} · ${verdict(cpWhite, side)}`;
  chip.className = 'eval-chip ' + (Math.abs(cpWhite) <= 35 ? '' : ((side === 'b' ? -cpWhite : cpWhite) > 0 ? 'good' : 'bad'));
}
