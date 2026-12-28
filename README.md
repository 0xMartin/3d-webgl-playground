<div align="center">

<img src="doc/banner.jpeg" alt="3D WebGL Playground" width="100%">

# 3D WebGL Playground

**A growing collection of 40+ interactive 3D simulations, physics sandboxes, and browser games built with Three.js in self-contained single-file HTML.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-0ea5e9?style=for-the-badge&logo=githubpages&logoColor=white)](https://0xMartin.github.io/3d-webgl-playground/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Zero Build](https://img.shields.io/badge/Zero_Build-Single--File_HTML-10b981?style=for-the-badge)](#about-the-project)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](LICENSE)

[**Play Live Demo →**](https://0xMartin.github.io/3d-webgl-playground/) · [**Classic List View**](https://0xMartin.github.io/3d-webgl-playground/list.html) · [**Contributing**](CONTRIBUTING.md)

</div>

---

## Explore the Playground — Two Ways to Browse

The playground dynamically loads its entire catalog from `meta.json` and lets you explore projects either inside an interactive **3D Festival Park** or through a fast, classic **HTML Catalog**.

> **Note:** Watch trailer video for a quick overview of the 3D Festival Park experience.
> [Watch Trailer](https://youtu.be/tervn-VtmI0)

### 1. Interactive 3D Festival Park (`index.html`)

__This is the main mode of the playground (index.html).__ Spawn outdoors along a procedurally generated mountain promenade where every game and simulation has its own color-themed festival tent, overhead marquee sign, and info board with a preview and description. Walk right into any tent to launch the experience—and return directly outside the same tent when you exit.

![3D Festival Park World](doc/game-world.png)

> **Controls (Desktop):** `Click` Lock Mouse (`ESC` to release) · `WASD` / Arrows to Walk · `Shift` Sprint · `E` or Walk Inside to Play · `M` Park Map & Fast Teleport · `F` Switch to Classic List (`list.html`)

### 2. Classic Catalog View (`list.html`)

Prefer instant browsing or searching? Switch to the standard HTML directory page (`./list.html` or press `F` in the 3D park) for a clean grid of all available simulations and games with previews, categories, and tags.

![Classic HTML Game Catalog](doc/page.png)

---

## About the Project

The goal of **3D WebGL Playground** is to deliver responsive, visually engaging, and immediately playable 3D experiences directly in the browser—**with zero build steps, zero bundlers, and no local package installation**.

### What's Inside?
- **Physics & Chaos Sandboxes:** Orbit gravity sandbox, Domino chain reactions (`Cannon.js`), Pendulum & Chaos Lab, 3D Strange Attractors & Nonlinear Dynamics, Wave Tank Interference, Nuclear Reactor, and Inverse Kinematics Robotic Arm.
- **Living Ecosystems & Emergent AI:** Ant Colony foraging with pheromone trails, Bee Pollination meadow, Bird Ecosystem lifecycle, Coral Reef Boids fish school, Predator–Prey Island (Lotka–Volterra), Living World forest, Night Forest Fire, and City Disease Spread.
- **Simulations & Interactive Toys:** Model Railway dispatcher, City Intersection traffic lights, Logic Gate Sandbox, Mechanical Pendulum Clock, L-System procedural flora, and a 3D MIDI Orchestra Concert Hall.
- **3D Arcade & Strategy Games:** Slot Car Racing, Glacier Penguin Dodge, Lawn Defenders, Tower Defense, Carnival Rail Shooter, Forest Hunter, Dolphin Hoop Rush, Eagle Canyon Rush, Timber Cut, Mole Mayhem, Pinball, Bowling, Chess, Marble Maze, Neon Air Hockey, and more.

---

## Project Structure

```text
3d-webgl-playground/
├── index.html          # Interactive 3D Festival Park hub (procedural from meta.json)
├── list.html           # Classic HTML catalog view of all games & simulations
├── meta.json           # Dynamic project catalog (titles, paths, descriptions, tags)
├── data/               # Standalone single-file HTML games & 3D simulations
├── image/              # Thumbnail screenshots displayed on info boards & catalog cards
├── doc/                # README banner & preview screenshots
└── CONTRIBUTING.md     # Guidelines for adding new scenes or submitting fixes
```

---

## Running Locally

> [!WARNING]
> **Do not open `index.html` directly via `file://`:** Because `meta.json` is loaded dynamically via `fetch()`, browsers block local file requests due to CORS. Always serve the repository with a lightweight static HTTP server.

Clone the repository and start any static server in the project root:

```bash
git clone [https://github.com/0xMartin/3d-webgl-playground.git](https://github.com/0xMartin/3d-webgl-playground.git)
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
> Would you like to add a new 3D simulation or game, report a bug, or improve an existing scene? Please read [**CONTRIBUTING.md**](CONTRIBUTING.md) before opening an Issue or Pull Request.

---

## License & Author

This project is licensed under the **MIT License** — feel free to explore, learn from, and build upon the scenes.

- **Author:** `0xM4R71N` — [github.com/0xMartin](https://github.com/0xMartin)
