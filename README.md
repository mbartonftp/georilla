# Georilla has moved

Georilla now lives in the **geogames** monorepo (mbartonftp/geogames, private), alongside Plateau, and is served at
**https://geogames-tau.vercel.app/georilla/** (also `/georilla/usa/` and `/georilla/capitals/`).

All of Georilla's code and history moved there under `games/georilla/`. This repo keeps its history, but `main` now only
builds a forwarding page for the old address, https://mbartonftp.github.io/georilla/:

- Every old link (`/georilla/`, `/georilla/usa/`, `/georilla/capitals/`, old `#usa` and `#capitals` links, and any other
  path via `404.html`) forwards to the same game at the new address.
- Browsers keep saved data per site, so the forwarding page packs the player's saved Georilla progress (streaks, stats,
  today's game; the `gr-` keys) into the link as `#carry=...`. The new site copies it in without overwriting anything
  already saved there (`games/georilla/src/carry-over.ts` in geogames).

The forwarding code is `src/forward.ts`, tested in `tests/forward.test.ts`. `npm ci && npm test && npm run build` builds
it, and the existing **Build and deploy** workflow publishes it to GitHub Pages.

Once nobody arrives at the old address any more, this repo can be archived.
