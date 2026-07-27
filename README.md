# Porto Field Notes

A source-driven, static Porto travel guide. React supplies the interactive planner, while every route is prerendered so the guide remains readable, linkable, and search-friendly before JavaScript runs.

## Work locally

```sh
npm install
npm run check
npm run build
npm run preview
```

The preview is served at `http://localhost:4173`.

## Project map

- `app/components/` — interactive guide, saved places, trip-base directions, and proximity sorting
- `app/globals.css` — shared responsive design system
- `data/` — the editorial place, neighborhood, and guide records
- `lib/` — shared types and portable URL/image helpers
- `static-src/` — browser and server rendering entry points
- `scripts/build-site.mjs` — the reproducible static build
- `data/responsive-images.json` — generated image dimensions, hashes and valid browser candidates
- `data/responsive-candidates.json` — lean candidate map bundled into the browser application
- `images/` — credited source images; generated responsive variants live in `images/responsive/`
- `places/`, `about/`, root HTML, `assets/app.*`, `manifest.webmanifest`, and `sw.js` — generated deployable output

Edit source and data, then run `npm run build`. Do not hand-edit generated route HTML or `assets/app.*`.

When adding or replacing a source image, run `npm run images:build` once before the normal build. It updates only media whose source hash changed, never enlarges a source, removes stale candidates, and refreshes the responsive-image manifest. Normal builds validate those committed assets without re-encoding them, keeping binary output stable across machines.

## Content model

Each place keeps its editorial micro-neighborhood label for display and a canonical `areaId` for filtering and related recommendations. Ratings marked with `*` are Porto Field Notes judgments, while official URLs and verification dates are kept separately. Optional entry-level `references` expose direct independent judgments or institutional context without blending either into operational verification. Time-sensitive details are intentionally phrased conservatively and should be reconfirmed with the linked official source.

Location-based sorting is opt-in and runs only in the visitor's browser. A saved trip base is stored only in that browser's local storage and is passed to Google Maps only when the visitor opens directions.
