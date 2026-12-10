// Library of openings + opening detail page.
import { Chess } from '../../vendor/chess.js';
import { Board } from '../board.js';
import { h, miniBoard, moveSound, plyLabel } from '../ui.js';
import { CATEGORIES } from '../data/openings.js';
import { isGuest, openingLocked, signupWall, GUEST_OPENINGS, routeLocked } from '../access.js';
import { createEvalBar, evalChip, setEvalChip, evalWhite, outcomeText, fmtEval, winPct } from '../evals.js';
import { getOpenings, getOpening, getLine, inRepertoire, toggleRepertoire, cardState, openingProgress } from '../repertoire.js';

// ECO = Encyclopaedia of Chess Openings code (e.g. D02), shown on each opening.
const ECO_TIP = "ECO code: the opening's number in the Encyclopaedia of Chess Openings, the standard catalogue used by chess books, databases and sites like chess.com. A = flank openings (1.c4, 1.Nf3…) · B = 1.e4 without 1…e5 (Sicilian, Caro-Kann…) · C = 1.e4 e5 and the French · D = 1.d4 d5 (Queen's Gambit, London…) · E = Indian defences (Nimzo, King's Indian…).";
function toastEco() { alert(ECO_TIP.replace(/ · /g, '\n')); }

let filter = { cat: 'all', side: 'all', q: '', repOnly: false };

function openingFen(op) {
  // position after the shared first moves of the opening (up to 4 plies of line 1)
  const l = getLine(op.lineIds[0]);
  const n = Math.min(l.moves.length, op.category === 'traps' ? 4 : 5);
  return l.moves[n - 1].after;
}

// Progress bar: mastered lines (solid) + learned lines (light), with a label.
export function progressBar(op, { big = false } = {}) {
  const p = openingProgress(op);
  const pct = n => (n / p.total * 100) + '%';
  const label = !p.learned ? `0 / ${p.total} lines learned`
    : p.learned === p.total && p.mastered === p.total ? `All ${p.total} lines mastered ✓`
    : `${p.learned} / ${p.total} learned` + (p.mastered ? ` · ${p.mastered} mastered` : '');
  return h('div.op-progress', { class: big ? 'big' : '', title: 'Learned: you went through the line in Learn mode. Mastered: you played it from memory without mistakes at your last practice.' },
    h('div.op-progress-bar', h('div.m', { style: { width: pct(p.mastered) } }), h('div.l', { style: { width: pct(p.learned - p.mastered) } })),
    h('div.op-progress-label', { class: p.mastered === p.total ? 'done' : '' }, label));
}

export function renderLibrary(root) {
  const grid = h('div.op-grid');
  const search = h('input.search', { placeholder: 'Search openings…', value: filter.q, oninput: e => { filter.q = e.target.value; draw(); } });
  const tabs = h('div.tabs', CATEGORIES.map(c => h('button.tab', { class: filter.cat === c.id ? 'active' : '', onclick: e => { filter.cat = c.id; tabs.querySelectorAll('.tab').forEach(t => t.classList.remove('active')); e.target.classList.add('active'); draw(); } }, c.label)));
  const sideSel = h('select', { onchange: e => { filter.side = e.target.value; draw(); } },
    h('option', { value: 'all' }, 'Both colors'), h('option', { value: 'w' }, 'As White'), h('option', { value: 'b' }, 'As Black'));
  sideSel.value = filter.side;
  const levelSel = h('select', { onchange: e => { filter.level = e.target.value; draw(); } },
    h('option', { value: 'all' }, 'All levels'), ['Beginner', 'Intermediate', 'Advanced'].map(l => h('option', { value: l }, l)));
  levelSel.value = filter.level || 'all';
  const repChk = h('label.chk', h('input', { type: 'checkbox', checked: filter.repOnly, onchange: e => { filter.repOnly = e.target.checked; draw(); } }), ' My repertoire only');

  root.append(
    h('div.page-head', h('h1', 'Opening Library'), h('p.muted', 'Pick openings for your repertoire (★), learn their lines and practice them with spaced repetition.')),
    isGuest() ? h('div.card.guest-banner', h('span.grow', '🔓 As a guest you can learn: ', GUEST_OPENINGS.map(getOpening).filter(Boolean).map((o, i) => [i ? ', ' : '', h('b', o.name), o.side === 'w' ? ' (White)' : ' (Black)']), '. Sign up free to unlock all openings.'),
      h('a.btn.primary', { href: '#/signup' }, 'Sign up free'), h('a.btn', { href: '#/login' }, 'Log in')) : '',
    h('div.toolbar', tabs, h('div.grow'), search, levelSel, sideSel, repChk),
    grid,
  );

  function draw() {
    grid.innerHTML = '';
    const q = filter.q.toLowerCase();
    const ops = getOpenings().filter(o =>
      (filter.cat === 'all' || o.category === filter.cat) &&
      (filter.side === 'all' || o.side === filter.side) &&
      (!filter.level || filter.level === 'all' || o.level === filter.level) &&
      (!filter.repOnly || inRepertoire(o.id)) &&
      (!q || (o.name + ' ' + o.summary + ' ' + o.eco).toLowerCase().includes(q)));
    if (!ops.length) grid.append(h('p.muted', 'No openings match.'));
    // guests: free openings first
    if (isGuest()) ops.sort((a, b) => openingLocked(a.id) - openingLocked(b.id));
    // Traps tab: traps you set first, then how to defend against them
    const isDef = o => o.id.startsWith('trap-def-');
    const grouped = filter.cat === 'traps' && !isGuest();
    if (grouped) ops.sort((a, b) => isDef(a) - isDef(b));
    let lastGroup = null;
    for (const op of ops) {
      if (grouped && isDef(op) !== lastGroup) {
        lastGroup = isDef(op);
        grid.append(h('div.grid-head', lastGroup
          ? [h('h2', '🛡 How to defend against traps'), h('p.muted', 'You are the one being trapped: learn the safe moves, and how to punish the trick.')]
          : [h('h2', '🪤 Traps you can set'), h('p.muted', 'Each trap shows the trick, and what to do when the opponent does not fall for it.')]));
      }
      const locked = openingLocked(op.id);
      const inRep = inRepertoire(op.id);
      const star = locked ? h('span.lock', { title: 'Sign up free to unlock' }, '🔒') : isGuest() ? h('span.chip', 'Free') : h('button.star', { class: inRep ? 'on' : '', title: inRep ? 'Remove from repertoire' : 'Add to repertoire',
        onclick: e => { e.preventDefault(); e.stopPropagation(); toggleRepertoire(op.id); draw(); } }, inRep ? '★' : '☆');
      grid.append(h('a.op-card', { href: `#/opening/${op.id}`, class: locked ? 'locked' : '' },
        miniBoard(openingFen(op), { orientation: op.side === 'w' ? 'white' : 'black', size: 180 }),
        h('div.op-info',
          h('div.op-top', h('span.side-dot', { class: op.side }), h('b', op.name), star),
          h('div.op-meta', h('span.chip', op.level), h('span.chip', { title: ECO_TIP }, op.eco), h('span.chip', `${op.lines.length} line${op.lines.length > 1 ? 's' : ''}`)),
          h('div.op-sum', op.summary),
          locked ? null : progressBar(op))));
    }
  }
  draw();
}

export function renderOpening(root, id) {
  const op = getOpening(id);
  if (!op) { root.append(h('p', 'Opening not found.')); return; }
  if (openingLocked(id)) {
    root.append(h('a.back', { href: '#/library' }, '← Library'),
      signupWall(op.name, `${op.summary} Sign up free to learn all ${op.lines.length} lines of this opening, plus every other opening in the library, unlimited puzzles and coaching on your own games.`));
    return;
  }
  const boardEl = h('div.board-host');
  const side = h('div.panel');
  const bar = createEvalBar();
  root.append(h('div.board-layout.with-eval', h('div.board-col', bar.el, boardEl), side));
  const orientation = op.side === 'w' ? 'white' : 'black';
  bar.setOrientation(orientation);
  const chip = evalChip();
  let current = getLine(op.lineIds.find(id => !cardState(id)) || op.lineIds[0]);
  let ply = 0;
  const board = new Board(boardEl, { orientation });
  board.interactive = false;
  board.onOrientation = o => bar.setOrientation(o);

  const moveBox = h('div.movelist.clickable');
  const commentBox = h('div.comment');
  const goalBox = h('div.line-goal');
  const linesBox = h('div.lines');
  const progressHost = h('div');
  const learnBtn = h('a.btn.primary');
  const starBtn = h('button.btn', { onclick: () => { toggleRepertoire(op.id); upd(); } });
  function upd() { const on = inRepertoire(op.id); starBtn.textContent = on ? '★ In my repertoire' : '☆ Add to repertoire'; starBtn.classList.toggle('primary', !on); }
  upd();

  side.append(
    h('a.back', { href: '#/library' }, '← Library'),
    h('h1.op-title', h('span.side-dot', { class: op.side }), op.name),
    h('div.op-meta', h('span.chip', op.side === 'w' ? 'You play White' : 'You play Black'), h('span.chip', op.level), h('span.chip.eco-chip', { title: ECO_TIP, onclick: () => toastEco() }, 'ECO ' + op.eco + ' ⓘ')),
    h('p', op.summary),
    progressHost,
    h('div.ideas', h('b', 'Key ideas'), h('ul', op.ideas.map(i => h('li', i)))),
    h('div.btn-row', isGuest() ? null : starBtn, learnBtn, h('a.btn', { href: `#/train?mode=drill&opening=${op.id}` }, '🎯 Practice all'), op.category !== 'traps' && !isGuest() ? h('a.btn', { href: `#/play?opening=${op.id}` }, '🤝 Play it vs Coach') : null),
    h('h3', 'Lines'), linesBox,
    h('div.viewer', h('div.nav-row',
      h('button.btn.icon', { onclick: () => go(0) }, '⏮'), h('button.btn.icon', { onclick: () => go(ply - 1) }, '◀'),
      h('button.btn.icon', { onclick: () => go(ply + 1) }, '▶'), h('button.btn.icon', { onclick: () => go(current.moves.length) }, '⏭'),
      h('button.btn.icon', { title: 'Flip', onclick: () => board.flip() }, '⇅'),
      h('button.btn.sm', { title: 'Try other moves from this position with Stockfish', onclick: () => {
        location.hash = `#/explorer?moves=${encodeURIComponent(current.moves.slice(0, ply).map(m => m.san).join(' '))}&engine=1&side=${op.side}`; } }, routeLocked('explorer') ? '🔬 Explore from here 🔒' : '🔬 Explore from here')),
      goalBox, chip, moveBox, commentBox),
  );

  function drawLines() {
    linesBox.innerHTML = '';
    progressHost.replaceChildren(progressBar(op, { big: true }));
    const left = op.lineIds.filter(id => !cardState(id)).length;
    learnBtn.href = `#/train?mode=learn&opening=${op.id}${left ? '' : '&all=1'}`;
    learnBtn.textContent = left === op.lineIds.length ? '📘 Learn all lines' : left ? `📘 Continue learning (${left} new line${left > 1 ? 's' : ''})` : '📘 Go through all lines again';
    op.lineIds.forEach((lid, n) => {
      const l = getLine(lid);
      const st = cardState(lid);
      const mastered = st && (st.interval || 0) >= 1, due = st && st.due <= Date.now();
      const [cls, label, tip] = !st ? ['new', 'New', 'Not learned yet']
        : mastered ? [due ? 'due' : 'ok', '★ Mastered', due ? 'Mastered: due for a practice now' : `Mastered: next practice in ${Math.ceil((st.due - Date.now()) / 86400000)} day(s)`]
        : ['learned', '✓ Learned', 'Learned: now practise it from memory without mistakes to master it'];
      linesBox.append(h('div.line-row', { class: (l === current ? 'active ' : '') + 'st-' + cls, onclick: () => { current = l; go(0); drawLines(); } },
        h('span.line-n', `${n + 1}.`),
        h('div.line-main',
          h('div.line-top', h('span.line-status', { class: cls, title: tip }, label), endChip(l), h('span.line-name', l.name)),
          h('div.line-bottom', h('span.muted.small', `${Math.ceil(l.moves.length / 2)} moves`), h('span.grow'),
            h('a.btn.sm', { class: st ? '' : 'primary', href: `#/train?mode=learn&line=${encodeURIComponent(lid)}`, onclick: e => e.stopPropagation() }, st ? 'Learn again' : 'Learn'),
            h('a.btn.sm', { href: `#/train?mode=drill&line=${encodeURIComponent(lid)}`, onclick: e => e.stopPropagation() }, 'Practice')))));
    });
  }

  // badge with the evaluation at the end of a line, from the student's point of view
  function endChip(l) {
    const el = h('span.end-chip', { title: 'Evaluation at the end of this line' }, '…');
    evalWhite(l.moves[l.moves.length - 1].after).then(v => {
      const mine = op.side === 'b' ? -v : v;
      el.textContent = fmtEval(v);
      el.title = `End of line: ${outcomeText(v, op.side)}`;
      el.classList.add(mine > 35 ? 'good' : mine < -35 ? 'bad' : 'eq');
    }).catch(() => el.remove());
    return el;
  }

  function go(p) {
    p = Math.max(0, Math.min(current.moves.length, p));
    const forward = p === ply + 1;
    ply = p;
    const fen = ply === 0 ? new Chess().fen() : current.moves[ply - 1].after;
    const last = ply ? current.moves[ply - 1] : null;
    board.setPosition(fen, { lastMove: last ? [last.from, last.to] : null, animate: forward });
    if (forward && last) moveSound(last.san);
    goalBox.innerHTML = '';
    const outcome = h('div.line-outcome');
    goalBox.append(h('b', current.name), current.goal ? h('div', '🎯 ', current.goal) : null, outcome);
    const ln = current;
    evalWhite(ln.moves[ln.moves.length - 1].after).then(v => { if (ln === current) outcome.append(h('b', '🏁 Where it leads: '), outcomeText(v, op.side), '.'); }).catch(() => {});
    bar.show(fen, v => setEvalChip(chip, v, op.side));
    const nextMv = current.moves[ply];
    board.setArrows(nextMv ? [{ from: nextMv.from, to: nextMv.to, color: nextMv.color === op.side ? 'green' : 'blue' }] : []);
    moveBox.innerHTML = '';
    current.moves.forEach((m, i) => moveBox.append(h('span.mv', { class: (i === ply - 1 ? 'cur ' : '') + (m.comment ? 'has-c' : ''), onclick: () => go(i + 1) }, plyLabel(i, m.san))));
    commentBox.textContent = last?.comment || (ply === 0 ? 'Use ▶ or the → key to step through the line. Green arrows are your moves, blue arrows are your opponent\'s.' : '');
  }
  const onKey = e => { if (e.key === 'ArrowRight') go(ply + 1); if (e.key === 'ArrowLeft') go(ply - 1); };
  window.addEventListener('keydown', onKey);
  drawLines();
  go(0);
  return () => { board.destroy(); window.removeEventListener('keydown', onKey); };
}
