# RollPlay

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) 20 or newer (includes `npm`)

### Install and run

```sh
npm install
npm run dev
```

The Vite development server includes the Vue DevTools overlay.

## Commands

| Command           | What it does                                          |
| ----------------- | ----------------------------------------------------- |
| `npm run dev`     | Starts the dev server with live reload on port 5173   |
| `npm run build`   | Builds the production site into `dist/`               |
| `npm run preview` | Serves the built `dist/` folder locally to check it   |

## Gameplay

When creating a game, choose whether it ends when a player reaches a target
score (50 by default) or after a round limit (10 by default). A round counts
once both players have rolled. The game room then shows the final standings,
announces the highest-scoring player, and plays a short winner jingle.
After a game ends, **Spil igen** creates a fresh game with the same settings
and takes the shared game screen directly to the new game. No link needs to be
copied or shared.
