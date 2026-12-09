// Stockfish (WASM, runs locally in a Web Worker) with an eval cache.
import { idbGet, idbSet } from './idb.js';
import { fenKey } from './repertoire.js';

class Engine {
  constructor() {
    this.worker = null;
    this.queue = Promise.resolve();
    this.ready = null;
  }

  start() {
    if (this.ready) return this.ready;
    this.worker = new Worker('vendor/stockfish/stockfish.js');
    this.listeners = new Set();
    this.worker.onmessage = e => { const line = typeof e.data === 'string' ? e.data : ''; this.listeners.forEach(fn => fn(line)); };
    this.ready = new Promise(res => {
      const fn = l => { if (l === 'uciok') { this.listeners.delete(fn); this.send('setoption name Hash value 32'); this.send('isready'); } };
      const fn2 = l => { if (l === 'readyok') { this.listeners.delete(fn2); res(); } };
      this.listeners.add(fn); this.listeners.add(fn2);
      this.send('uci');
    });
    return this.ready;
  }

  send(cmd) { this.worker.postMessage(cmd); }

  // Evaluate a FEN. Returns { cp, mate, best, pv } from the side-to-move's perspective.
  analyse(fen, depth = 12, { multipv = 1, cache = true, onInfo = null, interruptible = false, isStale = null, searchmoves = null, fresh = false } = {}) {
    const run = async () => {
      if (isStale && isStale()) return null;
      const ck = `${fenKey(fen)}|${depth}|${multipv}|${searchmoves || ''}`;
      if (cache) {
        const hit = await idbGet('evals', ck).catch(() => null);
        if (hit) return hit;
      }
      await this.start();
      this.currentInterruptible = interruptible;
      // fresh: forget earlier searches so the same position always gets the same result
      if (fresh) await this.sync('ucinewgame');
      const result = await new Promise(resolve => {
        const lines = {};
        const fn = l => {
          if (l.startsWith('info') && l.includes(' pv ')) {
            const mpv = +(l.match(/ multipv (\d+)/)?.[1] || 1);
            const d = +(l.match(/ depth (\d+)/)?.[1] || 0);
            const cp = l.match(/ score cp (-?\d+)/);
            const mate = l.match(/ score mate (-?\d+)/);
            const pv = l.split(' pv ')[1].trim().split(' ');
            lines[mpv] = { depth: d, cp: cp ? +cp[1] : null, mate: mate ? +mate[1] : null, pv, best: pv[0] };
            if (onInfo) onInfo(Object.values(lines));
          } else if (l.startsWith('bestmove')) {
            this.listeners.delete(fn);
            const best = l.split(' ')[1];
            const main = lines[1] || { cp: 0, mate: null, pv: [best] };
            resolve({ ...main, best: best === '(none)' ? null : best, lines: Object.values(lines) });
          }
        };
        this.listeners.add(fn);
        this.send(`setoption name MultiPV value ${multipv}`);
        this.send('position fen ' + fen);
        this.send('go depth ' + depth + (searchmoves ? ' searchmoves ' + searchmoves : ''));
      });
      if (cache && (result.depth || 0) >= depth) idbSet('evals', ck, result).catch(() => {});
      return result;
    };
    const p = this.queue.then(run, run);
    this.queue = p.catch(() => {});
    return p;
  }

  // Send a command and wait until the engine has processed it.
  sync(cmd) {
    return new Promise(res => {
      const fn = l => { if (l === 'readyok') { this.listeners.delete(fn); res(); } };
      this.listeners.add(fn);
      this.send(cmd); this.send('isready');
    });
  }

  // Only interrupts searches started with { interruptible: true } (explorer), never a scan.
  stop() { if (this.worker && this.currentInterruptible) this.send('stop'); }
}

export const engine = new Engine();

// Convert an engine score to a single centipawn number (mate = ±10000ish).
export function scoreCp(r) {
  if (!r) return 0;
  if (r.mate != null) return r.mate > 0 ? 10000 - r.mate * 10 : -10000 - r.mate * 10;
  return r.cp ?? 0;
}

// Winning chances (Lichess formula) -> used to judge mistakes fairly at any eval.
export function winChance(cp) {
  const c = Math.max(-1500, Math.min(1500, cp));
  return 2 / (1 + Math.exp(-0.00368208 * c)) - 1;
}

export function formatEval(r, whiteToMove) {
  if (!r) return '';
  const sign = whiteToMove ? 1 : -1;
  if (r.mate != null) return `#${r.mate * sign}`;
  const v = (r.cp * sign) / 100;
  return (v > 0 ? '+' : '') + v.toFixed(1);
}
