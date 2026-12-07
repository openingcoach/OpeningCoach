// Small DOM helpers, sounds, toasts, static mini boards.
import { settings } from './settings.js';
import { pieceUrl } from './board.js';

export function h(tag, attrs = {}, ...children) {
  if (attrs == null || typeof attrs !== 'object' || attrs instanceof Node || Array.isArray(attrs)) {
    children.unshift(attrs);
    attrs = {};
  }
  const [name, ...classes] = tag.split('.');
  const el = document.createElement(name || 'div');
  if (classes.length) el.className = classes.join(' ');
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className += (el.className ? ' ' : '') + v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'html') el.innerHTML = v;
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

export function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

export function toast(msg, kind = '') {
  let box = document.getElementById('toasts');
  if (!box) { box = h('div', { id: 'toasts' }); document.body.append(box); }
  const t = h('div.toast', { class: kind }, msg);
  box.append(t);
  setTimeout(() => t.classList.add('out'), 2600);
  setTimeout(() => t.remove(), 3100);
}

// ---------- sounds (synthesized, no files) ----------
let ac = null;
function tone(freq, dur, type = 'sine', vol = 0.15, delay = 0) {
  if (!settings.get('sound')) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = ac.currentTime + delay;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(ac.destination);
    o.start(t0); o.stop(t0 + dur);
  } catch {}
}
export const sound = {
  move() { tone(520, 0.06, 'triangle', 0.18); },
  capture() { tone(320, 0.09, 'square', 0.12); },
  good() { tone(660, 0.1, 'sine', 0.12); tone(880, 0.14, 'sine', 0.12, 0.09); },
  bad() { tone(220, 0.18, 'sawtooth', 0.08); },
  done() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.16, 'sine', 0.1, i * 0.09)); },
};
export function moveSound(san) { if (san && san.includes('x')) sound.capture(); else sound.move(); }

// ---------- static mini board ----------
const FILES = 'abcdefgh';
export function miniBoard(fen, { orientation = 'white', arrows = [], size = 220, highlight = [] } = {}) {
  const wrap = h('div.mini-board', { style: { width: size + 'px', height: size + 'px' } });
  const rows = fen.split(' ')[0].split('/');
  const grid = [];
  for (let r = 0; r < 8; r++) {
    let f = 0;
    for (const ch of rows[r]) {
      if (/\d/.test(ch)) { for (let k = 0; k < +ch; k++) grid.push([FILES[f++] + (8 - r), null]); continue; }
      const code = (ch === ch.toUpperCase() ? 'w' : 'b') + ch.toUpperCase();
      grid.push([FILES[f++] + (8 - r), code]);
    }
  }
  const order = orientation === 'white' ? grid : [...grid].reverse();
  for (const [sq, code] of order) {
    const light = (FILES.indexOf(sq[0]) + +sq[1]) % 2 === 1;
    const d = h('div.msq', { class: (light ? 'light' : 'dark') + (highlight.includes(sq) ? ' last' : '') });
    if (code) d.style.backgroundImage = `url(${pieceUrl(code)})`;
    wrap.append(d);
  }
  if (arrows.length) {
    const xy = sq => {
      const f = FILES.indexOf(sq[0]), r = +sq[1] - 1;
      const x = orientation === 'white' ? f : 7 - f, y = orientation === 'white' ? 7 - r : r;
      return [x * 12.5 + 6.25, y * 12.5 + 6.25];
    };
    const id = 'm' + Math.random().toString(36).slice(2, 7);
    let svg = `<svg class="cb-arrows" viewBox="0 0 100 100"><defs>${['green', 'red', 'blue'].map(c => `<marker id="${id}${c}" markerWidth="4" markerHeight="4" refX="2.05" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4 z" class="ah ah-${c}"/></marker>`).join('')}</defs>`;
    for (const a of arrows) {
      const [x1, y1] = xy(a.from); let [x2, y2] = xy(a.to);
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
      x2 -= dx / len * 4; y2 -= dy / len * 4;
      svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="arrow arrow-${a.color || 'green'}" marker-end="url(#${id}${a.color || 'green'})"/>`;
    }
    wrap.insertAdjacentHTML('beforeend', svg + '</svg>');
  }
  return wrap;
}

export function scoreBar(s) {
  const n = s.n || 1;
  return h('div.wdl', { title: `${s.w} wins / ${s.d} draws / ${s.l} losses` },
    h('span.w', { style: { width: (100 * s.w / n) + '%' } }),
    h('span.d', { style: { width: (100 * s.d / n) + '%' } }),
    h('span.l', { style: { width: (100 * s.l / n) + '%' } }));
}

export function movesToText(sans, startPly = 0) {
  let out = '';
  sans.forEach((s, i) => {
    const ply = startPly + i;
    if (ply % 2 === 0) out += `${ply / 2 + 1}.${s} `;
    else out += (i === 0 ? `${Math.floor(ply / 2) + 1}…` : '') + s + ' ';
  });
  return out.trim();
}

export function plyLabel(ply, san) {
  return ply % 2 === 0 ? `${ply / 2 + 1}.${san}` : `${Math.floor(ply / 2) + 1}…${san}`;
}

export function timeAgo(ts) {
  const s = (Date.now() - ts) / 1000;
  if (s < 3600) return Math.max(1, Math.round(s / 60)) + 'm ago';
  if (s < 86400) return Math.round(s / 3600) + 'h ago';
  return Math.round(s / 86400) + 'd ago';
}
