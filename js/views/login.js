// Accounts: sign up (email + username + password, confirmed by an email link), log in with
// username or email + password, forgot password, and choosing a new password from the reset link.
import { h } from '../ui.js';
import { CONFIG } from '../config.js';
import { signUp, signIn, resendConfirmation, requestPasswordReset, updatePassword, USERNAME_RE } from '../cloud.js';

const MIN_PW = 8;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// mode: 'login' | 'signup' | 'forgot' | 'new-password'
export function renderLogin(root, mode = 'login') {
  const card = h('div.auth-card');
  root.append(h('div.auth-wrap', card));

  const msg = h('div.auth-msg');
  const setMsg = (content, kind = '') => {
    msg.className = 'auth-msg ' + kind;
    msg.innerHTML = '';
    if (content) msg.append(...[].concat(content));
  };
  const busy = (btn, on, label) => { btn.disabled = on; if (label) btn.textContent = label; };
  const header = sub => [h('div.auth-logo', '♞'), h('h1', CONFIG.siteName || 'Opening Coach'), ...(sub ? [h('p.muted', sub)] : [])];
  const field = (label, input, hint) => h('div.auth-field', h('label.auth-label', label), input, hint ? h('div.small.muted', hint) : null);
  const link = (href, text) => h('a.btn.link', { href }, text);
  const forgotLink = () => link('#/forgot', 'Forgot your password?');

  function pwInput(autocomplete) {
    const input = h('input.auth-input', { type: 'password', autocomplete, minlength: MIN_PW, required: true });
    const eye = h('button.btn.link.pw-eye', { type: 'button', title: 'Show password', onclick: () => {
      input.type = input.type === 'password' ? 'text' : 'password'; eye.textContent = input.type === 'password' ? '👁' : '🙈';
    } }, '👁');
    return { input, el: h('div.pw-wrap', input, eye) };
  }

  const done = () => { location.hash = '#/coach'; location.reload(); };

  // ---------------- log in ----------------
  function viewLogin() {
    const login = h('input.auth-input', { type: 'text', autocomplete: 'username', autocapitalize: 'off', spellcheck: false, required: true,
      value: localStorage.getItem('otc.cloud.lastLogin') || '', placeholder: 'yourname or you@example.com' });
    const pw = pwInput('current-password');
    const btn = h('button.btn.primary.big', { type: 'submit' }, 'Log in');
    const form = h('form', { onsubmit: async e => {
      e.preventDefault();
      if (!login.value.trim() || !pw.input.value) { setMsg('Enter your username (or email) and password.', 'bad'); return; }
      busy(btn, true, 'Logging in…'); setMsg('');
      try {
        await signIn(login.value, pw.input.value);
        localStorage.setItem('otc.cloud.lastLogin', login.value.trim());
        setMsg('Welcome back! Loading your coach…', 'good');
        done();
      } catch (err) {
        busy(btn, false, 'Log in');
        if (err.code === 'WRONG_LOGIN') setMsg(['Wrong username/email or password. ', forgotLink()], 'bad');
        else if (err.code === 'NOT_CONFIRMED') notConfirmed(err.message.includes('@') ? err.message : login.value.trim());
        else setMsg(err.message, 'bad');
      }
    } }, field('Username or email', login), field('Password', pw.el), btn);
    card.append(...header('Welcome back! Log in to continue your training.'), form, msg,
      h('div.auth-row', forgotLink(), link('#/signup', 'New here? Sign up free')),
      h('div.auth-row', link('#/coach', 'Continue as guest')));
    setTimeout(() => (login.value ? pw.input : login).focus(), 50);
  }

  function notConfirmed(email) {
    const resend = h('button.btn.link', { type: 'button', onclick: async () => {
      resend.disabled = true;
      try { await resendConfirmation(email); setMsg('A new confirmation link is on its way. Check your inbox (and spam folder).', 'good'); }
      catch (e) { setMsg(e.message, 'bad'); resend.disabled = false; }
    } }, 'Send the link again');
    setMsg(['Please confirm your email first: click the link we sent you when you signed up. ', resend], 'bad');
  }

  // ---------------- sign up ----------------
  function viewSignup() {
    const email = h('input.auth-input', { type: 'email', autocomplete: 'email', required: true, placeholder: 'you@example.com' });
    const user = h('input.auth-input', { type: 'text', autocomplete: 'username', autocapitalize: 'off', spellcheck: false, required: true, maxlength: 20, placeholder: 'e.g. knight_rider' });
    const pw = pwInput('new-password');
    const pw2 = pwInput('new-password');
    const btn = h('button.btn.primary.big', { type: 'submit' }, 'Create account');
    const form = h('form', { onsubmit: async e => {
      e.preventDefault();
      const em = email.value.trim(), un = user.value.trim(), p = pw.input.value;
      if (!EMAIL_RE.test(em)) return setMsg('Please enter a valid email address.', 'bad');
      if (!USERNAME_RE.test(un)) return setMsg('Usernames are 3–20 characters: letters, digits or _ (no spaces).', 'bad');
      if (p.length < MIN_PW) return setMsg(`Your password needs at least ${MIN_PW} characters.`, 'bad');
      if (p !== pw2.input.value) return setMsg('The two passwords are not the same.', 'bad');
      busy(btn, true, 'Creating your account…'); setMsg('');
      try {
        const r = await signUp(em, un, p);
        localStorage.setItem('otc.cloud.lastLogin', un);
        if (!r.confirm) return done();
        viewCheckEmail(em);
      } catch (err) {
        busy(btn, false, 'Create account');
        if (err.code === 'EMAIL_EXISTS') setMsg(['An account with this email already exists. ', link('#/login', 'Log in'), ' or ', forgotLink()], 'bad');
        else if (err.code === 'USERNAME_TAKEN') setMsg(['The username "', h('b', un), '" is already taken. Please choose another one. If it is yours: ', link('#/login', 'Log in'), ' or ', forgotLink()], 'bad');
        else setMsg(err.message, 'bad');
      }
    } },
    field('Email address', email, 'We send one link to confirm it. We never share it.'),
    field('Username', user, 'Shown on the site and used to log in. 3–20 letters, digits or _.'),
    field('Password', pw.el, `At least ${MIN_PW} characters.`),
    field('Repeat password', pw2.el), btn);
    card.append(...header('Create your free account: every opening, unlimited puzzles, coaching on your own chess.com games, and your progress saved on all your devices.'),
      form, msg,
      h('p.small.muted.auth-foot', 'What you practised as a guest on this device is kept.'),
      h('div.auth-row', link('#/login', 'Already have an account? Log in'), link('#/coach', 'Continue as guest')),
      privacy());
    setTimeout(() => email.focus(), 50);
  }

  function viewCheckEmail(email) {
    card.innerHTML = '';
    const resend = h('button.btn', { type: 'button', onclick: async () => {
      resend.disabled = true;
      try { await resendConfirmation(email); setMsg('Sent again. It can take a minute.', 'good'); }
      catch (e) { setMsg(e.message, 'bad'); }
      setTimeout(() => { resend.disabled = false; }, 60000);
    } }, 'Send the link again');
    card.append(...header(''),
      h('h2', '📧 Check your email'),
      h('p', 'We sent a confirmation link to ', h('b', email), '. Click it to activate your account: you will be logged in automatically.'),
      h('p.small.muted', "Can't find it? Look in your spam / promotions folder. After confirming, you can always log in with your username and password."),
      msg, h('div.auth-row', resend, link('#/login', 'Go to log in')));
  }

  // ---------------- forgot password ----------------
  function viewForgot() {
    const email = h('input.auth-input', { type: 'email', autocomplete: 'email', required: true, placeholder: 'you@example.com' });
    const btn = h('button.btn.primary.big', { type: 'submit' }, 'Email me a reset link');
    const form = h('form', { onsubmit: async e => {
      e.preventDefault();
      const em = email.value.trim();
      if (!EMAIL_RE.test(em)) return setMsg('Please enter the email address of your account.', 'bad');
      busy(btn, true, 'Sending…'); setMsg('');
      try {
        await requestPasswordReset(em);
        card.innerHTML = '';
        card.append(...header(''), h('h2', '📧 Check your email'),
          h('p', 'If an account exists for ', h('b', em), ', we sent it a link to choose a new password.'),
          h('p.small.muted', 'Look in your spam folder too. The link works once and expires after about an hour.'),
          h('div.auth-row', link('#/login', 'Back to log in')));
      } catch (err) { busy(btn, false, 'Email me a reset link'); setMsg(err.message, 'bad'); }
    } }, field('Email address', email), btn);
    card.append(...header('Forgot your password? Enter the email you signed up with and we will send you a link to choose a new one.'),
      form, msg, h('div.auth-row', link('#/login', 'Back to log in'), link('#/signup', 'Sign up free')));
    setTimeout(() => email.focus(), 50);
  }

  // ---------------- new password (opened from the reset link: already signed in) ----------------
  function viewNewPassword() {
    const pw = pwInput('new-password');
    const pw2 = pwInput('new-password');
    const btn = h('button.btn.primary.big', { type: 'submit' }, 'Save new password');
    const form = h('form', { onsubmit: async e => {
      e.preventDefault();
      const p = pw.input.value;
      if (p.length < MIN_PW) return setMsg(`Your password needs at least ${MIN_PW} characters.`, 'bad');
      if (p !== pw2.input.value) return setMsg('The two passwords are not the same.', 'bad');
      busy(btn, true, 'Saving…'); setMsg('');
      try { await updatePassword(p); setMsg('Your new password is saved ✓', 'good'); setTimeout(done, 900); }
      catch (err) { busy(btn, false, 'Save new password'); setMsg(err.message, 'bad'); }
    } }, field('New password', pw.el, `At least ${MIN_PW} characters.`), field('Repeat new password', pw2.el), btn);
    card.append(...header('Choose a new password for your account.'), form, msg);
    setTimeout(() => pw.input.focus(), 50);
  }

  function privacy() {
    return h('details.auth-privacy',
      h('summary', 'Privacy'),
      h('p.small.muted', 'We store your email address, your username, your training progress and basic usage statistics (pages visited, puzzles solved, time spent, device type) to run and improve the site. ' +
        'Your password is stored encrypted by our account provider; we never see it. We never sell your data or send you marketing emails without asking. Your chess.com games are read from chess.com\'s public API.' +
        (CONFIG.contactEmail ? ` To delete your account, contact ${CONFIG.contactEmail}.` : '')));
  }

  // Confirmed / reset in another tab: continue here too.
  const onStorage = e => { if (e.key === 'otc.cloud.session' && e.newValue && mode !== 'new-password') done(); };
  window.addEventListener('storage', onStorage);

  ({ login: viewLogin, signup: viewSignup, forgot: viewForgot, 'new-password': viewNewPassword }[mode] || viewLogin)();
  const err = sessionStorage.getItem('otc.authError');
  if (err) { sessionStorage.removeItem('otc.authError'); setMsg(err, 'bad'); }
  return () => window.removeEventListener('storage', onStorage);
}
