<div align="center">

<img src="docs/banner.jpeg" alt="3D WebGL Playground" width="100%">

# 3D WebGL Playground

**A growing collection of 70+ interactive 3D simulations, physics sandboxes, and browser games built with Three.js in self-contained single-file HTML.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-0ea5e9?style=for-the-badge&logo=githubpages&logoColor=white)](https://0xMartin.github.io/3d-webgl-playground/) [![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/) [![Zero Build](https://img.shields.io/badge/Zero_Build-Single--File_HTML-10b981?style=for-the-badge)](#about-the-project) [![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](LICENSE)

**[Play Live Demo →](https://0xMartin.github.io/3d-webgl-playground/)** · **[Classic List View](https://0xMartin.github.io/3d-webgl-playground/list.html)** · **[Contributing](CONTRIBUTING.md)**

Watch video for a quick overview of the world experience. [Watch Trailer](https://youtu.be/jWOHc4Y7IJw)

</div>

---

## Explore the Playground — Two Ways to Browse

The playground dynamically loads its entire catalog from `index.json` and each project's `data/<id>/meta.json` via `lib/catalog_loader.js`, with category classification and plaza grouping handled by `lib/category.js`. You can explore projects either inside an interactive **3D Festival Park** or through a fast, classic **HTML Catalog**.

### 1. Interactive 3D Festival Park

**This is the main mode of the playground (`index.html`).** Spawn outdoors along a procedurally generated mountain and woodland network of themed plazas—such as genre-grouped plazas (`Strategy Games 1`, `Arcade Games 1`, etc.), mixed `Games 1` squares, and `Simulations 1` squares—where every game and simulation has its own color-themed festival tent, overhead marquee sign, and info board with a preview and description. Walk right into any tent to launch the experience—and return directly outside the same tent when you exit.

![3D Festival Park World](docs/game-world.png)

> **Controls (Desktop):** `Click` Lock Mouse (`ESC` to release) · `WASD` / Arrows to Walk · `Shift` Sprint · `E` or Walk Inside to Play · `M` Park Map & Fast Teleport · `F` Switch to Classic List (`list.html`)

### 2. Classic Catalog View

Prefer instant browsing or searching? Switch to the standard HTML directory page (`./list.html` or press `F` in the 3D park) to filter by **Games** vs. **Simulations**, narrow down specific genres with live item counts, search by keyword or tag, and launch any scene.

![Classic HTML Game Catalog](docs/page.png)

---

## About the Project

The goal of **3D WebGL Playground** is to deliver responsive, visually engaging, and immediately playable 3D experiences directly in the browser—**with zero build steps, zero bundlers, and no local package installation**.

### What's Inside?

* **Physics & Chaos Sandboxes:** Orbit gravity sandbox, Domino chain reactions (`Cannon.js`), Pendulum & Chaos Lab, 3D Strange Attractors & Nonlinear Dynamics, Wave Tank Interference, Nuclear Reactor, Wind Tunnel & Aerodynamics, and Inverse Kinematics Robotic Arm.
* **Living Ecosystems & Emergent AI:** Ant Colony foraging with pheromone trails, Bee Pollination meadow, Bird Ecosystem lifecycle, Forest Weaver 3D spider survival, Coral Reef Boids fish school, Predator–Prey Island (Lotka–Volterra), Living World forest, Night Forest Fire, and City Disease Spread.
* **Simulations & Interactive Toys:** Model Railway dispatcher, City Intersection traffic lights, Logic Gate Sandbox, Mechanical Pendulum Clock, L-System procedural flora, and a 3D MIDI Orchestra Concert Hall.
* **3D Arcade, Action & Strategy Games:** Slot Car Racing, Glacier Penguin Dodge, Lawn Defenders, Tower Defense, Carnival Rail Shooter, Forest Hunter, Frog Pond Sniper, Sector 9: Blackout, Summit Duel 3D, Dolphin Hoop Rush, Eagle Canyon Rush, Timber Cut, Mole Mayhem, Pinball, Bowling, Chess, Marble Maze, Neon Air Hockey, and more.

---

## Project Structure

```text
3d-webgl-playground/
├── index.html          # Interactive 3D Festival Park hub (procedural plazas & tents)
├── list.html           # Classic HTML catalog view with type, genre & search filters
├── index.json          # Root catalog index listing active data/<id> project folders
├── lib/                # Shared utilities (catalog_loader.js, category.js, game_base.js)
├── data/               # Per-project folders: data/<id>/{index.html, meta.json, main.png}
├── docs/                # README banner & preview screenshots
└── CONTRIBUTING.md     # Guidelines for adding new scenes or submitting fixes
```

---

## Running Locally

> [!WARNING]
>  **Do not open `index.html` directly via `file://`:** Because `index.json` and per-project `meta.json` files are loaded dynamically via `fetch()`, browsers block local file requests due to CORS. Always serve the repository with a lightweight static HTTP server.

Clone the repository and start any static server in the project root:

```bash
git clone https://github.com/0xMartin/3d-webgl-playground.git
cd 3d-webgl-playground
```

Then run **one** of the following:

```bash
# Node.js
npx serve .

# Python 3
python3 -m http.server 8000
```

Open `http://localhost:8000` (or the URL printed by `serve`) in your desktop browser.

---

## Contributing

> [!IMPORTANT]
>  Would you like to add a new 3D simulation or game, report a bug, or improve an existing scene? Please read **[CONTRIBUTING.md](CONTRIBUTING.md)** before opening an Issue or Pull Request.

---

## License & Author

This project is licensed under the **MIT License** — feel free to explore, learn from, and build upon the scenes.

* **Author:** `0xM4R71N` — [github.com/0xMartin](https://github.com/0xMartin)