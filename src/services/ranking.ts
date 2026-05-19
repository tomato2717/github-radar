import {
  clearRankings,
  getRepositories,
  getSnapshotByDate,
  saveRanking,
  saveSnapshot,
} from "./database";
import type { RankingPeriod, RepoRanking } from "../types/ranking";
import type { Repository } from "../types/repository";

const AI_KEYWORDS = ["ai", "agent", "llm", "rag", "mcp", "automation", "copilot", "code-agent"];

function formatDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function daysAgo(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return formatDate(date);
}

export async function createTodaySnapshot() {
  const repositories = await getRepositories();
  const snapshotDate = formatDate(new Date());

  for (const repository of repositories) {
    if (!repository.id) {
      continue;
    }

    await saveSnapshot({
      repoId: repository.id,
      stars: repository.stars,
      forks: repository.forks,
      openIssues: repository.openIssues,
      snapshotDate,
    });
  }
}

export function calculateDailyRanking() {
  return calculateGrowthRanking("today", 1);
}

export function calculateWeeklyRanking() {
  return calculateGrowthRanking("week", 7);
}

export function calculateMonthlyRanking() {
  return calculateGrowthRanking("month", 30);
}

export async function calculateAIRanking() {
  const repositories = (await getRepositories()).filter(isAIRepository);
  await writeRepositoryRanking("ai", repositories, 7, (repository, growth) => growth !== null || repository.stars > 100);
}

export async function calculateNewRisingRanking() {
  const repositories = (await getRepositories()).filter(isNewRisingCandidate);
  await writeRepositoryRanking("new", repositories, 7, (_repository, growth) => growth !== null && growth > 0);
}

export async function calculateAllRankings() {
  await createTodaySnapshot();
  await calculateDailyRanking();
  await calculateWeeklyRanking();
  await calculateMonthlyRanking();
  await calculateAIRanking();
  await calculateNewRisingRanking();
}

async function calculateGrowthRanking(period: RankingPeriod, days: number) {
  const repositories = await getRepositories();
  await writeRepositoryRanking(period, repositories, days, () => true);
}

async function writeRepositoryRanking(
  period: RankingPeriod,
  repositories: Repository[],
  historyDays: number,
  include: (repository: Repository, growth: number | null) => boolean,
) {
  await clearRankings(period);

  const today = formatDate(new Date());
  const historicalDate = daysAgo(historyDays);
  const rows = await Promise.all(
    repositories.map(async (repository) => {
      if (!repository.id) {
        return null;
      }

      const todaySnapshot = await getSnapshotByDate(repository.id, today);
      const historicalSnapshot = await getSnapshotByDate(repository.id, historicalDate);
      const currentStars = todaySnapshot?.stars ?? repository.stars;
      const starGrowth = historicalSnapshot ? currentStars - historicalSnapshot.stars : null;

      if (!include(repository, starGrowth)) {
        return null;
      }

      return {
        repoId: repository.id,
        starGrowth,
      };
    }),
  );

  const rankings = rows
    .filter((row): row is { repoId: number; starGrowth: number | null } => row !== null)
    .sort((a, b) => (b.starGrowth ?? -1) - (a.starGrowth ?? -1));

  for (const [index, ranking] of rankings.entries()) {
    const repoRanking: RepoRanking = {
      repoId: ranking.repoId,
      period,
      starGrowth: ranking.starGrowth,
      rank: index + 1,
      calculatedAt: new Date().toISOString(),
    };

    await saveRanking(repoRanking);
  }
}

function isAIRepository(repository: Repository) {
  const searchableText = [repository.name, repository.description ?? "", ...repository.topics]
    .join(" ")
    .toLowerCase();

  return AI_KEYWORDS.some((keyword) => searchableText.includes(keyword));
}

function isNewRisingCandidate(repository: Repository) {
  const createdAt = new Date(repository.createdAt).getTime();
  const ninetyDaysAgo = Date.now() - 90 * 24 * 60 * 60 * 1000;

  return createdAt >= ninetyDaysAgo && repository.stars > 100;
}
