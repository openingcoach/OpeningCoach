// App shell + hash router.
import { applyTheme, settings } from './settings.js';
import { state, onState, reloadGames } from './state.js';
import { h } from './ui.js';
import { dueLines, dueMistakeCards } from './repertoire.js';
import { renderCoach } from './views/coach.js';
import { renderLibrary, renderOpening } from './views/library.js';
import { renderTrain } from './views/train.js';
import { renderPlay } from './views/play.js';
import { renderPuzzles } from './views/puzzles.js';
import { renderGames } from './views/games.js';
import { renderExplorer } from './views/explorer.js';
import { renderSettings } from './views/settings.js';
import { renderAdmin } from './views/admin.js';
import { cloud, isAdmin, isPremium, userEmail, username, signOut } from './cloud.js';
import { CONFIG } from './config.js';
import { track } from './track.js';
import { isGuest, routeLocked, signupWall } from './access.js';
import { renderLogin } from './views/login.js';
import { renderReview } from './views/review.js';
import { renderDrills } from './views/drills.js';
import { renderAbout } from './views/about.js';
import { maybeShowInstallBanner } from './install.js';

applyTheme();

const NAV = [
  ['library', '📚', 'Opening Library'],
  ['coach', '🏠', 'Coach'],
  ['train', '🎯', 'Train'],
  ['drills', '🧠', 'My Drills'],
  ['puzzles', '🧩', 'Puzzles'],
  ['games', '📊', 'Games & Review'],
  ['explorer', '🔬', 'Explorer'],
  ['settings', '⚙️', 'Settings'],
  ['about', 'ℹ️', 'About & Help'],
];

const SHORT = { about: 'About', drills: 'Drills', library: 'Library', games: 'Games', explorer: 'Analyze' };
const main = document.getElementById('main');
const nav = document.getElementById('nav');
let cleanup = null;
let lastTracked = null;

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '') || 'coach';
  const [path, qs] = raw.split('?');
  const params = Object.fromEntries(new URLSearchParams(qs || ''));
  const parts = path.split('/');
  return { route: parts[0], arg: parts[1] ? decodeURIComponent(parts[1]) : null, params };
}

function drawNav(route) {
  nav.innerHTML = '';
  const due = dueLines().length + dueMistakeCards().length;
  const dueDrills = dueMistakeCards().length;
  nav.append(h('a.brand', { href: '#/coach' }, h('span.logo', '♞'), h('span.brand-text', 'Opening', h('b', 'Coach'))));
  for (const [id, icon, label] of NAV) {
    const href = id === 'train' ? '#/train?mode=review' : `#/${id}`;
    nav.append(h('a.nav-item', { href, class: [route === id || (id === 'library' && route === 'opening') || (id === 'games' && route === 'review') || (id === 'coach' && route === 'play') ? 'active' : '', id === 'library' ? 'featured' : ''].join(' ') },
      h('span.nav-ico', icon), h('span.nav-label', label, routeLocked(id) ? h('span.lock', ' 🔒') : null), h('span.nav-short', SHORT[id] || label, routeLocked(id) ? ' 🔒' : ''),
      id === 'train' && due ? h('span.badge', due) : null,
      id === 'drills' && dueDrills ? h('span.badge', dueDrills) : null));
  }
  if (isAdmin()) nav.append(h('a.nav-item', { href: '#/admin', class: route === 'admin' ? 'active' : '' }, h('span.nav-ico', '🛠️'), h('span.nav-label', 'Admin'), h('span.nav-short', 'Admin')));
  nav.append(h('div.grow'));
  if (state.username) nav.append(h('a.nav-user', { href: '#/coach', title: 'chess.com player' }, h('span.dot'), h('span.nav-label', state.username)));
  if (isGuest()) {
    nav.append(h('div.nav-account.guest',
      h('span.nav-label.small.muted', 'Guest: limited access'),
      h('a.btn.sm.primary', { href: '#/signup' }, 'Sign up free'),
      h('a.btn.sm', { href: '#/login' }, 'Log in')));
  }
  if (cloud.session) {
    nav.append(h('div.nav-account',
      h('a.nav-label.small.muted.nav-me', { href: '#/settings', title: userEmail() }, username() ? '👤 ' + username() : userEmail()),
      cloud.profile?.plan === 'premium' ? h('span.chip.premium', 'Premium') : null,
      h('button.btn.sm.nav-logout', { title: 'Sign out', onclick: () => { if (confirm('Sign out? Your progress is saved to your account.')) signOut(); } }, '⎋ Sign out')));
  }
}

function premiumWall(root, route) {
  root.append(h('div.card.premium-wall',
    h('h1', '⭐ Premium feature'),
    h('p', `"${route}" is available to premium members.`),
    h('p.muted', CONFIG.contactEmail ? `Contact ${CONFIG.contactEmail} to upgrade.` : 'Upgrades are coming soon.'),
    h('a.btn.primary', { href: '#/coach' }, 'Back to Coach')));
}

function render() {
  const { route, arg, params } = parseHash();
  if (cleanup) { try { cleanup(); } catch {} cleanup = null; }
  main.innerHTML = '';
  main.className = 'main route-' + route;
  drawNav(route);
  const views = {
    coach: () => renderCoach(main),
    library: () => renderLibrary(main),
    opening: () => renderOpening(main, arg),
    train: () => renderTrain(main, params),
    drills: () => renderDrills(main),
    play: () => renderPlay(main, params),
    puzzles: () => renderPuzzles(main, params),
    games: () => renderGames(main, params),
    explorer: () => renderExplorer(main, params),
    review: () => (params.g || params.src) ? renderReview(main, params) : (location.replace('#/games?tab=review'), null),
    settings: () => renderSettings(main),
    about: () => renderAbout(main, params),
    login: () => renderLogin(main, 'login'),
    signup: () => renderLogin(main, 'signup'),
    forgot: () => renderLogin(main, 'forgot'),
    'new-password': () => renderLogin(main, 'new-password'),
    admin: () => isAdmin() ? renderAdmin(main) : main.append(h('p.muted', 'Admins only.')),
  };
  let known = views[route] ? route : 'coach';
  if (['login', 'signup', 'forgot'].includes(known) && !isGuest()) known = 'coach'; // already signed in / no accounts
  if (known === 'new-password' && !cloud.session) known = isGuest() ? 'forgot' : 'coach';
  if (known !== lastTracked) { track('page', { route: known }); lastTracked = known; }
  if (routeLocked(known)) { main.append(signupWall()); return; }
  if ((CONFIG.premiumRoutes || []).includes(known) && !isPremium()) { premiumWall(main, known); return; }
  cleanup = views[known]() || null;
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
maybeShowInstallBanner();
// training progress changed (line practised, drill added...): refresh the menu badges
window.addEventListener('oc-progress', () => drawNav(parseHash().route));
// the admin menu / premium badge appear once the server tells us the user's plan
window.addEventListener('cloud-profile', () => { const { route } = parseHash(); if (route === 'admin' || route === 'settings') render(); else drawNav(route); });

// Re-render data-driven pages when the state changes (but never interrupt a training session or the board views).
onState(() => {
  const { route } = parseHash();
  if (['coach', 'games'].includes(route) && !(route === 'games' && parseHash().params.tab === 'tree')) render();
  else drawNav(route);
});

render();
if (state.username) reloadGames();
