# Finance Portfolio: setup guide

A single-page portfolio site. It has no build step, so it runs on GitHub Pages as is.

## Folder layout

```
index.html        <- the whole site
files/            <- put your resume, Excel models and PDF decks here
  resume.pdf
  ecolab-model.xlsx
  ...
```

## 1. Edit your content

Open `index.html` and search for `EDIT YOUR PROJECTS HERE`. Each project is one block:

- `video`: paste a YouTube link (unlisted is fine) or a Loom share link. Leave it as `""` and the card shows "Walkthrough coming soon".
- `findings`: replace the bracketed placeholders with your actual results.
- `links`: point these at files you've put in `files/`.

Also update your email, LinkedIn URL and name. Search the file for `you@example.com`, `your-profile` and `Riley Williams`.

## 2. Record the walkthroughs

- **Length:** 2–4 minutes each. Recruiters rarely watch past that.
- **Structure:** the question (15 sec), the approach and key assumptions (1 min), a walk through the model on screen (1–2 min), the result and what you'd do next (30 sec).
- **Tools:** Loom (free, records screen + webcam, gives a share link) or OBS. Upload to YouTube as **Unlisted**.
- **Don't put video files in the repo.** GitHub blocks files over 100 MB, and Pages isn't built to stream video. Embedding from YouTube or Loom is faster and free.

## 3. Publish on GitHub Pages

1. Create a GitHub account if you don't have one.
2. Create a new **public** repository named `<your-username>.github.io`. That name makes it your main site.
3. Upload `index.html` and the `files/` folder (Add file → Upload files → Commit).
4. Go to **Settings → Pages**. Under "Build and deployment", pick **Deploy from a branch**, then `main` and `/ (root)`, and click Save.
5. In a minute or two the site is live at `https://<your-username>.github.io`.

## 4. Add your custom domain

1. Buy a domain (about $10–15/year at Cloudflare, Namecheap, Porkbun or Squarespace Domains). Something like `rileywilliams.com` or `rileywilliamsfinance.com`.
2. In GitHub, go to **Settings → Pages → Custom domain**, enter `yourname.com` and click Save. GitHub adds a `CNAME` file to your repo; don't delete it.
3. At your domain registrar's DNS settings, add:

   | Type  | Host/Name | Value                        |
   |-------|-----------|------------------------------|
   | A     | @         | 185.199.108.153              |
   | A     | @         | 185.199.109.153              |
   | A     | @         | 185.199.110.153              |
   | A     | @         | 185.199.111.153              |
   | CNAME | www       | `<your-username>.github.io`  |

   Delete any default "parking" A records the registrar created.
4. Wait for DNS to update (often under an hour, up to 24), then tick **Enforce HTTPS** in Settings → Pages.
5. Optional but recommended: verify the domain under your GitHub profile **Settings → Pages**. This stops anyone else from claiming it.

## 5. Update the site later

Edit `index.html` on github.com (click the file, then the pencil icon) and commit. The live site updates in about a minute.
