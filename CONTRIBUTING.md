# Contributing to 3D WebGL Playground

Thank you for your interest in contributing to **3D WebGL Playground**. Whether you are adding a new 3D simulation, optimizing performance, or fixing a bug, please follow the guidelines below.

> [!NOTE]
> **Workflow:** Please coordinate changes and bug reports via **Issues** and **Pull Requests** on [https://github.com/0xMartin/3d-webgl-playground](https://github.com/0xMartin/3d-webgl-playground).

---

## 1. Adding a New Simulation or Game

1. **Create a new folder** under `data/<id>/` (lowercase kebab-case, e.g. `data/your-simulation/`) containing:
   - `index.html` — standalone single-file 3D scene/game.
   - `meta.json` — project metadata (`id`, `title`, `category`, `description`, `emoji`, `accentColor`, `tags`, `featured`).
   - `main.png` — 16:9 preview thumbnail.
2. **Follow clean engineering practices:**
   - Include `<script src="../../lib/fps_limiter.js"></script>` in `<head>` (always use `../../lib/...`, never `../lib/...`).
   - Aim for smooth 60 FPS performance, dispose of removed geometries/materials when appropriate, and keep initialization and animation loops safe against runtime errors.
   - Use procedural textures/Web Audio instead of external asset files and keep all player-facing UI in English.
   - Use a valid category supported by `lib/category.js` (e.g. `Arcade`, `Strategy`, `Puzzle`, `Sports`, `Horror`, `Shooter`, `Racing`, `Casual`, `Stealth`, `Board`, `Simulation`, `Physics`, `Sandbox`).
3. **Register the folder in root `index.json`** by adding `"data/<id>"` to the `"games"` array.

> [!WARNING]
> **Catalog Stability:** Avoid removing or renaming existing entries in `index.json` or folders in `data/` unless the change is part of an agreed refactor.

---

## 2. Reporting Bugs and Requesting Features

- Check existing Issues before opening a new one to avoid duplicates.
- When reporting a bug, include the affected file in `data/`, reproduction steps, expected vs. actual behavior, and your browser/OS details.

---

## 3. Submitting a Pull Request

1. Fork the repository and create a feature or fix branch (for example, `feat/new-simulation` or `fix/camera-bounds`).
2. Test both the standalone `data/<id>/index.html` page and launching it from `index.html` and `list.html`.
3. Fill out the Pull Request template (`.github/PULL_REQUEST_TEMPLATE.md`) with a clear summary of your changes.
