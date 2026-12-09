// Coach dashboard: connect a chess.com account, today's plan, insights.
import { h, toast, miniBoard, scoreBar, plyLabel } from '../ui.js';
import { puzzlesToday, getStats as getPuzzleStats } from '../puzzles.js';
import { settings } from '../settings.js';
import { state, connect, reloadGames, setFilters, derived, logout, saveScan } from '../state.js';
import { coachInsights, suggestRepertoire, pct, engineScan } from '../analysis.js';
import { dueLines, newLines, dueMistakeCards, repertoireLines, getRepertoireIds, toggleRepertoire, inRepertoire, addMistakeCard, streak, getOpenings } from '../repertoire.js';
import { Chess } from '../../vendor/chess.js';
import { isGuest, GUEST_OPENINGS, GUEST_PUZZLES_PER_DAY } from '../access.js';

export function renderCoach(root) {
  if (isGuest()) return renderGuestHome(root);
  if (!state.username) return renderWelcome(root);

  const d = derived();
  const p = state.profile;
  const s = state.stats || {};
  const rating = k => s[k]?.last?.rating ?? '—';

  // ---- header ----
  root.append(h('div.profile-head',
    h('img.avatar', { src: p?.avatar || 'assets/avatar.svg', alt: '', onerror: e => { e.target.src = 'assets/avatar.svg'; } }),
    h('div.grow',
      h('h1', state.username, p?.title ? h('span.title-badge', p.title) : null),
      h('div.ratings',
        h('span', '⚡ Bullet ', h('b', rating('chess_bullet'))),
        h('span', '🔥 Blitz ', h('b', rating('chess_blitz'))),
        h('span', '⏱ Rapid ', h('b', rating('chess_rapid'))),
        h('span', '☀ Daily ', h('b', rating('chess_daily'))))),
    h('div.btn-col',
      h('a.btn.sm', { href: `https://www.chess.com/member/${encodeURIComponent(state.username)}`, target: '_blank', rel: 'noopener' }, 'chess.com profile ↗'),
      h('button.btn.sm', { onclick: () => { logout(); } }, 'Switch player'))));

  // ---- load controls ----
  const months = h('select', { onchange: e => setFilters({ months: +e.target.value }) },
    [1, 3, 6, 12, 24].map(m => h('option', { value: m, selected: state.filters.months === m }, `Last ${m} month${m > 1 ? 's' : ''}`)));
  const tcs = ['bullet', 'blitz', 'rapid', 'daily'].map(tc => h('label.chk', h('input', { type: 'checkbox', checked: state.filters.timeClasses.includes(tc),
    onchange: e => { const set = new Set(state.filters.timeClasses); e.target.checked ? set.add(tc) : set.delete(tc); setFilters({ timeClasses: [...set] }); } }), ' ' + tc));
  root.append(h('div.card.loadbar',
    months, ...tcs, h('div.grow'),
    state.loading ? h('span.muted', h('span.spinner'), ' ', state.progress) : h('span.muted', `${state.games.length} games loaded`),
    h('button.btn', { onclick: reloadGames, disabled: state.loading }, '↻ Refresh')));
  if (state.error) root.append(h('div.card.error', '⚠ ', state.error));

  const cols = h('div.coach-grid');
  root.append(cols);
  const left = h('div.col'), right = h('div.col');
  cols.append(left, right);

  // ---- today's plan ----
  const due = dueLines().length, fresh = newLines().length, fix = dueMistakeCards().length;
  left.append(h('div.card.plan',
    h('h2', "Today's training"),
    h('div.stat-row',
      h('div.stat', h('b', due), h('span', 'lines due')),
      h('div.stat', h('b', fix), h('span', 'mistakes to fix')),
      h('div.stat', h('b', fresh), h('span', 'new lines')),
      h('div.stat', h('b', `${puzzlesToday()}/10`), h('span', 'puzzles today')),
      h('div.stat', h('b', streak() + '🔥'), h('span', 'day streak'))),
    h('div.btn-row',
      h('a.btn.primary.big', { href: '#/train?mode=review' }, due + fix ? `▶ Start training (${due + fix + Math.min(3, fresh)})` : fresh ? '▶ Learn new lines' : '▶ Train'),
      h('a.btn', { href: '#/drills' }, fix ? `🧠 My Drills (${fix} due)` : '🧠 My Drills'),
      h('a.btn', { href: '#/puzzles' }, `🧩 Puzzles (${getPuzzleStats().rating})`),
      h('a.btn', { href: '#/play' }, '🤝 Play vs Coach'))));

  if (!d) {
    left.append(h('div.card', state.loading ? h('p', h('span.spinner'), ' Loading games from chess.com…') : h('p.muted', 'No games found for these filters. Try a longer period or more time controls.')));
    return;
  }

  // ---- coach insights ----
  const insights = coachInsights({ stats: d.stats, firsts: d.firsts, check: d.check, scan: state.scan, games: state.games });
  const insBox = h('div.card', h('h2', '🧠 Coach says'));
  if (!insights.length) insBox.append(h('p.muted', 'Play more games or run the Stockfish scan to get personal advice.'));
  for (const ins of insights.slice(0, 6)) {
    const actions = [];
    if (ins.kind === 'mistake' || ins.kind === 'deviation') {
      const m = ins.data;
      actions.push(h('button.btn.sm', { onclick: () => {
        const best = ins.kind === 'mistake' ? m.best : m.expected[0];
        let bestUci = m.bestUci;
        if (!bestUci) { try { const mv = new Chess(m.fen).move(best); bestUci = mv.from + mv.to + (mv.promotion || ''); } catch {} }
        addMistakeCard({ fen: m.fen, best, bestUci, played: m.played, color: m.color, family: m.family || '', type: m.type || 'deviation', count: m.count, pv: m.pv || [] });
        toast('Added to My Drills ✓', 'good');
      } }, '+ Drill this'));
    }
    if (ins.family) actions.push(h('a.btn.sm', { href: `#/games?tab=openings&family=${encodeURIComponent(ins.family)}` }, 'See games'));
    if (ins.kind === 'gap') actions.push(h('a.btn.sm', { href: `#/explorer?fen=${encodeURIComponent(ins.data.fen)}&play=${encodeURIComponent(ins.data.played)}` }, 'Explore'));
    insBox.append(h('div.insight', { class: ins.kind },
      ins.data?.fen ? miniBoard(ins.data.fen, { orientation: ins.data.color === 'b' ? 'black' : 'white', size: 92 }) : h('div.ins-icon', { weak: '📉', strong: '💪', focus: '🎯', tactics: '⚠️', gap: '🕳️', deviation: '↪️', mistake: '❌' }[ins.kind] || '💡'),
      h('div.grow', h('b', ins.title), h('p', ins.text), h('div.btn-row', actions))));
  }
  left.append(insBox);

  // ---- engine scan ----
  left.append(scanCard());

  // ---- performance summary ----
  const t = d.stats.totals;
  right.append(h('div.card.play-card',
    h('h2', '🤝 Play vs Coach'),
    h('p.muted', 'Play a practice game from any opening in the library. The Coach shows you the best moves and book moves as you play, and rates each of your moves.'),
    h('a.btn.primary', { href: '#/play' }, '▶ Play a game')));
  right.append(h('div.card',
    h('h2', 'Results by color'),
    h('div.color-res', h('span.side-dot.w'), h('b', 'White'), h('span.grow'), h('span', `${t.w.n} games · ${pct(t.w)}%`)), scoreBar(t.w),
    h('div.color-res', h('span.side-dot.b'), h('b', 'Black'), h('span.grow'), h('span', `${t.b.n} games · ${pct(t.b)}%`)), scoreBar(t.b),
    h('h3', 'Most played'),
    topTable(d.stats.white.slice(0, 4), 'w'), topTable(d.stats.black.slice(0, 5), 'b'),
    h('a.btn.sm', { href: '#/games' }, 'Full opening report →')));

  // ---- repertoire suggestions ----
  const sugg = suggestRepertoire(state.games).filter(x => x.opening);
  const repBox = h('div.card', h('h2', '📚 Repertoire built from your games'),
    h('p.muted.small', 'These library openings match what you actually play. ★ adds them to your training.'));
  for (const sgt of sugg.slice(0, 8)) {
    const on = inRepertoire(sgt.opening.id);
    repBox.append(h('div.sugg-row',
      h('span.side-dot', { class: sgt.opening.side }),
      h('a.grow', { href: `#/opening/${sgt.opening.id}` }, sgt.opening.name),
      h('span.muted.small', `${sgt.games} games`),
      h('button.star', { class: on ? 'on' : '', onclick: e => { toggleRepertoire(sgt.opening.id); e.target.classList.toggle('on'); e.target.textContent = inRepertoire(sgt.opening.id) ? '★' : '☆'; } }, on ? '★' : '☆')));
  }
  if (!sugg.length) repBox.append(h('p.muted', 'No matches yet.'));
  repBox.append(h('div.muted.small', `Your repertoire: ${getRepertoireIds().length} openings, ${repertoireLines().length} lines.`));
  right.append(repBox);

  // ---- repertoire check ----
  const ch = d.check;
  right.append(h('div.card',
    h('h2', '🧭 Repertoire check'),
    h('p.small.muted', `${ch.followed} of ${ch.checked} games reached your prepared lines.`),
    h('div', `${ch.deviations.length} positions where you left your repertoire · ${ch.gaps.length} opponent moves you haven't prepared`),
    h('a.btn.sm', { href: '#/games?tab=check' }, 'Review them →')));
}

function topTable(list, color) {
  return h('table.mini-table', h('tbody', list.map(o => h('tr',
    h('td', h('span.side-dot', { class: color })),
    h('td.grow', h('a', { href: `#/games?tab=openings&family=${encodeURIComponent(o.family)}` }, o.family)),
    h('td.num', o.n), h('td.num', { class: pct(o) >= 55 ? 'good' : pct(o) <= 45 ? 'bad' : '' }, pct(o) + '%')))));
}

let scanRunning = null;
function scanCard() {
  const box = h('div.card', h('h2', '🔍 Stockfish opening scan'));
  const scan = state.scan;
  const nSel = h('select', [10, 25, 50, 100].map(n => h('option', { value: n, selected: n === 25 }, `${n} recent games`)));
  const plySel = h('select', [[16, 'first 8 moves'], [24, 'first 12 moves'], [30, 'first 15 moves']].map(([v, l]) => h('option', { value: v, selected: v === 24 }, l)));
  const prog = h('div.progress', h('div'));
  const status = h('span.muted.small');
  const btn = h('button.btn.primary', {}, scanRunning ? 'Stop' : 'Run scan');
  btn.onclick = async () => {
    if (scanRunning) { scanRunning.cancel = true; return; }
    const job = { cancel: false };
    scanRunning = job;
    btn.textContent = 'Stop';
    try {
      const res = await engineScan(state.games, {
        maxGames: +nSel.value, maxPly: +plySel.value, depth: settings.get('engineDepth'),
        isCancelled: () => job.cancel,
        onProgress: (i, n) => { prog.firstChild.style.width = (100 * i / n) + '%'; status.textContent = `Analyzing game ${Math.min(i + 1, n)} of ${n}…`; },
      });
      saveScan(res);
      toast(`Scan finished: ${res.mistakes.length} opening mistakes found`, 'good');
    } catch (e) { toast('Engine error: ' + e.message, 'bad'); }
    scanRunning = null;
  };
  box.append(h('p.small.muted', 'Stockfish runs locally in your browser and checks every move you made in the opening. Repeated mistakes become drills.'),
    h('div.btn-row', nSel, plySel, btn), prog, status);
  if (scan) {
    const avg = scan.perGame.length ? scan.perGame.reduce((a, g) => a + g.avgLoss, 0) / scan.perGame.length : 0;
    const acc = Math.max(0, Math.round(100 - avg * 250));
    const counts = { blunder: 0, mistake: 0, inaccuracy: 0 };
    scan.mistakes.forEach(m => counts[m.type] += m.count);
    box.append(h('div.stat-row',
      h('div.stat', h('b', acc + '%'), h('span', 'opening accuracy')),
      h('div.stat.bad', h('b', counts.blunder), h('span', 'blunders')),
      h('div.stat.warn', h('b', counts.mistake), h('span', 'mistakes')),
      h('div.stat', h('b', counts.inaccuracy), h('span', 'inaccuracies'))),
      h('div.muted.small', `${scan.scanned} games scanned, depth ${scan.depth}. `, h('a', { href: '#/games?tab=mistakes' }, 'See all mistakes →')));
    const top = scan.mistakes.slice(0, 3);
    for (const m of top) box.append(mistakeRow(m));
  }
  return box;
}

export function mistakeRow(m) {
  const mv = (() => { try { return new Chess(m.fen).move(m.played); } catch { return null; } })();
  const arrows = [];
  if (mv) arrows.push({ from: mv.from, to: mv.to, color: 'red' });
  if (m.bestUci) arrows.push({ from: m.bestUci.slice(0, 2), to: m.bestUci.slice(2, 4), color: 'green' });
  return h('div.mistake-row', { class: m.type },
    miniBoard(m.fen, { orientation: m.color === 'b' ? 'black' : 'white', size: 120, arrows }),
    h('div.grow',
      h('div', h('span.tag', { class: m.type }, m.type), ' ', h('b', plyLabel(m.ply, m.played)), ' → better ', h('b.good', m.best)),
      h('div.muted.small', `${m.family || ''} · ${m.count}× in your games`),
      h('div.btn-row',
        h('button.btn.sm', { onclick: () => { addMistakeCard({ fen: m.fen, best: m.best, bestUci: m.bestUci, played: m.played, color: m.color, family: m.family, type: m.type, count: m.count, pv: m.pv }); toast('Added to My Drills ✓', 'good'); } }, '+ Drill'),
        h('a.btn.sm', { href: `#/explorer?fen=${encodeURIComponent(m.fen)}` }, 'Analyze'),
        m.games?.[0] ? h('a.btn.sm', { href: m.games[0].url, target: '_blank', rel: 'noopener' }, 'Game ↗') : null)));
}

function renderWelcome(root) {
  const input = h('input.big-input', { placeholder: 'chess.com username', value: '', autofocus: true,
    onkeydown: e => { if (e.key === 'Enter') go(); } });
  const err = h('div.error-text', state.error || '');
  const btn = h('button.btn.primary.big', { onclick: () => go(), disabled: state.loading }, state.loading ? 'Connecting…' : 'Analyze my games');
  function go() { if (input.value.trim()) connect(input.value); }
  const recent = (settings.get('profiles') || []).filter(Boolean);
  root.append(h('div.welcome',
    h('div.hero-icon', '♞'),
    h('h1', 'Your personal opening coach'),
    h('p.lead', 'Connect any chess.com account. We download your public games, find where your openings go wrong, and build a training plan with spaced repetition.'),
    h('div.connect', input, btn),
    err,
    state.loading ? h('p.muted', h('span.spinner'), ' ', state.progress) : null,
    recent.length ? h('div.recent', h('span.muted', 'Recent: '), recent.map(r => h('button.btn.sm', { onclick: () => connect(r) }, r))) : null,
    h('p.muted.small', 'No password needed — only public game data from the chess.com API is used. Everything stays in this browser.'),
    h('div.btn-row.center', h('a.btn', { href: '#/library' }, '📚 Browse openings'), h('a.btn', { href: '#/play' }, '🤝 Play vs Coach'))));
}

// Home page for visitors who are not signed in.
function renderGuestHome(root) {
  const free = GUEST_OPENINGS.map(id => getOpenings().find(o => o.id === id)).filter(Boolean);
  const due = dueLines().length, fresh = newLines().length, left = Math.max(0, GUEST_PUZZLES_PER_DAY - puzzlesToday());
  root.append(h('div.guest-home',
    h('div.welcome',
      h('div.hero-icon', '♞'),
      h('h1', 'Your personal opening coach'),
      h('p.lead', 'Learn openings move by move, practise them with spaced repetition, solve puzzles, and get coached on your own chess.com games.'),
      h('div.btn-row.center',
        h('a.btn.primary.big', { href: '#/signup' }, 'Sign up free'),
        h('a.btn.big', { href: '#/login' }, 'Log in')),
      h('p.muted.small', 'Free: just an email, a username and a password. Or try it as a guest below.')),
    h('h2', 'Try it now as a guest'),
    h('div.guest-cards',
      ...free.map(o => h('div.card',
        h('div', h('span.side-dot', { class: o.side }), ' ', h('b', o.name), h('span.muted.small', o.side === 'w' ? ' · as White' : ' · as Black')),
        miniBoard(o.lines.length ? getStartFen(o) : new Chess().fen(), { orientation: o.side === 'w' ? 'white' : 'black', size: 200 }),
        h('p.small.muted', o.summary),
        h('div.btn-row', h('a.btn.primary', { href: `#/opening/${o.id}` }, '📘 Learn'), h('a.btn', { href: `#/train?mode=drill&opening=${o.id}` }, '🎯 Practice')))),
      h('div.card',
        h('b', '🧩 Puzzles'),
        h('p.small.muted', `${left} of ${GUEST_PUZZLES_PER_DAY} free puzzles left today. Your puzzle rating: ${getPuzzleStats().rating}.`),
        h('a.btn.primary', { href: '#/puzzles' }, 'Solve puzzles')),
      h('div.card',
        h('b', '🎯 Your training'),
        h('p.small.muted', `${due} lines due for review · ${fresh} new lines · ${streak()}🔥 day streak`),
        h('a.btn', { href: '#/train?mode=review' }, '▶ Train'))),
    h('div.card',
      h('h2', '🔒 Unlocked with a free account'),
      h('ul.locked-list',
        h('li', 'All 40+ openings and 230+ lines, with traps'),
        h('li', 'Unlimited puzzles (12,000+ from beginner to master)'),
        h('li', 'Analysis of your own chess.com games'),
        h('li', 'Personal coach advice and mistake drills'),
        h('li', 'Play your openings vs the Coach'),
        h('li', 'Opening explorer'),
        h('li', 'Progress saved and synced on all your devices')),
      h('div.btn-row', h('a.btn.primary', { href: '#/signup' }, 'Sign up free'), h('span.muted.small', 'What you practise as a guest is kept when you sign up.')))));
}

function getStartFen(op) {
  // position after the first few moves of the opening's main line
  const c = new Chess();
  const toks = op.lines[0].pgn.replace(/\{[^}]*\}/g, ' ').split(/\s+/).filter(t => t && !/^\d+\.+$/.test(t));
  for (const t of toks.slice(0, 5)) { try { c.move(t); } catch { break; } }
  return c.fen();
}
