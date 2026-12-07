# Putting Opening Coach online (free)

This guide puts the website on the internet so anyone can register with their email, receive a verification code, and use it. You become the admin and can see who registered and how they use the site.

**You don't need to buy a server.** The setup uses two free services:

| Part | Service | Free plan | What it does |
|---|---|---|---|
| Website | **GitHub Pages** | Free for public repositories | Hosts the files (HTML, JavaScript, puzzles, Stockfish). |
| Accounts, database, emails | **Supabase** | Free: up to 50,000 monthly active users and a 500 MB database | Sign-up with email codes, saves each user's progress, stores usage statistics for your admin dashboard. |
| Sending the code emails | **Gmail SMTP** (or Brevo / Resend) | Free (Gmail: about 500 emails/day) | Delivers the verification codes. |

GitHub Pages alone can't send emails or store users; it only serves files. That's why Supabase is needed, and its free plan is enough to start.

Allow about 30–45 minutes the first time.

---

## Step 1: Put the code on GitHub

1. Create a free account at <https://github.com>.
2. Click **New repository**. Choose a name, for example `opening-coach`, select **Public**, and do **not** add a README. Then click **Create repository**.
3. Open a terminal in this folder (`d:\Softwares\Chess`) and run the following, replacing `YOUR-NAME` with your GitHub username:

   ```bash
   git init
   git add .
   git commit -m "Opening Coach"
   git branch -M main
   git remote add origin https://github.com/YOUR-NAME/opening-coach.git
   git push -u origin main
   ```
   The first push opens a GitHub login window in your browser.
4. On GitHub, open the repository's **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, set the branch to **main** and the folder to **/ (root)**, then click **Save**.
5. After 1–2 minutes your site is live at `https://YOUR-NAME.github.io/opening-coach/`.

At this point the site works without accounts: everyone's progress stays in their own browser. The next steps turn on accounts.

## Step 2: Create the Supabase project

1. Sign up at <https://supabase.com> (you can sign in with GitHub) and click **New project**. Choose a name, set a database password (save it somewhere), and pick the region closest to your users.
2. When the project is ready, open **SQL Editor → New query**. Paste the entire contents of [`supabase/schema.sql`](supabase/schema.sql) and click **Run**. You should see "Success". This creates the tables, the security rules (each user can only read their own data; only admins can see everyone) and the admin-dashboard functions.
3. Open **Project Settings → API Keys** (on older dashboards: **Settings → API**) and copy:
   - the **Project URL**, which looks like `https://abcdefgh.supabase.co`
   - the **anon / publishable** key (a long text)

   ⚠️ Never copy the **service_role / secret** key into the website.
4. Put both values in [`js/config.js`](js/config.js):
   ```js
   supabaseUrl: 'https://abcdefgh.supabase.co',
   supabaseAnonKey: 'eyJhbGciOi...',
   ```
   The anon key is designed to be public. The database is protected by the security rules from step 2.

## Step 3: Make the emails contain a code

By default Supabase emails a *link*. The app uses a *code* instead.

1. In Supabase, go to **Authentication → Emails** (or **Email Templates**).
2. Edit the **Magic Link** template and replace its content with:
   ```html
   <h2>Your Opening Coach code</h2>
   <p>Enter this code to sign in:</p>
   <p style="font-size:28px;font-weight:bold;letter-spacing:4px">{{ .Token }}</p>
   <p>If you didn't ask for this, you can ignore this email.</p>
   ```
   Set the subject to `Your Opening Coach code`.
3. Do the same for the **Confirm signup** template. New users receive this one the first time they sign in.
4. Check **Authentication → Sign In / Providers → Email**:
   - **Enable Email provider**: on
   - **Allow new users to sign up**: on
   - **Email OTP Expiration**: 3600 seconds is fine
   - **Email OTP Length**: 6 or 8; the app accepts either

## Step 4: Set up email sending (required)

Supabase's built-in email service is only for testing. It sends a few emails per hour, and only to your own team's addresses. To send codes to real users, connect your own email account:

**Option A: Gmail (free, about 5 minutes)**
1. Your Google account needs 2-Step Verification turned on.
2. Create an **App password**: open <https://myaccount.google.com/apppasswords>, name it "Supabase", and copy the 16-character password.
3. In Supabase, go to **Authentication → Emails → SMTP Settings** and enable **Custom SMTP**:
   - Sender email: your Gmail address. Sender name: `Opening Coach`
   - Host: `smtp.gmail.com`. Port: `465`
   - Username: your Gmail address. Password: the app password
4. Go to **Authentication → Rate Limits** and raise "Rate limit for sending emails" to something like 100 per hour.

**Option B (more professional, later):** buy a domain (about $10/year) and use **Resend** (free for 3,000 emails/month) or **Brevo** (free for 300/day). Emails then come from `noreply@your-domain.com` and are less likely to land in spam.

## Step 5: URL settings

In **Authentication → URL Configuration**, set **Site URL** to your GitHub Pages address, for example `https://YOUR-NAME.github.io/opening-coach/`.

## Step 6: Publish and make yourself admin

1. Commit and push the updated `js/config.js`:
   ```bash
   git add js/config.js
   git commit -m "Enable accounts"
   git push
   ```
2. Open your site, register with **your own email**, and enter the code.
3. In Supabase's **SQL Editor**, run this with your email:
   ```sql
   update public.profiles set is_admin = true where email = 'you@example.com';
   ```
4. Reload the site. An **🛠️ Admin** item appears in the sidebar.

## What the admin dashboard shows

- **Overview:**
  - registered users, and new users this week
  - active users today, in the last 7 days and in the last 30 days
  - total hours spent and number of visits
  - daily charts of active users, sign-ups, visits, puzzles, line reviews and games against the coach (also viewable as a table)
  - visitor devices and browsers, and where visitors came from (e.g. reddit.com)
- **Users:**
  - every account with email, chess.com name, join date, last-seen time, number of visits and total time
  - search and **CSV export**
  - **Activity** opens a user's recent event log: pages visited, puzzles solved or missed with ratings, lines reviewed, games played
  - change a user's plan between free and premium
- **Feature usage:** which pages and features are used most, and by how many people.

You can also browse the raw data in Supabase under **Table Editor** (`profiles`, `events`, `user_data`) and **Authentication → Users**, where you can delete a user.

## Premium features later

Everything is free right now. When you want premium-only pages:
1. In `js/config.js`, list the pages: `premiumRoutes: ['play', 'explorer']`. Free users who open them see a "Premium feature" page; premium users and admins see the normal page.
2. Mark people as premium on the Admin page (Users → Plan).
3. To take payments automatically you'll later need a payment provider, such as Stripe or Lemon Squeezy, plus a small Supabase Edge Function (also free) that sets `plan = 'premium'` after payment. That's a separate project. Ask when you're ready.

## Costs and limits to know

- **Supabase Free:** a project is **paused after 7 days without any activity**. You get an email and can resume it with one click; any regular traffic keeps it awake. If the site grows beyond the free limits, or you want daily backups, the Pro plan costs $25/month.
- **GitHub Pages:** free for public repositories, with a soft limit of 100 GB of traffic per month. The 1.8 MB puzzle file and the Stockfish engine are downloaded once per visitor and then cached.
- **Your own domain (optional):** about $10–15/year. You can attach it in GitHub Pages settings.

## Privacy (important once real people sign up)

You collect email addresses and usage data, so:
- Keep the short privacy notice on the login page (in `js/views/login.js`) accurate, and set `contactEmail` in `js/config.js` so people can ask you to delete their account.
- If you have users in the EU, the GDPR applies. Only collect what you need, delete accounts on request (Supabase → Authentication → Users → Delete), and never share the data.
- Don't publish the CSV export anywhere.

## Running locally

`start.bat` still works. With `supabaseUrl` left empty in `js/config.js`, the app runs without login and stores everything in the browser. With it filled in, the local copy uses your real Supabase project.

## Updating the site

Edit files, then:
```bash
git add .
git commit -m "Describe the change"
git push
```
GitHub Pages updates within a minute or two. Users may need to refresh (Ctrl+F5) to get the newest version.
