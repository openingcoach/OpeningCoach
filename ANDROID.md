# Opening Coach on Android

(For iPhone and iPad, see [IOS.md](IOS.md).)

There are two ways to get Opening Coach on Android. You can offer both.

| | Installable web app (PWA) | Android app (APK / Google Play) |
|---|---|---|
| How users get it | Open your website in Chrome, then choose **Install app** | Download the `.apk` file, or install from Google Play |
| Effort for you | None: it works as soon as the website is online | Push to GitHub, and GitHub builds it for free |
| Updates | Automatic | APK: users download the new version. Play Store: automatic |
| Works offline | Yes | Yes |

Both are the same app with the same features and the same accounts.

---

## 1. Installable web app (already done)

Once the website is online (see [DEPLOY.md](DEPLOY.md)):
- **Android:** open the site in Chrome. Tap **Install app** under menu ⋮, or use the button in **Settings → Get the app**.
- **iPhone:** open the site in Safari, tap **Share**, then **Add to Home Screen**.

The app gets its own icon, opens full-screen without the browser bar, and keeps working offline. Puzzles, training, the library and the Stockfish engine all run without internet. Loading chess.com games and signing in need a connection.

## 2. A real Android app (APK), built for free by GitHub

The repository includes [`.github/workflows/android.yml`](.github/workflows/android.yml). It wraps the website in a native Android app with **Capacitor** and builds it on GitHub's computers, so you don't need Android Studio.

### Get an APK

1. Push the project to GitHub (see DEPLOY.md, step 1).
2. On GitHub, open the repository's **Actions** tab and click the latest **Android app** run. It takes about 5–8 minutes.
3. When it shows ✅, scroll down to **Artifacts** and download **opening-coach-android**. It's a zip containing the `.apk`.
4. Copy the `.apk` to an Android phone and open it. The first time, Android asks you to allow installs from this source; allow it.

### Publish a download link for everyone

Create a version tag:
```bash
git tag v1.0.0
git push origin v1.0.0
```
GitHub builds the app and attaches the APK to a **Release**. A permanent download link to the newest version is:
```
https://github.com/YOUR-NAME/opening-coach/releases/latest/download/opening-coach.apk
```
Put that link in `androidApkUrl` in [`js/config.js`](js/config.js), and a **Download Android app** button appears in Settings. Phone visitors to the website also get a banner that offers the app. Once the app is on Google Play, put its link in `androidPlayUrl` instead. For each new version, push a new tag such as `v1.0.1` or `v1.1.0`.

> The file is called `opening-coach.apk` once signing is set up (below). Until then the workflow builds `opening-coach-debug.apk`.

### Signing (do this once, before sharing the APK widely)

Android only installs an **update** if it is signed with the same key as the version already installed. Without the secrets below, every build gets a temporary debug key. That's fine for testing, but users would have to uninstall before each update.

1. Create a signing key. `keytool` comes with Java, which is already on this PC:
   ```bash
   keytool -genkeypair -v -keystore opening-coach.jks -keyalg RSA -keysize 2048 -validity 10000 -alias opening-coach
   ```
   Choose a password and answer the questions; your name is enough.
   **Back up `opening-coach.jks` and the password somewhere safe.** If you lose them, you can never update the app. Never commit this file; `.gitignore` already blocks it.
2. Convert the key to text. In PowerShell:
   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("opening-coach.jks")) | Set-Clipboard
   ```
3. On GitHub, open the repository's **Settings → Secrets and variables → Actions → New repository secret**, and add four secrets:
   | Name | Value |
   |---|---|
   | `ANDROID_KEYSTORE_BASE64` | paste the text from step 2 |
   | `ANDROID_KEYSTORE_PASSWORD` | the keystore password |
   | `ANDROID_KEY_ALIAS` | `opening-coach` |
   | `ANDROID_KEY_PASSWORD` | the key password (usually the same) |

From then on every build produces a signed `opening-coach.apk` and an `opening-coach.aab` (the Google Play format).

### Google Play Store (optional)

1. Create a Google Play Console developer account. It costs **$25 once**.
2. Create an app and upload `opening-coach.aab` from a tagged build.
3. Google asks for:
   - a privacy-policy URL (you can publish a page on your GitHub Pages site)
   - screenshots
   - a content rating questionnaire
   - a data-safety form: you collect email addresses and usage data (see the privacy section in DEPLOY.md)
4. New personal developer accounts must run a **closed test with at least 12 testers for 14 days** before publishing to everyone. Ask friends or chess-club members to join.

### Changing the app name, ID or icon

- **Name and ID:** edit `appName` and `appId` in [`capacitor.config.json`](capacitor.config.json). The ID (`com.openingcoach.app`) must be unique on Google Play and can't be changed after publishing, so pick your final one before the first upload, e.g. `com.yourname.openingcoach`.
- **Icon and splash screen:** these are generated from `assets/icons/icon-1024.png` and `assets/icons/splash-2732.png`. Replace those files to change them.

### How the app works inside

The workflow copies the website (`index.html`, `css/`, `js/`, `vendor/`, `data/`, `assets/`) into the app, so it runs from the phone itself, which makes it fast and offline-capable. It talks to the same chess.com API and the same Supabase accounts as the website. A website change reaches the app when you build a new version (push a new tag).
