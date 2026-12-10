# RollPlay frontend

The web app for **RollPlay**, a two-player dice game, built with Vue 3 and Vite.

It runs on top of the [RollPlayREST](https://github.com/kronmann23-arch/RollPlayREST) API, which stores
games, rolls and users. The dice are rolled on a Raspberry Pi, which sends each roll to the same API.

## Run

Needs Node.js 20 or newer.

```sh
npm install
npm run dev
```

The app runs on `http://localhost:5173`. The port is fixed, because the API only accepts requests from it (CORS);
if 5173 is taken, Vite stops instead of picking another port.

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with live reload |
| `npm run build` | Builds the site into `dist/` (the only check: there are no tests) |
| `npm run preview` | Serves `dist/` locally |

## API

`.env` points at the **production** API, so `npm run dev` works on its own, but games and users you create are real.

To use a local API instead:

1. Run RollPlayREST (see its README). It listens on `http://localhost:5077`.
2. Create `.env.local` with `VITE_API_URL=http://localhost:5077` (git-ignored), then restart `npm run dev`.

## Gameplay

A game ends at a target score (50 by default) or after a round limit (10 by default); a round counts once both players
have rolled. **Spil igen** starts a new game with the same settings.

## Deployment

A push to `main` deploys to Azure Static Web Apps; a push that only changes docs doesn't.
