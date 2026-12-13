// Copies the website files into www/ (the folder Capacitor packs into the Android and iOS apps).
import { cpSync, rmSync, mkdirSync } from 'node:fs';
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of ['index.html', 'manifest.webmanifest', 'css', 'js', 'vendor', 'data', 'assets']) cpSync(f, `www/${f}`, { recursive: true });
console.log('www/ ready');
