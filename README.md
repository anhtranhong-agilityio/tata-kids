# Mila's Words

A tablet-first, offline PWA that teaches children aged 3–6 their first 100 English words with
Mila and Hugo the hippo. See the spec ([docs/spec.md](docs/spec.md)) for the full design.

## Stack

React + TypeScript + Vite, `vite-plugin-pwa` (Workbox, everything precached for offline use),
static hosting on Cloudflare Pages. No backend.

## Develop

Requires Node 22+.

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check + production build to dist/
npm run preview      # serve dist/ (the service worker only runs in a build)
```

Quality checks (the same ones CI runs):

```bash
npm run lint         # oxlint
npm run format       # prettier --write
npm run ci           # format:check + lint + build
```

App icons are generated from `public/logo.svg`:

```bash
npm run generate-pwa-assets
```

## Deploy (Cloudflare Pages)

`main` is deployed to Cloudflare Pages on every push. Two ways to set it up, pick one:

1. **Connect the repository in Cloudflare** (GitHub or GitLab only): Workers & Pages → Create →
   Pages → Connect to Git, project name `milas-words`, build command `npm run build`, output
   directory `dist`, environment variable `NODE_VERSION=22`, production branch `main`.
2. **Deploy from CI** (any Git host with GitHub Actions–compatible runners):
   `.github/workflows/ci.yml` runs `wrangler pages deploy` after the checks pass. Create the Pages
   project once (`npx wrangler pages project create milas-words --production-branch main`) and
   add the secrets `CLOUDFLARE_API_TOKEN` (permission _Cloudflare Pages: Edit_) and
   `CLOUDFLARE_ACCOUNT_ID`.

`public/_headers` keeps `sw.js` and the manifest uncached so installed apps pick up updates.
