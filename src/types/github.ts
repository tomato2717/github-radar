export type GitHubOwner = {
  login: string;
  avatar_url: string | null;
};

export type GitHubLicense = {
  key: string;
  name: string;
  spdx_id: string | null;
} | null;

export type GitHubRepository = {
  id: number;
  full_name: string;
  owner: GitHubOwner;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  topics?: string[];
  license: GitHubLicense;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  created_at: string;
  pushed_at: string | null;
  updated_at: string;
};

export type GitHubSearchResponse = {
  total_count: number;
  incomplete_results: boolean;
  items: GitHubRepository[];
};

export type SearchRepositoriesParams = {
  query: string;
  sort?: "stars" | "forks" | "help-wanted-issues" | "updated";
  order?: "asc" | "desc";
  perPage?: number;
  page?: number;
};

export type FetchAndSaveResult = {
  fetched: number;
  saved: number;
  rateLimitWarning: boolean;
};
