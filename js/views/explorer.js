// Free analysis board: library moves, your own games, live Stockfish.
import { Chess } from '../../vendor/chess.js';
import { Board } from '../board.js';
import { h, moveSound, plyLabel, scoreBar } from '../ui.js';
import { libraryIndex, fenKey, getLine } from '../repertoire.js';
import { engine, formatEval, scoreCp } from '../engine.js';
import { state } from '../state.js';
import { pct } from '../analysis.js';

let engineOn = false;

export function renderExplorer(root, params) {
  const startFen = params.fen || new Chess().fen();
  let history = [];   // verbose moves from startFen
  let cursor = 0;
  if (params.play) { try { const c = new Chess(startFen); history.push(c.move(params.play)); cursor = 1; } catch {} }
  // moves=e4 e5 Nf3 ...: start from a game/line, so you can step back and try other moves
  if (params.moves) { const c = new Chess(startFen); for (const san of params.moves.split(' ').filter(Boolean)) { try { history.push(c.move(san)); } catch { break; } } cursor = history.length; }
  if (params.engine === '1') engineOn = true;

  const boardEl = h('div.board-host');
  const evalBar = h('div.evalbar', h('div.fill'), h('span.ev'));
  const side = h('div.panel');
  root.append(h('div.board-layout.with-eval', h('div.board-col', evalBar, boardEl), side));

  const chessAt = () => { const c = new Chess(startFen); for (const m of history.slice(0, cursor)) c.move(m.san); return c; };
  const board = new Board(boardEl, {
    dests: sq => chessAt().moves({ square: sq, verbose: true }).map(m => m.to),
    fen: () => chessAt().fen(),
    onMove: (from, to, promo) => {
      const c = chessAt();
      let mv; try { mv = c.move({ from, to, promotion: promo || 'q' }); } catch { return false; }
      play(mv); return true;
    },
  });
  board.movableColor = 'both';
  const startColor = new Chess(startFen).turn();
  if (params.fen && startColor === 'b' && !params.play) board.setOrientation('black');
  if (params.fen && params.play && startColor === 'b') board.setOrientation('black');
  if (params.side === 'b') board.setOrientation('black');

  function play(mv) {
    history = history.slice(0, cursor);
    history.push(mv); cursor++;
    moveSound(mv.san);
    draw();
  }

  const nameEl = h('div.op-name');
  const movesEl = h('div.movelist.clickable');
  const libEl = h('div');
  const myEl = h('div');
  const myTitle = h('h3', '👤 Your games');
  const engEl = h('div.engine-lines');
  const engToggle = h('label.switch', h('input', { type: 'checkbox', checked: engineOn, onchange: e => { engineOn = e.target.checked; draw(); } }), h('span'), ' Stockfish');
  side.append(
    h('div.train-head', h('h2', 'Explorer'), h('div.grow'), engToggle,
      h('button.btn.icon', { title: 'Flip', onclick: () => { board.flip(); draw(); } }, '⇅'),
      h('button.btn.icon', { title: 'Reset', onclick: () => { history = []; cursor = 0; draw(); } }, '⟲')),
    nameEl, engEl,
    h('div.nav-row', h('button.btn.icon', { onclick: () => { cursor = 0; draw(); } }, '⏮'), h('button.btn.icon', { onclick: () => { cursor = Math.max(0, cursor - 1); draw(); } }, '◀'),
      h('button.btn.icon', { onclick: () => { cursor = Math.min(history.length, cursor + 1); draw(); } }, '▶'), h('button.btn.icon', { onclick: () => { cursor = history.length; draw(); } }, '⏭')),
    movesEl,
    h('h3', '📖 Library moves'), libEl,
    myTitle, myEl,
  );

  let evalToken = 0;
  function draw() {
    const c = chessAt();
    const last = cursor ? history[cursor - 1] : null;
    board.setPosition(c.fen(), { lastMove: last ? [last.from, last.to] : null, check: c.inCheck() ? kingSq(c) : null });
    board.setArrows([]);
    // move list
    movesEl.innerHTML = '';
    const startPly = (new Chess(startFen).moveNumber() - 1) * 2 + (startColor === 'b' ? 1 : 0);
    history.forEach((m, i) => movesEl.append(h('span.mv', { class: i === cursor - 1 ? 'cur' : '', onclick: () => { cursor = i + 1; draw(); } }, plyLabel(startPly + i, m.san))));
    if (!history.length) movesEl.append(h('span.muted.small', 'Make moves on the board.'));
    // library
    const lib = libraryIndex().get(fenKey(c.fen()));
    libEl.innerHTML = '';
    let name = '';
    if (lib) {
      for (const x of lib.values()) {
        const l = getLine(x.lines[0]);
        libEl.append(h('div.lib-move', { onclick: () => { try { play(chessAt().move(x.san)); } catch {} } },
          h('b', x.san), h('span.grow.small', x.comment || ''), h('a.small', { href: `#/opening/${l.opening.id}`, onclick: e => e.stopPropagation() }, l.opening.name)));
      }
      const anyLine = getLine([...lib.values()][0].lines[0]);
      if (cursor) name = anyLine.opening.name;
    } else libEl.append(h('p.muted.small', 'Out of the library.'));
    nameEl.textContent = name || (cursor ? '' : 'Starting position');
    // my games (only from the initial position)
    myEl.innerHTML = '';
    if (startFen === new Chess().fen() && state.games.length) {
      const sans = history.slice(0, cursor).map(m => m.san);
      const agg = new Map();
      const myColor = board.orientation === 'white' ? 'w' : 'b';
      myTitle.textContent = `👤 Your games as ${myColor === 'w' ? 'White' : 'Black'} (flip the board to switch)`;
      for (const g of state.games) {
        if (g.color !== myColor) continue;
        let ok = true;
        for (let i = 0; i < sans.length; i++) if (g.sans[i] !== sans[i]) { ok = false; break; }
        if (!ok) continue;
        const nx = g.sans[sans.length];
        if (!nx) continue;
        if (!agg.has(nx)) agg.set(nx, { san: nx, n: 0, w: 0, d: 0, l: 0, score: 0 });
        const a = agg.get(nx); a.n++; a.score += g.result; g.result === 1 ? a.w++ : g.result === 0 ? a.l++ : a.d++;
      }
      const rows = [...agg.values()].sort((a, b) => b.n - a.n).slice(0, 8);
      if (!rows.length) myEl.append(h('p.muted.small', 'You never reached this position.'));
      else myEl.append(h('table.data', h('tbody', rows.map(r => h('tr.clickable', { onclick: () => { try { play(chessAt().move(r.san)); } catch {} } },
        h('td', h('b', r.san)), h('td.num', r.n), h('td', scoreBar(r)), h('td.num', pct(r) + '%'))))));
    } else myEl.append(h('p.muted.small', state.games.length ? 'Available from the starting position.' : state.username ? 'Your games are still loading. Reopen Explorer in a moment.' : 'Connect a chess.com account to see your games here.'));
    // engine
    engEl.innerHTML = '';
    evalBar.style.display = engineOn ? '' : 'none';
    if (engineOn && !c.isGameOver()) {
      const token = ++evalToken;
      engEl.append(h('span.muted.small', h('span.spinner'), ' thinking…'));
      engine.stop();
      engine.analyse(c.fen(), 16, { multipv: 3, cache: true, interruptible: true, isStale: () => token !== evalToken, onInfo: lines => { if (token === evalToken) showLines(c, lines, false); } })
        .then(r => { if (r && token === evalToken) showLines(c, r.lines, true); })
        .catch(() => {});
    }
  }

  function showLines(c, lines, final) {
    engEl.innerHTML = '';
    const white = c.turn() === 'w';
    const sorted = [...lines].sort((a, b) => scoreCp(b) - scoreCp(a));
    const arrows = [];
    sorted.slice(0, 3).forEach((ln, i) => {
      const cc = new Chess(c.fen()); const sans = [];
      for (const u of (ln.pv || []).slice(0, 8)) { try { sans.push(cc.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san); } catch { break; } }
      if (ln.pv?.[0]) arrows.push({ from: ln.pv[0].slice(0, 2), to: ln.pv[0].slice(2, 4), color: i === 0 ? 'green' : 'blue' });
      engEl.append(h('div.eng-line', { onclick: () => { try { play(chessAt().move(sans[0])); } catch {} } }, h('span.ev', formatEval(ln, white)), h('span.small', sans.join(' '))));
    });
    if (sorted[0]) {
      const cp = scoreCp(sorted[0]) * (white ? 1 : -1);
      const pctW = 50 + 50 * (2 / (1 + Math.exp(-0.004 * cp)) - 1);
      evalBar.querySelector('.fill').style.height = pctW + '%';
      evalBar.querySelector('.ev').textContent = formatEval(sorted[0], white);
      board.setArrows(arrows.slice(0, 2));
    }
    engEl.append(h('div.muted.small', `depth ${sorted[0]?.depth || ''}${final ? '' : '…'}`));
  }

  function kingSq(c) { for (const row of c.board()) for (const p of row) if (p && p.type === 'k' && p.color === c.turn()) return p.square; }

  const onKey = e => {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowLeft') { cursor = Math.max(0, cursor - 1); draw(); }
    if (e.key === 'ArrowRight') { cursor = Math.min(history.length, cursor + 1); draw(); }
  };
  window.addEventListener('keydown', onKey);
  draw();
  return () => { board.destroy(); window.removeEventListener('keydown', onKey); evalToken++; engine.stop(); };
}
