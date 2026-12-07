# FazzToolsFrontend

[![Deploy](https://github.com/joefarrelly/FazzToolsFrontend/actions/workflows/deploy.yml/badge.svg)](https://github.com/joefarrelly/FazzToolsFrontend/actions/workflows/deploy.yml)
[![Lint and Test](https://github.com/joefarrelly/FazzToolsFrontend/actions/workflows/lint.yml/badge.svg)](https://github.com/joefarrelly/FazzToolsFrontend/actions/workflows/lint.yml)

**Suite:** [Backend](https://github.com/joefarrelly/FazzToolsAPI) · [Frontend](https://github.com/joefarrelly/FazzToolsFrontend) · [Addon](https://github.com/joefarrelly/FazzToolsScraper)

React frontend for **FazzTools** — a World of Warcraft companion app.

Displays character data (professions, equipment, mounts, pets, achievements, reputations) synced from the Blizzard Battle.net API. Authenticates via Blizzard OAuth and communicates with the Django REST backend.

The companion backend lives at [FazzToolsAPI](../FazzToolsAPI).

## Stack

- React 18, Vite, Vitest
- React Router v7
- React Bootstrap
- Docker Compose (for local dev)

## Getting started

**1. Clone and install**

```bash
npm install
```

**2. Start with Docker**

```bash
docker compose up
```

Or run directly:

```bash
npm run dev
```

Dev server runs at `http://localhost:3000`.

## Environment / API config

`src/Constants.ts` reads `REACT_APP_API_URL` and `REACT_APP_REDIRECT_URL`, falling back to `localhost` for local dev. `REACT_APP_BLIZZ_CLIENT_ID` comes from `.env` (see `.env.example`). Production builds fail if any of the three is missing.

## Authentication

Uses Blizzard OAuth (EU region):

1. `/auth` redirects to Battle.net OAuth
2. Battle.net redirects back to `/redirect` with an auth code
3. The backend exchanges the code and returns a `userid`
4. `userid` is stored in a cookie and sent as a query param on all subsequent API requests

## Commands

```bash
npm run dev      # dev server at http://localhost:3000
npm run build    # type-check + production build to dist/ (fails if a REACT_APP_* var is missing)
npm test         # run tests once (Vitest)
```

## Branch flow

```
feature branches → dev → main
```
