// Entry point: restore the user's session (when accounts are enabled), sync their progress, then start the app.
// Visitors who are not signed in use the app as guests (limited features, see js/access.js).
import { bootCloud } from './cloud.js';

// Offline support / "Install app" (not needed inside the native Android wrapper).
if ('serviceWorker' in navigator && !window.Capacitor && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.__installPrompt = e; window.dispatchEvent(new Event('installable')); });

await bootCloud().catch(e => { console.error(e); return 'guest'; });
await import('./app.js');
