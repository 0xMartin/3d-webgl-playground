<div align="center">
<img src="doc/banner.jpeg" alt="3D WebGL Playground Preview" width="100%">
</div>


**3D WebGL Playground** is a collection of interactive 3D simulations and browser games built with **Three.js** and standard web technologies. Each scene is implemented as a standalone HTML file in `data/`, while the main showcase (`index.html`) loads the project catalog dynamically from `animations.json`.

> [!NOTE]
> **Live Demo (GitHub Pages):** [https://0xMartin.github.io/3d-webgl-playground/](https://0xMartin.github.io/3d-webgl-playground/)  

![3D WebGL Playground Preview](doc/page.png)

> [!IMPORTANT]
> **Contributing:** If you would like to add a new simulation, report or fix an issue, or improve existing scenes, please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an Issue or Pull Request.

---

## About the Project

The goal of this repository is to provide responsive, visually engaging, and immediately playable 3D experiences directly in the browser without build steps or local package installation. The collection spans physics sandboxes, biological models, traffic control simulations, and arcade games.

### Simulations & Games (`data/`)

| File | Project Title | Focus |
| :--- | :--- | :--- |
| `data/ant.html` | Ant Colony Foraging | Pheromone trails, food gathering, and colony navigation |
| `data/bee.html` | Bee Pollination Meadow | Flower pollination, pollen transport, and 3D anatomy labels |
| `data/bird.html` | Bird Ecosystem 3D | Bird lifecycle, nesting, chicks, and foraging |
| `data/city-disease.html` | City Outbreak 3D | Epidemic spread, SIR curve, city policies, and cure research |
| `data/city-traffic-lights.html` | City Intersection 3D | Traffic signals, trams, crosswalks, and emergency dispatch |
| `data/domino.html` | Domino Builder 3D | Path drawing, splits, and rigid-body chain reactions |
| `data/factory.html` | Factory Parcel Sorter | Conveyor belts, diverter gates, robotic arms, and sorting |
| `data/fire.html` | Night Forest Fire | Forest fire spread, wind shifts, and firefighting response |
| `data/fish.html` | Coral Reef Boids | Schooling fish (`InstancedMesh`), feeding, and sharks |
| `data/orbit-sandbox.html` | Orbit Sandbox 3D | Gravity slingshot, orbital mechanics, impacts, and craters |
| `data/penguin.html` | Glacier Penguin Dodge | Arcade dodging of sliding penguins on a glacier |
| `data/predator-prey-island.html` | Predator & Prey 3D | Lotka–Volterra island model, grass, rabbits, foxes, and live chart |
| `data/racing.html` | Slot Car Racing Track | Slot car physics, centrifugal grip, AI opponents, and Web Audio |
| `data/snowman.html` | Snowman Snowball Battle | Team snowball battle with cover, ballistics, and collapse |
| `data/train.html` | Model Railway Layout | Model railway switches, signals, and collision handling |
| `data/marble-maze.html` | Marble Maze 3D | Maze navigation, ball physics, and collisions |
| `data/pendulum-clock.html` | Pendulum Clock 3D | Mechanical pendulum clock with hourly strike and real-time display |
| `data/chess.html` | 3D Chess | Player vs player chess with interactive pieces and dynamic camera |
| `data/logic-gate-sandbox.html` | Logic Gate Sandbox 3D | Experiment with 3D logic gates and sequential circuits in an interactive sandbox |
| `data/shitting-pigeon.html` | Shitting Pigeon City Sniper | Pigeon sniper gameplay in a bustling city |
| `data/l-system.html` | L-System | Procedural plant growth using L-Systems in 3D |
| `data/wave-tank-interference.html` | Wave Tank Interference | Wave interference patterns in a 3D wave tank |
| `data/nuclear-reactor.html` | Nuclear Reactor | Operation of a nuclear reactor with interactive 3D elements |

---

## Repository Structure

```text
3d-webgl-playground/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── PULL_REQUEST_TEMPLATE.md
├── data/
│   ├── ant.html
│   ├── bee.html
│   ├── bird.html
│   ├── city-disease.html
│   ├── city-traffic-lights.html
│   ├── domino.html
│   ├── factory.html
│   ├── fire.html
│   ├── fish.html
│   ├── orbit-sandbox.html
│   ├── penguin.html
│   ├── predator-prey-island.html
│   ├── racing.html
│   ├── snowman.html
│   └── train.html
├── doc/
│   └── page.png
├── image/
├── .gitignore
├── animations.json
├── CONTRIBUTING.md
├── index.html
└── README.md
```

> [!WARNING]
> **Running Locally over `file://`:** Because `animations.json` is fetched over HTTP, serve the repository with a local static web server (such as `npx serve` or `python3 -m http.server`) during local development so the catalog loads reliably.

---

## License

This project is licensed under the **MIT License**.

- **Author:** `0xM4R71N` (`https://github.com/0xMartin`)