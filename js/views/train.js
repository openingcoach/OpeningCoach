// Training: Learn a line (guided) and Practice (spaced repetition drills).
import { Chess } from '../../vendor/chess.js';
import { Board } from '../board.js';
import { h, sound, moveSound, toast, plyLabel, celebrate } from '../ui.js';
import { settings } from '../settings.js';
import { openingLocked, signupWall, routeLocked } from '../access.js';
import { createEvalBar, evalChip, setEvalChip, evalWhite, outcomeText } from '../evals.js';
import {
  getLine, getOpening, dueLines, newLines, dueMistakeCards, recordReview, markLearned,
  repertoireIndex, fenKey, cardState, getMistakeCards, openingProgress,
} from '../repertoire.js';

function buildQueue(params) {
  const q = [];
  if (params.line) q.push({ type: 'line', id: params.line });
  else if (params.opening) {
    const op = getOpening(params.opening);
    // Learn mode: continue with the lines not learned yet (all of them once everything is learned)
    const fresh = params.mode === 'learn' && !params.all ? op?.lineIds.filter(id => !cardState(id)) : null;
    (fresh && fresh.length ? fresh : op?.lineIds || []).forEach(id => q.push({ type: 'line', id }));
  } else if (params.mode === 'mistakes') {
    const cards = params.card ? getMistakeCards().filter(c => c.id === params.card) : params.due ? dueMistakeCards() : getMistakeCards();
    cards.forEach(c => q.push({ type: 'pos', card: c }));
  } else {
    // daily review: due lines + due mistake positions + a few new lines
    dueLines().forEach(l => q.push({ type: 'line', id: l.id }));
    dueMistakeCards().forEach(c => q.push({ type: 'pos', card: c }));
    const fresh = newLines().slice(0, params.mode === 'review' ? 3 : 0);
    fresh.forEach(l => q.push({ type: 'line', id: l.id, learnFirst: true }));
  }
  return q;
}

export function renderTrain(root, params) {
  const lockedOp = params.opening || (params.line && params.line.split('#')[0]);
  if (lockedOp && openingLocked(lockedOp)) { root.append(signupWall('Sign up free to train this opening')); return; }
  const mode = params.mode || 'review';
  const queue = buildQueue(params);
  let qi = 0;
  const results = [];

  const boardEl = h('div.board-host');
  const panel = h('div.panel.train-panel');
  const bar = createEvalBar();
  root.append(h('div.board-layout.with-eval', h('div.board-col', bar.el, boardEl), panel));

  let chess, line, card, plyIdx, mistakesThis, wrongTries, userColor, learning, finished;
  const board = new Board(boardEl, {
    dests: sq => chess.moves({ square: sq, verbose: true }).map(m => m.to),
    fen: () => chess.fen(),
    onMove: (from, to, promo) => handleUserMove(from, to, promo),
  });
  board.onOrientation = o => bar.setOrientation(o);
  const chip = evalChip();
  // update the evaluation bar + text for the current position
  function showEval() { bar.show(chess.fen(), v => setEvalChip(chip, v, userColor)); }

  if (!queue.length && mode === 'mistakes') {
    panel.append(
      h('h2', 'No drills to practise'),
      h('p.muted', 'Save positions from your games with the "+ Drill" buttons in Game Review or My Games.'),
      h('div.btn-row', h('a.btn.primary', { href: '#/drills' }, 'My Drills'), h('a.btn', { href: '#/games?tab=review' }, 'Game Review')));
    board.setPosition(new Chess().fen(), { animate: false });
    board.interactive = false;
    return () => board.destroy();
  }
  if (!queue.length) {
    panel.append(
      h('h2', 'Nothing to review right now 🎉'),
      h('p.muted', 'All your repertoire lines are up to date. Learn a new line from the Library, or come back later when cards are due.'),
      h('div.btn-row',
        h('a.btn.primary', { href: '#/library' }, 'Open Library'),
        h('a.btn', { href: '#/train?mode=review&new=1', onclick: () => setTimeout(() => location.reload(), 0) }, 'Learn new lines')),
    );
    board.setPosition(new Chess().fen(), { animate: false });
    board.interactive = false;
    return () => board.destroy();
  }

  // ----- panel elements -----
  const titleEl = h('div.train-title');
  const counterEl = h('div.chip');
  const modeEl = h('div.chip.mode');
  const movesEl = h('div.movelist');
  const commentEl = h('div.comment');
  const feedbackEl = h('div.feedback');
  const btnHint = h('button.btn', { onclick: () => hint() }, '💡 Hint');
  const btnShow = h('button.btn', { onclick: () => showMove() }, 'Show move');
  const btnRestart = h('button.btn', { onclick: () => startCard() }, '↺ Restart');
  const btnNext = h('button.btn.primary', { onclick: () => next() }, 'Next ▶');
  // open the current position in the Explorer (new tab, so this session keeps going)
  const btnExplore = h('a.btn', { target: '_blank', rel: 'noopener', title: 'Try other moves from here with Stockfish (opens in a new tab)',
    onclick: () => { btnExplore.href = line
      ? `#/explorer?moves=${encodeURIComponent(chess.history().join(' '))}&engine=1&side=${userColor}`
      : `#/explorer?fen=${encodeURIComponent(chess.fen())}&engine=1&side=${userColor}`; } }, routeLocked('explorer') ? '🔬 Explore 🔒' : '🔬 Explore');
  const btnFlip = h('button.btn.icon', { title: 'Flip board', onclick: () => board.flip() }, '⇅');
  panel.append(
    h('div.train-head', modeEl, counterEl, btnFlip),
    titleEl, chip, movesEl, commentEl, feedbackEl,
    h('div.btn-row', btnHint, btnShow, btnRestart, btnExplore, btnNext),
    h('div.muted.small', '🔬 Explore: what if the opponent plays something else? Step back, try any move and let Stockfish show the best answer.'),
    h('div.muted.small', 'Tip: drag or click pieces. Right-click to draw arrows.'),
  );

  function startCard() {
    finished = false;
    mistakesThis = 0; wrongTries = 0;
    const item = queue[qi];
    counterEl.textContent = `${qi + 1} / ${queue.length}`;
    feedbackEl.textContent = ''; feedbackEl.className = 'feedback';
    btnNext.disabled = true;
    btnNext.textContent = 'Next ▶';
    board.setArrows([]);
    if (item.type === 'line') {
      card = null;
      line = getLine(item.id);
      userColor = line.side;
      learning = !item.forceTest && (mode === 'learn' || !!item.learnFirst);
      modeEl.textContent = learning ? 'LEARN' : 'PRACTICE';
      modeEl.className = 'chip mode ' + (learning ? 'learn' : 'drill');
      titleEl.innerHTML = '';
      const outcome = h('div.line-outcome');
      titleEl.append(h('div.op-name', line.opening.name), h('div.line-name', line.name), line.goal ? h('div.line-goal', h('b', '🎯 Goal: '), line.goal) : null, outcome);
      const thisLine = line;
      evalWhite(line.moves[line.moves.length - 1].after).then(v => { if (line === thisLine) outcome.append(h('b', '🏁 Where this line leads: '), outcomeText(v, line.side), '.'); }).catch(() => {});
      chess = new Chess();
      plyIdx = 0;
      board.setOrientation(userColor === 'w' ? 'white' : 'black');
      bar.setOrientation(board.orientation);
      board.movableColor = userColor;
      board.interactive = true;
      board.setPosition(chess.fen(), { animate: false });
      showEval();
      commentEl.textContent = learning ? (line.goal ? 'Follow the arrows and read the explanation after each move.' : (line.opening.summary || '')) : 'Play the moves of this line from memory.';
      renderMoves();
      setTimeout(autoPlay, 350);
    } else {
      line = null;
      card = item.card;
      userColor = card.color;
      learning = false;
      modeEl.textContent = 'FIX MISTAKE'; modeEl.className = 'chip mode fix';
      titleEl.innerHTML = '';
      titleEl.append(h('div.op-name', card.family || 'Position from your games'), h('div.line-name', `You played ${card.played} here${card.count > 1 ? ` (${card.count}×)` : ''}. Find the better move.`));
      chess = new Chess(card.fen);
      board.setOrientation(userColor === 'w' ? 'white' : 'black');
      bar.setOrientation(board.orientation);
      board.movableColor = userColor;
      board.interactive = true;
      board.setPosition(chess.fen(), { animate: false });
      showEval();
      commentEl.textContent = 'Find the best move for ' + (userColor === 'w' ? 'White' : 'Black') + '.';
      movesEl.innerHTML = '';
    }
  }

  function expectedMove() { return line ? line.moves[plyIdx] : null; }

  function renderMoves() {
    movesEl.innerHTML = '';
    if (!line) return;
    line.moves.forEach((m, i) => {
      if (i < plyIdx) movesEl.append(h('span.mv', { class: i === plyIdx - 1 ? 'cur' : '' }, plyLabel(i, m.san)));
    });
    if (!plyIdx) movesEl.append(h('span.muted.small', `${Math.ceil(line.moves.length / 2)} moves in this line`));
    movesEl.scrollTop = movesEl.scrollHeight;
  }

  function showLearnHint() {
    const exp = expectedMove();
    if (exp && learning && exp.color === userColor && settings.get('showHints')) {
      board.setArrows([{ from: exp.from, to: exp.to, color: 'green' }]);
      commentEl.textContent = `Your move: ${exp.san}.` + (exp.comment ? ' ' + exp.comment : '');
    }
  }

  function playMove(mv) {
    const r = chess.move({ from: mv.from, to: mv.to, promotion: mv.promotion });
    moveSound(r.san);
    board.setPosition(chess.fen(), { lastMove: [r.from, r.to], check: chess.inCheck() ? kingSquare() : null });
    plyIdx++;
    renderMoves();
    showEval();
    return r;
  }

  function kingSquare() {
    const turn = chess.turn();
    for (const row of chess.board()) for (const p of row) if (p && p.type === 'k' && p.color === turn) return p.square;
    return null;
  }

  function autoPlay() {
    if (!line) return;
    if (plyIdx >= line.moves.length) return finishLine();
    const exp = expectedMove();
    if (exp.color !== userColor) {
      board.interactive = false;
      setTimeout(() => {
        const r = playMove(exp);
        const commentText = exp.comment || '';
        if (commentText) commentEl.textContent = commentText;
        board.interactive = true;
        if (plyIdx >= line.moves.length) return finishLine();
        showLearnHint();
      }, plyIdx === 0 ? 150 : 420);
    } else showLearnHint();
  }

  function handleUserMove(from, to, promo) {
    if (finished) return false;
    let tmp;
    try { tmp = new Chess(chess.fen()).move({ from, to, promotion: promo || 'q' }); } catch { return false; }
    if (card) return handlePosMove(tmp);
    const exp = expectedMove();
    if (!exp || exp.color !== userColor) return false;
    if (tmp.san === exp.san) {
      board.setArrows([]);
      playMove(exp);
      feedbackEl.textContent = wrongTries ? '✓ Correct' : (learning ? '✓' : '✓ Correct');
      feedbackEl.className = 'feedback good';
      board.setMarks({ [exp.to]: 'good' });
      wrongTries = 0;
      commentEl.textContent = exp.comment || '';
      autoPlay();
      return true;
    }
    // alternative from repertoire?
    const idx = repertoireIndex(userColor).get(fenKey(chess.fen()));
    if (idx && idx.mine.has(tmp.san)) {
      feedbackEl.textContent = `${tmp.san} is also in your repertoire, but this line continues differently. Try again.`;
      feedbackEl.className = 'feedback warn';
      return false;
    }
    wrongTries++;
    if (!learning) mistakesThis++;
    sound.bad();
    board.shake();
    board.setMarks({ [to]: 'bad' });
    feedbackEl.textContent = `✗ ${tmp.san} is not the move.` + (wrongTries >= 2 ? ' Here is the answer:' : ' Try again.');
    feedbackEl.className = 'feedback bad';
    if (wrongTries >= 2 || learning) board.setArrows([{ from: exp.from, to: exp.to, color: 'green' }]);
    return false;
  }

  function handlePosMove(mv) {
    if (mv.san === card.best) {
      chess.move(mv.san);
      moveSound(mv.san);
      board.setPosition(chess.fen(), { lastMove: [mv.from, mv.to] });
      showEval();
      board.setMarks({ [mv.to]: 'good' });
      sound.good();
      feedbackEl.textContent = `✓ Correct! ${card.best} is the best move.`;
      feedbackEl.className = 'feedback good';
      commentEl.textContent = card.pv && card.pv.length > 1 ? `Engine line: ${pvToSan(card.fen, card.pv).join(' ')}` : '';
      done(mistakesThis);
      return true;
    }
    mistakesThis++; wrongTries++;
    sound.bad(); board.shake(); board.setMarks({ [mv.to]: 'bad' });
    feedbackEl.className = 'feedback bad';
    feedbackEl.textContent = mv.san === card.played ? `✗ ${mv.san} is the move you played in your game — it was a ${card.type}. Try again.` : `✗ ${mv.san} isn't best. Try again.`;
    if (wrongTries >= 2) {
      const from = card.bestUci?.slice(0, 2), to2 = card.bestUci?.slice(2, 4);
      if (from) board.setArrows([{ from, to: to2, color: 'green' }]);
    }
    return false;
  }

  function hint() {
    if (finished) return;
    if (card) {
      const from = card.bestUci?.slice(0, 2);
      if (from) board.setMarks({ [from]: 'hint' });
      mistakesThis = Math.max(mistakesThis, 1);
      return;
    }
    const exp = expectedMove();
    if (!exp || exp.color !== userColor) return;
    board.setMarks({ [exp.from]: 'hint' });
    if (!learning) mistakesThis = Math.max(mistakesThis, 1);
    feedbackEl.textContent = 'Hint: move the highlighted piece.'; feedbackEl.className = 'feedback warn';
  }

  function showMove() {
    if (finished) return;
    if (card) {
      const from = card.bestUci.slice(0, 2), to = card.bestUci.slice(2, 4);
      board.setArrows([{ from, to, color: 'green' }]);
      mistakesThis = Math.max(mistakesThis, 2);
      feedbackEl.textContent = `The best move is ${card.best}.`; feedbackEl.className = 'feedback warn';
      return;
    }
    const exp = expectedMove();
    if (!exp || exp.color !== userColor) return;
    board.setArrows([{ from: exp.from, to: exp.to, color: 'green' }]);
    if (!learning) mistakesThis = Math.max(mistakesThis, 2);
    feedbackEl.textContent = `The move is ${exp.san}.`; feedbackEl.className = 'feedback warn';
  }

  function outcomeBox() {
    const box = h('div.outcome-box');
    const l = line;
    evalWhite(chess.fen()).then(v => {
      box.append(h('b', '🏁 End of the line: '), outcomeText(v, l.side), '.',
        h('div.small.muted', 'Winning chances are estimated from the engine evaluation, for two players of equal strength.'));
    }).catch(() => box.remove());
    return box;
  }

  function finishLine() {
    if (finished) return;
    if (line) { panel.querySelector('.outcome-box')?.remove(); feedbackEl.after(outcomeBox()); }
    if (learning) {
      const isNew = !cardState(line.id);
      markLearned(line.id);
      finished = true;
      feedbackEl.className = 'feedback good';
      feedbackEl.textContent = 'Line learned! Now test yourself without hints.';
      btnNext.disabled = false;
      const op = getOpening(line.opening.id);
      if (isNew && op) {
        const pr = openingProgress(op);
        celebrate(pr.learned === pr.total ? `🏆 ${op.name} complete!` : '🎉 New line learned!',
          pr.learned === pr.total ? `You have learned all ${pr.total} lines. Amazing work!`
            : `${pr.learned} / ${pr.total} lines of the ${op.name}. ${pr.total - pr.learned === 1 ? 'Just one more to go!' : 'Keep going!'}`);
      } else sound.done();
      const btnTest = h('button.btn.primary', { onclick: () => { queue.splice(qi + 1, 0, { type: 'line', id: line.id, forceTest: true }); btnTest.remove(); next(); } }, 'Test me now');
      feedbackEl.append(' ', btnTest);
      results.push({ name: line.name, learned: true });
      if (qi === queue.length - 1) { const nid = nextLearnId(); btnNext.textContent = nid ? `Next line: ${getLine(nid).name} ▶` : 'Finish ✓'; }
      return;
    }
    done(mistakesThis);
  }

  function done(mistakes) {
    finished = true;
    const id = card ? card.id : line.id;
    const s = recordReview(id, mistakes);
    const days = s.interval;
    const when = `Next review in ${days} day${days === 1 ? '' : 's'}.`;
    if (card) {
      if (mistakes === 0) celebrate('✅ Solved!', `You found ${card.best}. ${when}`, { fireworks: false });
      else celebrate('🏁 Drill finished', 'This position comes back soon for another try.', { fireworks: false, warn: true });
    } else if (mistakes === 0) celebrate('✅ Line complete!', `Perfect, no mistakes. ${when}`);
    else celebrate('🏁 End of the line', `${mistakes} mistake${mistakes > 1 ? 's' : ''}. This line comes back soon for another try.`, { fireworks: false, warn: true });
    feedbackEl.className = 'feedback ' + (mistakes ? 'warn' : 'good');
    feedbackEl.textContent = mistakes
      ? `Finished with ${mistakes} mistake(s). You'll see this again soon.`
      : `Perfect! Next review in ${days} day${days === 1 ? '' : 's'}.`;
    results.push({ name: card ? `Position: ${card.best}` : line.name, mistakes });
    btnNext.disabled = false;
    if (qi === queue.length - 1) btnNext.textContent = 'Finish ✓';
  }

  function next() {
    panel.querySelector('.outcome-box')?.remove(); panel.querySelector('.next-line')?.remove();
    qi++;
    if (qi >= queue.length) {
      // learning: carry on with the next line of this opening that is not learned yet
      const nid = nextLearnId();
      if (!nid) return summary();
      queue.push({ type: 'line', id: nid, learnFirst: true });
    }
    startCard();
  }

  function nextLearnId() {
    if (mode !== 'learn' || !line) return null;
    const op = getOpening(line.opening.id);
    const seen = new Set(queue.map(q => q.id));
    return op?.lineIds.find(id => !cardState(id) && !seen.has(id)) || null;
  }

  function summary() {
    panel.innerHTML = '';
    const perfect = results.filter(r => r.mistakes === 0).length;
    const learned = results.filter(r => r.learned).length;
    panel.append(
      h('h2', 'Session complete! 🏆'),
      h('div.stat-row',
        h('div.stat', h('b', results.filter(r => !r.learned).length), h('span', 'reviewed')),
        h('div.stat', h('b', perfect), h('span', 'perfect')),
        h('div.stat', h('b', learned), h('span', 'learned'))),
      h('ul.result-list', results.map(r => h('li', { class: r.learned ? 'learn' : r.mistakes ? 'bad' : 'good' }, r.learned ? '📘 ' : r.mistakes ? '✗ ' : '✓ ', r.name, r.mistakes ? ` (${r.mistakes} mistakes)` : ''))),
      h('div.btn-row', mode === 'mistakes' ? h('a.btn.primary', { href: '#/drills' }, 'Back to My Drills') : h('a.btn.primary', { href: '#/coach' }, 'Back to Coach'), h('a.btn', { href: '#/library' }, 'Library')),
    );
    board.interactive = false;
  }

  function pvToSan(fen, pv) {
    const c = new Chess(fen); const out = [];
    for (const u of pv.slice(0, 6)) { try { out.push(c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san); } catch { break; } }
    return out;
  }

  const onKey = e => {
    if (e.key === 'Enter' && !btnNext.disabled) next();
    if (e.key.toLowerCase() === 'h') hint();
    if (e.key.toLowerCase() === 'f') board.flip();
  };
  window.addEventListener('keydown', onKey);
  startCard();
  return () => { board.destroy(); window.removeEventListener('keydown', onKey); };
}
