// About & Help: what Opening Coach is, how to use it, how reviews work, the YouTube video and the contact form.
import { h, toast } from '../ui.js';
import { CONFIG } from '../config.js';
import { cloud, sendMessage, username, userEmail } from '../cloud.js';
import { srsConfig, srsPreview, fmtDays, fmtMinutes } from '../repertoire.js';

export function renderAbout(root, params = {}) {
  const cfg = srsConfig();
  const gaps = srsPreview(5);
  const link = (href, text) => h('a', { href }, text);

  root.append(h('div.about',
    // ---------- intro ----------
    h('div.card.about-hero',
      h('div.hero-icon', '♞'),
      h('h1', 'About Opening Coach'),
      h('p.lead', 'Opening Coach helps you learn chess openings and, just as important, remember them. ',
        'Every move comes with the idea behind it, you practise each line from memory, and lines come back for review just before you would forget them.'),
      h('p.muted', 'It also looks at your own chess.com games: it finds the openings where you lose points, reviews your games with Stockfish, and turns your mistakes into drills.')),

    // ---------- video ----------
    CONFIG.youtubeVideoId ? h('div.card',
      h('h2', '🎬 Watch the tour'),
      h('div.video-wrap', h('iframe', { src: `https://www.youtube-nocookie.com/embed/${CONFIG.youtubeVideoId}?rel=0`, title: 'Opening Coach on YouTube',
        allow: 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share', allowfullscreen: true, loading: 'lazy', referrerpolicy: 'strict-origin-when-cross-origin' })),
      h('div.btn-row', h('a.btn.primary', { href: CONFIG.youtubeUrl, target: '_blank', rel: 'noopener' }, '▶ Watch on YouTube'),
        h('span.muted.small', 'More opening courses are coming to our YouTube channel. Subscribe so you do not miss them.'))) : null,

    // ---------- how to use ----------
    h('div.card',
      h('h2', '🧭 How to use Opening Coach'),
      h('ol.steps',
        h('li', h('b', 'Build your repertoire. '), 'In the ', link('#/library', 'Opening Library'), ', press ★ on the openings you want to play. A good start: one opening for White, one answer to 1.e4 and one answer to 1.d4. Use the level filter to start with beginner openings.'),
        h('li', h('b', 'Learn a line. '), 'Open an opening and press ', h('b', 'Learn'), '. The Coach plays your opponent\'s moves, green arrows show your moves, and every move is explained. When you finish, Next takes you to the next line of that opening.'),
        h('li', h('b', 'Practise it from memory. '), 'Press ', h('b', 'Practice'), ' or open ', link('#/train?mode=review', 'Train'), '. No arrows this time: you play the line yourself. Hint and Show move help if you are stuck.'),
        h('li', h('b', 'Explore. '), 'What if your opponent plays something else? Press ', h('b', '🔬 Explore'), ' and try any move: Stockfish shows the best answer.'),
        h('li', h('b', 'Connect chess.com. '), 'On the ', link('#/coach', 'Coach'), ' page, enter your chess.com username. The Coach finds your weak openings and the moves where you leave your repertoire.'),
        h('li', h('b', 'Review your games. '), 'In ', link('#/games?tab=review', 'Games & Review'), ', Stockfish checks every move of a game. Press ', h('b', 'Practise this position'), ' on a mistake and it becomes a drill in ', link('#/drills', 'My Drills'), '.'),
        h('li', h('b', 'Warm up and play. '), 'Solve ', link('#/puzzles', 'Puzzles'), ' (they get harder as you improve) and play a full game against the Coach from the Coach page.')),
      h('div.tip-box', h('b', '⏱ The 15-minute routine: '), 'every day, do your due reviews first (the red number next to Train), learn one new line, and solve a few puzzles. After every game, review it and drill your mistakes.')),

    // ---------- reviews ----------
    h('div.card', { id: 'reviews' },
      h('h2', '🔁 How reviews work'),
      h('p', 'Opening Coach uses ', h('b', 'spaced repetition'), ': you practise a line again just before you would forget it. Lines you know well come back rarely; lines you get wrong come back soon.'),
      h('div.srs-flow',
        h('span.srs-step.learn', '📘 Learn'), h('span.srs-arrow', '→'), h('span.srs-step', 'First test: right away'), h('span.srs-arrow', '→'),
        ...gaps.flatMap((g, i) => [h('span.srs-step.ok', `✓ ${fmtDays(g)}`), i < gaps.length - 1 ? h('span.srs-arrow', '→') : h('span.srs-arrow', '…')])),
      h('ul.about-list',
        h('li', h('b', 'When you learn a line, '), 'it counts as ', h('b', 'Learned'), ' and is due for its first test straight away, so you check that it stuck.'),
        h('li', h('b', 'When you practise a line with no mistakes, '), 'it counts as ', h('b', '★ Mastered'), ` and comes back for review in ${fmtDays(cfg.first)}. Each perfect review makes the next gap longer: ${gaps.map(fmtDays).join(', ')} and so on, up to ${fmtDays(cfg.max)}.`),
        h('li', h('b', 'When you make a mistake '), '(a wrong move, or using Hint or Show move), the line goes back to ', h('b', 'Learned'), ` and comes back in ${fmtMinutes(cfg.retry)}. Its schedule starts again from ${fmtDays(cfg.first)}, and lines you often get wrong get shorter gaps from then on, so you see them more often until they stick.`),
        h('li', h('b', 'Due lines '), 'are counted in the red number next to ', link('#/train?mode=review', 'Train'), '. Train plays all your due lines and drills one after another.'),
        h('li', h('b', 'Drills '), 'from your own games (', link('#/drills', 'My Drills'), ') follow the same schedule.')),
      h('div.tip-box', '⚙️ You can change the schedule in ', link('#/settings', 'Settings → Review schedule'), ': when the first and second reviews come, how fast the gaps grow, how soon a line comes back after a mistake, and the longest gap.')),

    // ---------- contact ----------
    contactCard()));

  if (params.s) setTimeout(() => document.getElementById(params.s)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
}

function contactCard() {
  const card = h('div.card', { id: 'contact' }, h('h2', '✉️ Contact us'));
  card.append(h('p', 'Questions, ideas, a bug, or a line you would like us to add? We would love to hear from you.',
    CONFIG.contactEmail ? [' Email: ', h('a', { href: `mailto:${CONFIG.contactEmail}` }, h('b', CONFIG.contactEmail))] : null));
  if (!cloud.enabled) {
    card.append(h('p.muted.small', 'The message box needs the online version of the site. Please use the email address above.'));
    return card;
  }
  const name = h('input', { placeholder: 'Your name (optional)', maxlength: 100, value: username() || '' });
  const email = h('input', { type: 'email', placeholder: 'Your email, if you would like an answer', maxlength: 200, value: userEmail() || '' });
  const msg = h('textarea', { rows: 6, placeholder: 'Your message…', maxlength: 4000 });
  const btn = h('button.btn.primary', { type: 'submit' }, 'Send message');
  const form = h('form.contact-form', { onsubmit: async e => {
    e.preventDefault();
    if (msg.value.trim().length < 2) return toast('Please write a message first', 'bad');
    btn.disabled = true; btn.textContent = 'Sending…';
    try {
      await sendMessage(name.value, email.value, msg.value);
      form.replaceWith(h('div.feedback.good', '✓ Thank you! Your message was sent.', email.value ? ' We will answer by email.' : ''));
    } catch (err) {
      toast(err.message || 'Sending failed. Please try again, or send an email.', 'bad');
      btn.disabled = false; btn.textContent = 'Send message';
    }
  } }, h('div.contact-row', name, email), msg, h('div.btn-row', btn, h('span.muted.small', 'Only the Opening Coach team can read your message.')));
  card.append(form);
  return card;
}
