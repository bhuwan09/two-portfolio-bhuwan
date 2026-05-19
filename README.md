# Dual Identity Portfolio

An immersive, cinematic portfolio with two distinct worlds: **Software Engineer** and **Jazz Guitarist**.

## Features

- **Personality Gateway** — Split-screen landing to choose your world
- **Cinematic Transitions** — Glitch effects (engineer) and sound-wave ambience (musician)
- **Dual Mode Switching** — Float between identities without page reload
- **Custom Cursor** — Mouse-reactive effects (desktop)
- **Framer Motion** — Scroll reveals, parallax, hover animations
- **Fully Responsive** — Mobile-optimized layouts

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Customize

- Update name, email, and links in `src/data/engineer.ts` and `src/data/musician.ts`
- Replace project content, experience, and performance details
- Instagram embed URL in `src/data/musician.ts` (`INSTAGRAM_POST_URL`)

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

GitHub project sites use a **subpath** (`https://<user>.github.io/<repo>/`). A default Vite build uses `/assets/...`, which 404s and shows a **blank page**.

### Fix (manual deploy)

Replace `YOUR-REPO-NAME` with your GitHub repository name:

**PowerShell:**

```powershell
$env:VITE_BASE_PATH = "/YOUR-REPO-NAME/"
npm run build
```

Then upload the **contents** of `dist/` (not the `dist` folder itself) to your Pages branch, or push `dist` to the `gh-pages` branch.

### Fix (recommended: GitHub Actions)

1. Push this repo to GitHub (include `.github/workflows/deploy.yml`).
2. **Settings → Pages → Build and deployment → Source:** **GitHub Actions**.
3. Push to `main` — the workflow builds with the correct base path and deploys automatically.

Your site URL: `https://<username>.github.io/<repo-name>/`

### User site (root domain)

If the repo is `<username>.github.io`, use base `/`:

```powershell
$env:VITE_BASE_PATH = "/"
npm run build
```
