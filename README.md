# PLAYZONE

A responsive, no-backend browser arcade built with HTML, CSS, vanilla JavaScript ES modules, Canvas 2D and LocalStorage.

## Run locally
1. Open the `playzone` folder in VS Code.
2. Install the **Live Server** extension if needed.
3. Right-click `index.html` → **Open with Live Server**.
4. Use a modern desktop browser. No build step, package manager, API key or backend is required.

> ES modules require an HTTP server. Opening `index.html` directly as a `file://` URL may block module imports.

## Included games
- Traffic Racer — lane dodging highway survival.
- Zombie Survival — top-down movement and mouse-aim shooting.
- Basketball Stars — aim and charge your shot at a moving hoop.
- Block Puzzle — drag pieces onto a grid; clear rows and columns.
- Snake Evolution — growing snake with increasing speed.
- Penalty Challenge — aim and power football penalties against a moving keeper.
- Drift Legends — top-down circuit driving and drift scoring.
- Tower Defense — place and upgrade towers on pads to stop waves.
- Red Ball Adventure — platforming, jumping and coin collection.
- Space Shooter — enemy waves and boss encounters.

## Features
- Search, category filters, favorites and recently played.
- Per-game best scores and play counts saved in LocalStorage.
- Start, pause/resume, restart, sound toggle and fullscreen.
- Responsive desktop, tablet and mobile layouts.
- No framework, backend or paid API.

## Controls
Controls are shown on each game's page. Keyboard games support WASD/arrows; mouse/touch games use pointer input. `P` pauses most games; `Enter` starts/resumes.

## Project structure
```
playzone/
├── index.html
├── css/
│   ├── style.css
│   └── games.css
├── js/
│   ├── app.js
│   ├── storage.js
│   └── games/
│       ├── traffic-racer.js
│       ├── zombie-survival.js
│       ├── basketball.js
│       ├── block-puzzle.js
│       ├── snake.js
│       ├── penalty.js
│       ├── drift.js
│       ├── tower-defense.js
│       ├── red-ball.js
│       └── space-shooter.js
└── assets/
    ├── images/
    ├── sounds/
    └── icons/
```

## Testing report
- Static project structure and required game modules: generated.
- JavaScript syntax: checked with `node --check` on each module (see delivery notes).
- Automated real-browser gameplay, touch-device testing and cross-browser visual QA have not been performed in this environment. Please verify the experience in your target browser using the manual checklist below.

### Manual QA checklist
- [ ] Open through VS Code Live Server; confirm no console errors.
- [ ] Open all ten game pages and press Start.
- [ ] Verify pause, resume, restart, sound and fullscreen.
- [ ] Verify keyboard and pointer controls per game.
- [ ] Add/remove favorites, reload and confirm persistence.
- [ ] Play games, reload and confirm recent games and best scores persist.
- [ ] Check narrow mobile viewport and landscape game canvas.
