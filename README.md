# Selah website (landing page + early access signups)

Plain HTML/CSS/JS, no build step. Upload this folder (excluding `apps-script/` and `README.md` if preferred) to GitHub Pages.

| File | What it is |
|---|---|
| `index.html` | The landing page with the early-access form |
| `privacy.html` | Privacy Policy covering both `Selah: Bible App` (`app.selah`) and `https://selah.rojins.in/` |
| `style.css` | All styling (Quiet Ink colours, locally hosted Inter + Newsreader variable fonts) |
| `config.js` | Apps Script `SIGNUP_URL` and owner `CONTACT_EMAIL` (`hello.selah.app@gmail.com`) |
| `assets/` | Icon, wordmark, app screenshots, share image, and `assets/fonts/` (TTF + OFL 1.1 notices) |
| `apps-script/Code.gs` | Apps Script handler that writes signups into the private Google Sheet |

## Owner Deployment & Verification Checklist

Do not deploy or publish changes until owner review is complete.

1. **Configure Apps Script `SHEET_ID` property:**
   - Open the **"Selah · Early access signups"** Google Sheet in your private Google Drive account, then open **Extensions → Apps Script** (or the standalone project for `SIGNUP_URL`).
   - Go to **Project Settings → Script properties** → add property `SHEET_ID` = spreadsheet ID from the sheet URL.
2. **Restrict Google Sheet access:**
   - In Google Sheets **Share**, verify access is **Restricted** to your owner Google account only (no "Anyone with the link" access).
3. **Redeploy Apps Script preserving the existing endpoint:**
   - Replace script code with `apps-script/Code.gs` and click **Save**.
   - Use **Deploy → Manage deployments → Edit → New version** (Execute as: **Me**, Who has access: **Anyone**) so the existing `/exec` URL in `config.js` remains unchanged.
4. **Deploy the website:**
   - Verify `config.js` has `CONTACT_EMAIL: "hello.selah.app@gmail.com"` and the deployed `SIGNUP_URL`.
   - Push/upload updated `Resources/06-website` files (excluding `apps-script/` and `README.md` if preferred) to `main` on `rojins0209/selah-website`.
5. **Enforce HTTPS:**
   - Confirm DNS `CNAME` `selah` → `rojins0209.github.io`.
   - In GitHub repo **Settings → Pages**, verify custom domain `selah.rojins.in`, active TLS certificate, and **Enforce HTTPS** checked (and confirm `http://selah.rojins.in/` redirects to `https://selah.rojins.in/`).
6. **Verify the live privacy policy:**
   - Load `https://selah.rojins.in/privacy.html` over HTTPS.
   - Verify `hello.selah.app@gmail.com` is visible, D3 retention table matches approved purposes, and browser DevTools Network tab shows **zero** requests to `fonts.googleapis.com`, `fonts.gstatic.com`, or analytics domains.
7. **Test successful and unsuccessful signup requests:**
   - Submit a test signup on `https://selah.rojins.in/#join`: verify HTTP/JSON `{ ok: true }` succeeds, a new row appears in Google Sheets with Column 8 empty, and optional unselected `canon` leaves Column 4 blank.
   - Test an invalid email or temporarily unreachable/invalid endpoint (in browser DevTools or local test) to confirm the UI shows the error notice rather than `"You're on the list."`.
8. **Verify actual CORS and redirect behavior:**
   - In browser DevTools Network tab during form submission, inspect the `POST` to `script.google.com/macros/s/.../exec` and its `302` redirect to `script.googleusercontent.com/...` to confirm the browser receives readable CORS JSON `{ ok: true }` without `mode: 'no-cors'`.

## Retention, Closed Testing & Manual Deletion Procedures

- **Closed testing:** Filter **Wants to test = Yes** in the Google Sheet and add tester emails to Google Play Console's closed-test tester list.
- **Purpose-based retention (never delete existing rows automatically):**
  - **Early-access registration:** Retain until **30 days after Selah's actual public launch** on Google Play.
  - **Closed-testing registration:** Retain until **30 days after closed testing concludes**.
  - **Dual participants:** When one purpose finishes before the other, clear only the fields/access for the finished purpose (e.g., clear `Wants to test` / remove from Play Console tester list when testing ends while keeping early-access notice details until 30 days after actual launch, or vice versa).
  - **Future product communications:** Require separate explicit consent; never reuse early-access or closed-testing lists for unrelated marketing.
- **Manual deletion request (`hello.selah.app@gmail.com` or `@hello.selah.app`):**
  1. Locate and delete the requester's row(s) in **"Selah · Early access signups"**.
  2. If `Wants to test = Yes`, remove their email from the **Google Play Console** closed-test tester list.
  3. Reply confirming removal (noting platform-managed Google/GitHub logs and device backups remain subject to those platforms' policies).
