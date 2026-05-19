export type Repository = {
  id?: number;
  githubId: number;
  fullName: string;
  owner: string;
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  topics: string[];
  license: string | null;
  stars: number;
  forks: number;
  openIssues: number;
  createdAt: string;
  pushedAt: string | null;
  updatedAt: string;
  avatarUrl: string | null;
};

export type RepositoryRecord = Omit<Repository, "topics"> & {
  topics: string;
};

export type RepoSnapshot = {
  id?: number;
  repoId: number;
  stars: number;
  forks: number;
  openIssues: number;
  snapshotDate: string;
};

export type SavedRepository = {
  id?: number;
  repoId: number;
  savedAt: string;
  note: string | null;
};

export type IgnoredRepository = {
  id?: number;
  repoId: number;
  ignoredAt: string;
  reason: string | null;
};

export type RankedRepository = Repository & {
  starGrowth: number | null;
  rank: number | null;
};
