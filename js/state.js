// Shared app state for the active chess.com profile.
import { settings, pstore, setActiveProfile } from './settings.js';
import { fetchProfile, loadGames } from './chesscom.js';
import { track } from './track.js';
import { reportChesscom } from './cloud.js';
import { openingStats, firstMoves, repertoireCheck, filterGames } from './analysis.js';

const listeners = new Set();
export const state = {
  username: settings.get('activeProfile') || '',
  profile: null,
  stats: null,
  allGames: [],
  games: [],            // filtered
  loading: false,
  progress: '',
  error: '',
  filters: pstore.get('filters', { months: 3, timeClasses: ['rapid', 'blitz', 'bullet', 'daily'] }),
  scan: pstore.get('scan', null),
};

export function onState(fn) { listeners.add(fn); return () => listeners.delete(fn); }
export function emit() { listeners.forEach(fn => fn(state)); }

export function derived() {
  const g = state.games;
  if (!g.length) return null;
  if (!state._derived || state._derived.src !== g || state._derived.rep !== JSON.stringify(pstore.get('repertoire', null))) {
    state._derived = {
      src: g, rep: JSON.stringify(pstore.get('repertoire', null)),
      stats: openingStats(g), firsts: firstMoves(g), check: repertoireCheck(g),
    };
  }
  return state._derived;
}

export function applyFilters() {
  state.games = filterGames(state.allGames, { timeClasses: state.filters.timeClasses });
  state._derived = null;
}

export async function connect(username) {
  username = username.trim().replace(/^https?:\/\/(www\.)?chess\.com\/member\//i, '').replace(/\/.*$/, '');
  if (!username) return;
  state.error = '';
  state.loading = true; state.progress = 'Looking up player…'; emit();
  try {
    const { profile, stats } = await fetchProfile(username);
    setActiveProfile(profile.username || username);
    state.username = settings.get('activeProfile');
    state.profile = profile; state.stats = stats;
    track('chesscom_connect', { username: state.username });
    reportChesscom(state.username);
    state.filters = pstore.get('filters', { months: 3, timeClasses: ['rapid', 'blitz', 'bullet', 'daily'] });
    state.scan = pstore.get('scan', null);
    state.allGames = []; state.games = [];
    emit();
    await reloadGames();
  } catch (e) {
    state.error = e.message || String(e);
  } finally {
    state.loading = false; state.progress = ''; emit();
  }
}

export async function reloadGames() {
  if (!state.username) return;
  state.loading = true; state.error = ''; emit();
  try {
    if (!state.profile) {
      const { profile, stats } = await fetchProfile(state.username);
      state.profile = profile; state.stats = stats;
    }
    state.allGames = await loadGames(state.username, state.filters.months, (i, n, msg) => { state.progress = `${msg} (${i}/${n})`; emit(); });
    applyFilters();
  } catch (e) {
    state.error = e.message || String(e);
  } finally {
    state.loading = false; state.progress = ''; emit();
  }
}

export function setFilters(f) {
  const monthsChanged = f.months && f.months !== state.filters.months;
  state.filters = { ...state.filters, ...f };
  pstore.set('filters', state.filters);
  if (monthsChanged) reloadGames(); else { applyFilters(); emit(); }
}

export function saveScan(scan) {
  track('scan', { games: scan?.games ?? scan?.scanned ?? null });
  // keep it compact for localStorage
  const slim = { ...scan, mistakes: scan.mistakes.slice(0, 80).map(m => ({ ...m, games: m.games.slice(0, 5) })) };
  state.scan = slim; pstore.set('scan', slim); emit();
}

export function logout() {
  settings.set('activeProfile', '');
  Object.assign(state, { username: '', profile: null, stats: null, allGames: [], games: [], scan: null, _derived: null });
  emit();
}
