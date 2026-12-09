// "My Games" report: openings table, repertoire check, engine mistakes, personal tree.
import { Chess } from '../../vendor/chess.js';
import { Board } from '../board.js';
import { h, miniBoard, scoreBar, plyLabel, toast, moveSound } from '../ui.js';
import { state, derived } from '../state.js';
import { pct, buildTree } from '../analysis.js';
import { addMistakeCard, matchLine, libraryIndex, fenKey } from '../repertoire.js';
import { mistakeRow } from './coach.js';

const TABS = [['list', 'Game list & review'], ['openings', 'Openings'], ['check', 'Repertoire check'], ['mistakes', 'Engine mistakes'], ['tree', 'My opening tree']];

export function renderGames(root, params) {
  const tab = params.tab || 'openings';
  root.append(h('div.page-head', h('h1', 'My Games'), h('p.muted', state.username ? `${state.games.length} games of ${state.username}` : '')));
  if (!state.username) { root.append(h('div.card', h('p', 'Connect a chess.com account first.'), h('a.btn.primary', { href: '#/coach' }, 'Connect'))); return; }
  root.append(h('div.tabs.big', TABS.map(([id, label]) => h('a.tab', { href: `#/games?tab=${id}`, class: id === tab ? 'active' : '' }, label))));
  const d = derived();
  if (!d) { root.append(h('div.card', state.loading ? h('p', h('span.spinner'), ' Loading…') : h('p.muted', 'No games loaded.'))); return; }
  const body = h('div');
  root.append(body);
  if (tab === 'openings') return openingsTab(body, d, params);
  if (tab === 'check') return checkTab(body, d);
  if (tab === 'mistakes') return mistakesTab(body);
  if (tab === 'tree') return treeTab(body, params);
  if (tab === 'list') return listTab(body);
}

function openingsTab(root, d, params) {
  const grid = h('div.two-col');
  root.append(grid);
  for (const [color, list, label] of [['w', d.stats.white, 'As White'], ['b', d.stats.black, 'As Black']]) {
    const tot = d.stats.totals[color];
    const card = h('div.card', h('h2', h('span.side-dot', { class: color }), ` ${label}`, h('span.muted.small', `  ${tot.n} games · ${pct(tot)}% score`)));
    const firsts = color === 'w' ? d.firsts.white : d.firsts.black;
    card.append(h('div.chips', firsts.slice(0, 6).map(f => h('span.chip', { title: `${f.w}W ${f.d}D ${f.l}L` }, `${color === 'w' ? '1.' : '1.'}${f.move.replace(' ', ' … ')} · ${f.n} · ${pct(f)}%`))));
    const table = h('table.data');
    table.append(h('thead', h('tr', h('th', 'Opening'), h('th.num', 'Games'), h('th', 'W / D / L'), h('th.num', 'Score'), h('th.num', 'Opp.'))));
    const tb = h('tbody');
    for (const o of list.slice(0, 25)) {
      const open = params.family === o.family;
      const row = h('tr.clickable', { class: open ? 'open' : '' },
        h('td', o.family), h('td.num', o.n), h('td', scoreBar(o)),
        h('td.num', { class: pct(o) >= 55 ? 'good' : pct(o) <= 45 ? 'bad' : '' }, pct(o) + '%'),
        h('td.num.muted', Math.round(o.opp / o.n)));
      const detail = h('tr.detail', { style: { display: open ? '' : 'none' } }, h('td', { colspan: 5 }, familyDetail(o, color)));
      row.onclick = () => { detail.style.display = detail.style.display ? '' : 'none'; };
      tb.append(row, detail);
    }
    table.append(tb);
    card.append(table);
    grid.append(card);
  }
}

function familyDetail(o, color) {
  const vars = [...o.variations.values()].sort((a, b) => b.n - a.n).slice(0, 8);
  const games = o.games.slice(0, 8);
  const sample = o.games[0];
  const m = sample ? matchLine(sample.sans, { side: color }) : null;
  return h('div.fam-detail',
    h('div', h('b', 'Variations'), h('table.mini-table', h('tbody', vars.map(v => h('tr', h('td', v.name), h('td.num', v.n), h('td.num', { class: pct(v) >= 55 ? 'good' : pct(v) <= 45 ? 'bad' : '' }, pct(v) + '%')))))),
    h('div', h('b', 'Recent games'), h('ul.game-list', games.map(g => h('li', h('span.res', { class: g.result === 1 ? 'w' : g.result === 0 ? 'l' : 'd' }, g.result === 1 ? 'W' : g.result === 0 ? 'L' : 'D'), ' vs ', g.opp, ` (${g.oppRating}) `, h('a', { href: g.url, target: '_blank', rel: 'noopener' }, '↗'))))),
    m && m.depth >= 3 ? h('div', h('b', 'Study'), h('p.small', `Closest library line: `, h('a', { href: `#/opening/${m.line.opening.id}` }, `${m.line.opening.name} – ${m.line.name}`))) : null,
    h('a.btn.sm', { href: `#/games?tab=tree&color=${color}&path=${encodeURIComponent((sample?.sans || []).slice(0, 4).join(' '))}` }, 'Open in my tree →'));
}

function checkTab(root, d) {
  const ch = d.check;
  root.append(h('div.card', h('p', `${ch.followed} of ${ch.checked} games reached your repertoire. Below: where YOU left it (deviations), and where your OPPONENT surprised you (gaps).`),
    h('p.small.muted', 'Tip: choose your repertoire in the Library (★). The check uses only openings in your repertoire.')));
  const grid = h('div.two-col');
  root.append(grid);
  const dev = h('div.card', h('h2', '↪️ You deviated'));
  if (!ch.deviations.length) dev.append(h('p.muted', 'No deviations — great discipline!'));
  for (const x of ch.deviations.slice(0, 20)) {
    const pm = safeMove(x.fen, x.played), em = safeMove(x.fen, x.expected[0]);
    dev.append(h('div.mistake-row',
      miniBoard(x.fen, { orientation: x.color === 'b' ? 'black' : 'white', size: 120, arrows: [pm && { from: pm.from, to: pm.to, color: 'red' }, em && { from: em.from, to: em.to, color: 'green' }].filter(Boolean) }),
      h('div.grow',
        h('div', 'You played ', h('b.bad', plyLabel(x.ply, x.played)), ' — repertoire: ', h('b.good', x.expected.join(' / '))),
        h('div.muted.small', `${x.count}× · score ${Math.round(100 * x.score / x.count)}%`),
        h('div.btn-row', h('button.btn.sm', { onclick: () => { addMistakeCard({ fen: x.fen, best: x.expected[0], bestUci: em ? em.from + em.to + (em.promotion || '') : '', played: x.played, color: x.color, family: 'Repertoire deviation', type: 'deviation', count: x.count }); toast('Added to My Drills ✓', 'good'); } }, '+ Drill'),
          h('a.btn.sm', { href: x.games[0].url, target: '_blank', rel: 'noopener' }, 'Game ↗')))));
  }
  const gaps = h('div.card', h('h2', '🕳️ Unprepared opponent moves'));
  if (!ch.gaps.length) gaps.append(h('p.muted', 'No gaps found.'));
  for (const x of ch.gaps.slice(0, 20)) {
    const pm = safeMove(x.fen, x.played);
    gaps.append(h('div.mistake-row',
      miniBoard(x.fen, { orientation: x.color === 'b' ? 'black' : 'white', size: 120, arrows: pm ? [{ from: pm.from, to: pm.to, color: 'blue' }] : [] }),
      h('div.grow',
        h('div', 'Opponent played ', h('b', plyLabel(x.ply, x.played)), ' (you prepared ', x.known.join(' / '), ')'),
        h('div.muted.small', `${x.count}× · your score ${Math.round(100 * x.score / x.count)}%`),
        h('div.btn-row', h('a.btn.sm', { href: `#/explorer?fen=${encodeURIComponent(x.fen)}&play=${encodeURIComponent(x.played)}` }, 'Find a good answer'),
          h('a.btn.sm', { href: x.games[0].url, target: '_blank', rel: 'noopener' }, 'Game ↗')))));
  }
  grid.append(dev, gaps);
}

function safeMove(fen, san) { try { return new Chess(fen).move(san); } catch { return null; } }

function mistakesTab(root) {
  const scan = state.scan;
  if (!scan) { root.append(h('div.card', h('p', 'Run the Stockfish opening scan from the Coach page first.'), h('a.btn.primary', { href: '#/coach' }, 'Go to Coach'))); return; }
  const filt = h('select', { onchange: () => draw() }, ['all', 'blunder', 'mistake', 'inaccuracy'].map(t => h('option', { value: t }, t === 'all' ? 'All types' : t + 's')));
  const list = h('div.mistake-grid');
  root.append(h('div.card.toolbar', h('span', `${scan.mistakes.length} opening errors in ${scan.scanned} games`), h('div.grow'), filt,
    h('button.btn', { onclick: () => { let n = 0; scan.mistakes.filter(m => m.type !== 'inaccuracy').forEach(m => { if (addMistakeCard({ fen: m.fen, best: m.best, bestUci: m.bestUci, played: m.played, color: m.color, family: m.family, type: m.type, count: m.count, pv: m.pv })) n++; }); toast(`${n} positions added to My Drills`, 'good'); } }, '+ Drill all mistakes & blunders')), list);
  function draw() {
    list.innerHTML = '';
    scan.mistakes.filter(m => filt.value === 'all' || m.type === filt.value).forEach(m => list.append(mistakeRow(m)));
  }
  draw();
}

function treeTab(root, params) {
  let color = params.color || 'w';
  const games = state.games;
  const trees = { w: buildTree(games, 'w'), b: buildTree(games, 'b') };
  let path = params.path ? params.path.split(' ').filter(Boolean) : [];
  const boardEl = h('div.board-host');
  const side = h('div.panel');
  root.append(h('div.board-layout', boardEl, side));
  const board = new Board(boardEl, {
    dests: sq => chessAt().moves({ square: sq, verbose: true }).map(m => m.to),
    fen: () => chessAt().fen(),
    onMove: (from, to, promo) => {
      try { const mv = chessAt().move({ from, to, promotion: promo || 'q' }); path.push(mv.san); moveSound(mv.san); draw(); return true; } catch { return false; }
    },
  });
  board.movableColor = 'both';

  function chessAt() { const c = new Chess(); for (const s of path) { try { c.move(s); } catch { break; } } return c; }

  function draw() {
    const c = chessAt();
    const hist = c.history({ verbose: true });
    const last = hist[hist.length - 1];
    board.setOrientation(color === 'w' ? 'white' : 'black');
    board.setPosition(c.fen(), { lastMove: last ? [last.from, last.to] : null });
    let node = trees[color];
    for (const s of path) { node = node?.children.get(s); }
    side.innerHTML = '';
    side.append(h('div.tabs', [['w', 'As White'], ['b', 'As Black']].map(([k, l]) => h('button.tab', { class: color === k ? 'active' : '', onclick: () => { color = k; path = []; draw(); } }, l))),
      h('div.path', h('button.btn.sm', { onclick: () => { path = []; draw(); } }, 'Start'), h('button.btn.sm', { onclick: () => { path.pop(); draw(); } }, '◀ Back'),
        h('span.small', path.map((s, i) => plyLabel(i, s)).join(' '))));
    if (!node || !node.children.size) { side.append(h('p.muted', 'No games from this position.')); }
    else {
      const myTurn = (path.length % 2 === 0) === (color === 'w');
      side.append(h('div.small.muted', myTurn ? 'Your moves from here:' : "Your opponents' moves from here:"));
      const t = h('table.data', h('thead', h('tr', h('th', 'Move'), h('th.num', 'Games'), h('th', 'Result for you'), h('th.num', 'Score'))));
      const tb = h('tbody');
      const lib = libraryIndex().get(fenKey(c.fen()));
      for (const ch of [...node.children.values()].sort((a, b) => b.n - a.n)) {
        const inBook = lib && lib.has(ch.san);
        tb.append(h('tr.clickable', { onclick: () => { path.push(ch.san); moveSound(ch.san); draw(); } },
          h('td', h('b', ch.san), inBook ? h('span.book', { title: 'Book move in the library' }, ' 📖') : ''), h('td.num', ch.n), h('td', scoreBar(ch)),
          h('td.num', { class: pct(ch) >= 55 ? 'good' : pct(ch) <= 45 ? 'bad' : '' }, pct(ch) + '%')));
      }
      t.append(tb);
      side.append(t);
      if (lib && myTurn) {
        const book = [...lib.values()].map(x => x.san);
        side.append(h('div.small', '📖 Library moves here: ', h('b', book.join(', '))));
      }
    }
    side.append(h('a.btn.sm', { href: `#/explorer?fen=${encodeURIComponent(c.fen())}` }, 'Analyze this position with engine →'));
  }
  draw();
  return () => board.destroy();
}

function listTab(root) {
  const table = h('table.data');
  table.append(h('thead', h('tr', h('th', ''), h('th', 'Date'), h('th', 'Type'), h('th', 'Opponent'), h('th', 'Opening'), h('th', 'Moves'), h('th', ''))));
  const tb = h('tbody');
  for (const g of state.games.slice(0, 300)) {
    tb.append(h('tr',
      h('td', h('span.res', { class: g.result === 1 ? 'w' : g.result === 0 ? 'l' : 'd' }, g.result === 1 ? 'W' : g.result === 0 ? 'L' : 'D'), ' ', h('span.side-dot', { class: g.color })),
      h('td.muted', new Date(g.end * 1000).toLocaleDateString()),
      h('td', g.timeClass),
      h('td', g.opp, h('span.muted', ` (${g.oppRating})`)),
      h('td', g.family, g.variation ? h('span.muted.small', ' ' + g.variation) : ''),
      h('td.small.muted', g.sans.slice(0, 8).map((s, i) => i % 2 === 0 ? `${i / 2 + 1}.${s}` : s).join(' ')),
      h('td', h('a.btn.sm', { href: '#/review?g=' + encodeURIComponent(g.url) }, '🔍 Review'), ' ', h('a', { href: g.url, target: '_blank', rel: 'noopener', title: 'Open on chess.com' }, '↗'))));
  }
  table.append(tb);
  root.append(h('div.card', table));
}
