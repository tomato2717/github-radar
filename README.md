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

GitHub Radar reads an optional GitHub token from the local SQLite `settings` table using the key `github_token`.

Without a token, GitHub REST API requests still run but use the lower unauthenticated rate limit.

## MVP Scope

The current MVP includes the desktop shell, local SQLite storage, and GitHub REST API fetching. Ranking calculations, AI summaries, and content generation are intentionally not implemented yet.
