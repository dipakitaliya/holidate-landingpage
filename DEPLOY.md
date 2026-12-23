# Deploying holidate.app on Netlify

Static site, no build step. `netlify.toml` holds all settings (publish folder, redirects, security and cache headers).

## Option A: drag and drop (fastest)
1. Log in at https://app.netlify.com → **Add new site → Deploy manually**.
2. Drag this whole folder onto the upload area. Done: you get a `*.netlify.app` URL.

## Option B: Git (auto-deploy on every push)
1. Push this folder to a GitHub/GitLab repo.
2. Netlify → **Add new site → Import an existing project** → pick the repo.
3. Build command: *(leave empty)* · Publish directory: `.` (already set in `netlify.toml`).

## Option C: Netlify CLI
```bash
npx netlify-cli login            # opens browser to sign in
npx netlify-cli deploy           # draft preview URL
npx netlify-cli deploy --prod    # publish live
```

## After the first deploy
- **Custom domain:** Site configuration → Domain management → Add `holidate.app`. Point DNS as Netlify shows (or use Netlify DNS). HTTPS is issued automatically; add `www.holidate.app` too and Netlify redirects it to the main domain.
- **Contact form:** Netlify detects the `contact` form on deploy. Go to **Forms → enable form detection** (if asked), then **Forms → Form notifications → Add notification → Email** and enter `support@holidate.app` so each message is emailed to you. Free plan: 100 submissions/month.
- **Waitlist form:** the `waitlist` form on `coming-soon.html` collects emails (with a `platform` field: ios / android / both). View or export them under **Forms → waitlist** (CSV export available), and add an email notification if you want each signup emailed.
- **Store links:** the App Store / Google Play buttons in `index.html` currently go to `coming-soon.html?store=ios` / `?store=android`. When the app is live, replace those 4 links with the real store URLs.

## Redirects included
`/privacy-policy` → privacy page · `/terms-and-conditions`, `/terms-of-service` → terms page · `/contact-us` → contact page. Netlify also serves `/privacy`, `/terms`, `/contact` without `.html`. Unknown URLs show `404.html`.
