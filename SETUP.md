# Setting up your portfolio admin (Decap CMS)

One-time setup, about 30 to 40 minutes. No coding. Your repository is `amarfaiqco-logodesigner/portfolio-test-2`.

## What you get
- Your site, unchanged in look and behaviour.
- A private admin page at `/admin/` where you log in with GitHub, add or edit projects, upload images from a computer or phone, manage categories, drag projects into order and edit site text.
- Every save is committed to your repository and GitHub Pages redeploys by itself (1 to 2 minutes).
- No token or secret is in any website file. The GitHub secret lives only inside Cloudflare.

## 1. Upload the files to GitHub
1. Open your repository on GitHub, click **Add file → Upload files**.
2. Unzip this package and drag in everything inside the `amarfaiq-site` folder (the folders `admin`, `assets`, `content`, `oauth-worker` and the files `index.html`, `robots.txt`, `.nojekyll`).
3. Click **Commit changes**. Do not delete your existing files unless you have checked that they are replaced by these.

## 2. Turn on GitHub Pages
Repository **Settings → Pages**. Source: **Deploy from a branch**, branch `main`, folder `/ (root)`. When it finishes, your site is at `https://amarfaiqco-logodesigner.github.io/portfolio-test-2/`. Open it and check your six projects look right.

## 3. Create the login helper on Cloudflare (free)
1. Sign up at cloudflare.com. Choose the **Free** plan if asked for a plan.
2. Go to **Workers & Pages → Create → Create Worker**. Name it `amarfaiq-login`, click **Deploy**.
3. Click **Edit code**, delete everything, paste in the whole of `oauth-worker/worker.js`, click **Deploy**.
4. Copy the Worker address, like `https://amarfaiq-login.YOUR-NAME.workers.dev`.

## 4. Register a GitHub OAuth app
1. On GitHub: your profile picture → **Settings → Developer settings → OAuth Apps → New OAuth App**.
2. Application name: `Amar Faiq admin`. Homepage URL: your site address. **Authorization callback URL**: your Worker address followed by `/callback`.
3. Register, then click **Generate a new client secret**. Keep the Client ID and the secret open.

## 5. Give the Worker its settings
In Cloudflare, open your Worker → **Settings → Variables and Secrets** and add:
- `GITHUB_CLIENT_ID`: the Client ID (type Text)
- `GITHUB_CLIENT_SECRET`: the secret (type **Secret**)
- `ALLOWED_USER`: `amarfaiqco-logodesigner`
- `ALLOWED_ORIGIN`: `https://amarfaiqco-logodesigner.github.io` (just the domain, no `/portfolio-test-2`, no trailing slash). When you move to your own domain, change this to `https://www.amarfaiq.com`.
Deploy again after saving.

## 6. Tell the admin about the Worker
On GitHub open `admin/config.yml`, click the pencil, replace `https://YOUR-WORKER.workers.dev` with your Worker address, and commit.

## 7. Log in
Go to `https://amarfaiqco-logodesigner.github.io/portfolio-test-2/admin/` and click **Login with GitHub**. If a pop-up is blocked, allow it for this site.

## Everyday use
- **Portfolio → Projects, categories and site text** holds everything.
- Add a project: Projects → **Add Project**. Upload images under Gallery images. Drag items to reorder.
- New category: open the Categories list, **Add Category**, save, then tick it on a project.
- Hide a project: tick **Hide this project from the website**.
- Click **Publish** (or Save). Wait 1 to 2 minutes, then refresh your site.
- Delete: use the delete button on the list item. To be safe, Hide it first.

## Your own domain later
Buy amarfaiq.com at any registrar (about US$10 to 15 a year, you pay the registrar, nothing to Cloudflare or GitHub). Then in Pages Settings enter `www.amarfaiq.com`, and at the registrar add a **CNAME** record `www` → `amarfaiqco-logodesigner.github.io`. Confirm against GitHub's current "custom domain for GitHub Pages" page. Then change `ALLOWED_ORIGIN` in the Worker to `https://www.amarfaiq.com` and add your new address as another OAuth app or update its homepage URL.

## Good to know
- Free plan: the repository must be public. Anyone can read content files, including hidden projects. Do not put private material in them.
- Cloudflare Workers Free allows 100,000 requests a day. Logging in uses a few.
- Only the GitHub account `amarfaiqco-logodesigner` can log in: the Worker refuses anyone else, and nobody else can write to your repository anyway.
- The enquiry form uses FormSubmit. The first enquiry sends an activation email to your inbox. Click its link once.
- Deleting a project or swapping an image does not delete the old image file from `assets/uploads`. It is harmless.
- Existing images stay in `assets/migrate`. Do not delete that folder.
- Not tested in this build: the real GitHub and Cloudflare login. Tell me the exact message if something fails.
