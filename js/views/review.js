// Game Review: run Stockfish over a whole game (one of your chess.com games or a pasted PGN),
// label every move (best ... blunder), show the better move and an evaluation graph.
import { Chess } from '../../vendor/chess.js';
import { Board } from '../board.js';
import { h, toast, moveSound } from '../ui.js';
import { state } from '../state.js';
import { settings } from '../settings.js';
import { engine, scoreCp, winChance } from '../engine.js';
import { idbGet, idbSet } from '../idb.js';
import { fetchGamePgn, pgnToSans } from '../chesscom.js';
import { libraryIndex, fenKey, addMistakeCard } from '../repertoire.js';
import { createEvalBar, fmtEval } from '../evals.js';
import { track } from '../track.js';

// label, symbol, colour. Thresholds = expected points lost (0..1) by the move.
export const CLASSES = {
  book:       { label: 'Book',       sym: '📖', color: '#a88865' },
  best:       { label: 'Best',       sym: '★',  color: '#81b64c' },
  excellent:  { label: 'Excellent',  sym: '!',  color: '#5c9e31' },
  good:       { label: 'Good',       sym: '✓',  color: '#7f9c74' },
  inaccuracy: { label: 'Inaccuracy', sym: '?!', color: '#e6b422' },
  mistake:    { label: 'Mistake',    sym: '?',  color: '#e58f2a' },
  blunder:    { label: 'Blunder',    sym: '??', color: '#d9412e' },
};
const ORDER = ['book', 'best', 'excellent', 'good', 'inaccuracy', 'mistake', 'blunder'];
const BAD = new Set(['inaccuracy', 'mistake', 'blunder']);

function classify(loss) {
  if (loss < 0.02) return 'excellent';
  if (loss < 0.05) return 'good';
  if (loss < 0.10) return 'inaccuracy';
  if (loss < 0.20) return 'mistake';
  return 'blunder';
}
// Lichess-style move accuracy from the drop in winning percentage.
const moveAccuracy = lossPct => Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * lossPct) - 3.1669));
const pointsWhite = cp => (winChance(cp) + 1) / 2;
const uciToSan = (fen, uci) => {
  try { return new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' }).san; } catch { return uci; }
};

function parseHeaders(pgn) {
  const o = {};
  for (const m of pgn.matchAll(/^\[(\w+) "([^"]*)"\]/gm)) o[m[1]] = m[2];
  return o;
}

// PGN -> { headers, sans, fens, moves }
function replay(pgn) {
  const headers = parseHeaders(pgn);
  if (headers.SetUp === '1' || headers.FEN) throw new Error('Games from a custom start position cannot be reviewed.');
  const chess = new Chess();
  const fens = [chess.fen()], moves = [];
  for (const san of pgnToSans(pgn, 1000)) {
    let mv;
    try { mv = chess.move(san); } catch { break; }
    moves.push(mv); fens.push(chess.fen());
  }
  if (!moves.length) throw new Error('No moves found in this PGN.');
  return { headers, fens, moves };
}

// Engine evaluation of one position, White's point of view.
async function evalPos(fen, depth) {
  const c = new Chess(fen);
  if (c.isCheckmate()) return { cp: c.turn() === 'w' ? -10000 : 10000, best: null, pv: [] };
  if (c.isDraw() || c.isStalemate()) return { cp: 0, best: null, pv: [] };
  const r = await engine.analyse(fen, depth, { cache: false, fresh: true });
  let cp = scoreCp(r);
  if (r.mate == null) cp -= 30; // this Stockfish build slightly over-rates the side to move
  return { cp: c.turn() === 'w' ? cp : -cp, best: r.best, pv: r.pv || [] };
}

async function analyseGame(game, depth, onProgress, isCancelled) {
  const key = `review2:${game.id}:${depth}`; // review2: deterministic engine runs
  const cached = await idbGet('evals', key).catch(() => null);
  if (cached) { onProgress(cached.evals.length, cached.evals.length, cached.evals); return cached.evals; }
  const evals = [];
  for (let i = 0; i < game.fens.length; i++) {
    if (isCancelled()) return null;
    evals.push(await evalPos(game.fens[i], depth));
    onProgress(i + 1, game.fens.length, evals);
  }
  idbSet('evals', key, { evals, at: Date.now() }).catch(() => {});
  return evals;
}

// Turn evaluations into per-move verdicts.
// Opening theory for "Book" moves: library lines, but not the trap lines (those contain bad moves on purpose).
function bookHas(fen, san) {
  const e = libraryIndex().get(fenKey(fen))?.get(san);
  return !!e && e.lines.some(id => !id.startsWith('trap-'));
}

function judge(game, evals) {
  let inBook = true;
  return game.moves.map((mv, i) => {
    if (!evals[i] || !evals[i + 1]) return null;
    const white = i % 2 === 0;
    const before = evals[i], after = evals[i + 1];
    const pBefore = white ? pointsWhite(before.cp) : 1 - pointsWhite(before.cp);
    const pAfter = white ? pointsWhite(after.cp) : 1 - pointsWhite(after.cp);
    const loss = Math.max(0, pBefore - pAfter);
    const uci = mv.from + mv.to + (mv.promotion || '');
    inBook = inBook && i < 30 && bookHas(game.fens[i], mv.san);
    let cls = inBook ? 'book' : before.best === uci ? 'best' : classify(loss);
    if (cls !== 'book' && cls !== 'best' && loss < 0.005) cls = 'excellent';
    return {
      cls, loss, acc: Math.min(CLASS_CAP[cls] ?? 100, moveAccuracy(loss * 100)), white,
      bestSan: before.best && before.best !== uci ? uciToSan(game.fens[i], before.best) : null,
      bestUci: before.best, pv: before.pv,
    };
  });
}

// Game accuracy, strict version of the Lichess method:
//  - each move gets an accuracy from the drop in winning chances, capped by its class
//    (an inaccuracy can never score above 60, a mistake above 35, a blunder above 10);
//  - the game score is the average of a volatility-weighted mean (critical moments count more)
//    and the harmonic mean (one very bad move pulls the score down a lot).
const CLASS_CAP = { inaccuracy: 60, mistake: 35, blunder: 10 };
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const stdev = a => { const m = mean(a); return Math.sqrt(mean(a.map(x => (x - m) ** 2))); };

export function gameAccuracy(verdicts, evals) {
  const win = evals.map(e => e ? pointsWhite(e.cp) * 100 : 50);
  const w = Math.max(2, Math.min(8, Math.round(verdicts.length / 10)));
  const out = {};
  for (const side of ['w', 'b']) {
    const accs = [], weights = [];
    verdicts.forEach((v, i) => {
      if (!v || v.cls === 'book' || v.white !== (side === 'w')) return;
      const window = win.slice(Math.max(0, i + 2 - w), Math.max(i + 2, w));
      accs.push(Math.max(1, v.acc));
      weights.push(Math.max(0.5, Math.min(12, stdev(window))));
    });
    if (!accs.length) { out[side] = null; continue; }
    const weighted = accs.reduce((s, a, k) => s + a * weights[k], 0) / weights.reduce((s, x) => s + x, 0);
    const harmonic = accs.length / accs.reduce((s, a) => s + 1 / a, 0);
    out[side] = (weighted + harmonic) / 2;
  }
  return out;
}

function summary(verdicts, evals) {
  const out = { w: { n: {} }, b: { n: {} } };
  for (const v of verdicts) if (v) { const s = out[v.white ? 'w' : 'b']; s.n[v.cls] = (s.n[v.cls] || 0) + 1; }
  const acc = gameAccuracy(verdicts, evals);
  out.w.accuracy = acc.w; out.b.accuracy = acc.b;
  return out;
}

// ---------------------------------------------------------------- page
export function renderReview(root, params) {
  root.append(h('div.page-head', h('a.back', { href: '#/games?tab=review' }, '← Games & Review'), h('h1', '🔍 Game Review')));
  if (params.g || params.src === 'paste') return reviewPage(root, params);
  return pickerPage(root);
}

export function pickerPage(root) {
  const games = state.games || [];
  const card = h('div.card');
  root.append(h('p.muted', 'Pick a game: Stockfish checks every move, shows your best moves, inaccuracies, mistakes and blunders, and what you should have played instead.'), card);
  if (!state.username) {
    card.append(h('p', 'Connect your chess.com account on the Coach page to pick one of your games here.'), h('a.btn.primary', { href: '#/coach' }, 'Connect chess.com'));
  } else if (!games.length) {
    card.append(h('p.muted', state.loading ? 'Loading your games…' : 'No games loaded yet. Open the Coach page to load your chess.com games.'));
  } else {
    card.append(h('h2', `Your recent games (${state.username})`));
    const tb = h('tbody');
    for (const g of games.slice(0, 300)) {
      tb.append(h('tr.clickable', { onclick: () => { location.hash = '#/review?g=' + encodeURIComponent(g.url); } },
        h('td', h('span.res', { class: g.result === 1 ? 'w' : g.result === 0 ? 'l' : 'd' }, g.result === 1 ? 'W' : g.result === 0 ? 'L' : 'D'), ' ', h('span.side-dot', { class: g.color })),
        h('td.muted', new Date(g.end * 1000).toLocaleDateString()),
        h('td', g.timeClass),
        h('td', g.opp, h('span.muted', ` (${g.oppRating})`)),
        h('td', g.family),
        h('td', h('span.btn.sm.primary', 'Review'))));
    }
    card.append(h('div.table-wrap', h('table.data', h('thead', h('tr', ['', 'Date', 'Type', 'Opponent', 'Opening', ''].map(c => h('th', c)))), tb)));
  }
  const ta = h('textarea.pgn-input', { rows: 6, placeholder: '[Event "..."]\n1. e4 e5 2. Nf3 Nc6 ...' });
  root.append(h('div.card', h('h2', 'Or paste a PGN'),
    h('p.small.muted', 'From chess.com: open a game → Share → PGN → Copy. Lichess and other sites work too.'),
    ta, h('div.btn-row', h('button.btn.primary', { onclick: () => {
      if (!ta.value.trim()) return toast('Paste a PGN first', 'bad');
      sessionStorage.setItem('otc.reviewPgn', ta.value);
      location.hash = '#/review?src=paste&t=' + Date.now();
    } }, 'Review this game'))));
}

function reviewPage(root, params) {
  let cancelled = false, board = null, keyHandler = null;
  const body = h('div', h('div.card', h('p', h('span.spinner'), ' Loading the game…')));
  root.append(body);

  (async () => {
    let meta, pgn, myColor = 'w';
    try {
      if (params.src === 'paste') {
        pgn = sessionStorage.getItem('otc.reviewPgn') || '';
        meta = { id: 'paste:' + hash(pgn) };
      } else {
        const url = params.g;
        const g = (state.allGames || state.games || []).find(x => x.url === url);
        if (!g) throw new Error('This game is not in your loaded games. Open My Games or the Coach page first.');
        myColor = g.color;
        meta = { id: url, url, game: g };
        pgn = await fetchGamePgn(state.username, g);
      }
      const game = { ...meta, ...replay(pgn) };
      if (params.src === 'paste') {
        const me = (state.username || '').toLowerCase();
        myColor = me && (game.headers.Black || '').toLowerCase() === me ? 'b' : 'w';
      }
      if (cancelled) return;
      track('review', { src: params.src || 'chesscom', plies: game.moves.length });
      body.innerHTML = '';
      ({ board, keyHandler } = buildReview(body, game, myColor, () => cancelled));
    } catch (e) {
      body.innerHTML = '';
      body.append(h('div.card', h('p.feedback.bad', e.message || String(e)), h('a.btn', { href: '#/games?tab=review' }, '← Pick another game')));
    }
  })();

  return () => { cancelled = true; board?.destroy(); if (keyHandler) window.removeEventListener('keydown', keyHandler); };
}

function hash(s) { let x = 0; for (let i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) | 0; return (x >>> 0).toString(36); }

function buildReview(root, game, myColor, isCancelled) {
  const H = game.headers;
  const depthSel = h('select', { title: 'How deep Stockfish looks. Deeper = more accurate but slower.', onchange: () => { settings.set('reviewDepth', +depthSel.value); location.reload(); } },
    [[12, 'Fast'], [14, 'Normal'], [16, 'Deep (slow)']].map(([v, l]) => h('option', { value: v, selected: (settings.get('reviewDepth') || 14) === v }, l)));
  const depth = settings.get('reviewDepth') || 14;

  const players = h('div.review-players',
    h('span', h('span.side-dot.w'), ' ', h('b', H.White || 'White'), H.WhiteElo ? h('span.muted', ` (${H.WhiteElo})`) : ''),
    h('span.muted', ` ${H.Result || ''} `),
    h('span', h('span.side-dot.b'), ' ', h('b', H.Black || 'Black'), H.BlackElo ? h('span.muted', ` (${H.BlackElo})`) : ''));
  const progress = h('div.review-progress', h('div.bar', h('div')), h('span.small.muted', 'Analysing…'));
  root.append(h('div.card.toolbar', players, h('div.grow'), game.url ? h('a.btn.sm', { href: game.url, target: '_blank', rel: 'noopener' }, 'chess.com ↗') : null,
    h('label.small.muted', 'Engine: ', depthSel), h('a.btn.sm', { href: '#/games?tab=review' }, '← Other games')));

  const boardEl = h('div.board-host');
  const bar = createEvalBar();
  const panel = h('div.panel.review-panel');
  root.append(h('div.board-layout.with-eval', h('div.board-col', bar.el, boardEl), panel));
  const board = new Board(boardEl, { orientation: myColor === 'b' ? 'black' : 'white' });
  board.interactive = false; board.movableColor = null;
  bar.setOrientation(myColor === 'b' ? 'black' : 'white');
  const badge = h('div.move-badge');
  board.boardEl.append(badge);

  const sumEl = h('div.review-summary');
  const explain = h('div.review-explain');
  const graph = h('div.eval-graph');
  const list = h('div.review-moves');
  const nav = h('div.btn-row.review-nav',
    h('button.btn', { title: 'Start (Home)', onclick: () => go(0) }, '⏮'),
    h('button.btn', { title: 'Previous (←)', onclick: () => go(ply - 1) }, '◀'),
    h('button.btn', { title: 'Next (→)', onclick: () => go(ply + 1) }, '▶'),
    h('button.btn', { title: 'End (End)', onclick: () => go(game.moves.length) }, '⏭'),
    h('button.btn', { onclick: () => nextBad() }, `Next mistake of mine ⏩`));
  panel.append(progress, sumEl, graph, nav, explain, list);

  let ply = 0, evals = [], verdicts = [];

  const keyHandler = e => {
    if (/input|textarea|select/i.test(document.activeElement?.tagName || '')) return;
    if (e.key === 'ArrowLeft') { go(ply - 1); e.preventDefault(); }
    if (e.key === 'ArrowRight') { go(ply + 1); e.preventDefault(); }
    if (e.key === 'Home') go(0);
    if (e.key === 'End') go(game.moves.length);
  };
  window.addEventListener('keydown', keyHandler);

  function nextBad() {
    const mine = (i) => (i % 2 === 0) === (myColor === 'w');
    for (let i = ply; i < verdicts.length; i++) if (verdicts[i] && BAD.has(verdicts[i].cls) && mine(i) && i + 1 > ply) return go(i + 1);
    for (let i = 0; i < verdicts.length; i++) if (verdicts[i] && BAD.has(verdicts[i].cls) && mine(i)) return go(i + 1);
    toast('No inaccuracies, mistakes or blunders by you (so far)', 'good');
  }

  function go(p, { sound = true } = {}) {
    ply = Math.max(0, Math.min(game.moves.length, p));
    const mv = game.moves[ply - 1];
    const fen = game.fens[ply];
    const c = new Chess(fen);
    board.setPosition(fen, { lastMove: mv ? [mv.from, mv.to] : null, check: c.inCheck() ? findKing(c) : null });
    if (sound && mv) moveSound(mv.san);
    const v = verdicts[ply - 1];
    const arrows = [];
    if (v?.bestSan && v.bestUci) arrows.push({ from: v.bestUci.slice(0, 2), to: v.bestUci.slice(2, 4), color: 'green' });
    board.setArrows(arrows);
    // icon on the moved piece
    if (mv && v) {
      const { x, y } = board.sqToXY(mv.to);
      Object.assign(badge.style, { display: 'flex', left: `calc(${(x + 1) * 12.5}% - 28px)`, top: `calc(${y * 12.5}% + 2px)`, background: CLASSES[v.cls].color });
      badge.textContent = CLASSES[v.cls].sym;
    } else badge.style.display = 'none';
    if (evals[ply]) bar.set(evals[ply].cp);
    drawExplain();
    drawList();
    drawGraph();
  }

  function findKing(c) {
    const turn = c.turn();
    for (const row of c.board()) for (const sq of row) if (sq && sq.type === 'k' && sq.color === turn) return sq.square;
    return null;
  }

  function moveName(i) { return `${Math.floor(i / 2) + 1}${i % 2 === 0 ? '.' : '…'} ${game.moves[i].san}`; }

  function drawExplain() {
    explain.innerHTML = '';
    if (ply === 0) { explain.append(h('p.muted', 'Starting position. Use ▶ or the → key to step through the game, or click a move.')); return; }
    const i = ply - 1, v = verdicts[i], mv = game.moves[i];
    if (!v) { explain.append(h('p.muted', h('span.spinner'), ` ${moveName(i)}: still analysing…`)); return; }
    const C = CLASSES[v.cls];
    const who = (i % 2 === 0) === (myColor === 'w') ? 'You' : 'Your opponent';
    const evAfter = evals[ply]?.cp;
    const text = {
      book: 'is a book move: standard opening theory.',
      best: 'is the best move! ★',
      excellent: 'is an excellent move.',
      good: 'is a good move.',
      inaccuracy: 'is an inaccuracy.',
      mistake: 'is a mistake.',
      blunder: 'is a blunder.',
    }[v.cls];
    explain.append(h('div.verdict', h('span.cls-ico', { style: { background: C.color } }, C.sym), h('b', ` ${moveName(i)} `), text));
    if (evAfter != null) explain.append(h('p.small', `Evaluation after the move: `, h('b', fmtEval(evAfter)), ` (${who === 'You' ? 'played by you' : 'played by your opponent'})`));
    if (v.bestSan && v.cls !== 'book') {
      const pvSans = pvToSans(game.fens[i], v.pv).slice(0, 6);
      explain.append(h('p', '✅ Best was ', h('b.best-move', v.bestSan), evals[i] ? h('span.muted', ` (${fmtEval(evals[i].cp)})`) : '', pvSans.length > 1 ? h('span.small.muted', ` → ${pvSans.join(' ')}`) : ''));
      if (BAD.has(v.cls)) explain.append(h('p.small.muted', `This move lost about ${Math.round(v.loss * 100)}% of the winning chances.`));
      if (BAD.has(v.cls) && v.cls !== 'inaccuracy' && who === 'You') {
        explain.append(h('button.btn.sm', { onclick: e => {
          const ok = addMistakeCard({ fen: game.fens[i], best: v.bestSan, bestUci: v.bestUci, played: mv.san, color: myColor, family: game.game?.family || 'My games', type: v.cls, count: 1, pv: v.pv || [] });
          toast(ok ? 'Added to My Drills (in the menu): you will practise finding the best move here' : 'Already in My Drills', 'good');
          e.target.disabled = true;
        } }, '🎯 Practise this position'));
      }
    }
    explain.append(h('a.small', { href: `#/explorer?fen=${encodeURIComponent(game.fens[ply])}` }, 'Analyse this position in the Explorer →'));
  }

  function pvToSans(fen, pv) {
    const c = new Chess(fen), out = [];
    for (const u of pv || []) { try { out.push(c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }).san); } catch { break; } }
    return out;
  }

  function drawList() {
    list.innerHTML = '';
    for (let i = 0; i < game.moves.length; i += 2) {
      const cell = j => {
        if (j >= game.moves.length) return h('span');
        const v = verdicts[j];
        return h('button.rv-move', { class: ply === j + 1 ? 'on' : '', onclick: () => go(j + 1) },
          game.moves[j].san, v && v.cls !== 'good' && v.cls !== 'excellent' ? h('span.rv-sym', { style: { color: CLASSES[v.cls].color } }, ' ' + CLASSES[v.cls].sym) : '');
      };
      list.append(h('span.rv-num', `${i / 2 + 1}.`), cell(i), cell(i + 1));
    }
    const on = list.querySelector('.on');
    if (on) list.scrollTop = Math.max(0, on.offsetTop - list.clientHeight / 2);
  }

  function drawSummary() {
    const s = summary(verdicts, evals);
    const col = (side, name) => h('div.rs-col',
      h('div.rs-name', h('span.side-dot', { class: side }), ' ', name, side === myColor ? h('span.chip', 'you') : ''),
      h('div.rs-acc', s[side].accuracy == null ? '–' : s[side].accuracy.toFixed(1)), h('div.small.muted', 'accuracy'));
    const rows = ORDER.map(k => h('div.rs-row',
      h('span.rs-n', s.w.n[k] || 0), h('span.rs-label', h('span.cls-ico.sm', { style: { background: CLASSES[k].color } }, CLASSES[k].sym), ' ', CLASSES[k].label), h('span.rs-n', s.b.n[k] || 0)));
    sumEl.innerHTML = '';
    sumEl.append(h('div.rs-head', col('w', H.White || 'White'), col('b', H.Black || 'Black')), h('div.rs-table', rows));
  }

  // Evaluation graph: White's winning chances over the game (area), dots on mistakes and blunders.
  function drawGraph() {
    const n = game.moves.length, W = 600, HH = 90;
    const x = i => (i / Math.max(1, n)) * W;
    const y = cp => HH - (pointsWhite(cp) * HH);
    const pts = evals.map((e, i) => `${x(i).toFixed(1)},${y(e.cp).toFixed(1)}`);
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${HH}`); svg.setAttribute('preserveAspectRatio', 'none');
    let inner = `<rect width="${W}" height="${HH}" class="eg-bg"/>`;
    if (pts.length > 1) inner += `<polygon class="eg-area" points="0,${HH} ${pts.join(' ')} ${x(evals.length - 1).toFixed(1)},${HH}"/>`;
    inner += `<line x1="0" x2="${W}" y1="${HH / 2}" y2="${HH / 2}" class="eg-mid"/>`;
    inner += `<line x1="${x(ply)}" x2="${x(ply)}" y1="0" y2="${HH}" class="eg-cur"/>`;
    svg.innerHTML = inner;
    graph.innerHTML = '';
    graph.append(svg);
    // dots as HTML so they stay round when the graph stretches
    verdicts.forEach((v, i) => {
      if (!v || !(v.cls === 'mistake' || v.cls === 'blunder') || !evals[i + 1]) return;
      graph.append(h('span.eg-dot', { title: `${moveName(i)} ${CLASSES[v.cls].label}`, style: { left: (x(i + 1) / W * 100) + '%', top: (y(evals[i + 1].cp) / HH * 100) + '%', background: CLASSES[v.cls].color } }));
    });
    const tip = h('div.eg-tip');
    graph.append(tip);
    graph.onmousemove = e => {
      const r = graph.getBoundingClientRect();
      const i = Math.round((e.clientX - r.left) / r.width * n);
      if (!evals[i]) { tip.style.display = 'none'; return; }
      tip.style.display = 'block';
      tip.style.left = Math.min(r.width - 120, Math.max(0, e.clientX - r.left - 60)) + 'px';
      tip.textContent = i === 0 ? `Start: ${fmtEval(evals[0].cp)}` : `${moveName(i - 1)}: ${fmtEval(evals[i].cp)}${verdicts[i - 1] ? ' · ' + CLASSES[verdicts[i - 1].cls].label : ''}`;
    };
    graph.onmouseleave = () => { tip.style.display = 'none'; };
    graph.onclick = e => {
      const r = graph.getBoundingClientRect();
      go(Math.round((e.clientX - r.left) / r.width * n));
    };
  }

  go(0, { sound: false });
  analyseGame(game, depth, (done, total, ev) => {
    evals = ev.slice();
    verdicts = judge(game, evals);
    progress.querySelector('.bar > div').style.width = Math.round(done / total * 100) + '%';
    progress.querySelector('span').textContent = done < total ? `Analysing move ${Math.max(1, done - 1)} of ${total - 1}…` : 'Analysis complete ✓';
    if (done === total) progress.classList.add('done');
    drawSummary();
    drawList(); drawGraph();
    if (evals[ply]) bar.set(evals[ply].cp);
    if (done >= ply + 1) drawExplain();
  }, isCancelled).catch(e => { progress.querySelector('span').textContent = 'Analysis failed: ' + e.message; });

  return { board, keyHandler };
}
