# GitHub Radar

GitHub Radar is a desktop menu bar / system tray app for discovering GitHub repositories with fast Star growth. It fetches candidate repositories from the GitHub REST API, stores them in local SQLite, snapshots Star counts, calculates growth rankings, and displays them in a compact 420x620 dark desktop window.

## Features

- Desktop menu bar / system tray app.
- 420x620 compact ranking window.
- Today / Week / Month / AI / New / Saved tabs.
- GitHub REST API repository discovery.
- Optional GitHub Token support.
- English / Simplified Chinese language switching.
- Local SQLite cache and settings storage.
- Repository Star snapshots.
- Daily, weekly, monthly, AI, and new rising ranking calculations.
- Repository cards with language, stars, forks, growth, and pushed date.
- Search by owner/repo, description, language, and topics.
- Save repositories to favorites.
- Ignore repositories and hide them from lists.
- Open repositories in the browser.
- Shows `N/A` when historical snapshots do not exist.

## Tech Stack

- Tauri v2
- React
- TypeScript
- Tailwind CSS
- SQLite via `@tauri-apps/plugin-sql`
- Zustand
- GitHub REST API

## Install Dependencies

```bash
npm install
```

## Local Development

Start the desktop app:

```bash
npm run tauri dev
```

Run the Vite frontend only:

```bash
npm run dev
```

## Configure GitHub Token

GitHub Radar works without a token, but unauthenticated GitHub API requests have a lower rate limit.

To configure a token:

1. Start the app with `npm run tauri dev`.
2. Open the app window from the tray/menu bar icon.
3. Click `Settings`.
4. Paste a GitHub personal access token.
5. Optionally choose English or Simplified Chinese from the language selector.
6. Click `Save Settings`.

The token is stored only in the local SQLite `settings` table using the key `github_token`. It is not uploaded and should not be printed in logs.

`.env.example` documents the optional token name for local reference, but the app reads the token from SQLite settings.

## Development Commands

```bash
npm run dev          # Start Vite frontend only
npm run typecheck    # Run TypeScript type checks
npm run build        # Typecheck and build frontend
npm run preview      # Preview built frontend
npm run tauri dev    # Start Tauri desktop app
```

## Build / Package

Build the Tauri desktop app for the current platform:

```bash
npm run tauri build
```

macOS builds produce an `.app` bundle and, when supported by the local Tauri toolchain, installer artifacts such as `.dmg` under `src-tauri/target/release/bundle/`.

Windows builds should be run on Windows and can produce installer artifacts such as `.msi` or `.exe` under `src-tauri/target/release/bundle/` depending on the configured Tauri bundle targets.

Current bundle metadata:

- App name: `GitHub Radar`
- Bundle identifier: `com.githubradar.desktop`
- Icons: `src-tauri/icons/`

## FAQ

### Why do rankings show N/A?

GitHub Radar does not fabricate historical Star growth. If yesterday, 7-day, or 30-day snapshots do not exist yet, growth is shown as `N/A`.

### Why is Refresh slow?

Refresh uses GitHub REST API search requests and applies a small delay between requests to avoid excessive API usage.

### Where is data stored?

Repository data, snapshots, rankings, saved repositories, ignored repositories, and settings are stored in local SQLite under the app data directory.

### Does GitHub Radar upload my token?

No. The token is stored locally in SQLite and is only used as an Authorization header for GitHub REST API requests.

### Does the AI tab generate summaries?

No. The MVP only filters AI-related repositories by keywords. AI summaries and content generation are intentionally out of scope.

## Roadmap

- Wire tray menu Refresh to the same refresh pipeline as the UI.
- Add richer refresh progress feedback.
- Improve ranking history views once more snapshots exist.
- Add optional export/import for local data.
- Add AI summaries later, after the MVP ranking workflow is stable.
- Consider packaging polish for macOS and Windows releases.
