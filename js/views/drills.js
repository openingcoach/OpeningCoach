// My Drills: positions saved from your own games ("+ Drill"), practised with spaced repetition.
import { h, toast, miniBoard } from '../ui.js';
import { getMistakeCards, removeMistakeCard, dueMistakeCards, cardState } from '../repertoire.js';

const TYPE = { blunder: 'Blunder', mistake: 'Mistake', inaccuracy: 'Inaccuracy', deviation: 'Left your repertoire' };

function whenDue(c) {
  const s = cardState(c.id);
  if (!s || s.due <= Date.now()) return { due: true, text: s ? 'Due now' : 'New' };
  const days = Math.ceil((s.due - Date.now()) / 86400000);
  return { due: false, text: `Next practice in ${days} day${days === 1 ? '' : 's'}` };
}

export function renderDrills(root) {
  const draw = () => {
    root.innerHTML = '';
    const cards = getMistakeCards().slice().sort((a, b) => (b.added || 0) - (a.added || 0));
    const due = dueMistakeCards().length;
    root.append(h('div.card',
      h('h1', '🧠 My Drills'),
      h('p.muted', 'Positions from your own games where you went wrong. In each drill you get the position and must find the better move. ',
        'Get it right and the drill comes back after a longer break; get it wrong and you will see it again soon. ',
        'Add drills with the "+ Drill" buttons in Game Review, My Games and Coach.'),
      h('div.btn-row',
        h('a.btn.primary', { href: '#/train?mode=mistakes&due=1', class: due ? '' : 'disabled', onclick: e => { if (!due) { e.preventDefault(); toast('No drills are due right now. Use "Practise all" to go through them anyway.'); } } },
          `▶ Practise due drills (${due})`),
        cards.length ? h('a.btn', { href: '#/train?mode=mistakes' }, `Practise all (${cards.length})`) : null)));

    if (!cards.length) {
      root.append(h('div.card',
        h('h2', 'No drills yet'),
        h('p', 'Open ', h('a', { href: '#/games?tab=review' }, 'Game Review'), ', go to one of your mistakes and press "Practise this position". ',
          'You can also add them from ', h('a', { href: '#/games?tab=mistakes' }, 'My Games → Engine mistakes'), '.')));
      return;
    }

    const list = h('div.card.drill-list');
    for (const c of cards) {
      const w = whenDue(c);
      list.append(h('div.mistake-row', { class: c.type },
        miniBoard(c.fen, { orientation: c.color === 'b' ? 'black' : 'white', size: 92 }),
        h('div.grow',
          h('div', h('b', c.family || 'Position from your games'), ' ', h('span.chip', TYPE[c.type] || 'Mistake')),
          h('div.small', `You played ${c.played}${c.count > 1 ? ` (${c.count}×)` : ''}. Better: `, h('b', c.best)),
          h('div.small', { class: w.due ? 'good-text' : 'muted' }, w.text),
          h('div.btn-row',
            h('a.btn.sm.primary', { href: `#/train?mode=mistakes&card=${encodeURIComponent(c.id)}` }, 'Practise'),
            h('button.btn.sm', { onclick: () => { if (confirm('Remove this drill?')) { removeMistakeCard(c.id); draw(); } } }, '🗑 Remove')))));
    }
    root.append(list);
  };
  draw();
}
