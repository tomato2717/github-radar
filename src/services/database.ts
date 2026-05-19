import Database from "@tauri-apps/plugin-sql";
import type { RepoRanking, RankingPeriod } from "../types/ranking";
import type { RankedRepository, Repository, RepositoryRecord, RepoSnapshot } from "../types/repository";

const DATABASE_URL = "sqlite:github-radar.db";

let database: Database | null = null;

async function getDatabase() {
  if (!database) {
    database = await Database.load(DATABASE_URL);
  }

  return database;
}

function toRepository(record: RepositoryRecord): Repository {
  return {
    ...record,
    topics: JSON.parse(record.topics || "[]") as string[],
  };
}

function toRankedRepository(record: RepositoryRecord & { starGrowth: number | null; rank: number | null }): RankedRepository {
  return {
    ...toRepository(record),
    starGrowth: record.starGrowth,
    rank: record.rank,
  };
}

export async function initDatabase() {
  try {
    const db = await getDatabase();

    await db.execute(`
      CREATE TABLE IF NOT EXISTS repositories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        github_id INTEGER NOT NULL UNIQUE,
        full_name TEXT NOT NULL UNIQUE,
        owner TEXT NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        html_url TEXT NOT NULL,
        language TEXT,
        topics TEXT NOT NULL DEFAULT '[]',
        license TEXT,
        stars INTEGER NOT NULL DEFAULT 0,
        forks INTEGER NOT NULL DEFAULT 0,
        open_issues INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        pushed_at TEXT,
        updated_at TEXT NOT NULL,
        avatar_url TEXT
      )
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS repo_snapshots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        repo_id INTEGER NOT NULL,
        stars INTEGER NOT NULL DEFAULT 0,
        forks INTEGER NOT NULL DEFAULT 0,
        open_issues INTEGER NOT NULL DEFAULT 0,
        snapshot_date TEXT NOT NULL,
        UNIQUE(repo_id, snapshot_date),
        FOREIGN KEY(repo_id) REFERENCES repositories(id) ON DELETE CASCADE
      )
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS repo_rankings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        repo_id INTEGER NOT NULL,
        period TEXT NOT NULL,
        star_growth INTEGER,
        rank INTEGER NOT NULL,
        calculated_at TEXT NOT NULL,
        UNIQUE(repo_id, period, calculated_at),
        FOREIGN KEY(repo_id) REFERENCES repositories(id) ON DELETE CASCADE
      )
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS saved_repositories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        repo_id INTEGER NOT NULL UNIQUE,
        saved_at TEXT NOT NULL,
        note TEXT,
        FOREIGN KEY(repo_id) REFERENCES repositories(id) ON DELETE CASCADE
      )
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS ignored_repositories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        repo_id INTEGER NOT NULL UNIQUE,
        ignored_at TEXT NOT NULL,
        reason TEXT,
        FOREIGN KEY(repo_id) REFERENCES repositories(id) ON DELETE CASCADE
      )
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      )
    `);
  } catch (error) {
    console.error("Failed to initialize database", error);
    throw error;
  }
}

export async function saveRepository(repository: Repository) {
  try {
    const db = await getDatabase();
    const topics = JSON.stringify(repository.topics);

    await db.execute(
      `
        INSERT INTO repositories (
          github_id,
          full_name,
          owner,
          name,
          description,
          html_url,
          language,
          topics,
          license,
          stars,
          forks,
          open_issues,
          created_at,
          pushed_at,
          updated_at,
          avatar_url
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(full_name) DO UPDATE SET
          github_id = excluded.github_id,
          owner = excluded.owner,
          name = excluded.name,
          description = excluded.description,
          html_url = excluded.html_url,
          language = excluded.language,
          topics = excluded.topics,
          license = excluded.license,
          stars = excluded.stars,
          forks = excluded.forks,
          open_issues = excluded.open_issues,
          created_at = excluded.created_at,
          pushed_at = excluded.pushed_at,
          updated_at = excluded.updated_at,
          avatar_url = excluded.avatar_url
      `,
      [
        repository.githubId,
        repository.fullName,
        repository.owner,
        repository.name,
        repository.description,
        repository.htmlUrl,
        repository.language,
        topics,
        repository.license,
        repository.stars,
        repository.forks,
        repository.openIssues,
        repository.createdAt,
        repository.pushedAt,
        repository.updatedAt,
        repository.avatarUrl,
      ],
    );

    return getRepositoryByFullName(repository.fullName);
  } catch (error) {
    console.error("Failed to save repository", error);
    throw error;
  }
}

export async function getRepositoryByFullName(fullName: string) {
  try {
    const db = await getDatabase();
    const rows = await db.select<RepositoryRecord[]>(
      `
        SELECT
          id,
          github_id as githubId,
          full_name as fullName,
          owner,
          name,
          description,
          html_url as htmlUrl,
          language,
          topics,
          license,
          stars,
          forks,
          open_issues as openIssues,
          created_at as createdAt,
          pushed_at as pushedAt,
          updated_at as updatedAt,
          avatar_url as avatarUrl
        FROM repositories
        WHERE full_name = ?
        LIMIT 1
      `,
      [fullName],
    );

    return rows[0] ? toRepository(rows[0]) : null;
  } catch (error) {
    console.error("Failed to get repository", error);
    throw error;
  }
}

export async function saveSnapshot(snapshot: RepoSnapshot) {
  try {
    const db = await getDatabase();

    await db.execute(
      `
        INSERT INTO repo_snapshots (repo_id, stars, forks, open_issues, snapshot_date)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(repo_id, snapshot_date) DO UPDATE SET
          stars = excluded.stars,
          forks = excluded.forks,
          open_issues = excluded.open_issues
      `,
      [snapshot.repoId, snapshot.stars, snapshot.forks, snapshot.openIssues, snapshot.snapshotDate],
    );
  } catch (error) {
    console.error("Failed to save snapshot", error);
    throw error;
  }
}

export async function getSnapshots(repoId: number) {
  try {
    const db = await getDatabase();

    return db.select<RepoSnapshot[]>(
      `
        SELECT
          id,
          repo_id as repoId,
          stars,
          forks,
          open_issues as openIssues,
          snapshot_date as snapshotDate
        FROM repo_snapshots
        WHERE repo_id = ?
        ORDER BY snapshot_date DESC
      `,
      [repoId],
    );
  } catch (error) {
    console.error("Failed to get snapshots", error);
    throw error;
  }
}

export async function getRepositories() {
  try {
    const db = await getDatabase();
    const rows = await db.select<RepositoryRecord[]>(`
      SELECT
        id,
        github_id as githubId,
        full_name as fullName,
        owner,
        name,
        description,
        html_url as htmlUrl,
        language,
        topics,
        license,
        stars,
        forks,
        open_issues as openIssues,
        created_at as createdAt,
        pushed_at as pushedAt,
        updated_at as updatedAt,
        avatar_url as avatarUrl
      FROM repositories
    `);

    return rows.map(toRepository);
  } catch (error) {
    console.error("Failed to get repositories", error);
    throw error;
  }
}

export async function getSnapshotByDate(repoId: number, snapshotDate: string) {
  try {
    const db = await getDatabase();
    const rows = await db.select<RepoSnapshot[]>(
      `
        SELECT
          id,
          repo_id as repoId,
          stars,
          forks,
          open_issues as openIssues,
          snapshot_date as snapshotDate
        FROM repo_snapshots
        WHERE repo_id = ? AND snapshot_date = ?
        LIMIT 1
      `,
      [repoId, snapshotDate],
    );

    return rows[0] ?? null;
  } catch (error) {
    console.error("Failed to get snapshot by date", error);
    throw error;
  }
}

export async function clearRankings(period: RankingPeriod) {
  try {
    const db = await getDatabase();
    await db.execute("DELETE FROM repo_rankings WHERE period = ?", [period]);
  } catch (error) {
    console.error("Failed to clear rankings", error);
    throw error;
  }
}

export async function saveRanking(ranking: RepoRanking) {
  try {
    const db = await getDatabase();

    await db.execute(
      `
        INSERT INTO repo_rankings (repo_id, period, star_growth, rank, calculated_at)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(repo_id, period, calculated_at) DO UPDATE SET
          star_growth = excluded.star_growth,
          rank = excluded.rank
      `,
      [ranking.repoId, ranking.period, ranking.starGrowth, ranking.rank, ranking.calculatedAt],
    );
  } catch (error) {
    console.error("Failed to save ranking", error);
    throw error;
  }
}

export async function getRankings(period: RankingPeriod) {
  try {
    const db = await getDatabase();

    return db.select<RepoRanking[]>(
      `
        SELECT
          id,
          repo_id as repoId,
          period,
          star_growth as starGrowth,
          rank,
          calculated_at as calculatedAt
        FROM repo_rankings
        WHERE period = ?
        ORDER BY rank ASC
      `,
      [period],
    );
  } catch (error) {
    console.error("Failed to get rankings", error);
    throw error;
  }
}

export async function getRankedRepositories(period: RankingPeriod) {
  try {
    const db = await getDatabase();
    const rows = await db.select<Array<RepositoryRecord & { starGrowth: number | null; rank: number | null }>>(
      `
        SELECT
          repositories.id,
          repositories.github_id as githubId,
          repositories.full_name as fullName,
          repositories.owner,
          repositories.name,
          repositories.description,
          repositories.html_url as htmlUrl,
          repositories.language,
          repositories.topics,
          repositories.license,
          repositories.stars,
          repositories.forks,
          repositories.open_issues as openIssues,
          repositories.created_at as createdAt,
          repositories.pushed_at as pushedAt,
          repositories.updated_at as updatedAt,
          repositories.avatar_url as avatarUrl,
          repo_rankings.star_growth as starGrowth,
          repo_rankings.rank as rank
        FROM repo_rankings
        JOIN repositories ON repositories.id = repo_rankings.repo_id
        LEFT JOIN ignored_repositories ON ignored_repositories.repo_id = repositories.id
        WHERE repo_rankings.period = ? AND ignored_repositories.id IS NULL
        ORDER BY repo_rankings.rank ASC
      `,
      [period],
    );

    return rows.map(toRankedRepository);
  } catch (error) {
    console.error("Failed to get ranked repositories", error);
    throw error;
  }
}

export async function getSavedRepositories() {
  try {
    const db = await getDatabase();
    const rows = await db.select<Array<RepositoryRecord & { starGrowth: number | null; rank: number | null }>>(`
      SELECT
        repositories.id,
        repositories.github_id as githubId,
        repositories.full_name as fullName,
        repositories.owner,
        repositories.name,
        repositories.description,
        repositories.html_url as htmlUrl,
        repositories.language,
        repositories.topics,
        repositories.license,
        repositories.stars,
        repositories.forks,
        repositories.open_issues as openIssues,
        repositories.created_at as createdAt,
        repositories.pushed_at as pushedAt,
        repositories.updated_at as updatedAt,
        repositories.avatar_url as avatarUrl,
        NULL as starGrowth,
        NULL as rank
      FROM saved_repositories
      JOIN repositories ON repositories.id = saved_repositories.repo_id
      LEFT JOIN ignored_repositories ON ignored_repositories.repo_id = repositories.id
      WHERE ignored_repositories.id IS NULL
      ORDER BY saved_repositories.saved_at DESC
    `);

    return rows.map(toRankedRepository);
  } catch (error) {
    console.error("Failed to get saved repositories", error);
    throw error;
  }
}

export async function saveRepositoryToFavorites(repoId: number, note: string | null = null) {
  try {
    const db = await getDatabase();

    await db.execute(
      `
        INSERT INTO saved_repositories (repo_id, saved_at, note)
        VALUES (?, ?, ?)
        ON CONFLICT(repo_id) DO UPDATE SET
          saved_at = excluded.saved_at,
          note = excluded.note
      `,
      [repoId, new Date().toISOString(), note],
    );
  } catch (error) {
    console.error("Failed to save repository to favorites", error);
    throw error;
  }
}

export async function ignoreRepository(repoId: number, reason: string | null = null) {
  try {
    const db = await getDatabase();

    await db.execute(
      `
        INSERT INTO ignored_repositories (repo_id, ignored_at, reason)
        VALUES (?, ?, ?)
        ON CONFLICT(repo_id) DO UPDATE SET
          ignored_at = excluded.ignored_at,
          reason = excluded.reason
      `,
      [repoId, new Date().toISOString(), reason],
    );
  } catch (error) {
    console.error("Failed to ignore repository", error);
    throw error;
  }
}

export async function getSetting(key: string) {
  try {
    const db = await getDatabase();
    const rows = await db.select<Array<{ value: string }>>(
      "SELECT value FROM settings WHERE key = ? LIMIT 1",
      [key],
    );

    return rows[0]?.value ?? null;
  } catch (error) {
    console.error("Failed to get setting", error);
    throw error;
  }
}

export async function updateSetting(key: string, value: string) {
  try {
    const db = await getDatabase();

    await db.execute(
      `
        INSERT INTO settings (key, value)
        VALUES (?, ?)
        ON CONFLICT(key) DO UPDATE SET value = excluded.value
      `,
      [key, value],
    );
  } catch (error) {
    console.error("Failed to update setting", error);
    throw error;
  }
}
