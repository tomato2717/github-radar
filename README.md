# GitHub Radar

GitHub Radar is a desktop menu bar / system tray app for tracking GitHub repositories with fast Star growth.

## Stack

- Tauri v2
- React
- TypeScript
- Tailwind CSS

## Development

```bash
npm install
npm run typecheck
npm run tauri dev
```

## GitHub Token

Open Settings in the app window and paste a GitHub personal access token to increase GitHub REST API request limits.

GitHub Radar stores the token only in the local SQLite `settings` table using the key `github_token`. The token is not uploaded or printed in logs.

Without a token, GitHub REST API requests still run but the app shows that the unauthenticated request limit is lower.

## MVP Scope

The current MVP includes the desktop shell, local SQLite storage, and GitHub REST API fetching. Ranking calculations, AI summaries, and content generation are intentionally not implemented yet.
