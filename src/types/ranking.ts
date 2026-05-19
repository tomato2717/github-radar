export type RankingPeriod = "today" | "week" | "month";

export type RepoRanking = {
  id?: number;
  repoId: number;
  period: RankingPeriod;
  starGrowth: number | null;
  rank: number;
  calculatedAt: string;
};
