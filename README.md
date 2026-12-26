<div align="center">
<img src="doc/banner.jpeg" alt="3D WebGL Playground Preview" width="100%">
</div>


**3D WebGL Playground** is a collection of interactive 3D simulations and browser games built with **Three.js** and standard web technologies. Each scene is implemented as a standalone HTML file in `data/`, while the main showcase (`index.html`) loads the project catalog dynamically from `animations.json`.

> [!NOTE]
> **Live Demo (GitHub Pages):** [https://0xMartin.github.io/3d-webgl-playground/](https://0xMartin.github.io/3d-webgl-playground/)  

![3D WebGL Playground Preview](doc/page.png)

> [!IMPORTANT]
> **Contributing:** If you would like to add a new simulation / game, report or fix an issue, or improve existing scenes, please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an Issue or Pull Request.

---

## About the Project

The goal of this repository is to provide responsive, visually engaging, and immediately playable 3D experiences directly in the browser without build steps or local package installation. The collection spans physics sandboxes, biological models, traffic control simulations, and arcade games.

---

> [!WARNING]
> **Running Locally over `file://`:** Because `animations.json` is fetched over HTTP, serve the repository with a local static web server (such as `npx serve` or `python3 -m http.server`) during local development so the catalog loads reliably.

---

## License

This project is licensed under the **MIT License**.

- **Author:** `0xM4R71N` (`https://github.com/0xMartin`)