// chess.com Published-Data API client (public, no login needed).
import { idbGet, idbSet } from './idb.js';

const API = 'https://api.chess.com/pub/player/';

// Try the API directly; if the browser can't reach it (CORS / blocked), fall back to the
// local proxy in server.py and keep using it for the rest of the session.
let useProxy = false;
const viaProxy = url => url.replace('https://api.chess.com/', '/api/chesscom/');

async function getJSON(url) {
  let r;
  if (!useProxy) {
    try { r = await fetch(url, { headers: { Accept: 'application/json' } }); }
    catch { useProxy = true; }
  }
  if (useProxy) {
    try { r = await fetch(viaProxy(url)); }
    catch { throw new Error('Could not reach chess.com. Check your internet connection.'); }
    if (r.status === 501 || (r.status === 404 && !(r.headers.get('content-type') || '').includes('json'))) {
      throw new Error('Could not reach chess.com from the browser. Start the app with start.bat (it includes a helper proxy).');
    }
  }
  if (r.status === 404) throw new Error('Player not found on chess.com');
  if (r.status === 429) throw new Error('chess.com rate limit reached — wait a minute and try again');
  if (!r.ok) throw new Error(`chess.com request failed (${r.status})`);
  return r.json();
}

export async function fetchProfile(username) {
  const u = username.toLowerCase();
  const [profile, stats] = await Promise.all([getJSON(API + u), getJSON(API + u + '/stats').catch(() => ({}))]);
  return { profile, stats };
}

export async function fetchArchiveList(username) {
  const j = await getJSON(API + username.toLowerCase() + '/games/archives');
  return j.archives || [];
}

function parseHeaders(pgn) {
  const h = {};
  for (const m of pgn.matchAll(/^\[(\w+) "([^"]*)"\]/gm)) h[m[1]] = m[2];
  return h;
}

export function pgnToSans(pgn, maxPlies = 60) {
  const body = pgn.replace(/^\[.*\]\s*$/gm, '').replace(/\{[^}]*\}/g, ' ').replace(/\([^)]*\)/g, ' ').replace(/\$\d+/g, ' ');
  const out = [];
  for (const tok of body.split(/\s+/)) {
    if (!tok || /^\d+\.+$/.test(tok) || /^(1-0|0-1|1\/2-1\/2|\*)$/.test(tok)) continue;
    const t = tok.replace(/^\d+\.+/, '');
    if (!t) continue;
    out.push(t);
    if (out.length >= maxPlies) break;
  }
  return out;
}

function openingFromUrl(url) {
  if (!url) return { family: 'Unknown', variation: '' };
  const slug = decodeURIComponent(url.split('/openings/')[1] || '').replace(/\.{3}/g, '...');
  const parts = slug.split('-');
  // Family = words up to and including the first "type" word.
  const TYPE = /^(Opening|Game|Defense|Defence|Gambit|System|Attack|Countergambit|Variation)$/;
  let i = parts.findIndex(p => TYPE.test(p));
  if (i < 0) i = Math.min(parts.length - 1, 2);
  // keep e.g. "Sicilian Defense" not just "Sicilian"; "Queens Gambit Declined"
  if (parts[i + 1] && /^(Declined|Accepted)$/.test(parts[i + 1])) i++;
  const family = parts.slice(0, i + 1).join(' ').replace(/\bQueens\b/, "Queen's").replace(/\bKings\b/, "King's");
  const variation = parts.slice(i + 1).join(' ').replace(/\s+\d.*$/, m => m); // keep moves
  return { family, variation };
}

export function summarizeGame(g, username) {
  if (!g.pgn || g.rules !== 'chess') return null;
  const me = username.toLowerCase();
  const isWhite = g.white.username.toLowerCase() === me;
  const mine = isWhite ? g.white : g.black;
  const opp = isWhite ? g.black : g.white;
  const h = parseHeaders(g.pgn);
  if (h.SetUp === '1') return null; // custom start positions
  const r = mine.result;
  const result = r === 'win' ? 1 : ['agreed', 'repetition', 'stalemate', 'insufficient', '50move', 'timevsinsufficient'].includes(r) ? 0.5 : 0;
  const { family, variation } = openingFromUrl(h.ECOUrl);
  return {
    url: g.url,
    end: g.end_time,
    timeClass: g.time_class,
    rated: g.rated,
    color: isWhite ? 'w' : 'b',
    result,
    how: result === 1 ? opp.result : r,
    myRating: mine.rating,
    oppRating: opp.rating,
    opp: opp.username,
    eco: h.ECO || '',
    family, variation,
    sans: pgnToSans(g.pgn, 40),
    accuracy: g.accuracies ? (isWhite ? g.accuracies.white : g.accuracies.black) : null,
  };
}

// Load games for the last `months` months. Past months are cached in IndexedDB; current month refreshed.
export async function loadGames(username, months, onProgress = () => {}) {
  const user = username.toLowerCase();
  const list = await fetchArchiveList(user);
  const chosen = list.slice(-months);
  const now = new Date();
  const curKey = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
  const games = [];
  let i = 0;
  for (const url of chosen) {
    i++;
    const ym = url.split('/games/')[1];
    const key = `${user}:${ym}`;
    let cached = await idbGet('archives', key).catch(() => null);
    const fresh = cached && (ym !== curKey || Date.now() - cached.fetched < 10 * 60000);
    if (!fresh) {
      onProgress(i, chosen.length, `Downloading ${ym}…`);
      const j = await getJSON(url);
      const summaries = (j.games || []).map(g => summarizeGame(g, user)).filter(Boolean);
      cached = { fetched: Date.now(), games: summaries };
      await idbSet('archives', key, cached).catch(() => {});
    } else onProgress(i, chosen.length, `Loaded ${ym} from cache`);
    games.push(...cached.games);
  }
  games.sort((a, b) => b.end - a.end);
  return games;
}

// Full PGN of one game (the cached summaries only keep the opening moves): read it from the
// month's archive on chess.com.
export async function fetchGamePgn(username, game) {
  const d = new Date(game.end * 1000);
  const url = `${API}${username.toLowerCase()}/games/${d.getUTCFullYear()}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
  const j = await getJSON(url);
  const g = (j.games || []).find(x => x.url === game.url);
  if (!g?.pgn) throw new Error('This game could not be found on chess.com.');
  return g.pgn;
}
