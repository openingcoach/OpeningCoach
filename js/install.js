// "Get the app" banner for visitors on a phone: install the web app, or download the store app
// when its link is set in config.js. Never shown inside the installed app, and stays hidden for
// 14 days after the visitor closes it.
import { h } from './ui.js';
import { CONFIG } from './config.js';

const KEY = 'oc.installBannerClosed';
const ua = navigator.userAgent;
const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isAndroid = /Android/.test(ua);

export const inApp = () => !!window.Capacitor || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

export function maybeShowInstallBanner() {
  if (inApp() || !(isIOS || isAndroid)) return;
  const closed = +localStorage.getItem(KEY) || 0;
  if (Date.now() - closed < 14 * 86400000) return;
  setTimeout(show, 2500);
}

function show() {
  if (document.querySelector('.install-banner')) return;
  const close = () => { localStorage.setItem(KEY, Date.now()); bar.classList.add('out'); setTimeout(() => bar.remove(), 300); };
  const storeUrl = isIOS ? CONFIG.iosAppUrl : (CONFIG.androidPlayUrl || CONFIG.androidApkUrl);
  let action, text;
  if (storeUrl) {
    text = isIOS ? 'Get the Opening Coach app for iPhone.' : 'Get the Opening Coach app for Android.';
    action = h('a.btn.primary.sm', { href: storeUrl, target: '_blank', rel: 'noopener', onclick: () => localStorage.setItem(KEY, Date.now()) }, 'Get the app');
  } else if (isIOS) {
    text = h('span', 'Install the app: tap ', h('b', 'Share ', shareIcon()), ' then ', h('b', 'Add to Home Screen'), '.');
  } else {
    text = 'Install the app: it opens full-screen and works offline.';
    const install = async () => {
      const p = window.__installPrompt;
      if (!p) { alert('In Chrome, open the menu ⋮ and choose "Install app" or "Add to Home screen".'); return; }
      p.prompt(); const r = await p.userChoice; window.__installPrompt = null;
      if (r.outcome === 'accepted') close();
    };
    action = h('button.btn.primary.sm', { onclick: install }, 'Install');
  }
  const bar = h('div.install-banner',
    h('img', { src: 'assets/icons/icon-192.png', alt: '' }),
    h('div.grow', h('b', 'Opening Coach app'), h('div.small', text)),
    action || null,
    h('button.install-x', { title: 'Close', onclick: close }, '×'));
  document.body.append(bar);
}

function shareIcon() {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', '15'); s.setAttribute('height', '15');
  s.innerHTML = '<path d="M12 3v12M7 8l5-5 5 5M5 12v8h14v-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
  s.style.verticalAlign = '-2px';
  return s;
}
