# Pritam — portfolio

A single-page personal hub: name, short intro, and labeled links (GitHub, LinkedIn, X, Codeforces, LeetCode, DSA Vault, Notion notes). Background is a Three.js starfield; entrance motion uses GSAP.

## Stack

- Vite
- Three.js
- GSAP
- Outfit (Google Fonts) + Font Awesome (CDN)

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173/`).

```bash
npm run build    # production files in dist/
npm run preview  # serve dist locally
```

## GitHub Pages

Yes. This is a static Vite app. `vite.config.js` uses `base: './'` so asset paths work both as:

- **User site:** repo named `Pritam-Stats.github.io` → `https://pritam-stats.github.io/`
- **Project site:** any repo → `https://pritam-stats.github.io/<repo-name>/`

### Deploy with GitHub Actions (recommended)

1. Create a GitHub repo and push this project (do not commit `node_modules`).
2. Copy `.github/workflows/deploy.yml` is already in this repo.
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Push to `main`. After the workflow succeeds, the site URL appears under **Settings → Pages**.

### Deploy from your machine

```bash
npm install
npm run deploy
```

That builds `dist/` and publishes it with `gh-pages` to the `gh-pages` branch. Then set Pages source to **Deploy from a branch → `gh-pages` / root**.

## Edit your links

All URLs live in `index.html` inside `.links-grid`. Add another card by copying an existing `<a class="link-card">` block.
