# Copilot / AI Agent Instructions for Movie-search

This repository is a small React + Vite single-page app that displays and searches a local in-repo movie dataset. Use these notes to make small, accurate code changes, refactors, or documentation updates.

Key facts
- Project type: React (JSX) + Vite. Entrypoint: `src/main.jsx`.
- App shell: `src/App.jsx` — main UI + search logic.
- Presentation: `src/movieComponents.jsx` (named export `MovieComponents`).
- Data: `src/movieData.jsx` exports `moviesData` (static array); images live under `src/assets/` and are imported as modules.
- Scripts: `npm run dev` (dev server), `npm run build`, `npm run preview`, `npm run lint`.
- Module type: ES modules (`package.json` contains `type: "module"`).

Architecture & data flow (short)
- The UI is single-file/simple: `App.jsx` holds search state and filters `moviesData` directly (not a remote API).
- `moviesData` is the single source of truth for movie content; components receive slices via props.
- Assets are imported into `movieData.jsx` (e.g. `import inceptionPoster from "./assets/inception.jpg"`) and used as `poster` values.

Project conventions and patterns
- Keep components as plain functions using PascalCase filenames (e.g. `MovieComponents`).
- Use named exports for data/constants (`moviesData`) and import them by name.
- When adding a new movie: add the poster image to `src/assets/`, import it at the top of `src/movieData.jsx`, and append an object to the `moviesData` array (include unique `id`).
- CSS lives in `App.css` and `index.css`; component markup expects those class names to exist.
- Prefer mutating local React state only via `useState` and set-state calls already used in `App.jsx`.

Build/dev/test workflow
- Start dev server: `npm run dev`. Vite prints the local host/port (commonly http://localhost:5173) — check terminal for exact URL.
- Build for production: `npm run build` then `npm run preview` to serve the build.
- Linting: `npm run lint` (ESLint configured in repo root).

Integration & dependencies
- No backend or external API in this repo — changes should not assume network data. All movie content is local.
- Primary libs: `react`, `react-dom`, `react-icons`, plus Vite dev tooling.

Common small tasks and examples
- Add a movie: update `src/movieData.jsx` with imports and a new object; no further wiring needed.
- Change search behavior: modify `App.jsx`'s `handleSearchTask` (it filters `moviesData` and sets `movie` state). Note it uses `moviesData` for resets.
- Add a new UI component: create `src/YourComponent.jsx`, export it (named or default), import where used. Follow existing JSX style.

Notes for AI edits
- Preserve the simple data-first approach: prefer editing `moviesData` rather than introducing external fetching unless explicitly requested.
- Respect ES module syntax (no CommonJS). Use default/named export patterns consistent with existing files.
- Watch for asset filenames with spaces (e.g., `The dark Knight.jpg`, `Spirited Away.jpg`) — keep import paths stable.
- Keep changes minimal and targeted; this repo is intentionally small and instructional.

Where to look for examples
- UI + search: `src/App.jsx`
- Presentation component: `src/movieComponents.jsx`
- Static dataset + asset imports: `src/movieData.jsx`
- Dev tooling: `package.json`, `vite.config.js`

If anything in these notes is unclear or you need patterns added (tests, CI, or routing), ask for clarification before implementing larger changes.
