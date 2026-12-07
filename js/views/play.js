// Play vs Coach: a practice game with live coaching.
// - Your turn: the coach shows the best moves (engine top lines + book moves).
// - Opponent's turn: "If they play X → your best answer is Y" for every likely reply.
//   Click a reply to make the opponent play it, or let the coach choose.
import { Chess } from '../../vendor/chess.js';
import { Board } from '../board.js';
import { h, moveSound, plyLabel, sound } from '../ui.js';
import { libraryIndex, fenKey, getOpenings, getOpening, getLine, repertoireIndex } from '../repertoire.js';
import { engine, formatEval, scoreCp, winChance } from '../engine.js';
import { state } from '../state.js';
import { track } from '../track.js';

const LEVELS = {
  beginner: { label: 'Beginner (~800)', pick: [0.4, 0.25, 0.2, 0.15], maxDrop: 400 },
  club: { label: 'Club (~1400)', pick: [0.55, 0.3, 0.15], maxDrop: 90 },
  strong: { label: 'Strong (~2000+)', pick: [1], maxDrop: 0 },
};
const DEPTHS = { fast: 10, normal: 13, deep: 16 };

// remembered between games
const prefs = { color: 'w', level: 'club', depth: 'normal', study: true, hints: true, opening: '', bookOnly: false };

export function renderPlay(root, params) {
  if (params.opening) {
    const op = getOpening(params.opening);
    if (op) { prefs.opening = op.id; prefs.color = op.side; }
  }
  let chess = new Chess();
  let userColor = prefs.color;
  let token = 0;
  let lastFeedback = null;
  let gameStarted = false;
  let pendingOpp = null;

  const boardEl = h('div.board-host');
  const evalBar = h('div.evalbar', h('div.fill'), h('span.ev'));
  const panel = h('div.panel.play-panel');
  root.append(h('div.board-layout.with-eval', h('div.board-col', evalBar, boardEl), panel));

  const board = new Board(boardEl, {
    dests: sq => chess.moves({ square: sq, verbose: true }).map(m => m.to),
    fen: () => chess.fen(),
    onMove: (from, to, promo) => userMove(from, to, promo),
  });

  // ---------- panel ----------
  const statusEl = h('div.play-status');
  const feedbackEl = h('div.play-feedback');
  const coachEl = h('div.coach-box');
  const movesEl = h('div.movelist.clickable');
  const studyChk = h('label.switch', h('input', { type: 'checkbox', checked: prefs.study, onchange: e => { prefs.study = e.target.checked; refresh(); } }), h('span'), ' Study mode');
  const hintChk = h('label.switch', h('input', { type: 'checkbox', checked: prefs.hints, onchange: e => { prefs.hints = e.target.checked; refresh(); } }), h('span'), ' Show best moves');
  panel.append(
    h('div.train-head', h('h2', '🤝 Play vs Coach'), h('div.grow'),
      h('button.btn.icon', { title: 'Take back', onclick: undo }, '↶'),
      h('button.btn.icon', { title: 'Flip board', onclick: () => board.flip() }, '⇅'),
      h('button.btn.sm', { onclick: showSetup }, 'New game')),
    h('div.toggles', studyChk, hintChk),
    statusEl, feedbackEl, coachEl,
    h('h3', 'Moves'), movesEl,
  );

  // ---------- setup ----------
  function showSetup() {
    token++;
    gameStarted = false;
    const colorSel = h('div.seg', [['w', '♔ White'], ['b', '♚ Black'], ['r', '🎲 Random']].map(([v, l]) =>
      h('button', { class: prefs.color === v ? 'on' : '', onclick: e => { prefs.color = v; colorSel.querySelectorAll('button').forEach(b => b.classList.remove('on')); e.target.classList.add('on'); } }, l)));
    const levelSel = h('select', { onchange: e => prefs.level = e.target.value }, Object.entries(LEVELS).map(([k, v]) => h('option', { value: k, selected: prefs.level === k }, v.label)));
    const depthSel = h('select', { onchange: e => prefs.depth = e.target.value }, [['fast', 'Fast'], ['normal', 'Normal'], ['deep', 'Deep (slower)']].map(([k, l]) => h('option', { value: k, selected: prefs.depth === k }, l)));
    const opSel = h('select', { onchange: e => prefs.opening = e.target.value },
      h('option', { value: '' }, 'Any opening (book + engine)'),
      getOpenings().filter(o => o.category !== 'traps').map(o => h('option', { value: o.id, selected: prefs.opening === o.id }, `${o.side === 'w' ? '♔' : '♚'} ${o.name}`)));
    coachEl.innerHTML = '';
    feedbackEl.innerHTML = '';
    statusEl.textContent = '';
    movesEl.innerHTML = '';
    coachEl.append(h('div.setup',
      h('p.muted', 'Play a game against the coach. On your move you can see the best options; on your opponent\'s move you see every likely reply with your best answer to it.'),
      h('label.field', h('span', 'You play'), colorSel),
      h('label.field', h('span', 'Opponent strength'), levelSel),
      h('label.field', h('span', 'Opening to practice'), opSel),
      h('label.field', h('span', 'Coach analysis'), depthSel),
      h('div.small.muted', 'Study mode: the opponent waits for you — study the replies, then press "Opponent moves" or click the reply you want them to play.'),
      h('button.btn.primary.big', { onclick: start }, '▶ Start game')));
    chess = new Chess();
    board.setPosition(chess.fen(), { animate: false });
    board.setArrows([]);
    board.interactive = false;
    evalBar.querySelector('.fill').style.height = '50%';
    evalBar.querySelector('.ev').textContent = '';
  }

  function start() {
    userColor = prefs.color === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : prefs.color;
    chess = new Chess();
    lastFeedback = null;
    gameStarted = true;
    track('play', { color: userColor, level: prefs.level, opening: prefs.opening || '' });
    board.setOrientation(userColor === 'w' ? 'white' : 'black');
    board.movableColor = userColor;
    board.interactive = true;
    board.setPosition(chess.fen(), { animate: false });
    refresh();
  }

  // ---------- helpers ----------
  const depth = () => DEPTHS[prefs.depth];
  const uci = m => m.from + m.to + (m.promotion || '');
  function pvSan(fen, pv, n = 6) {
    const c = new Chess(fen); const out = [];
    for (const u of (pv || []).slice(0, n)) { try { out.push(c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san); } catch { break; } }
    return out;
  }
  function uciToSan(fen, u) { return pvSan(fen, [u], 1)[0] || u; }
  function bookMoves(fen) {
    const m = libraryIndex().get(fenKey(fen));
    if (!m) return [];
    let list = [...m.values()];
    if (prefs.opening) {
      const ids = new Set(getOpening(prefs.opening)?.lineIds || []);
      const pref = list.filter(x => x.lines.some(id => ids.has(id)));
      if (pref.length) list = pref.map(x => ({ ...x, preferred: true })).concat(list.filter(x => !pref.includes(x)));
    }
    return list;
  }
  function myGamesNext() {
    // what opponents actually played against me from this exact move sequence
    if (!state.games.length) return [];
    const hist = chess.history();
    const cnt = new Map();
    for (const g of state.games) {
      if (g.color !== userColor || g.sans.length <= hist.length) continue;
      let ok = true;
      for (let i = 0; i < hist.length; i++) if (g.sans[i] !== hist[i]) { ok = false; break; }
      if (ok) cnt.set(g.sans[hist.length], (cnt.get(g.sans[hist.length]) || 0) + 1);
    }
    return [...cnt.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([san, n]) => ({ san, n }));
  }
  function setEval(r, fen) {
    if (!r) return;
    const white = fen.split(' ')[1] === 'w';
    const cp = scoreCp(r) * (white ? 1 : -1);
    evalBar.querySelector('.fill').style.height = (50 + 50 * (2 / (1 + Math.exp(-0.004 * cp)) - 1)) + '%';
    evalBar.querySelector('.ev').textContent = formatEval(r, white);
  }
  function kingSq() { for (const row of chess.board()) for (const p of row) if (p && p.type === 'k' && p.color === chess.turn()) return p.square; return null; }
  function show(mv) {
    board.setPosition(chess.fen(), { lastMove: mv ? [mv.from, mv.to] : null, check: chess.inCheck() ? kingSq() : null });
  }

  // ---------- the flow ----------
  function refresh() {
    if (!gameStarted) return;
    const my = ++token;
    renderMoves();
    renderFeedback();
    coachEl.innerHTML = '';
    board.setArrows([]);
    if (chess.isGameOver()) return gameOver();
    if (chess.turn() === userColor) yourTurn(my);
    else opponentTurn(my);
  }

  function renderMoves() {
    movesEl.innerHTML = '';
    chess.history().forEach((s, i) => movesEl.append(h('span.mv', { class: i === chess.history().length - 1 ? 'cur' : '' }, plyLabel(i, s))));
    if (!chess.history().length) movesEl.append(h('span.muted.small', userColor === 'w' ? 'Your move — you have White.' : 'The coach plays first.'));
  }

  function renderFeedback() {
    feedbackEl.innerHTML = '';
    if (!lastFeedback) return;
    const f = lastFeedback;
    if (f.pending) { feedbackEl.append(h('span.muted.small', h('span.spinner'), ` Checking ${f.san}…`)); return; }
    feedbackEl.append(h('div.fb', { class: f.cls },
      h('span.fb-badge', f.label), ' ', h('b', f.san),
      f.best && f.cls !== 'best' && !f.book ? h('span', ` — best was `, h('b.good', f.best), f.bestEval ? h('span.muted', ` (${f.bestEval})`) : '') : '',
      ''));
  }

  async function yourTurn(my) {
    statusEl.innerHTML = '';
    statusEl.append(h('span.turn-dot', { class: userColor }), ' Your move');
    const fen = chess.fen();
    const book = bookMoves(fen);
    const box = h('div');
    coachEl.append(h('h3', '🧠 Best moves for you'), box);
    if (!prefs.hints) {
      box.append(h('button.btn.sm', { onclick: () => { prefs.hints = true; hintChk.querySelector('input').checked = true; refresh(); } }, '👁 Reveal best moves'));
      return;
    }
    box.append(h('div.muted.small', h('span.spinner'), ' coach is thinking…'));
    const r = await engine.analyse(fen, depth(), { multipv: 3, isStale: () => my !== token });
    if (!r || my !== token) return;
    setEval(r, fen);
    box.innerHTML = '';
    const white = chess.turn() === 'w';
    const lines = [...r.lines].sort((a, b) => scoreCp(b) - scoreCp(a));
    const arrows = [];
    lines.forEach((ln, i) => {
      const sans = pvSan(fen, ln.pv, 8);
      if (!sans.length) return;
      const bk = book.find(b => b.san === sans[0]);
      if (ln.pv?.[0]) arrows.push({ from: ln.pv[0].slice(0, 2), to: ln.pv[0].slice(2, 4), color: i === 0 ? 'green' : 'blue' });
      box.append(h('div.cand', { onmouseenter: () => board.setArrows([arrows[i]]), onmouseleave: () => board.setArrows(arrows.slice(0, 2)) },
        h('span.rank', i + 1), h('b.cand-move', sans[0]), h('span.ev', formatEval(ln, white)),
        h('span.cand-line.small', sans.slice(1).join(' ')), bk ? h('span.book', { title: bk.comment || 'Book move' }, '📖') : ''));
    });
    board.setArrows(arrows.slice(0, 2));
    // book moves the engine didn't list
    const extra = book.filter(b => !lines.some(ln => pvSan(fen, ln.pv, 1)[0] === b.san));
    const withComments = book.filter(b => b.comment);
    if (extra.length) box.append(h('div.small.muted', '📖 Also theory: ', extra.map(b => b.san).join(', ')));
    if (withComments.length) box.append(h('div.comment', withComments[0].comment, h('span.muted.small', ` — ${getLine(withComments[0].lines[0]).opening.name}`)));
  }

  let fbSeq = 0;
  function userMove(from, to, promo) {
    if (!gameStarted || chess.turn() !== userColor) return false;
    const before = chess.fen();
    let mv;
    try { mv = chess.move({ from, to, promotion: promo || 'q' }); } catch { return false; }
    moveSound(mv.san);
    show(mv);
    lastFeedback = { san: mv.san, pending: true };
    const id = ++fbSeq;
    refresh();
    gradeMove(before, mv, id);
    return true;
  }

  // grade the move from the same position (engine best vs. played), so no side-to-move bias
  async function gradeMove(before, mv, id) {
    const book = bookMoves(before).some(b => b.san === mv.san);
    const best = await engine.analyse(before, depth(), { multipv: 3 });
    let playedScore;
    const hit = best.lines.find(l => l.pv?.[0] === uci(mv));
    if (hit) playedScore = scoreCp(hit);
    else playedScore = scoreCp(await engine.analyse(before, depth(), { searchmoves: uci(mv) }));
    const top = [...best.lines].sort((a, b) => scoreCp(b) - scoreCp(a))[0];
    const bestScore = scoreCp(top);
    const drop = Math.max(0, winChance(bestScore) - winChance(playedScore));
    const white = before.split(' ')[1] === 'w';
    let label, cls;
    if (uci(mv) === top.pv?.[0]) { label = '★ Best'; cls = 'best'; }
    else if (book) { label = '📖 Book move'; cls = 'best'; }
    else if (drop < 0.05) { label = '✓ Good'; cls = 'good'; }
    else if (drop < 0.1) { label = '✓ OK'; cls = 'ok'; }
    else if (drop < 0.2) { label = '?! Inaccuracy'; cls = 'inacc'; }
    else if (drop < 0.3) { label = '? Mistake'; cls = 'mistake'; }
    else { label = '?? Blunder'; cls = 'blunder'; }
    if (id !== fbSeq) return;   // a takeback happened meanwhile
    lastFeedback = { san: mv.san, label, cls, book, best: uciToSan(before, top.pv[0]), bestEval: formatEval(top, white) };
    if (cls === 'blunder' || cls === 'mistake') sound.bad();
    renderFeedback();
  }

  async function opponentTurn(my) {
    statusEl.innerHTML = '';
    statusEl.append(h('span.turn-dot', { class: userColor === 'w' ? 'b' : 'w' }), " Opponent's move");
    const fen = chess.fen();
    const box = h('div');
    const oppBtn = h('button.btn.primary', { onclick: () => opponentPlays(null) }, 'Opponent moves ▶');
    coachEl.append(h('h3', '🔮 If your opponent plays…'), box, prefs.study ? h('div.btn-row', oppBtn) : null);
    if (!prefs.study) {
      // play right away, the "what if" table for this position is skipped
      pendingOpp = setTimeout(() => opponentPlays(null), 350);
      box.append(h('div.muted.small', 'Study mode is off — the coach replies immediately.'));
      return;
    }
    box.append(h('div.muted.small', h('span.spinner'), ' looking at the likely replies…'));
    const r = await engine.analyse(fen, depth(), { multipv: 4, isStale: () => my !== token });
    if (!r || my !== token) return;
    setEval(r, fen);
    // candidate replies: engine top moves + book moves + what opponents played against you
    const cands = new Map();
    const add = (san, tag, extra = {}) => {
      if (!san) return;
      if (!cands.has(san)) cands.set(san, { san, tags: new Set(), ...extra });
      cands.get(san).tags.add(tag);
      Object.assign(cands.get(san), extra);
    };
    [...r.lines].sort((a, b) => scoreCp(b) - scoreCp(a)).forEach((ln, i) => add(uciToSan(fen, ln.pv[0]), i === 0 ? 'engine #1' : 'engine', { oppScore: scoreCp(ln) }));
    bookMoves(fen).slice(0, 4).forEach(b => add(b.san, 'book', { comment: b.comment }));
    myGamesNext().forEach(g => add(g.san, `${g.n}× in your games`));
    const list = [...cands.values()].slice(0, 7);
    box.innerHTML = '';
    const table = h('div.whatif');
    box.append(h('div.small.muted', 'Click a reply to make your opponent play it. Hover to see it on the board (red = their move, green = your answer).'), table);
    for (const c of list) {
      const row = h('div.wi-row.loading', h('b.wi-opp', c.san), h('span.wi-tags', [...c.tags].map(t => h('span.wi-tag', { class: t.startsWith('engine') ? 'eng' : t === 'book' ? 'book' : 'mine' }, t === 'book' ? '📖 book' : t))),
        h('span.wi-arrow', '→'), h('span.wi-ans', h('span.spinner')));
      row.onclick = () => opponentPlays(c.san);
      table.append(row);
      c.row = row;
    }
    // best answer for each candidate (sequential, engine is single-threaded)
    const repIdx = repertoireIndex(userColor);
    for (const c of list) {
      if (my !== token) return;
      const c2 = new Chess(fen);
      let mv; try { mv = c2.move(c.san); } catch { c.row.remove(); continue; }
      const fen2 = c2.fen();
      let ansHtml;
      if (c2.isGameOver()) { ansHtml = h('span', c2.isCheckmate() ? 'checkmate!' : 'draw'); }
      else {
        const a = await engine.analyse(fen2, Math.max(8, depth() - 2), { multipv: 1, isStale: () => my !== token });
        if (!a || my !== token) return;
        const sans = pvSan(fen2, a.pv, 7);
        const bookAns = bookMoves(fen2).map(b => b.san);
        const repAns = [...(repIdx.get(fenKey(fen2))?.mine || [])];
        c.answer = a.best;
        ansHtml = h('span.wi-ans-in', h('b.good', sans[0] || '—'), bookAns.includes(sans[0]) ? h('span.book', ' 📖') : '',
          h('span.ev', formatEval(a, userColor === 'w')), h('span.cand-line.small', sans.slice(1).join(' ')),
          repAns.length ? h('div.small.rep-ans', '★ Your repertoire: ', h('b', repAns.join(' / ')), repAns.includes(sans[0]) ? ' ✓' : '')
            : bookAns.length && !bookAns.includes(sans[0]) ? h('div.small.muted', `Theory: ${bookAns.join(', ')}`) : '');
        const arrows = [{ from: mv.from, to: mv.to, color: 'red' }];
        if (a.best) arrows.push({ from: a.best.slice(0, 2), to: a.best.slice(2, 4), color: 'green' });
        c.row.onmouseenter = () => board.setArrows(arrows);
        c.row.onmouseleave = () => board.setArrows([]);
      }
      c.row.classList.remove('loading');
      const slot = c.row.querySelector('.wi-ans');
      slot.innerHTML = '';
      slot.append(ansHtml);
      if (c.comment) c.row.title = c.comment;
    }
  }

  async function opponentPlays(san) {
    if (!gameStarted || chess.turn() === userColor || chess.isGameOver()) return;
    clearTimeout(pendingOpp);
    const my = ++token;
    if (!san) san = await chooseOpponentMove(my);
    if (!san || my !== token) return;
    const mv = chess.move(san);
    moveSound(mv.san);
    show(mv);
    refresh();
  }

  async function chooseOpponentMove(my) {
    const fen = chess.fen();
    // 1) book moves (preferring the chosen opening) while in theory
    const book = bookMoves(fen);
    if (book.length) {
      const pool = book.filter(b => b.preferred);
      const from = pool.length ? pool : book;
      const total = from.reduce((s, b) => s + b.lines.length, 0);
      let x = Math.random() * total;
      for (const b of from) { x -= b.lines.length; if (x <= 0) return b.san; }
      return from[0].san;
    }
    // 2) engine move with level-based randomness
    const lv = LEVELS[prefs.level];
    statusEl.innerHTML = '';
    statusEl.append(h('span.spinner'), ' Opponent is thinking…');
    const r = await engine.analyse(fen, depth(), { multipv: Math.max(1, lv.pick.length) });
    if (my !== token) return null;
    const lines = [...r.lines].sort((a, b) => scoreCp(b) - scoreCp(a));
    const bestS = scoreCp(lines[0]);
    const ok = lines.filter(l => bestS - scoreCp(l) <= lv.maxDrop || l === lines[0]);
    let x = Math.random() * lv.pick.slice(0, ok.length).reduce((a, b) => a + b, 0);
    for (let i = 0; i < ok.length; i++) { x -= lv.pick[i]; if (x <= 0) return uciToSan(fen, ok[i].pv[0]); }
    return uciToSan(fen, ok[0].pv[0]);
  }

  function undo() {
    if (!gameStarted || !chess.history().length) return;
    token++;
    clearTimeout(pendingOpp);
    fbSeq++;
    chess.undo();
    if (chess.turn() !== userColor && chess.history().length) chess.undo();
    lastFeedback = null;
    const hist = chess.history({ verbose: true });
    const last = hist[hist.length - 1];
    show(last);
    refresh();
  }

  function gameOver() {
    let msg = 'Game over';
    if (chess.isCheckmate()) msg = chess.turn() === userColor ? 'Checkmate — the coach wins. Take back and try again!' : 'Checkmate — you win! 🎉';
    else if (chess.isStalemate()) msg = 'Stalemate — draw.';
    else if (chess.isDraw()) msg = 'Draw.';
    statusEl.textContent = msg;
    if (chess.isCheckmate() && chess.turn() !== userColor) sound.done();
    coachEl.append(h('div.btn-row', h('button.btn.primary', { onclick: start }, 'Play again'), h('button.btn', { onclick: showSetup }, 'New setup'),
      h('a.btn', { href: `#/explorer?fen=${encodeURIComponent(new Chess().fen())}` }, 'Explorer')));
  }

  const onKey = e => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return; if (e.key === 'Backspace') undo(); if (e.key === ' ' && prefs.study) { e.preventDefault(); opponentPlays(null); } };
  window.addEventListener('keydown', onKey);
  if (params.opening) start(); else showSetup();
  return () => { token++; clearTimeout(pendingOpp); board.destroy(); window.removeEventListener('keydown', onKey); };
}
