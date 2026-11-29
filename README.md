# Selah website (landing page + early access signups)

Plain HTML/CSS, no build step. Upload this folder as it is.

| File | What it is |
|---|---|
| `index.html` | The landing page with the early access form |
| `privacy.html` | Privacy page for the signup form (linked from the form) |
| `style.css` | All styling (Quiet Ink colours, Newsreader + Inter from Google Fonts) |
| `config.js` | **The only file you edit**: the signup URL and an optional contact email |
| `assets/` | Icon, wordmark, real app screenshots, share image |
| `apps-script/Code.gs` | The script that saves signups into your Google Sheet |

## Step 1: connect the form to your Google Sheet (5 minutes)

The sheet already exists in your Drive: **"Selah · Early access signups"**
https://docs.google.com/spreadsheets/d/1mmCGNdYtU1cAx545M9GxunizC8MJ51H0K2oXCynNBvw/edit

1. Open the sheet → **Extensions → Apps Script**.
2. Delete what's there, paste everything from `apps-script/Code.gs`, click **Save**.
3. **Deploy → New deployment** → gear icon → **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, allow the permissions (Google will warn it's unverified because it's your own script: Advanced → Go to project).
5. Copy the **Web app URL** (ends in `/exec`).
6. Open `config.js` and paste it between the quotes: `SIGNUP_URL: "https://script.google.com/macros/s/…/exec"`.
7. Optional: put a contact email in `CONTACT_EMAIL` (shown on the privacy page). If empty, the page points people to Instagram.

If you ever edit the script, use **Deploy → Manage deployments → Edit → New version**, so the URL stays the same.

## Step 2: put it on selah.rojins.in

The site is set up for **https://selah.rojins.in** (the `CNAME` file and the share-image links already use it).

**GitHub Pages (recommended, free)**
1. Create a new repo, e.g. `selah-website`, and upload everything in this folder (`index.html` and `CNAME` at the top level). You can leave out `apps-script/` and `README.md` if you like.
2. Repo **Settings → Pages** → Source: **Deploy from a branch** → `main` / `(root)` → Save.
3. Same page → **Custom domain**: `selah.rojins.in` → Save.
4. Where you manage DNS for rojins.in, add one record:
   - Type **CNAME**, Name/Host **selah**, Value/Target **rojins0209.github.io** (your GitHub username + `.github.io`)
5. Wait for DNS (minutes to a few hours), then tick **Enforce HTTPS** in Settings → Pages.

**Netlify (alternative)**
1. app.netlify.com → **Add new site → Deploy manually** → drag this folder in.
2. **Domain management → Add a domain** → `selah.rojins.in`.
3. Add the DNS record Netlify shows: CNAME **selah** → `your-site-name.netlify.app`.

Your main site on rojins.in is not touched: a subdomain is a separate record.

## Step 3: test it

Open the live page, sign up with your own email, and check a new row appears in the sheet. Then put the link in the Instagram bio.

## Later: Google Play closed test

A new personal Play developer account must run a closed test with at least 12 testers opted in for 14 days in a row before it can go to production. In the sheet, filter **Wants to test = Yes**, copy those emails into the closed test's tester list in Play Console, and send them the opt-in link. Aim for 20+ to allow for drop-off.

## Notes

- The "Selah." wordmark image is rendered from the Al Saflers font. Check its licence allows use on a website.
- Screenshots are real (Matthew 8, light theme). Swap them in `assets/` any time, same file names.
- No analytics or tracking on the page. If you add some later, update `privacy.html`.
