# Repository Guidelines

## Structure & Catalog
- Each game or simulation lives in its own directory under `data/<id>/` containing:
  - `index.html` (standalone single-file scene/game)
  - `meta.json` (`id`, `title`, `category`, `description`, `tags`, `emoji`, `accentColor`, `featured`)
  - `main.png` (preview thumbnail)
- Root `index.json` contains `siteTitle`, `siteSubtitle`, and `games` (array of relative paths like `"data/pub-dice"`).
- `index.html` and `list.html` load catalog data via `./lib/catalog_loader.js` (`PlaygroundCatalog.loadPlaygroundCatalog`) and categorize/filter items and group 3D park plazas via `./lib/category.js` (`PlaygroundCategory`).

## Creating & Modifying Games
- Build each game or simulation as a self-contained single-file `data/<id>/index.html` (ES module imports from CDN if needed, procedural canvas textures, and procedural Web Audio API sound effects instead of external audio/asset files).
- Include `../../lib/fps_limiter.js` at the top of `<head>` (or match the existing frame-pacing pattern in the file) and never use `../lib/...` inside `data/<id>/index.html`.
- Keep all player-facing UI, controls, and HUD text in English with clear keyboard (`WASD`/arrows, `Space`, `R`, `P`) and mouse/pointer support plus instant retry/restart.
- When adding a new game, create `data/<id>/index.html`, `data/<id>/meta.json`, and `data/<id>/main.png`, and add `"data/<id>"` to `games` in `index.json`.
- Use a canonical `category` value recognized by `lib/category.js` (e.g. `Arcade`, `Strategy`, `Puzzle`, `Sports`, `Horror`, `Shooter`, `Racing`, `Casual`, `Stealth`, `Board`, `Simulation`, `Physics`, `Sandbox`).

## Paths & Conventions
- Inside `data/<id>/index.html`, reference shared scripts in `lib/` using `../../lib/...` (e.g. `../../lib/fps_limiter.js`), never `../lib/...`.
- Avoid Z-fighting on overlapping planes/surfaces (keep distinct Y offsets or `polygonOffset` / clean non-overlapping geometry) and ensure smooth, predictable physics and input handling.

## Checks Before Finishing
- Verify balanced `{ ... }`, `( ... )`, and `[ ... ]` in `<script>` blocks of any modified or added HTML files.
- Ensure every new game folder has `index.html`, `meta.json`, and `main.png`, and is listed in `index.json`.