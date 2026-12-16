// Admin dashboard: users, activity, feature usage. Data is protected server-side (admins only).
import { h, toast, timeAgo } from '../ui.js';
import { rest, rpc, cloud } from '../cloud.js';

let days = 30;
let tab = 'overview';

export function renderAdmin(root) {
  const body = h('div.admin-body');
  const tabsEl = h('div.tabs.big');
  const daysSel = h('select', { onchange: e => { days = +e.target.value; draw(); } },
    [7, 30, 90, 365].map(d => h('option', { value: d }, `Last ${d} days`)));
  daysSel.value = String(days);
  root.append(
    h('div.page-head', h('h1', '🛠️ Admin dashboard'), h('p.muted', 'Who is using the site and how. Only accounts marked as admin can see this page.')),
    h('div.toolbar', tabsEl, h('div.grow'), daysSel, h('button.btn', { onclick: () => draw() }, '↻ Refresh')),
    body);

  function drawTabs() {
    tabsEl.innerHTML = '';
    for (const [id, label] of [['overview', '📈 Overview'], ['users', '👥 Users'], ['usage', '🧭 Feature usage'], ['messages', '✉️ Messages']])
      tabsEl.append(h('button.tab', { class: tab === id ? 'active' : '', onclick: () => { tab = id; draw(); } }, label));
  }

  async function draw() {
    drawTabs();
    body.innerHTML = '';
    body.append(h('p.muted', 'Loading…'));
    try {
      const view = tab === 'overview' ? await overview() : tab === 'users' ? await users() : tab === 'messages' ? await messages() : await usage();
      body.innerHTML = '';
      body.append(view);
    } catch (e) {
      body.innerHTML = '';
      body.append(h('div.card', h('p.feedback.bad', e.message),
        h('p.muted', 'If this says "admins only" or "permission denied", make sure you ran supabase/schema.sql and set is_admin = true for your account (see DEPLOY.md).')));
    }
  }

  // ---------- contact messages ----------
  async function messages() {
    const rows = await rest('messages?select=*&order=created_at.desc&limit=300');
    const wrap = h('div');
    const unread = rows.filter(m => !m.is_read).length;
    wrap.append(h('p.muted', rows.length ? `${rows.length} message(s), ${unread} unread.` : 'No messages yet. Visitors can write to you from the About page.'));
    for (const m of rows) {
      const card = h('div.card.msg-card', { class: m.is_read ? 'read' : 'unread' },
        h('div.msg-head', h('b', m.name || 'Anonymous'), m.email ? h('a', { href: `mailto:${m.email}?subject=${encodeURIComponent('Opening Coach')}` }, ' ' + m.email) : h('span.muted', ' (no email)'),
          m.user_id ? h('span.chip', 'signed in') : h('span.chip', 'guest'), h('span.grow'), h('span.muted.small', new Date(m.created_at).toLocaleString())),
        h('p.msg-text', m.message),
        h('div.btn-row',
          h('button.btn.sm', { onclick: async () => { await rest(`messages?id=eq.${m.id}`, { method: 'PATCH', body: { is_read: !m.is_read } }); draw(); } }, m.is_read ? 'Mark as unread' : '✓ Mark as read'),
          m.email ? h('a.btn.sm', { href: `mailto:${m.email}?subject=${encodeURIComponent('Re: your message to Opening Coach')}` }, '↩ Reply by email') : null,
          h('button.btn.sm', { onclick: async () => { if (!confirm('Delete this message?')) return; await rest(`messages?id=eq.${m.id}`, { method: 'DELETE' }); toast('Deleted'); draw(); } }, '🗑 Delete')));
      wrap.append(card);
    }
    return wrap;
  }

  // ---------- overview ----------
  async function overview() {
    const [o, daily, devices] = await Promise.all([rpc('admin_overview'), rpc('admin_daily', { p_days: days }), rpc('admin_devices', { p_days: days })]);
    const wrap = h('div');
    const tile = (v, label, sub) => h('div.stat', h('b', v ?? 0), h('span', label), sub ? h('small.muted', sub) : null);
    wrap.append(h('div.stat-row.kpis',
      tile(o.users, 'Registered users', `+${o.new_7d} this week`),
      tile(o.active_today, 'Active today'),
      tile(o.active_7d, 'Active last 7 days'),
      tile(o.active_30d, 'Active last 30 days'),
      tile(o.hours, 'Hours spent in total', `${o.sessions} visits`),
      tile(o.premium, 'Premium users')));

    let showTable = false;
    const charts = h('div.admin-charts');
    const toggle = h('button.btn.sm', { onclick: () => { showTable = !showTable; toggle.textContent = showTable ? '📊 Show charts' : '▦ Show as table'; drawCharts(); } }, '▦ Show as table');
    function drawCharts() {
      charts.innerHTML = '';
      if (showTable) {
        charts.append(table(['Day', 'Active users', 'New users', 'Visits', 'Puzzles', 'Line reviews', 'Games vs coach'],
          [...daily].reverse().map(d => [d.day, d.active_users, d.new_users, d.sessions, d.puzzles, d.reviews, d.games])));
        return;
      }
      for (const [key, title] of [['active_users', 'Active users per day'], ['new_users', 'New sign-ups per day'], ['sessions', 'Visits per day'], ['puzzles', 'Puzzles attempted per day'], ['reviews', 'Opening lines reviewed per day'], ['games', 'Games vs coach per day']])
        charts.append(h('div.card.chart-card', h('div.chart-title', title, h('span.muted', ` · total ${daily.reduce((a, d) => a + Number(d[key] || 0), 0)}`)), barChart(daily.map(d => ({ x: d.day, y: Number(d[key] || 0) })))));
    }
    drawCharts();
    wrap.append(h('div.row-between', h('h2', 'Daily activity'), toggle), charts);

    const groups = {};
    for (const d of devices) (groups[d.kind] = groups[d.kind] || []).push({ label: d.value, n: Number(d.n) });
    wrap.append(h('h2', 'Visitors'), h('div.admin-charts',
      ['device', 'browser', 'referrer'].map(k => h('div.card.chart-card', h('div.chart-title', { device: 'Device', browser: 'Browser', referrer: 'Came from' }[k]), hbars((groups[k] || []).slice(0, 8))))));
    return wrap;
  }

  // ---------- users ----------
  async function users() {
    const rows = await rest('profiles?select=*&order=last_seen_at.desc.nullslast&limit=2000');
    const wrap = h('div');
    const q = h('input.search', { placeholder: 'Search username, email or chess.com name…', oninput: () => fill() });
    const tbody = h('tbody');
    const detail = h('div.user-detail');
    wrap.append(h('div.toolbar', q, h('div.grow'), h('span.muted', `${rows.length} users`),
      h('button.btn', { onclick: () => downloadCsv(rows) }, '⬇ Export CSV')),
      h('div.table-wrap', h('table.data', h('thead', h('tr', ['User', 'chess.com', 'Joined', 'Last seen', 'Visits', 'Time', 'Plan', ''].map(c => h('th', c)))), tbody)),
      detail);
    function fill() {
      const s = q.value.toLowerCase();
      tbody.innerHTML = '';
      for (const u of rows.filter(u => !s || (u.email || '').toLowerCase().includes(s) || (u.username || '').toLowerCase().includes(s) || (u.chesscom_username || '').toLowerCase().includes(s))) {
        const plan = h('select.sm', { onchange: async e => {
          try { await rest(`profiles?id=eq.${u.id}`, { method: 'PATCH', body: { plan: e.target.value }, prefer: 'return=minimal' }); u.plan = e.target.value; toast('Plan updated'); }
          catch (err) { toast(err.message, 'bad'); e.target.value = u.plan; }
        } }, h('option', { value: 'free' }, 'free'), h('option', { value: 'premium' }, 'premium'));
        plan.value = u.plan;
        tbody.append(h('tr',
          h('td', u.username ? h('b', u.username) : null, u.username ? h('div.small.muted', u.email) : u.email, u.is_admin ? h('span.chip', ' admin') : null),
          h('td', u.chesscom_username ? h('a', { href: `https://www.chess.com/member/${encodeURIComponent(u.chesscom_username)}`, target: '_blank', rel: 'noopener' }, u.chesscom_username) : '–'),
          h('td', { title: u.created_at }, fmtDate(u.created_at)),
          h('td', { title: u.last_seen_at || '' }, u.last_seen_at ? timeAgo(new Date(u.last_seen_at).getTime()) : 'never'),
          h('td.num', u.sessions),
          h('td.num', fmtDuration(u.total_seconds)),
          h('td', plan),
          h('td', h('button.btn.sm', { onclick: () => showUser(u) }, 'Activity'))));
      }
    }
    async function showUser(u) {
      detail.innerHTML = '';
      detail.append(h('p.muted', 'Loading activity…'));
      const ev = await rest(`events?select=type,data,created_at&user_id=eq.${u.id}&order=created_at.desc&limit=300`);
      const counts = {};
      for (const e of ev) counts[e.type] = (counts[e.type] || 0) + 1;
      detail.innerHTML = '';
      detail.append(h('div.card',
        h('div.row-between', h('h2', u.email), h('button.btn.sm', { onclick: () => { detail.innerHTML = ''; } }, '✕')),
        h('div.chips', Object.entries(counts).map(([t, n]) => h('span.chip', `${t}: ${n}`))),
        h('p.muted.small', `Showing the last ${ev.length} events.`),
        h('div.table-wrap', table(['When', 'Event', 'Details'], ev.map(e => [new Date(e.created_at).toLocaleString(), e.type, describe(e)])))));
      detail.scrollIntoView({ behavior: 'smooth' });
    }
    fill();
    return wrap;
  }

  // ---------- usage ----------
  async function usage() {
    const rows = await rpc('admin_usage', { p_days: days });
    const pages = rows.filter(r => r.type === 'page').map(r => ({ label: r.detail || '?', n: Number(r.n), sub: `${r.users} users` }));
    const other = rows.filter(r => r.type !== 'page').map(r => ({ label: r.type + (r.detail ? ` (${r.detail})` : ''), n: Number(r.n), sub: `${r.users} users` }));
    return h('div.admin-charts',
      h('div.card.chart-card', h('div.chart-title', 'Page views by page'), hbars(pages)),
      h('div.card.chart-card', h('div.chart-title', 'Actions'), hbars(other)),
      h('p.muted.small', 'Tip: pages that few people open may be hard to find or not useful. Features that many people use are worth improving first.'));
  }

  draw();
}

// ---------- small chart helpers (single series, one hue, hover tooltips via <title>) ----------
function barChart(points) {
  const W = 560, H = 150, padL = 30, padB = 20, padT = 8;
  const max = Math.max(1, ...points.map(p => p.y));
  const nice = niceMax(max);
  const bw = (W - padL) / points.length;
  const gap = Math.min(2, bw * 0.2);
  let svg = `<svg viewBox="0 0 ${W} ${H}" class="bars" role="img">`;
  for (const t of [0, nice / 2, nice]) {
    const y = padT + (H - padB - padT) * (1 - t / nice);
    svg += `<line x1="${padL}" x2="${W}" y1="${y}" y2="${y}" class="grid"/><text x="${padL - 5}" y="${y + 4}" class="axis" text-anchor="end">${fmtNum(t)}</text>`;
  }
  points.forEach((p, i) => {
    const hgt = (H - padB - padT) * (p.y / nice);
    const x = padL + i * bw + gap / 2, y = H - padB - hgt, w = Math.max(1, bw - gap);
    const r = Math.min(4, w / 2, hgt);
    svg += `<g class="bar"><rect x="${padL + i * bw}" y="${padT}" width="${bw}" height="${H - padB - padT}" class="hit"/>`;
    if (p.y > 0) svg += `<path d="M${x},${H - padB} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${H - padB} Z" class="mark"/>`;
    svg += `<title>${shortDate(p.x)}: ${p.y}</title></g>`;
  });
  const step = Math.ceil(points.length / 6);
  points.forEach((p, i) => {
    const last = i === points.length - 1;
    if ((i % step === 0 && points.length - 1 - i >= step / 2) || last)
      svg += `<text x="${last ? W : padL + i * bw + bw / 2}" y="${H - 5}" class="axis" text-anchor="${last ? 'end' : 'middle'}">${shortDate(p.x)}</text>`;
  });
  svg += '</svg>';
  const el = h('div.chart'); el.innerHTML = svg; return el;
}

function hbars(items) {
  if (!items.length) return h('p.muted', 'No data yet.');
  const max = Math.max(...items.map(i => i.n));
  return h('div.hbars', items.map(i => h('div.hbar', { title: `${i.label}: ${i.n}${i.sub ? ' · ' + i.sub : ''}` },
    h('span.hb-label', i.label),
    h('span.hb-track', h('span.hb-fill', { style: { width: Math.max(2, 100 * i.n / max) + '%' } })),
    h('span.hb-val', fmtNum(i.n), i.sub ? h('small.muted', ' ' + i.sub) : null))));
}

function table(cols, rows) {
  return h('table.data', h('thead', h('tr', cols.map(c => h('th', c)))), h('tbody', rows.map(r => h('tr', r.map(c => h('td', String(c ?? '')))))));
}

function describe(e) {
  const d = e.data || {};
  if (e.type === 'page') return d.route || '';
  if (e.type === 'puzzle') return `${d.ok ? 'solved' : 'missed'} ${d.rating} (${d.mode}) → ${d.userRating}`;
  if (e.type === 'review') return `${d.line} · ${d.mistakes} mistake(s)`;
  if (e.type === 'session_start') return [d.device, d.browser, d.os, d.tz, d.referrer && 'from ' + d.referrer].filter(Boolean).join(' · ');
  if (e.type === 'play') return `as ${d.color === 'w' ? 'White' : 'Black'} · ${d.level}${d.opening ? ' · ' + d.opening : ''}`;
  return JSON.stringify(d).slice(0, 120);
}

function downloadCsv(rows) {
  const cols = ['email', 'username', 'chesscom_username', 'created_at', 'last_seen_at', 'sessions', 'total_seconds', 'plan', 'language', 'country'];
  const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [cols.join(','), ...rows.map(r => cols.map(c => esc(r[c])).join(','))].join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = `users-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
}

const niceMax = m => { const p = Math.pow(10, Math.floor(Math.log10(m))); for (const k of [1, 2, 5, 10]) if (k * p >= m) return k * p; return 10 * p; };
const fmtNum = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'k' : String(Math.round(n * 10) / 10);
const fmtDate = s => s ? new Date(s).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '–';
const shortDate = s => new Date(s + 'T00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
function fmtDuration(sec) { sec = Number(sec || 0); if (sec < 60) return sec + 's'; if (sec < 3600) return Math.round(sec / 60) + 'm'; return (sec / 3600).toFixed(1) + 'h'; }
export { cloud };
