# Portfolio

Personal portfolio website built with React, Vite and Tailwind CSS.

**Live site:** https://yaxiwang-dev.github.io/portfolio/

## Tech stack

- React 19
- Vite
- Tailwind CSS 4
- EmailJS (contact form)

## Getting started

```bash
npm ci
cp .env.example .env   # then fill in your EmailJS values
npm run dev
```

### Environment variables

The contact form sends email from the browser through [EmailJS](https://www.emailjs.com/).
Set these in `.env` (local) or as repository secrets (deployment):

| Variable | Description |
| --- | --- |
| `VITE_SERVICE_ID` | EmailJS service ID |
| `VITE_TEMPLATE_ID` | EmailJS template ID |
| `VITE_PUBLIC_KEY` | EmailJS public key |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Deployment

The site is deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml` on every push to `main`.

1. In the repo, go to Settings, Pages, and set Source to **GitHub Actions**.
2. Add the three `VITE_*` values as repository secrets (Settings, Secrets and variables, Actions).
3. Push to `main`, or run the workflow manually from the Actions tab.

The site is served from the `/portfolio/` subpath, set by `base` in `vite.config.js`. If you move to a custom domain at the root, change `base` to `'/'`.
