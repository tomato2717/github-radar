# GitHub Radar DEVLOG

## 2026-05-19 — Phase 1: Project initialization

### Completed
- Initialized `github-radar` as a Tauri v2 + React + TypeScript project.
- Installed and configured Tailwind CSS.
- Created base source directories:
  - `src/components`
  - `src/pages`
  - `src/services`
  - `src/store`
  - `src/types`
  - `src/lib`
- Simplified the homepage to only display `GitHub Radar`.
- Added `npm run typecheck` script.
- Created a basic `README.md`.
- Initialized a local Git repository so `git status` and `git diff` can run.

### Commands run
- `npm create tauri-app@latest github-radar -- --template react-ts --manager npm`
- `npm install tailwindcss @tailwindcss/vite --save-dev`
- `mkdir -p src/components src/pages src/services src/store src/types src/lib`
- `npm install`
- `npm run typecheck`
- `npm run tauri dev`
- `git status`
- `git diff`
- `git init`
- `git status`
- `git diff`

### Validation
- `npm install`: passed.
- `npm run typecheck`: passed.
- `npm run tauri dev`: passed; app compiled and launched.
- `git status`: passed after `git init`.
- `git diff`: passed after `git init`; no tracked diff yet because this is the first repository state.

### Files changed
- `README.md`
- `DEVLOG.md`
- `package.json`
- `package-lock.json`
- `vite.config.ts`
- `src/App.tsx`
- `src/App.css`
- `src/components/.gitkeep`
- `src/pages/.gitkeep`
- `src/services/.gitkeep`
- `src/store/.gitkeep`
- `src/types/.gitkeep`
- `src/lib/.gitkeep`
- Tauri scaffold files under `src-tauri/`
- Vite scaffold files including `index.html`, `public/`, `tsconfig.json`, and `tsconfig.node.json`

### Status
- Initialization succeeded.
- The app can start with `npm run tauri dev`.
- No tray, SQLite, GitHub API, rankings, AI summaries, or complex UI were implemented.
- Ready to enter Phase 2 after user approval.

### Open issues
- No known blockers.

## 2026-05-19 — Phase 2: System tray shell

### Completed
- Enabled the Tauri `tray-icon` feature.
- Added a system tray/menu bar icon using the default app icon.
- Added tray menu items:
  - `Open GitHub Radar`
  - `Refresh`
  - `Quit`
- Left-clicking the tray icon opens and focuses the main window.
- `Open GitHub Radar` opens and focuses the main window.
- `Refresh` writes a placeholder log message only.
- `Quit` exits the app.
- Set the main window size to `420x620`.
- Set the main window to start hidden.
- Closing the main window now hides it instead of exiting the app.

### Commands run
- `npm run typecheck`
- `npm run tauri dev`
- `git status`
- `git diff`

### Validation
- `npm run typecheck`: passed.
- `npm run tauri dev`: passed; app compiled and launched.
- `git status`: passed.
- `git diff`: passed.

### Files changed
- `src-tauri/Cargo.toml`
- `src-tauri/src/lib.rs`
- `src-tauri/tauri.conf.json`
- `DEVLOG.md`

### Status
- Tray/menu bar implementation compiled successfully.
- No database, GitHub API, rankings, AI summaries, or frontend UI changes were added.
- Ready to enter Phase 3 after user approval.

### Open issues
- Tray visibility and click behavior require manual visual confirmation in the running desktop session.

## 2026-05-19 — Phase 3: SQLite database module

### Completed
- Added Tauri SQL plugin with SQLite support.
- Added SQL permissions for loading, selecting, and executing database statements.
- Added database initialization on app bootstrap.
- Added local SQLite schema creation for:
  - `repositories`
  - `repo_snapshots`
  - `repo_rankings`
  - `saved_repositories`
  - `ignored_repositories`
  - `settings`
- Added TypeScript types for repositories, snapshots, rankings, and settings.
- Added database service functions:
  - `initDatabase()`
  - `saveRepository()`
  - `getRepositoryByFullName()`
  - `saveSnapshot()`
  - `getSnapshots()`
  - `saveRanking()`
  - `getRankings()`
  - `saveRepositoryToFavorites()`
  - `ignoreRepository()`
  - `getSetting()`
  - `updateSetting()`
- Stored repository `topics` as a JSON string.
- Added error handling around database operations.

### Commands run
- `npm install @tauri-apps/plugin-sql`
- `npm run typecheck`
- `npm run tauri dev`
- `git status`
- `git diff`

### Validation
- `npm run typecheck`: passed.
- `npm run tauri dev`: passed; SQLite plugin compiled and app launched.
- `git status`: passed.
- `git diff`: passed.

### Files changed
- `package.json`
- `package-lock.json`
- `src-tauri/Cargo.toml`
- `src-tauri/Cargo.lock`
- `src-tauri/capabilities/default.json`
- `src-tauri/src/lib.rs`
- `src/main.tsx`
- `src/services/database.ts`
- `src/types/repository.ts`
- `src/types/ranking.ts`
- `src/types/settings.ts`
- `DEVLOG.md`

### Status
- Database initializes when the app starts.
- No GitHub API, ranking calculation, frontend business UI, or AI summary logic was added.
- Ready to enter Phase 4 after user approval.

### Open issues
- No known blockers.
