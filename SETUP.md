# Setting up your portfolio admin

You will do this once. It takes about 30 minutes. Nothing here needs coding.

## What you have
- `index.html` is your public site. It looks exactly like your current one.
- `admin/` is your private dashboard at www.amarfaiq.com/admin
- `supabase/setup.sql` creates the database and the image storage.
- `config.js` is where you paste your Supabase address and public key.

Until `config.js` is filled in, the site shows your built-in portfolio, so nothing breaks.

## 1. Create a Supabase project
1. Go to supabase.com and create a free account, then a new project (any name, pick a region near Brunei such as Singapore). Save the database password somewhere safe.
2. Open **SQL Editor**, click **New query**, paste the whole of `supabase/setup.sql` and click **Run**.
   If your admin email is not amarfaiq.co@gmail.com, change it in the file first (it appears in the `is_admin()` function).
3. Open **Authentication → Sign In / Providers → Email** and turn **off** "Allow new users to sign up".
4. Open **Authentication → Users → Add user → Create new user**. Use your admin email and a strong password. Tick "Auto Confirm User".

## 2. Connect the site to Supabase
1. In Supabase open **Project Settings → API**.
2. Copy the **Project URL** and the **anon public** key into `config.js`.
3. Never paste the `service_role` key anywhere. The site does not need it.

## 3. Put the site on GitHub
1. Create a GitHub account if needed, then a new **public** repository, e.g. `amarfaiq-site`.
2. Upload everything in this folder (drag the files into the repo page, or use GitHub Desktop). Include the hidden `.github` folder and `.nojekyll`.
3. In the repo go to **Settings → Pages**. Set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Under **Custom domain** enter `www.amarfaiq.com`, save, and tick **Enforce HTTPS** once it becomes available.

## 4. Point your domain at GitHub
At the company where you bought amarfaiq.com, open DNS settings and add:
- A **CNAME** record: name `www`, value `YOUR-GITHUB-USERNAME.github.io`
- To make plain `amarfaiq.com` forward to www, add four **A** records on the root (`@`) pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
Please check these against GitHub's current page "Managing a custom domain for your GitHub Pages site" before saving. DNS can take up to a day to start working.

## 5. Move your existing portfolio into the dashboard
1. Go to www.amarfaiq.com/admin and log in.
2. Click **Import my existing portfolio**. It copies your 6 projects, 16 images, categories and page text into Supabase.
3. Open your live site and check each project. Your built-in content stays in the files as a backup.

## 6. Everyday use
- Edit anything. Changes save to a **draft** and are not public.
- Click **Preview** to see the draft on your real site.
- Click **Publish changes** and confirm. The site updates straight away, with no redeploy.
- **Hide** takes a project off the site without deleting it. Hidden projects are not sent to the public database at all.

## 7. Keep the free plan awake (recommended)
Supabase Free pauses after a week without activity. In GitHub go to **Settings → Secrets and variables → Actions** and add `SUPABASE_URL` and `SUPABASE_ANON_KEY`. The included workflow then pings Supabase twice a week. GitHub may disable scheduled workflows after 60 days without repository activity, so check the Actions tab now and then. Supabase Pro ($25/month) avoids pausing entirely.

## 8. Good to know
- Enquiry form: it uses FormSubmit. The first enquiry sends an activation email to your inbox. Click the link in it once.
- Images are stored in a public bucket. An unpublished image can be opened by someone who knows its exact long address. Do not upload anything secret.
- Deleting a project or replacing an image does not delete the file from storage. It uses little space, and you can clear files in Supabase → Storage.
- Safe to share publicly: the Project URL and anon key. Only your admin login can change content, because database rules check it.
- If you forget your password: Supabase → Authentication → Users.
