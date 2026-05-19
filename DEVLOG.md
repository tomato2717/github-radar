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

## 2026-05-19 — Phase 4: GitHub REST API fetching

### Completed
- Added GitHub REST API types.
- Added settings helper for reading and updating the optional GitHub token from the SQLite `settings` table.
- Added GitHub repository search using the REST API search endpoint.
- Added default candidate queries:
  - `stars:>100 pushed:>recent 30 days`
  - `language:TypeScript stars:>100`
  - `language:Python stars:>100`
  - `language:Go stars:>100`
  - `language:Rust stars:>100`
  - `topic:ai`
  - `topic:llm`
  - `topic:agent`
  - `topic:mcp`
- Added `fetchTrendingCandidates()`.
- Added `fetchAIRepositories()`.
- Added `fetchNewRisingRepositories()`.
- Added `normalizeRepository()`.
- Added `fetchAndSaveRepositories()` to save normalized repositories into SQLite.
- Added a short request interval and five-minute in-memory response cache.
- Added unauthenticated rate-limit warning when no GitHub token is configured.
- Updated README with GitHub token configuration notes.

### Commands run
- `npm run typecheck`
- `npm run tauri dev`
- `git status`
- `git diff`

### Validation
- `npm run typecheck`: passed.
- `npm run tauri dev`: passed; app launched with the new GitHub API module present.
- `git status`: passed.
- `git diff`: passed.

### Files changed
- `README.md`
- `src/services/github.ts`
- `src/services/settings.ts`
- `src/types/github.ts`
- `DEVLOG.md`

### Status
- GitHub Token is supported through the local `settings` table key `github_token`.
- Fetched repositories can be normalized and saved to the `repositories` table.
- No ranking calculation, AI summary, frontend business UI, or content creation logic was added.
- Ready to enter Phase 5 after user approval.

### Open issues
- GitHub API fetching is implemented as a service but not yet wired to a UI action.

## 2026-05-19 — Phase 5: Star snapshots and ranking calculation

### Completed
- Added ranking periods `ai` and `new`.
- Added database query helpers:
  - `getRepositories()`
  - `getSnapshotByDate()`
  - `clearRankings()`
- Added `src/services/ranking.ts`.
- Implemented ranking functions:
  - `createTodaySnapshot()`
  - `calculateDailyRanking()`
  - `calculateWeeklyRanking()`
  - `calculateMonthlyRanking()`
  - `calculateAIRanking()`
  - `calculateNewRisingRanking()`
  - `calculateAllRankings()`
- Daily, weekly, and monthly growth use real snapshots only.
- Missing historical snapshots produce `null` star growth for N/A display later.
- AI ranking filters by name, description, and topics keywords.
- New & Rising filters repositories created within 90 days with more than 100 stars and positive historical growth.
- Ranking results are written to `repo_rankings`.

### Commands run
- `npm run typecheck`
- `npm run tauri dev`
- `git status`
- `git diff`

### Validation
- `npm run typecheck`: passed.
- `npm run tauri dev`: passed; app launched with ranking service present.
- `git status`: passed.
- `git diff`: passed.

### Files changed
- `src/services/database.ts`
- `src/services/ranking.ts`
- `src/types/ranking.ts`
- `DEVLOG.md`

### Status
- No fake historical growth is generated.
- Ranking calculations write to `repo_rankings`.
- No UI, AI summary, tray logic, or GitHub fetch rule changes were added.
- Ready to enter Phase 6 after user approval.

### Open issues
- Ranking service is not yet wired to UI or refresh actions.

## 2026-05-19 — Phase 6: Frontend ranking UI

### Completed
- Added Zustand for UI state management.
- Added UI types for radar tabs.
- Added ranked repository type for combining repository data with ranking metadata.
- Added database UI query helpers:
  - `getRankedRepositories()`
  - `getSavedRepositories()`
- Added components:
  - `AppShell`
  - `TabBar`
  - `SearchBar`
  - `RepoCard`
  - `RepoList`
  - `EmptyState`
  - `LoadingState`
  - `SettingsModal`
- Replaced the placeholder homepage with a 420x620 dark dashboard shell.
- Added Today / Week / Month / AI / New / Saved tabs.
- Added search by repository name, description, language, and topics.
- Connected Refresh to:
  - `fetchAndSaveRepositories()`
  - `createTodaySnapshot()`
  - `calculateAllRankings()`
  - current tab reload
- Connected Open GitHub to the Tauri opener plugin.
- Connected Save to `saved_repositories`.
- Connected Ignore to `ignored_repositories` and hides ignored items from the list.
- Added Settings modal for storing the GitHub token in the local settings table.
- Displays `N/A` when `starGrowth` is `null`.

### Commands run
- `npm install zustand`
- `npm run typecheck`
- `npm run tauri dev`
- `git status`
- `git diff`

### Validation
- `npm run typecheck`: passed.
- `npm run tauri dev`: passed; app launched with the new UI.
- `git status`: passed.
- `git diff`: passed.

### Files changed
- `package.json`
- `package-lock.json`
- `src/App.tsx`
- `src/App.css`
- `src/components/AppShell.tsx`
- `src/components/TabBar.tsx`
- `src/components/SearchBar.tsx`
- `src/components/RepoCard.tsx`
- `src/components/RepoList.tsx`
- `src/components/EmptyState.tsx`
- `src/components/LoadingState.tsx`
- `src/components/SettingsModal.tsx`
- `src/store/useRadarStore.ts`
- `src/types/ui.ts`
- `src/types/repository.ts`
- `src/services/database.ts`
- `DEVLOG.md`

### Status
- Core ranking UI is connected to real services.
- AI summary and content creation remain intentionally unimplemented.
- Ready to enter Phase 7 after user approval.

### Open issues
- Tray Refresh still logs a placeholder and is not wired to the UI refresh pipeline.
- Full visual interaction still needs manual confirmation in the desktop window.

## 2026-05-19 — Phase 7: GitHub Token settings

### Completed
- Confirmed GitHub Token input exists in `SettingsModal`.
- Added settings save loading state.
- GitHub Token is read from the local `settings` table when opening Settings.
- GitHub Token is saved to the local `settings` table with key `github_token`.
- GitHub REST API requests automatically use the saved token when present.
- Settings modal now shows the warning: `未配置 Token，GitHub API 请求额度较低。`
- README now documents that the token is local-only and is not printed in logs.

### Commands run
- `npm run typecheck`
- `npm run tauri dev`
- `git status`
- `git diff`

### Validation
- `npm run typecheck`: passed.
- `npm run tauri dev`: passed; app launched with Token settings changes.
- `git status`: passed.
- `git diff`: passed.

### Files changed
- `README.md`
- `src/components/AppShell.tsx`
- `src/components/SettingsModal.tsx`
- `src/store/useRadarStore.ts`
- `DEVLOG.md`

### Status
- Token can be saved locally.
- GitHub API reads and uses the saved token.
- No OpenAI settings, AI summaries, account system, ranking algorithm changes, or cloud sync were added.
- Ready to enter Phase 8 after user approval.

### Open issues
- No known blockers.

## 2026-05-19 — Phase 8: MVP core flow test and minimal fixes

### Completed
- Verified the app starts with `npm run tauri dev`.
- Verified Tauri tray/window code paths are present:
  - tray icon creation
  - left-click opens the main window
  - close hides the window with `prevent_close()`
  - `Quit` exits the app
- Verified local SQLite database is created under app support data.
- Verified tables exist:
  - `repositories`
  - `repo_snapshots`
  - `repo_rankings`
  - `saved_repositories`
  - `ignored_repositories`
  - `settings`
- Verified GitHub Token settings code path reads and writes the local `settings` table.
- Verified Refresh UI path connects GitHub API fetch, ranking calculation, and current tab reload.
- Verified Save, Ignore, and Open GitHub buttons are connected to real services.
- Verified `N/A` display path is used when `starGrowth` is `null`.

### Minimal fixes
- Removed duplicate `createTodaySnapshot()` call from the Refresh path because `calculateAllRankings()` already creates today's snapshot.
- Changed GitHub candidate queries from concurrent `Promise.all` requests to sequential requests so the request interval is respected.

### Commands run
- `npm run typecheck`
- `npm run tauri dev`
- `git status`
- `git diff`
- `sqlite3 ~/Library/Application Support/com.mac.github-radar/github-radar.db .tables`
- SQLite row-count query for MVP tables.

### Validation
- `npm run typecheck`: passed.
- `npm run tauri dev`: passed.
- `git status`: passed.
- `git diff`: passed.
- SQLite schema exists.

### Files changed
- `src/services/github.ts`
- `src/store/useRadarStore.ts`
- `DEVLOG.md`

### Status
- Core code path is wired: GitHub API → SQLite → Snapshot → Ranking → UI.
- No fake historical growth is generated; first-run historical growth remains `N/A`.
- No AI summary, content creation, new feature, or large refactor was added.
- Ready to enter Phase 9 after user approval.

### Open issues
- Database row counts are currently zero until the user triggers Refresh in the desktop UI or provides a token and refreshes.
- Manual visual confirmation is still needed for tray icon visibility, click-to-open, close-to-hide, Quit, Save, Ignore, and Open GitHub in the desktop session.

## 2026-05-19 — Phase 9: README and project documentation

### Completed
- Expanded README with:
  - project introduction
  - feature list
  - technical stack
  - dependency installation
  - local startup instructions
  - GitHub Token configuration
  - development commands
  - build/package command
  - FAQ
  - roadmap
- Added `.env.example` documenting the optional GitHub token reference.
- Reviewed package scripts; no script changes were needed.

### Commands run
- `npm run typecheck`
- `git status`
- `git diff`

### Validation
- `npm run typecheck`: passed.
- `git status`: passed.
- `git diff`: passed.

### Files changed
- `README.md`
- `.env.example`
- `DEVLOG.md`

### Status
- Documentation is ready for MVP handoff.
- No business code, UI, database schema, or feature logic was changed.
- Ready to enter Phase 10 after user approval.

### Open issues
- No known blockers.

## 2026-05-19 — Phase 10: Packaging configuration

### Completed
- Set the Tauri product name to `GitHub Radar`.
- Updated the bundle identifier to `com.githubradar.desktop`.
- Kept the existing Tauri icon configuration using `src-tauri/icons/`.
- Updated Rust package metadata with the app description and author.
- Added the project description to `package.json`.
- Expanded README packaging notes for macOS and Windows artifacts.
- Confirmed macOS release packaging generates both `.app` and `.dmg` artifacts.

### Commands run
- `npm run typecheck`
- `npm run tauri build`
- `git status`
- `git diff`

### Validation
- `npm run typecheck`: passed.
- `npm run tauri build`: passed.
- macOS `.app` bundle created at `src-tauri/target/release/bundle/macos/GitHub Radar.app`.
- macOS `.dmg` installer created at `src-tauri/target/release/bundle/dmg/GitHub Radar_0.1.0_aarch64.dmg`.
- `git status`: passed.
- `git diff`: passed.

### Files changed
- `README.md`
- `package.json`
- `src-tauri/Cargo.toml`
- `src-tauri/tauri.conf.json`
- `DEVLOG.md`

### Status
- Packaging configuration is ready for macOS release builds.
- Windows packaging remains configured through Tauri bundle targets and should be built on Windows.
- No business code, database schema, ranking logic, or AI functionality was changed.

### Open issues
- No known blockers.

## 2026-05-19 — Phase 11: Language switching

### Completed
- Added a lightweight local i18n module for English and Simplified Chinese.
- Added language persistence using the existing SQLite `settings` table with key `language`.
- Added Zustand language state and actions.
- Added a language selector to Settings.
- Translated visible MVP UI text for:
  - app header and refresh/settings buttons
  - tabs
  - search placeholder
  - empty state
  - repository cards
  - settings modal
- Updated date and compact number formatting to use the selected language locale.
- Updated README to mention language switching.

### Commands run
- `npm run typecheck`
- `npm run tauri dev`
- `git status`
- `git diff`

### Validation
- `npm run typecheck`: passed.
- `npm run tauri dev`: passed; app compiled and launched in a bounded validation run.
- `git status`: passed.
- `git diff`: passed.

### Files changed
- `README.md`
- `DEVLOG.md`
- `src/i18n/index.ts`
- `src/services/settings.ts`
- `src/store/useRadarStore.ts`
- `src/types/ui.ts`
- `src/components/AppShell.tsx`
- `src/components/TabBar.tsx`
- `src/components/SearchBar.tsx`
- `src/components/RepoList.tsx`
- `src/components/RepoCard.tsx`
- `src/components/EmptyState.tsx`
- `src/components/SettingsModal.tsx`

### Status
- Language can be switched from Settings and persists locally.
- No database schema, GitHub API, ranking logic, AI functionality, or packaging config was changed.

### Open issues
- Manual visual confirmation in the desktop window is still pending.
