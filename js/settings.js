// Global settings (themes etc.) + per-profile storage.
import { notifyWrite } from './track.js';

export const APP_THEMES = {
  'chesscom-dark': { label: 'Chess.com Dark', vars: { bg: '#312e2b', panel: '#262421', panel2: '#1f1e1b', text: '#ffffff', muted: '#bababa', accent: '#81b64c', accent2: '#a3d160', border: '#3c3a37', hover: '#3d3a36', danger: '#e05b4b', warn: '#f7c045' } },
  'light': { label: 'Light', vars: { bg: '#f1efe9', panel: '#ffffff', panel2: '#f7f6f2', text: '#262421', muted: '#6b6966', accent: '#5d9948', accent2: '#4d8a39', border: '#dddad3', hover: '#ece9e1', danger: '#c8412f', warn: '#c08a00' } },
  'midnight': { label: 'Midnight Blue', vars: { bg: '#161b26', panel: '#1e2533', panel2: '#151a24', text: '#e8ecf3', muted: '#9aa5b8', accent: '#4c8bf5', accent2: '#6aa0ff', border: '#2b3446', hover: '#273046', danger: '#ef6461', warn: '#f2c14e' } },
  'forest': { label: 'Forest', vars: { bg: '#1c2620', panel: '#24312a', panel2: '#18201b', text: '#eef3ee', muted: '#a7b8ab', accent: '#d6a54a', accent2: '#e8bb63', border: '#33443a', hover: '#2e3e35', danger: '#e2725b', warn: '#e8bb63' } },
  'purple': { label: 'Royal Purple', vars: { bg: '#221b2e', panel: '#2c2340', panel2: '#1c1626', text: '#f2eefa', muted: '#b4a9c8', accent: '#b07cf2', accent2: '#c597ff', border: '#3b3052', hover: '#372b4f', danger: '#f0687a', warn: '#f5c35b' } },
};

export const BOARD_THEMES = {
  green: { label: 'Green', light: '#ebecd0', dark: '#739552' },
  brown: { label: 'Brown', light: '#f0d9b5', dark: '#b58863' },
  blue: { label: 'Blue', light: '#dee3e6', dark: '#8ca2ad' },
  icy: { label: 'Icy Sea', light: '#d9e4e8', dark: '#7a9db2' },
  purple: { label: 'Purple', light: '#e8e0f3', dark: '#8877b7' },
  coral: { label: 'Coral', light: '#f3e1d3', dark: '#d38a6b' },
  walnut: { label: 'Walnut', light: '#e6c99f', dark: '#8b5a2b' },
  gray: { label: 'Tournament', light: '#e8e8e8', dark: '#8e8e8e' },
  night: { label: 'Night', light: '#9fa4ad', dark: '#4b5361' },
};

export const PIECE_SETS = { cburnett: 'Classic', merida: 'Merida', alpha: 'Alpha', california: 'California' };

const DEFAULTS = {
  appTheme: 'chesscom-dark',
  boardTheme: 'green',
  pieceSet: 'cburnett',
  coordinates: true,
  sound: true,
  animationMs: 180,
  showHints: true,
  engineDepth: 14,
  // review schedule (spaced repetition), see the About page and Settings -> Review schedule
  srsFirst: 1,        // days until the first review after a perfect practice
  srsSecond: 3,       // days until the second review
  srsGrowth: 'normal',// how fast the gaps grow after that: slow | normal | fast
  srsRetry: 10,       // minutes until a line comes back after a practice with mistakes
  srsMax: 180,        // longest gap, in days
  activeProfile: '',
  profiles: [],
};

const KEY = 'otc.settings';
const listeners = new Set();
let data = { ...DEFAULTS, ...safeParse(localStorage.getItem(KEY)) };

function safeParse(s) { try { return JSON.parse(s) || {}; } catch { return {}; } }

export const settings = {
  get(k) { return data[k]; },
  set(k, v) {
    data[k] = v;
    localStorage.setItem(KEY, JSON.stringify(data));
    notifyWrite();
    applyTheme();
    listeners.forEach(fn => fn(k, v));
  },
  onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
};

export function applyTheme() {
  const t = APP_THEMES[data.appTheme] || APP_THEMES['chesscom-dark'];
  const b = BOARD_THEMES[data.boardTheme] || BOARD_THEMES.green;
  const root = document.documentElement.style;
  for (const [k, v] of Object.entries(t.vars)) root.setProperty('--' + k, v);
  root.setProperty('--sq-light', b.light);
  root.setProperty('--sq-dark', b.dark);
  document.documentElement.dataset.theme = data.appTheme;
}

// ---- per-profile storage (repertoire, training progress, mistakes) ----
function profileKey(k) {
  const p = (data.activeProfile || 'guest').toLowerCase();
  return `otc.p.${p}.${k}`;
}
export const pstore = {
  get(k, def) { const s = localStorage.getItem(profileKey(k)); if (s == null) return def; try { return JSON.parse(s); } catch { return def; } },
  set(k, v) { localStorage.setItem(profileKey(k), JSON.stringify(v)); notifyWrite(); },
};

export function setActiveProfile(name) {
  name = (name || '').trim();
  const profiles = new Set(data.profiles || []);
  if (name) profiles.add(name);
  data.profiles = [...profiles];
  // First time this chess.com player is used here: carry over the progress made before connecting
  // (e.g. as a guest), so nothing practised is lost.
  if (name) {
    const to = `otc.p.${name.toLowerCase()}.`, from = 'otc.p.guest.';
    const keys = Object.keys(localStorage);
    if (!keys.some(k => k.startsWith(to))) {
      for (const k of keys) if (k.startsWith(from)) localStorage.setItem(to + k.slice(from.length), localStorage.getItem(k));
    }
  }
  settings.set('activeProfile', name);
}
