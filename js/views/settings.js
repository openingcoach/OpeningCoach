// Settings: themes, board, pieces, preferences, data.
import { h, miniBoard, toast } from '../ui.js';
import { settings, APP_THEMES, BOARD_THEMES, PIECE_SETS } from '../settings.js';
import { idbClear } from '../idb.js';
import { state } from '../state.js';
import { notifyWrite } from '../track.js';
import { CONFIG } from '../config.js';
import { cloud, userEmail, syncStatus, syncNow, username, setUsername, updatePassword, USERNAME_RE } from '../cloud.js';
import { srsConfig, srsPreview, fmtDays, fmtMinutes } from '../repertoire.js';

const PREVIEW_FEN = 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3';

export function renderSettings(root) {
  const redraw = () => { root.innerHTML = ''; renderSettings(root); };
  root.append(h('div.page-head', h('h1', 'Settings')));

  const grid = h('div.settings-grid');
  root.append(grid);

  // Account + cloud save status
  if (cloud.session) {
    const st = syncStatus();
    const line = st.error
      ? h('p.feedback.bad', '⚠ Your progress could not be saved to your account: ', st.error)
      : h('p.small', st.at ? `✓ Progress saved to your account (last: ${new Date(st.at).toLocaleString()})${st.pending ? ' · new changes are saved in a few seconds' : ''}` : 'Progress not saved yet.');
    // Older accounts have no username yet: let them pick one.
    const unInput = h('input.auth-input', { placeholder: 'Choose a username', maxlength: 20, autocapitalize: 'off' });
    const userRow = username()
      ? h('p', 'Username: ', h('b', username()))
      : h('form.inline-form', { onsubmit: async e => {
          e.preventDefault();
          if (!USERNAME_RE.test(unInput.value.trim())) return toast('Usernames are 3–20 letters, digits or _', 'bad');
          try { await setUsername(unInput.value); toast('Username saved ✓', 'good'); redraw(); }
          catch (err) { toast(err.message, 'bad'); }
        } }, unInput, h('button.btn', { type: 'submit' }, 'Save'));
    const pw1 = h('input.auth-input', { type: 'password', placeholder: 'New password (8+ characters)', autocomplete: 'new-password' });
    const pw2 = h('input.auth-input', { type: 'password', placeholder: 'Repeat new password', autocomplete: 'new-password' });
    const pwForm = h('details', h('summary', 'Change password'),
      h('form.pw-form', { onsubmit: async e => {
        e.preventDefault();
        if (pw1.value.length < 8) return toast('At least 8 characters, please', 'bad');
        if (pw1.value !== pw2.value) return toast('The two passwords are not the same', 'bad');
        try { await updatePassword(pw1.value); toast('Password changed ✓', 'good'); redraw(); }
        catch (err) { toast(err.message, 'bad'); }
      } }, pw1, pw2, h('button.btn', { type: 'submit' }, 'Save new password')));
    grid.append(h('div.card', h('h2', 'Account'),
      userRow, h('p', 'Email: ', h('b', userEmail())), line,
      h('button.btn', { onclick: async e => { e.target.disabled = true; const ok = await syncNow(); toast(ok ? 'Progress saved ✓' : 'Saving failed: ' + (cloud.syncError || 'unknown error'), ok ? 'good' : 'bad'); redraw(); } }, '☁ Save now'),
      pwForm));
  }

  // App theme
  grid.append(h('div.card', h('h2', 'App theme'),
    h('div.swatches', Object.entries(APP_THEMES).map(([k, t]) => h('button.theme-sw', { class: settings.get('appTheme') === k ? 'on' : '', onclick: () => { settings.set('appTheme', k); redraw(); } },
      h('span.sw', { style: { background: t.vars.bg } }, h('span', { style: { background: t.vars.panel } }), h('span', { style: { background: t.vars.accent } })),
      t.label)))));

  // Board theme
  grid.append(h('div.card', h('h2', 'Board'),
    h('div.swatches', Object.entries(BOARD_THEMES).map(([k, b]) => h('button.board-sw', { class: settings.get('boardTheme') === k ? 'on' : '', onclick: () => { settings.set('boardTheme', k); redraw(); } },
      h('span.bsw', h('i', { style: { background: b.light } }), h('i', { style: { background: b.dark } }), h('i', { style: { background: b.dark } }), h('i', { style: { background: b.light } })),
      b.label)))));

  // Pieces
  grid.append(h('div.card', h('h2', 'Pieces'),
    h('div.swatches', Object.entries(PIECE_SETS).map(([k, label]) => h('button.piece-sw', { class: settings.get('pieceSet') === k ? 'on' : '', onclick: () => { settings.set('pieceSet', k); redraw(); } },
      h('span.pcs', ['wN', 'wQ', 'bK'].map(p => h('img', { src: `assets/pieces/${k}/${p}.svg`, alt: '' }))), label))),
    h('div.preview', miniBoard(PREVIEW_FEN, { size: 260, highlight: ['f8', 'c6'] }))));

  // Preferences
  const toggle = (key, label) => h('label.switch-row', h('span.grow', label), h('label.switch', h('input', { type: 'checkbox', checked: settings.get(key), onchange: e => settings.set(key, e.target.checked) }), h('span')));
  const anim = h('select', { onchange: e => settings.set('animationMs', +e.target.value) }, [[0, 'None'], [120, 'Fast'], [180, 'Normal'], [300, 'Slow']].map(([v, l]) => h('option', { value: v, selected: settings.get('animationMs') === v }, l)));
  const depth = h('select', { onchange: e => settings.set('engineDepth', +e.target.value) }, [[10, '10 (fast)'], [12, '12'], [14, '14 (recommended)'], [16, '16'], [18, '18 (slow, strong)']].map(([v, l]) => h('option', { value: v, selected: settings.get('engineDepth') === v }, l)));
  grid.append(h('div.card', h('h2', 'Preferences'),
    toggle('coordinates', 'Show board coordinates'),
    toggle('sound', 'Sound effects'),
    toggle('showHints', 'Show arrows in Learn mode'),
    h('label.switch-row', h('span.grow', 'Piece animation'), anim),
    h('label.switch-row', h('span.grow', 'Engine depth for game scans'), depth)));

  // Review schedule (spaced repetition)
  const sel = (key, opts, onchange) => h('select', { onchange: e => { const v = e.target.value; settings.set(key, isNaN(+v) ? v : +v); onchange && onchange(); preview(); } },
    opts.map(([v, l]) => h('option', { value: v, selected: String(settings.get(key)) === String(v) }, l)));
  const prev = h('div.srs-preview');
  function preview() {
    const gaps = srsPreview(6);
    prev.replaceChildren(h('span.muted.small', 'If every practice is perfect, a line comes back after: '),
      h('b', gaps.map(fmtDays).join(' → ') + ' …'),
      h('div.small.muted', `After a practice with mistakes it comes back in ${fmtMinutes(srsConfig().retry)}, and its gaps start again from the first review.`));
  }
  preview();
  const fixSecond = () => { if (+settings.get('srsSecond') < +settings.get('srsFirst')) { settings.set('srsSecond', settings.get('srsFirst')); redraw(); } };
  grid.append(h('div.card', h('h2', 'Review schedule'),
    h('p.small.muted', 'When a practised line comes back for review. ', h('a', { href: '#/about?s=reviews' }, 'How reviews work →')),
    h('label.switch-row', h('span.grow', 'First review after a perfect practice'), sel('srsFirst', [[1, '1 day'], [2, '2 days'], [3, '3 days']], fixSecond)),
    h('label.switch-row', h('span.grow', 'Second review'), sel('srsSecond', [[2, '2 days'], [3, '3 days'], [5, '5 days'], [7, '1 week']], fixSecond)),
    h('label.switch-row', h('span.grow', 'After that, the gaps grow'), sel('srsGrowth', [['slow', 'Slowly (more reviews)'], ['normal', 'Normally'], ['fast', 'Quickly (fewer reviews)']])),
    h('label.switch-row', h('span.grow', 'After a mistake, practise again in'), sel('srsRetry', [[10, '10 minutes'], [60, '1 hour'], [240, '4 hours'], [1440, '1 day']])),
    h('label.switch-row', h('span.grow', 'Longest gap between reviews'), sel('srsMax', [[30, '1 month'], [90, '3 months'], [180, '6 months'], [365, '1 year']])),
    prev,
    h('div.btn-row', h('button.btn.sm', { onclick: () => {
      for (const [k, v] of [['srsFirst', 1], ['srsSecond', 3], ['srsGrowth', 'normal'], ['srsRetry', 10], ['srsMax', 180]]) settings.set(k, v);
      toast('Review schedule reset'); redraw(); } }, 'Reset to default')),
    h('p.small.muted', 'Changes apply from the next time you practise a line.')));

  // Get the app
  const installBtn = h('button.btn.primary', { onclick: async () => {
    const p = window.__installPrompt; if (!p) return;
    p.prompt(); const r = await p.userChoice; window.__installPrompt = null;
    if (r.outcome === 'accepted') toast('Installed! Find Opening Coach on your home screen.');
    redraw();
  } }, '📲 Install app');
  const standalone = matchMedia('(display-mode: standalone)').matches || !!window.Capacitor;
  grid.append(h('div.card', h('h2', 'Get the app'),
    standalone ? h('p.small.muted', '✓ You are using the installed app.') :
      h('p.small.muted', 'Install Opening Coach on your phone or computer: it gets its own icon, opens full-screen and works offline (puzzles, training and the engine).'),
    !standalone ? h('div.btn-row',
      window.__installPrompt ? installBtn : null,
      CONFIG.androidPlayUrl ? h('a.btn', { href: CONFIG.androidPlayUrl, target: '_blank', rel: 'noopener' }, '🤖 Google Play') : null,
      CONFIG.androidApkUrl ? h('a.btn', { href: CONFIG.androidApkUrl }, '🤖 Download Android app (APK)') : null,
      CONFIG.iosAppUrl ? h('a.btn', { href: CONFIG.iosAppUrl, target: '_blank', rel: 'noopener' }, ' App Store') : null) : null,
    !standalone && !window.__installPrompt ? h('p.small.muted', 'Android (Chrome): menu ⋮ → "Install app" / "Add to Home screen". iPhone (Safari): Share → "Add to Home Screen".') : null));

  // Data
  grid.append(h('div.card', h('h2', 'Data'),
    h('p.small.muted', `Active player: ${state.username || 'guest'}. Training progress and repertoire are saved per player in this browser.`),
    h('div.btn-row',
      h('button.btn', { onclick: async () => { await idbClear('archives'); toast('Game cache cleared'); } }, 'Clear downloaded games'),
      h('button.btn', { onclick: async () => { await idbClear('evals'); toast('Engine cache cleared'); } }, 'Clear engine cache'),
      h('button.btn.danger', { onclick: () => {
        if (!confirm(`Reset ALL training progress for "${state.username || 'guest'}"? This cannot be undone.`)) return;
        const prefix = `otc.p.${(state.username || 'guest').toLowerCase()}.`;
        Object.keys(localStorage).filter(k => k.startsWith(prefix)).forEach(k => localStorage.removeItem(k));
        notifyWrite();
        toast('Progress reset'); redraw();
      } }, 'Reset my progress')),
    h('div.btn-row',
      h('button.btn', { onclick: exportData }, '⬇ Export backup'),
      h('label.btn', 'Import backup', h('input', { type: 'file', accept: '.json', style: { display: 'none' }, onchange: importData })))));
}

function exportData() {
  const data = {};
  for (const k of Object.keys(localStorage)) if (k.startsWith('otc.') && !k.startsWith('otc.cloud.')) data[k] = localStorage.getItem(k);
  const blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `opening-coach-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
}

function importData(e) {
  const f = e.target.files[0];
  if (!f) return;
  f.text().then(t => {
    const data = JSON.parse(t);
    for (const [k, v] of Object.entries(data)) if (k.startsWith('otc.') && !k.startsWith('otc.cloud.')) localStorage.setItem(k, v);
    notifyWrite();
    toast('Backup imported — reloading…');
    setTimeout(() => location.reload(), 800);
  }).catch(() => toast('Invalid backup file', 'bad'));
}
