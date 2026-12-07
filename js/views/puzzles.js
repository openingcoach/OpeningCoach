// Puzzles: rated (adaptive), practice (choose difficulty/theme), streak, and stats.
import { Chess } from '../../vendor/chess.js';
import { Board } from '../board.js';
import { h, sound, moveSound, toast } from '../ui.js';
import {
  loadPuzzles, LEVELS, THEMES, themeLabel, keyThemes, getStats, recordAttempt, saveStreak,
  pickNear, pickRandom, setStartRating, ratingDelta,
  puzzlesToday,
} from '../puzzles.js';
import { isGuest, signupWall, GUEST_PUZZLES_PER_DAY } from '../access.js';

const prefs = { mode: 'rated', level: 'medium', theme: 'any' };
const MODES = [['rated', '⭐ Rated'], ['practice', '🎯 Practice'], ['streak', '🔥 Streak'], ['stats', '📈 My stats']];

export function renderPuzzles(root, params) {
  if (params.mode && MODES.some(m => m[0] === params.mode)) prefs.mode = params.mode;
  if (params.theme) { prefs.theme = params.theme; prefs.mode = 'practice'; }
  if (params.level) { prefs.level = params.level; prefs.mode = 'practice'; }

  const boardEl = h('div.board-host');
  const panel = h('div.panel.puzzle-panel');
  root.append(h('div.board-layout', boardEl, panel));

  let puzzles = null, p = null, chess = null, step = 0, userColor = 'w', failed = false, finished = false;
  let usedHelp = false, timer = null, streak = 0, streakOver = false, streakSeen = {}, seq = 0;

  const board = new Board(boardEl, {
    dests: sq => chess ? chess.moves({ square: sq, verbose: true }).map(m => m.to) : [],
    fen: () => chess ? chess.fen() : new Chess().fen(),
    onMove: (from, to, promo) => userMove(from, to, promo),
  });
  board.interactive = false;
  board.setPosition(new Chess().fen(), { animate: false });

  // ----- panel -----
  const tabs = h('div.tabs.puzzle-tabs');
  const body = h('div.puzzle-body');
  panel.append(h('div.page-head.compact', h('h1', '🧩 Puzzles')), tabs, body);

  function drawTabs() {
    tabs.innerHTML = '';
    for (const [id, label] of MODES) tabs.append(h('button.tab', { class: prefs.mode === id ? 'active' : '', onclick: () => { prefs.mode = id; start(); } }, label));
  }

  const promptEl = h('div.puzzle-prompt');
  const feedbackEl = h('div.feedback');
  const infoEl = h('div.puzzle-info');
  const ratingEl = h('div.puzzle-rating');
  const btnRow = h('div.btn-row');

  function setFeedback(text, kind = '') { feedbackEl.className = 'feedback ' + kind; feedbackEl.textContent = text; }

  async function start() {
    drawTabs();
    body.innerHTML = '';
    clearTimeout(timer);
    if (prefs.mode === 'stats') { board.interactive = false; drawStats(); return; }
    body.append(h('p.muted', 'Loading 12,000+ puzzles…'));
    try { puzzles = puzzles || await loadPuzzles(); }
    catch (e) { body.innerHTML = ''; body.append(h('p.feedback.bad', e.message)); return; }
    body.innerHTML = '';
    if (prefs.mode === 'streak') { streak = 0; streakOver = false; streakSeen = {}; }
    body.append(controls(), ratingEl, promptEl, feedbackEl, infoEl, btnRow,
      h('div.muted.small', 'Keys: Enter = next puzzle · H = hint · S = show solution. Drag or click pieces.'));
    nextPuzzle();
  }

  function controls() {
    const s = getStats();
    if (prefs.mode === 'rated') {
      const box = h('div.puzzle-controls');
      if (s.n === 0) {
        const sel = h('select', { onchange: e => { setStartRating(+e.target.value); drawRating(); nextPuzzle(); } },
          [['800', 'New to chess (800)'], ['1200', 'Casual player (1200)'], ['1500', 'Club player (1500)'], ['1800', 'Strong club player (1800)'], ['2100', 'Expert (2100)']]
            .map(([v, l]) => h('option', { value: v }, l)));
        sel.value = String(s.rating);
        box.append(h('label.field.start-level', h('span', 'Starting level (choose before your first puzzle)'), sel));
      }
      box.append(h('p.muted.small', 'Puzzles adapt to your rating: solve one and the next gets harder; miss one and it gets easier.'));
      return box;
    }
    if (prefs.mode === 'practice') {
      const lv = h('select', { onchange: e => { prefs.level = e.target.value; nextPuzzle(); } }, LEVELS.map(l => h('option', { value: l.id }, l.label)));
      lv.value = prefs.level;
      const th = h('select', { onchange: e => { prefs.theme = e.target.value; nextPuzzle(); } },
        h('option', { value: 'any' }, 'All themes'), Object.entries(THEMES).map(([k, v]) => h('option', { value: k }, v)));
      th.value = prefs.theme;
      return h('div.puzzle-controls', h('label.field', h('span', 'Difficulty'), lv), h('label.field', h('span', 'Theme'), th),
        h('p.muted.small', 'Practice puzzles do not change your rating.'));
    }
    if (prefs.mode === 'streak') {
      return h('div.puzzle-controls', h('p.muted.small', 'Puzzles start easy and get harder each time you solve one. One mistake ends the streak. How far can you go?'));
    }
    return h('div');
  }

  function drawRating(delta) {
    const s = getStats();
    if (s.n > 0) body.querySelector('.start-level')?.remove();
    ratingEl.innerHTML = '';
    if (prefs.mode === 'rated') {
      ratingEl.append(h('div.stat-row',
        h('div.stat', h('b', s.rating, delta ? h('small.delta', { class: delta > 0 ? 'up' : 'down' }, (delta > 0 ? ' +' : ' ') + delta) : null), h('span', 'Puzzle rating')),
        h('div.stat', h('b', s.n), h('span', 'Solved / tried ' + (s.n ? Math.round(100 * s.ok / s.n) + '%' : ''))),
        h('div.stat', h('b', s.streakBest), h('span', 'Best streak'))));
    } else if (prefs.mode === 'streak') {
      ratingEl.append(h('div.stat-row',
        h('div.stat', h('b', streak), h('span', 'Current streak')),
        h('div.stat', h('b', s.streakBest), h('span', 'Best streak'))));
    } else ratingEl.append(h('div'));
  }

  function choose() {
    const s = getStats();
    if (prefs.mode === 'rated') return pickNear(puzzles, s.rating, {}, s.seen);
    if (prefs.mode === 'practice') return pickRandom(puzzles, { level: prefs.level, theme: prefs.theme }, s.seen);
    // streak: 600 -> +45 per solved puzzle
    return pickNear(puzzles, 600 + streak * 45, {}, { ...s.seen, ...streakSeen });
  }

  function guestLimitReached() {
    if (!isGuest() || puzzlesToday() < GUEST_PUZZLES_PER_DAY) return false;
    clearTimeout(timer); seq++; chess = null; board.interactive = false;
    body.innerHTML = '';
    body.append(signupWall(`You've solved today's ${GUEST_PUZZLES_PER_DAY} free puzzles 🎉`,
      'Sign up free for unlimited puzzles (12,000+), a saved puzzle rating, streaks and stats on all your devices. Or come back tomorrow for more free puzzles.'));
    return true;
  }

  function nextPuzzle() {
    if (guestLimitReached()) return;
    if (prefs.mode === 'streak' && streakOver) { streak = 0; streakOver = false; streakSeen = {}; }
    const next = choose();
    if (!next) { clearTimeout(timer); seq++; setFeedback('No puzzles match these filters.', 'warn'); return; }
    if (prefs.mode === 'streak') streakSeen[next.id] = 1;
    setup(next, false);
  }

  // isRetry: replay the same puzzle; the result was already recorded, so it does not count again
  function setup(puzzle, isRetry) {
    clearTimeout(timer);
    const mySeq = ++seq;
    p = puzzle; panel.dataset.puzzle = p.id;
    chess = new Chess(p.fen);
    step = 0; failed = isRetry; finished = false; usedHelp = isRetry;
    userColor = chess.turn() === 'w' ? 'b' : 'w';
    board.setOrientation(userColor === 'w' ? 'white' : 'black');
    board.setArrows([]); board.setMarks({});
    board.setPosition(chess.fen(), { animate: false });
    board.interactive = false;
    drawRating();
    promptEl.innerHTML = '';
    promptEl.append(h('span.turn-dot', { class: userColor }), h('span', h('b', 'Your turn: '), (userColor === 'w' ? 'White' : 'Black') + ' to move. Find the best move!'));
    setFeedback(isRetry ? 'Retry: this attempt does not count again.' : '');
    drawInfo();
    drawButtons();
    timer = setTimeout(() => { if (mySeq === seq) playOpp(); }, isRetry ? 450 : 650);
  }

  function drawInfo() {
    infoEl.innerHTML = '';
    const showThemes = finished;
    infoEl.append(h('div.chips',
      h('span.chip', 'Puzzle rating ' + p.rating),
      showThemes ? keyThemes(p).slice(0, 5).map(t => h('a.chip.theme', { href: `#/puzzles?theme=${THEMES[t] ? t : 'any'}`, title: 'Practice this theme' }, themeLabel(t))) : h('span.chip', 'Themes hidden until solved'),
      showThemes && p.opening ? h('span.chip', p.opening.replace(/_/g, ' ')) : null));
  }

  function drawButtons() {
    btnRow.innerHTML = '';
    if (!finished) {
      btnRow.append(
        h('button.btn', { onclick: hint }, '💡 Hint'),
        h('button.btn', { onclick: showSolution }, '👁 Show solution'),
        h('button.btn.icon', { title: 'Flip board', onclick: () => board.flip() }, '⇅'));
    } else {
      btnRow.append(
        h('button.btn.primary', { onclick: nextPuzzle }, prefs.mode === 'streak' && streakOver ? '🔥 New streak' : 'Next puzzle ▶'),
        prefs.mode === 'streak' ? null : h('button.btn', { onclick: retry }, '↺ Retry'),
        h('a.btn', { href: `#/explorer?fen=${encodeURIComponent(analysisFen())}` }, '🔬 Analyze'),
        h('a.btn', { href: `https://lichess.org/training/${p.id}`, target: '_blank', rel: 'noopener' }, 'Lichess ↗'));
    }
  }
  function analysisFen() { const c = new Chess(p.fen); try { c.move(uciObj(p.moves[0])); } catch {} return c.fen(); }

  function retry() { setup(p, true); }

  const uciObj = u => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });

  function playOpp() {
    const u = p.moves[step];
    if (!u) return;
    const mv = chess.move(uciObj(u));
    step++;
    board.setPosition(chess.fen(), { lastMove: [mv.from, mv.to], check: chess.inCheck() });
    moveSound(mv.san);
    board.movableColor = userColor;
    board.interactive = !finished;
  }

  function userMove(from, to, promo) {
    if (finished || !p || step >= p.moves.length || chess.turn() !== userColor) return false;
    let mv;
    const probe = new Chess(chess.fen());
    try { mv = probe.move({ from, to, promotion: promo || 'q' }); } catch { return false; }
    const expectedU = p.moves[step];
    const uci = mv.from + mv.to + (mv.promotion || '');
    const correct = uci === expectedU || probe.isCheckmate();
    if (!correct) {
      sound.bad(); board.shake?.();
      if (!failed) { failed = true; onFail(); }
      setFeedback(`✗ ${mv.san} is not the move. ${prefs.mode === 'streak' ? '' : 'Try again, or use Hint / Show solution.'}`, 'bad');
      if (prefs.mode === 'streak') endStreak();
      return false;
    }
    chess.move({ from, to, promotion: promo || 'q' });
    step++;
    board.setMarks({});
    board.setPosition(chess.fen(), { lastMove: [from, to], animate: false, check: chess.inCheck() });
    moveSound(mv.san);
    if (step >= p.moves.length || chess.isCheckmate()) { solved(); return true; }
    setFeedback('✓ ' + mv.san + ' — correct! Keep going…', 'good');
    sound.good();
    board.interactive = false;
    const mySeq = seq;
    timer = setTimeout(() => { if (mySeq === seq) playOpp(); }, 450);
    return true;
  }

  function onFail() {
    if (prefs.mode === 'rated') {
      const { delta } = recordAttempt(p, false, { rated: true });
      drawRating(delta);
    } else if (prefs.mode === 'practice') recordAttempt(p, false, { rated: false });
  }

  function endStreak() {
    finished = true; streakOver = true; board.interactive = false;
    recordAttempt(p, false, { rated: false });
    const best = saveStreak(streak);
    setFeedback(`Streak over: ${streak} solved.${best && streak ? ' 🎉 New personal best!' : ''}`, 'bad');
    showLine();
    drawInfo(); drawButtons(); drawRating();
  }

  function solved() {
    finished = true; board.interactive = false;
    sound.done?.();
    if (prefs.mode === 'streak') {
      if (!failed) { streak++; recordAttempt(p, true, { rated: false }); saveStreak(streak); }
      setFeedback(`🔥 Solved! Streak: ${streak}`, 'good');
      drawRating();
      drawInfo(); drawButtons();
      const mySeq = seq; timer = setTimeout(() => { if (mySeq === seq) nextPuzzle(); }, 1100);
      return;
    }
    if (!failed) {
      const res = recordAttempt(p, true, { rated: prefs.mode === 'rated' });
      setFeedback('🎉 Solved!' + (prefs.mode === 'rated' ? ` Rating ${res.delta >= 0 ? '+' : ''}${res.delta}` : ''), 'good');
      drawRating(res.delta);
    } else {
      setFeedback('✓ Finished, but with help or a mistake, so it counts as a miss.', 'warn');
    }
    drawInfo(); drawButtons();
  }

  function hint() {
    if (finished || chess.turn() !== userColor) return;
    if (!usedHelp && !failed && prefs.mode !== 'practice') {
      failed = true; onFail();
      if (prefs.mode === 'streak') { endStreak(); return; }
    }
    usedHelp = true;
    const u = p.moves[step];
    const piece = chess.get(u.slice(0, 2));
    board.setMarks({ [u.slice(0, 2)]: 'hint' });
    const names = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
    setFeedback(`💡 Move your ${names[piece?.type] || 'piece'} on ${u.slice(0, 2)}.` + (prefs.mode === 'rated' ? ' (A hint counts as a miss.)' : ''), 'warn');
  }

  function showLine() {
    // show the remaining solution as text + arrow for the next move
    const c = new Chess(chess.fen());
    const sans = [];
    for (let i = step; i < p.moves.length; i++) { try { sans.push(c.move(uciObj(p.moves[i])).san); } catch { break; } }
    if (sans.length) infoEl.prepend(h('div.solution', h('b', 'Solution: '), sans.join(' ')));
    const u = p.moves[step];
    if (u) board.setArrows([{ from: u.slice(0, 2), to: u.slice(2, 4), color: 'green' }]);
  }

  function showSolution() {
    if (finished) return;
    if (!failed) { failed = true; onFail(); }
    if (prefs.mode === 'streak') { endStreak(); return; }
    usedHelp = true; finished = true; board.interactive = false;
    const mySeq = seq;
    const playRest = () => {
      if (mySeq !== seq || step >= p.moves.length) { if (mySeq === seq) { setFeedback('Here is the solution. Study it and try the next one!', 'warn'); drawInfo(); drawButtons(); } return; }
      const mv = chess.move(uciObj(p.moves[step])); step++;
      board.setPosition(chess.fen(), { lastMove: [mv.from, mv.to], check: chess.inCheck() });
      moveSound(mv.san);
      timer = setTimeout(playRest, 750);
    };
    const c = new Chess(chess.fen()); const sans = [];
    for (let i = step; i < p.moves.length; i++) { try { sans.push(c.move(uciObj(p.moves[i])).san); } catch { break; } }
    setFeedback('Solution: ' + sans.join(' '), 'warn');
    playRest();
  }

  // ----- stats -----
  function drawStats() {
    const s = getStats();
    const rated = s.hist.filter(x => x[5]);
    const last = s.hist.slice(-30).reverse();
    const themeRows = Object.entries(s.themes).filter(([, v]) => v[1] >= 3)
      .map(([t, [ok, n]]) => ({ t, ok, n, pct: ok / n })).sort((a, b) => a.pct - b.pct);
    body.append(
      h('div.stat-row',
        h('div.stat', h('b', s.rating), h('span', 'Puzzle rating')),
        h('div.stat', h('b', s.n), h('span', 'Puzzles tried')),
        h('div.stat', h('b', s.n ? Math.round(100 * s.ok / s.n) + '%' : '–'), h('span', 'Solved first try')),
        h('div.stat', h('b', s.streakBest), h('span', 'Best streak'))),
      rated.length > 1 ? h('div.card.flat', h('b', 'Rating history'), sparkline(rated.map(x => x[4]))) : null,
      h('h3', 'Themes'),
      themeRows.length ? h('div.theme-table', themeRows.map(r => h('div.theme-row',
        h('span.grow', themeLabel(r.t)),
        h('div.mastery.inline', h('div', { style: { width: Math.round(r.pct * 100) + '%' } })),
        h('span.muted.small', `${r.ok}/${r.n}`),
        THEMES[r.t] ? h('a.btn.sm', { href: `#/puzzles?theme=${r.t}` }, 'Practice') : h('span')))) :
        h('p.muted', 'Solve a few puzzles to see which themes are your strengths and weaknesses.'),
      themeRows.length ? h('p.muted.small', 'Weakest themes are at the top. Practising them is the fastest way to improve.') : null,
      h('h3', 'Recent puzzles'),
      last.length ? h('div.recent', last.map(x => h('a.recent-item', { class: x[2] ? 'ok' : 'bad', href: `https://lichess.org/training/${x[0]}`, target: '_blank', rel: 'noopener', title: `Puzzle ${x[0]} · rating ${x[1]}` }, x[2] ? '✓' : '✗', h('small', x[1])))) : h('p.muted', 'No puzzles yet.'),
      h('div.btn-row', h('button.btn.primary', { onclick: () => { prefs.mode = 'rated'; start(); } }, 'Start solving ▶')),
    );
  }

  function sparkline(vals) {
    const W = 440, H = 90, min = Math.min(...vals) - 10, max = Math.max(...vals) + 10;
    const pts = vals.map((v, i) => `${(i / (vals.length - 1)) * W},${H - ((v - min) / (max - min)) * H}`).join(' ');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('class', 'spark');
    svg.innerHTML = `<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" points="${pts}"/>`;
    return h('div', svg, h('div.muted.small', `${Math.round(min + 10)} – ${Math.round(max - 10)}`));
  }

  const onKey = e => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (prefs.mode === 'stats' || !p) return;
    if (e.key === 'Enter' && finished) nextPuzzle();
    else if (e.key.toLowerCase() === 'h') hint();
    else if (e.key.toLowerCase() === 's') showSolution();
  };
  window.addEventListener('keydown', onKey);
  start();
  return () => { clearTimeout(timer); seq++; board.destroy(); window.removeEventListener('keydown', onKey); };
}

export { ratingDelta };
