# Opening Coach on iPhone and iPad

There are two ways to get Opening Coach on an iPhone.

| | Installable web app | App Store app |
|---|---|---|
| How users get it | Open the website in Safari, tap **Share**, then **Add to Home Screen** | Install from the App Store (or TestFlight while testing) |
| Effort for you | None: it already works | An Apple Developer account and a one-time setup (below) |
| Cost | Nothing | Apple Developer Program: **$99 per year** |
| Updates | Automatic | Each new version goes through Apple's review |

Phone visitors to the website see a banner that suggests installing the app. On iPhone it shows the **Add to Home Screen** steps until you put your App Store link in `iosAppUrl` in [`js/config.js`](js/config.js). After that, the banner links to the App Store instead.

---

## The App Store app, built by GitHub

Building an iPhone app needs a Mac. You don't need your own: [`.github/workflows/ios.yml`](.github/workflows/ios.yml) builds the app on GitHub's Mac computers on every push, for free.

- **Without the secrets below:** GitHub builds an unsigned version for the iOS Simulator. This checks that the app builds. On GitHub, open **Actions → iOS app → (latest run) → Artifacts**.
- **With the secrets:** GitHub builds a signed app and uploads it to App Store Connect. From there you can send it to testers with TestFlight, then submit it for review.

### One-time setup

You need an Apple Developer account ($99/year). Steps 2–4 are done in a web browser. The only exception is the `openssl` commands in step 3, which you can run in Git Bash on this PC.

1. **Join the Apple Developer Program:** https://developer.apple.com/programs/
2. **Register the app ID.** Go to developer.apple.com → Certificates, IDs & Profiles → Identifiers → **+** → App IDs.
   - Use the same ID as `appId` in [`capacitor.config.json`](capacitor.config.json), currently `com.openingcoach.app`.
   - Pick your final ID now, because it can't change after the first upload. Change it in `capacitor.config.json` too, and keep the Android and iOS IDs the same.
3. **Create a distribution certificate.** Go to Certificates → **+** → **Apple Distribution**. Apple asks for a "certificate signing request" (CSR). Create one, plus a private key, with `openssl`:
   ```bash
   openssl req -new -newkey rsa:2048 -nodes -keyout ios_dist.key -out ios_dist.csr -subj "/CN=Opening Coach/emailAddress=you@example.com"
   ```
   - Upload `ios_dist.csr` and download the certificate (`distribution.cer`).
   - Then bundle the certificate and key into a `.p12` file. Choose a password when asked:
     ```bash
     openssl x509 -inform DER -in distribution.cer -out distribution.pem
     openssl pkcs12 -export -legacy -inkey ios_dist.key -in distribution.pem -out ios_dist.p12
     ```
   - **Keep `ios_dist.key`, `ios_dist.p12` and the password private. Never commit them.**
4. **Create a provisioning profile.** Go to Profiles → **+** → **App Store Connect**, choose the app ID and the certificate, and download the `.mobileprovision` file.
5. **Create the app in App Store Connect** (https://appstoreconnect.apple.com) → My Apps → **+** → New App, with the same bundle ID.
6. **Create an App Store Connect API key** so GitHub can upload builds. Go to Users and Access → Integrations → App Store Connect API → **+**, with the **App Manager** role.
   - Download the `.p8` file. Apple lets you download it only once.
   - Note the **Key ID** and the **Issuer ID**.
7. **Add the secrets on GitHub.** Go to repository **Settings → Secrets and variables → Actions → New repository secret**.

   To turn a file into text for a secret, run this in PowerShell:
   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("ios_dist.p12")) | Set-Clipboard
   ```

   Add these secrets:

   | Name | Value |
   |---|---|
   | `IOS_CERTIFICATE_P12_BASE64` | `ios_dist.p12` as base64 |
   | `IOS_CERTIFICATE_PASSWORD` | the `.p12` password |
   | `IOS_PROVISIONING_PROFILE_BASE64` | the `.mobileprovision` file as base64 |
   | `APPSTORE_API_KEY_P8` | the contents of the `.p8` file (open it in Notepad and copy everything) |
   | `APPSTORE_API_KEY_ID` | the Key ID |
   | `APPSTORE_API_ISSUER_ID` | the Issuer ID |

From then on, every push to `main` uploads a new build to App Store Connect, and so does every version tag such as `v1.0.0`. Builds appear under **TestFlight** after Apple finishes processing them, which takes about 10–30 minutes.

### Publishing on the App Store

1. **TestFlight:** add yourself and your testers, and install the app with the TestFlight app on an iPhone.
2. **App Store listing.** In App Store Connect, fill in:
   - the description, keywords and screenshots (6.7-inch and 6.5-inch iPhone sizes)
   - a privacy-policy URL
   - the age rating
   - the "App Privacy" questions: you collect email addresses and usage data (see the privacy section in [DEPLOY.md](DEPLOY.md))
3. **Submit for review.** Apple checks that an app is more than a wrapped website, so mention in the review notes that the app works offline. Training, puzzles, the opening library and the Stockfish engine all run on the phone.
4. Once it's approved, put the App Store link in `iosAppUrl` in [`js/config.js`](js/config.js).

### How the app works inside

The app contains the whole website (`index.html`, `css/`, `js/`, `vendor/`, `data/`, `assets/`), so it runs from the phone and works offline. It uses the same chess.com API and the same Supabase accounts as the website, so users can sign in with the same username and password. A website change reaches the app when GitHub builds a new version.
