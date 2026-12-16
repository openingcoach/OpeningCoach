// Site configuration. See DEPLOY.md.
//
// Leave supabaseUrl empty to run the app locally WITHOUT accounts (everything stays in this browser).
// Fill both values in to turn on sign-up/login, cloud sync and the admin dashboard.
// The "anon"/"publishable" key is meant to be public: your data is protected by the database
// row-level-security rules in supabase/schema.sql, not by hiding this key.
// NEVER put the "service_role"/"secret" key here.
export const CONFIG = {
  supabaseUrl: 'https://nwfltoffszhkvqaxcfwf.supabase.co',          // e.g. 'https://abcdefghijkl.supabase.co'
  supabaseAnonKey: 'sb_publishable_oblO2UV6KtkVth5CR6UYDQ_ckbnAywQ',      // PASTE your sb_publishable_... key here (Project Settings -> API Keys). NEVER the sb_secret_ key!

  // Pages (routes) that only premium users can open. Empty = everything is free.
  // Example for later: ['play', 'explorer']
  premiumRoutes: [],

  // What visitors can use WITHOUT signing up (guest mode). Everything else asks them to sign up (free).
  guest: {
    openings: ['italian-white', 'caro-kann'],   // opening ids from js/data/openings/*.js
    puzzlesPerDay: 10,
    lockedRoutes: ['play', 'games', 'review', 'explorer', 'drills'], // pages guests can't open (also analysing chess.com games)
  },

  siteName: 'Opening Coach',
  // Link to the Android APK, shown in Settings -> Get the app. e.g.
  // 'https://github.com/YOUR-NAME/opening-coach/releases/latest/download/opening-coach.apk'
  androidApkUrl: '',
  // Store links once the apps are published (see ANDROID.md and IOS.md). Phone visitors are offered these.
  androidPlayUrl: '',   // e.g. 'https://play.google.com/store/apps/details?id=com.openingcoach.app'
  iosAppUrl: '',        // e.g. 'https://apps.apple.com/app/id1234567890'
  // YouTube: the video shown on the About page, and the channel link.
  youtubeVideoId: 'etOQyJFshDQ',
  youtubeUrl: 'https://www.youtube.com/watch?v=etOQyJFshDQ',
  contactEmail: 'openingcoach@gmail.com',         // shown on the login page for questions / data deletion requests (optional)
};

// Safety: tolerate a URL copied with /rest/v1 at the end, and refuse a secret key.
CONFIG.supabaseUrl = (CONFIG.supabaseUrl || '').trim().replace(/\/(rest|auth)\/v1\/?$/, '').replace(/\/+$/, '');
if (/^sb_secret_/.test(CONFIG.supabaseAnonKey || '') || /service_role/.test(CONFIG.supabaseAnonKey || '')) {
  console.error('js/config.js contains a SECRET Supabase key. Use the publishable (sb_publishable_...) / anon key instead.');
  CONFIG.supabaseAnonKey = '';
}
export const cloudEnabled = () => !!(CONFIG.supabaseUrl && CONFIG.supabaseAnonKey);
