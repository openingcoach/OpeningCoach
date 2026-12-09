// What visitors who are not signed in (guests) may use. Change the limits in js/config.js -> guest.
import { CONFIG } from './config.js';
import { cloud } from './cloud.js';
import { h } from './ui.js';

const G = CONFIG.guest || {};
export const GUEST_OPENINGS = G.openings || ['italian-white', 'caro-kann'];
export const GUEST_PUZZLES_PER_DAY = G.puzzlesPerDay ?? 10;
export const GUEST_LOCKED_ROUTES = G.lockedRoutes || ['play', 'games', 'review', 'explorer', 'drills'];

// A guest = accounts are switched on but nobody is signed in.
export const isGuest = () => cloud.enabled && !cloud.session;
export const openingLocked = id => isGuest() && !GUEST_OPENINGS.includes(id);
export const routeLocked = route => isGuest() && GUEST_LOCKED_ROUTES.includes(route);

// "Sign up to unlock" box.
export function signupWall(title, text) {
  return h('div.card.premium-wall.signup-wall',
    h('div.auth-logo', '🔒'),
    h('h1', title || 'Create a free account to unlock this'),
    h('p', text || 'Create a free account in a minute. You get every opening, unlimited puzzles, ' +
      'analysis of your own chess.com games, Play vs Coach, and your training progress saved on all your devices.'),
    h('div.btn-row.center',
      h('a.btn.primary.big', { href: '#/signup' }, 'Sign up free'),
      h('a.btn.big', { href: '#/login' }, 'Log in')),
    h('p.small.muted', 'Anything you have already practised as a guest is kept when you sign up.'));
}
