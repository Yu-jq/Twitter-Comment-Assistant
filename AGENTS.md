# Repository Guidelines

## Project Structure & Module Organization
- `src/` holds the TypeScript/React code for the extension and UI.
  - `background/` service worker logic.
  - `content/` content scripts injected into Twitter/X.
  - `sidepanel/` side panel UI and screens.
  - `components/`, `hooks/`, `lib/`, `pages/`, `shared/` for reusable UI, hooks, utilities, routes, and shared types/storage.
- `public/` contains static assets such as icons and HTML.
- `manifest.json` is the Chrome extension manifest; `vite.config.extension.ts` configures extension builds.
- Build outputs: `dist/` (web) and `dist-extension/` (extension).

## Build, Test, and Development Commands
- `pnpm install` (or `pnpm run pInstall`): install dependencies.
- `pnpm run dev`: start Vite dev server for the web UI.
- `pnpm run dev:extension`: watch/rebuild the extension for local testing; reload it in `chrome://extensions/`.
- `pnpm run build`: development build.
- `pnpm run build:prod`: production web build.
- `pnpm run build:extension`: bundle extension assets into `dist-extension/`.
- `pnpm run preview`: preview the built web bundle.
- `pnpm run lint`: run ESLint across the repo.

## Coding Style & Naming Conventions
- TypeScript + React, 2-space indentation, double quotes, and semicolons.
- Components and page directories use `PascalCase`; page entry files are `index.tsx`.
- Hooks and utilities use `camelCase` names (hook files typically `use-feature.ts`).
- Keep modules single-purpose; move page-specific logic into the page folder before promoting to shared modules.

## Testing Guidelines
- No automated test runner is configured yet.
- Validate changes manually:
  - Web UI: `pnpm run dev` or `pnpm run preview`.
  - Extension: `pnpm run dev:extension`, then reload the unpacked extension.
- If you add tests later, document the framework and add scripts in `package.json`.

## Commit & Pull Request Guidelines
- No commit history is available in this repo, so no enforced convention exists.
- Use concise, imperative summaries (example: `Add sidepanel settings tab`).
- PRs should include a short summary, verification steps, screenshots for UI/extension changes, and linked issues when available.

## Security & Configuration Tips
- Never commit API keys; enter them via the extension settings UI.
- Update `manifest.json` and `src/shared/storage.ts` when adding permissions or stored fields.
