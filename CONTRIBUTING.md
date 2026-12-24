# Contributing to 3D WebGL Playground

Thank you for your interest in contributing to **3D WebGL Playground**. Whether you are adding a new 3D simulation, optimizing performance, or fixing a bug, please follow the guidelines below.

> [!NOTE]
> **Workflow:** Please coordinate changes and bug reports via **Issues** and **Pull Requests** on [https://github.com/0xMartin/3d-webgl-playground](https://github.com/0xMartin/3d-webgl-playground).

---

## 1. Adding a New Simulation or Game

1. **Create a standalone HTML file** inside `data/` (for example, `data/your-simulation.html`).
2. **Follow clean engineering practices:**
   - Aim for smooth 60 FPS performance, dispose of removed geometries/materials when appropriate, and keep initialization and animation loops safe against runtime errors.
   - Support responsive window resizing (`resize`) as well as pointer/touch interactions.
3. **Add a preview image** to `image/` (for example, `image/your-simulation.png`).
4. **Register the entry in `animations.json`** with all standard fields (`id`, `title`, `category`, `description`, `htmlPath`, `imagePath`, `emoji`, `accentColor`, `tags`, `controls`, `featured`).

> [!WARNING]
> **Catalog Stability:** Avoid removing or renaming existing entries in `animations.json` or files in `data/` unless the change is part of an agreed refactor.

---

## 2. Reporting Bugs and Requesting Features

- Check existing Issues before opening a new one to avoid duplicates.
- When reporting a bug, include the affected file in `data/`, reproduction steps, expected vs. actual behavior, and your browser/OS details.

---

## 3. Submitting a Pull Request

1. Fork the repository and create a feature or fix branch (for example, `feat/new-simulation` or `fix/camera-bounds`).
2. Test both the standalone HTML page in `data/` and launching it from `index.html`.
3. Fill out the Pull Request template (`.github/PULL_REQUEST_TEMPLATE.md`) with a clear summary of your changes.
