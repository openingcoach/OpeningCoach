// Sign-up / sign-in with a one-time code sent by email (no passwords).
import { h } from '../ui.js';
import { CONFIG } from '../config.js';
import { sendCode, verifyCode } from '../cloud.js';

// mode: 'signup' or 'login' (both use the same email-code step; only the wording differs).
export function renderLogin(root, mode = 'login') {
  const signup = mode === 'signup';
  let email = localStorage.getItem('otc.cloud.lastEmail') || '';
  let cooldown = 0, cdTimer = null;

  const card = h('div.auth-card');
  root.append(h('div.auth-wrap', card));

  const msg = h('div.auth-msg');
  const setMsg = (text, kind = '') => { msg.className = 'auth-msg ' + kind; msg.textContent = text; };
  const busy = (btn, on, label) => { btn.disabled = on; if (label) btn.textContent = label; };

  function header(sub) {
    return [h('div.auth-logo', '♞'), h('h1', CONFIG.siteName || 'Opening Coach'), h('p.muted', sub)];
  }

  function stepEmail() {
    card.innerHTML = '';
    const input = h('input.auth-input', { type: 'email', placeholder: 'you@example.com', value: email, autocomplete: 'email', required: true });
    const btnLabel = signup ? 'Sign up: email me a code' : 'Email me a code';
    const btn = h('button.btn.primary.big', { type: 'submit' }, btnLabel);
    const form = h('form', {
      onsubmit: async e => {
        e.preventDefault();
        email = input.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMsg('Please enter a valid email address.', 'bad'); return; }
        busy(btn, true, 'Sending…'); setMsg('');
        try {
          await sendCode(email);
          localStorage.setItem('otc.cloud.lastEmail', email);
          startCooldown();
          stepCode();
        } catch (err) { setMsg(err.message, 'bad'); busy(btn, false, btnLabel); }
      },
    }, h('label.auth-label', 'Email address'), input, btn);
    card.append(...header(signup
        ? 'Create your free account: every opening, unlimited puzzles, coaching on your own chess.com games, and your progress saved on all your devices.'
        : "Welcome back! Enter your email and we'll send you a sign-in code."),
      form, msg,
      h('p.small.muted.auth-foot', signup
        ? 'No password needed: we email you a code. What you practised as a guest on this device is kept.'
        : 'No password needed: we email you a code (and a link) each time you sign in.'),
      h('div.auth-row',
        signup ? h('a.btn.link', { href: '#/login' }, 'Already have an account? Log in') : h('a.btn.link', { href: '#/signup' }, 'New here? Sign up free'),
        h('a.btn.link', { href: '#/coach' }, 'Continue as guest')),
      privacy());
    setTimeout(() => input.focus(), 50);
    const err = sessionStorage.getItem('otc.authError');
    if (err) { sessionStorage.removeItem('otc.authError'); setMsg(err, 'bad'); }
  }

  function stepCode() {
    card.innerHTML = '';
    const input = h('input.auth-input.code', { inputmode: 'numeric', autocomplete: 'one-time-code', placeholder: '123456', maxlength: 10, pattern: '[0-9]*' });
    const btn = h('button.btn.primary.big', { type: 'submit' }, 'Verify & continue');
    const resend = h('button.btn.link', { type: 'button', onclick: async () => {
      if (cooldown > 0) return;
      try { await sendCode(email); startCooldown(); setMsg('A new code is on its way.', 'good'); } catch (err) { setMsg(err.message, 'bad'); }
    } });
    const updResend = () => { resend.textContent = cooldown > 0 ? `Resend code (${cooldown}s)` : 'Resend code'; resend.disabled = cooldown > 0; };
    updResend(); resend._upd = updResend;
    const form = h('form', {
      onsubmit: async e => {
        e.preventDefault();
        const code = input.value.replace(/\D/g, '');
        if (code.length < 6) { setMsg('Enter the code from the email (6 or more digits).', 'bad'); return; }
        busy(btn, true, 'Checking…'); setMsg('');
        try {
          await verifyCode(email, code);
          setMsg('Welcome! Loading your coach…', 'good');
          location.hash = '#/coach';
          location.reload();
        } catch (err) { setMsg(err.message, 'bad'); busy(btn, false, 'Verify & continue'); input.select(); }
      },
    }, h('label.auth-label', 'Verification code'), input, btn);
    card.append(...header(''),
      h('p', 'We sent an email to ', h('b', email), '. Enter the code from it below, or just click the sign-in link in the email (on this device).'),
      h('p.small.muted', 'Can\'t find it? Check your spam / promotions folder. Codes and links expire after about an hour and work only once.'),
      form, msg,
      h('div.auth-row', resend, h('button.btn.link', { type: 'button', onclick: () => { setMsg(''); stepEmail(); } }, 'Use a different email')));
    setTimeout(() => input.focus(), 50);
    currentResend = resend;
  }
  let currentResend = null;

  function startCooldown() {
    cooldown = 60;
    clearInterval(cdTimer);
    cdTimer = setInterval(() => { cooldown--; currentResend?._upd?.(); if (cooldown <= 0) clearInterval(cdTimer); }, 1000);
  }

  function privacy() {
    return h('details.auth-privacy',
      h('summary', 'Privacy'),
      h('p.small.muted', 'We store your email address, your training progress and basic usage statistics (pages visited, puzzles solved, time spent, device type) to run and improve the site. ' +
        'We never sell your data or send you marketing emails without asking. Your chess.com games are read from chess.com\'s public API.' +
        (CONFIG.contactEmail ? ` To delete your account, contact ${CONFIG.contactEmail}.` : '')));
  }

  // Signed in from the email link in another tab: continue here too.
  const onStorage = e => { if (e.key === 'otc.cloud.session' && e.newValue) { location.hash = '#/coach'; location.reload(); } };
  window.addEventListener('storage', onStorage);

  stepEmail();
  return () => { window.removeEventListener('storage', onStorage); clearInterval(cdTimer); };
}
