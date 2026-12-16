// Accounts, cloud sync and usage analytics via Supabase (plain fetch, no SDK).
// Only active when js/config.js has supabaseUrl + supabaseAnonKey.
import { CONFIG, cloudEnabled } from './config.js';
import { drainEvents, requeue, onTrack, onWrite, track } from './track.js';

const SESSION_KEY = 'otc.cloud.session';
const UID_KEY = 'otc.cloud.uid';
const DIRTY_KEY = 'otc.cloud.dirty';
const SYNCED_KEY = 'otc.cloud.syncedAt';

export const cloud = {
  enabled: cloudEnabled(),
  session: null,        // { access_token, refresh_token, expires_at, user: { id, email } }
  profile: null,        // { plan, is_admin, created_at }
  syncError: null,      // last error while saving progress (shown in Settings)
};

const base = () => CONFIG.supabaseUrl.replace(/\/+$/, '');

function loadSession() { try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch { return null; } }
function saveSession(s) {
  cloud.session = s;
  if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s)); else localStorage.removeItem(SESSION_KEY);
}

function normSession(r) {
  return {
    access_token: r.access_token, refresh_token: r.refresh_token,
    expires_at: r.expires_at || Math.floor(Date.now() / 1000) + (r.expires_in || 3600),
    user: { id: r.user?.id, email: r.user?.email },
  };
}

async function authFetch(path, body, { token, method = 'POST' } = {}) {
  const headers = { apikey: CONFIG.supabaseAnonKey, 'Content-Type': 'application/json' };
  if (token) headers.Authorization = 'Bearer ' + token;
  const r = await fetch(base() + '/auth/v1/' + path, { method, headers, body: JSON.stringify(body || {}) });
  const txt = await r.text();
  let j = {}; try { j = txt ? JSON.parse(txt) : {}; } catch {}
  if (!r.ok) throw new Error(friendlyError(j, r.status));
  return j;
}

function friendlyError(j, status) {
  const msg = j.msg || j.error_description || j.message || j.error || `Error ${status}`;
  if (/invalid login credentials/i.test(msg)) return 'WRONG_LOGIN';
  if (/email not confirmed/i.test(msg)) return 'NOT_CONFIRMED';
  if (/already (been )?registered|already exists/i.test(msg)) return 'EMAIL_EXISTS';
  if (/database error saving new user/i.test(msg)) return 'USERNAME_TAKEN';
  if (/should be different/i.test(msg)) return 'The new password must be different from your old one.';
  if (/password should be|weak password/i.test(msg)) return 'Please choose a longer, stronger password (at least 8 characters).';
  if (/expired|invalid/i.test(msg) && /token|otp|link/i.test(msg)) return 'This link has expired or was already used. Please request a new one.';
  if (status === 429 || /rate limit/i.test(msg)) return 'Too many attempts. Please wait a minute and try again.';
  if (/signups not allowed/i.test(msg)) return 'New sign-ups are currently closed.';
  return msg;
}

// Public (not signed in) database functions: account_exists, login_email.
async function anonRpc(fn, args) {
  const r = await fetch(base() + '/rest/v1/rpc/' + fn, {
    method: 'POST', body: JSON.stringify(args),
    headers: { apikey: CONFIG.supabaseAnonKey, Authorization: 'Bearer ' + CONFIG.supabaseAnonKey, 'Content-Type': 'application/json' },
  });
  const txt = await r.text();
  let j = null; try { j = txt ? JSON.parse(txt) : null; } catch {}
  if (!r.ok) throw new Error(j?.message || `Request failed (${r.status})`);
  return j;
}

// Contact form: anyone can send; only admins can read the messages (see supabase/schema.sql).
export async function sendMessage(name, email, message) {
  const args = { p_name: name || '', p_email: email || '', p_message: message };
  return cloud.session ? rpc('send_message', args) : anonRpc('send_message', args);
}

// ---------------- auth ----------------
// Accounts have a username + password. Only two things are sent by email: the link that confirms
// a new account, and the "reset your password" link.
export const USERNAME_RE = /^[A-Za-z0-9_]{3,20}$/;

// Where links in emails should bring the user back to (this site). The native app has no public
// address, so there the link falls back to the "Site URL" set in Supabase.
function redirectQuery() {
  const here = location.origin + location.pathname;
  return /^https?:/.test(location.protocol) && !window.Capacitor && !/^(localhost|127\.)/.test(location.hostname)
    ? '?redirect_to=' + encodeURIComponent(here) : '';
}

export class AuthError extends Error {
  constructor(code, message) { super(message || code); this.code = code; }
}

export async function accountExists(email, username) {
  try { return await anonRpc('account_exists', { p_email: email || null, p_username: username || null }) || {}; }
  catch (e) { console.warn('account_exists', e); return {}; } // check unavailable: sign-up itself still refuses duplicates
}

// Returns { confirm: true } when a confirmation email was sent, or signs in right away when
// email confirmation is switched off in Supabase.
export async function signUp(email, username, password) {
  email = email.trim().toLowerCase(); username = username.trim();
  const ex = await accountExists(email, username);
  if (ex.email) throw new AuthError('EMAIL_EXISTS');
  if (ex.username) throw new AuthError('USERNAME_TAKEN');
  let r;
  try { r = await authFetch('signup' + redirectQuery(), { email, password, data: { username } }); }
  catch (e) { throw /^[A-Z_]+$/.test(e.message) ? new AuthError(e.message) : e; }
  // Supabase answers an already-confirmed email with a fake user that has no identities.
  const u = r.user || r;
  if (Array.isArray(u.identities) && u.identities.length === 0) throw new AuthError('EMAIL_EXISTS');
  if (r.access_token) { await startSession(r); return { confirm: false }; }
  return { confirm: true };
}

// login: email or username.
export async function signIn(login, password) {
  login = login.trim();
  let email = login.toLowerCase();
  if (!login.includes('@')) {
    email = null;
    try { email = await anonRpc('login_email', { p_login: login, p_password: password }); }
    catch (e) { console.warn('login_email', e); }
    if (!email) throw new AuthError('WRONG_LOGIN');
  }
  let r;
  try { r = await authFetch('token?grant_type=password', { email, password }); }
  catch (e) { throw /^[A-Z_]+$/.test(e.message) ? new AuthError(e.message, email) : e; }
  await startSession(r);
}

export async function resendConfirmation(email) {
  await authFetch('resend' + redirectQuery(), { type: 'signup', email: email.trim().toLowerCase() });
}

export async function requestPasswordReset(email) {
  await authFetch('recover' + redirectQuery(), { email: email.trim().toLowerCase() });
}

export async function updatePassword(password) {
  await authFetch('user', { password }, { token: await token(), method: 'PUT' });
}

export async function setUsername(name) {
  const u = await rpc('set_username', { p_username: name.trim() });
  cloud.profile = { ...(cloud.profile || {}), username: u };
  window.dispatchEvent(new Event('cloud-profile'));
  return u;
}
export const username = () => cloud.profile?.username || '';

async function startSession(r) {
  if (!r.access_token) throw new Error('Sign-in failed.');
  const s = normSession(r);
  // A different person used this browser before: don't mix their progress with this account.
  const prevUid = localStorage.getItem(UID_KEY);
  if (prevUid && prevUid !== s.user.id) clearLocalData();
  saveSession(s);
  localStorage.setItem(UID_KEY, s.user.id);
  await safeInitialSync();
}

// The user clicked a link in an email (confirm account / reset password): Supabase sends them
// back with the session (or an error) in the URL fragment: #access_token=...&type=signup|recovery
async function consumeEmailLink() {
  const raw = location.hash.replace(/^#\/?/, '');
  if (!/(^|&)(access_token|error|error_code)=/.test(raw)) return;
  const p = new URLSearchParams(raw);
  const type = p.get('type');
  history.replaceState(null, '', location.pathname + location.search + (type === 'recovery' ? '#/new-password' : '#/coach'));
  if (!p.get('access_token')) {
    const why = p.get('error_description') || p.get('error') || 'The link did not work.';
    sessionStorage.setItem('otc.authError', /expired|invalid/i.test(why)
      ? 'This link has expired or was already used. Log in, or request a new link with "Forgot password?".' : why.replace(/\+/g, ' '));
    history.replaceState(null, '', location.pathname + location.search + '#/login');
    return;
  }
  const at = p.get('access_token');
  const r = await fetch(base() + '/auth/v1/user', { headers: { apikey: CONFIG.supabaseAnonKey, Authorization: 'Bearer ' + at } });
  if (!r.ok) { sessionStorage.setItem('otc.authError', 'The link could not be verified. Please try again.'); return; }
  const user = await r.json();
  await startSession({ access_token: at, refresh_token: p.get('refresh_token'), expires_in: +p.get('expires_in') || 3600, expires_at: +p.get('expires_at') || 0, user });
  if (type === 'signup') sessionStorage.setItem('otc.authWelcome', '1');
}

// Once signed in, a failing progress sync must never block the sign-in: it is retried later.
async function safeInitialSync() {
  try { await withTimeout(initialSync(), 10000); }
  catch (e) {
    console.warn('Initial sync failed', e);
    localStorage.setItem(DIRTY_KEY, '1');
    track('sync_error', { where: 'signin', msg: String(e?.message || e).slice(0, 200) });
  }
}

async function refresh() {
  const s = cloud.session;
  if (!s?.refresh_token) throw new Error('no session');
  const r = await authFetch('token?grant_type=refresh_token', { refresh_token: s.refresh_token });
  saveSession(normSession(r));
}

let refreshing = null;
async function token() {
  const s = cloud.session;
  if (!s) throw new Error('Not signed in');
  if (s.expires_at * 1000 - Date.now() < 90_000) {
    refreshing = refreshing || refresh().finally(() => { refreshing = null; });
    await refreshing;
  }
  return cloud.session.access_token;
}

export async function signOut() {
  try { await flush(); await pushData(); } catch {}
  try { await authFetch('logout', {}, { token: cloud.session?.access_token }); } catch {}
  saveSession(null);
  clearLocalData();
  localStorage.removeItem(UID_KEY);
  location.hash = '#/coach';
  location.reload();
}

// ---------------- REST ----------------
export async function rest(path, { method = 'GET', body, prefer, keepalive = false } = {}) {
  const headers = { apikey: CONFIG.supabaseAnonKey, Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json' };
  if (prefer) headers.Prefer = prefer;
  const r = await fetch(base() + '/rest/v1/' + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), keepalive });
  if (r.status === 401) { // token rejected: try one refresh
    await refresh();
    headers.Authorization = 'Bearer ' + cloud.session.access_token;
    const r2 = await fetch(base() + '/rest/v1/' + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    return parseRest(r2);
  }
  return parseRest(r);
}
async function parseRest(r) {
  const txt = await r.text();
  let j = null; try { j = txt ? JSON.parse(txt) : null; } catch {}
  if (!r.ok) throw new Error(j?.message || j?.hint || `Request failed (${r.status})`);
  return j;
}
export const rpc = (fn, args = {}, opts = {}) => rest('rpc/' + fn, { method: 'POST', body: args, ...opts });

// ---------------- progress sync ----------------
const syncable = k => k.startsWith('otc.') && !k.startsWith('otc.cloud.');
function collectLocal() {
  const keys = {};
  for (const k of Object.keys(localStorage)) if (syncable(k)) keys[k] = localStorage.getItem(k);
  return keys;
}
function clearLocalData() {
  for (const k of Object.keys(localStorage)) if (syncable(k) || k === DIRTY_KEY || k === SYNCED_KEY) localStorage.removeItem(k);
}
function applyCloud(keys) {
  for (const k of Object.keys(localStorage)) if (syncable(k)) localStorage.removeItem(k);
  for (const [k, v] of Object.entries(keys || {})) if (syncable(k) && typeof v === 'string') localStorage.setItem(k, v);
}

async function fetchCloudData() {
  const uid = cloud.session.user.id;
  try {
    const rows = await rest(`user_data?select=data,updated_at&user_id=eq.${uid}`);
    return rows?.[0] || null;
  } catch (e) { cloud.syncError = String(e?.message || e); throw e; }
}

export async function pushData({ keepalive = false } = {}) {
  if (!cloud.session || localStorage.getItem(DIRTY_KEY) !== '1') return;
  const now = new Date().toISOString();
  localStorage.removeItem(DIRTY_KEY);
  try {
    await rest('user_data', {
      method: 'POST', keepalive, prefer: 'resolution=merge-duplicates,return=minimal',
      body: { user_id: cloud.session.user.id, data: { v: 1, keys: collectLocal() }, updated_at: now },
    });
    localStorage.setItem(SYNCED_KEY, now);
    cloud.syncError = null;
  } catch (e) {
    localStorage.setItem(DIRTY_KEY, '1');
    cloud.syncError = String(e?.message || e);
    throw e;
  }
}

// On sign-in: the cloud copy wins if it exists, otherwise this browser's progress is uploaded.
async function initialSync() {
  const row = await fetchCloudData();
  if (row?.data?.keys) {
    applyCloud(row.data.keys);
    localStorage.setItem(SYNCED_KEY, row.updated_at);
    localStorage.removeItem(DIRTY_KEY);
  } else {
    localStorage.setItem(DIRTY_KEY, '1');
    await pushData();
  }
}

// On app start with an existing session: download if another device saved newer progress.
async function bootSync() {
  if (localStorage.getItem(DIRTY_KEY) === '1') { await pushData(); return; }
  const row = await fetchCloudData();
  const synced = localStorage.getItem(SYNCED_KEY);
  if (row?.data?.keys && (!synced || new Date(row.updated_at) > new Date(synced))) {
    applyCloud(row.data.keys);
    localStorage.setItem(SYNCED_KEY, row.updated_at);
  } else if (!row) {
    localStorage.setItem(DIRTY_KEY, '1');
    await pushData();
  }
}

let pushTimer = null;
function scheduleSync() {
  if (!cloud.session) return;
  localStorage.setItem(DIRTY_KEY, '1');
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => pushData().catch(() => {}), 6000);
}

// ---------------- analytics ----------------
const sessionId = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
let activeSeconds = 0, lastActivity = Date.now(), flushTimer = null;

function deviceInfo() {
  const ua = navigator.userAgent;
  const device = /iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'mobile' : 'desktop';
  const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Other';
  const os = /Windows/.test(ua) ? 'Windows' : /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Mac OS/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Other';
  let referrer = '';
  try { referrer = document.referrer ? new URL(document.referrer).hostname : ''; if (referrer === location.hostname) referrer = ''; } catch {}
  return { device, browser, os, screen: `${screen.width}x${screen.height}`, lang: navigator.language, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, referrer };
}

export async function flush({ keepalive = false } = {}) {
  if (!cloud.session) return;
  const evts = drainEvents();
  const secs = Math.round(activeSeconds); activeSeconds = 0;
  try {
    if (evts.length) {
      await rest('events', {
        method: 'POST', keepalive, prefer: 'return=minimal',
        body: evts.map(e => ({ session_id: sessionId, type: e.type, data: e.data, created_at: e.at })),
      });
    }
    if (secs > 0) await rpc('touch', { p_seconds: secs }, { keepalive });
  } catch {
    requeue(evts); activeSeconds += secs;
  }
}

function startAnalytics() {
  const info = deviceInfo();
  track('session_start', info);
  rpc('touch', { p_new_session: true, p_language: info.lang, p_country: info.tz })
    .then(p => { cloud.profile = p; window.dispatchEvent(new Event('cloud-profile')); })
    .catch(() => {});
  for (const ev of ['pointerdown', 'keydown', 'wheel', 'touchstart']) window.addEventListener(ev, () => { lastActivity = Date.now(); }, { passive: true });
  // count active time: visible tab + some interaction in the last 3 minutes
  setInterval(() => {
    if (document.visibilityState === 'visible' && Date.now() - lastActivity < 180_000) activeSeconds += 15;
  }, 15_000);
  flushTimer = setInterval(() => flush(), 60_000);
  onTrack(() => { if (!soonTimer) soonTimer = setTimeout(() => { soonTimer = null; flush(); }, 8000); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { flush({ keepalive: true }); pushData({ keepalive: true }).catch(() => {}); }
  });
}
let soonTimer = null; // send new events within a few seconds

// ---------------- boot ----------------
// Returns 'local' (accounts disabled), 'guest' (not signed in: limited features) or 'ready'.
export async function bootCloud() {
  if (!cloud.enabled) return 'local';
  try { await consumeEmailLink(); } catch (e) { console.warn(e); sessionStorage.setItem('otc.authError', 'Sign-in failed: ' + e.message); }
  cloud.session = loadSession();
  if (!cloud.session) return 'guest';
  try {
    await token();
  } catch (e) {
    if (navigator.onLine === false) return 'ready'; // offline: keep the local session
    saveSession(null);
    return 'guest';
  }
  try { await withTimeout(bootSync(), 8000); } catch (e) { console.warn('Sync failed', e); }
  onWrite(scheduleSync);
  startAnalytics();
  return 'ready';
}
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);

export function isAdmin() { return !!cloud.profile?.is_admin; }
export function isPremium() { return !cloud.enabled || cloud.profile?.plan === 'premium' || isAdmin(); }
export function userEmail() { return cloud.session?.user?.email || ''; }

// Let the app tell the server the user's chess.com name (shown in the admin dashboard).
export function reportChesscom(username) {
  if (cloud.session && username) rpc('touch', { p_chesscom: username }).catch(() => {});
}

// For the Settings page: when progress was last saved, and whether saving works.
export function syncStatus() {
  return { at: localStorage.getItem(SYNCED_KEY), pending: localStorage.getItem(DIRTY_KEY) === '1', error: cloud.syncError };
}
export async function syncNow() {
  try { localStorage.setItem(DIRTY_KEY, '1'); await pushData(); return true; } catch { return false; }
}
