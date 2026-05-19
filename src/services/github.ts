import { saveRepository } from "./database";
import { getGitHubToken } from "./settings";
import type {
  FetchAndSaveResult,
  GitHubRepository,
  GitHubSearchResponse,
  SearchRepositoriesParams,
} from "../types/github";
import type { Repository } from "../types/repository";

const GITHUB_API_BASE_URL = "https://api.github.com";
const REQUEST_INTERVAL_MS = 1_200;
const DEFAULT_PER_PAGE = 30;
const DEFAULT_QUERIES = [
  `stars:>100 pushed:>${getDateDaysAgo(30)}`,
  "language:TypeScript stars:>100",
  "language:Python stars:>100",
  "language:Go stars:>100",
  "language:Rust stars:>100",
  "topic:ai",
  "topic:llm",
  "topic:agent",
  "topic:mcp",
];

let lastRequestAt = 0;
const responseCache = new Map<string, { expiresAt: number; data: GitHubSearchResponse }>();

function getDateDaysAgo(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
}

function sleep(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function waitForRequestSlot() {
  const elapsed = Date.now() - lastRequestAt;

  if (elapsed < REQUEST_INTERVAL_MS) {
    await sleep(REQUEST_INTERVAL_MS - elapsed);
  }

  lastRequestAt = Date.now();
}

function buildSearchUrl(params: SearchRepositoriesParams) {
  const url = new URL(`${GITHUB_API_BASE_URL}/search/repositories`);
  url.searchParams.set("q", params.query);
  url.searchParams.set("sort", params.sort ?? "stars");
  url.searchParams.set("order", params.order ?? "desc");
  url.searchParams.set("per_page", String(params.perPage ?? DEFAULT_PER_PAGE));
  url.searchParams.set("page", String(params.page ?? 1));
  return url;
}

async function getHeaders() {
  const token = await getGitHubToken();

  if (!token) {
    console.warn("GitHub token is not configured. API requests will use the lower unauthenticated rate limit.");
  }

  return {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function searchRepositories(params: SearchRepositoriesParams) {
  const url = buildSearchUrl(params);
  const cacheKey = url.toString();
  const cached = responseCache.get(cacheKey);

  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  try {
    await waitForRequestSlot();

    const response = await fetch(url, {
      headers: await getHeaders(),
    });

    if (!response.ok) {
      throw new Error(`GitHub API request failed: ${response.status} ${response.statusText}`);
    }

    const data = (await response.json()) as GitHubSearchResponse;
    responseCache.set(cacheKey, {
      data,
      expiresAt: Date.now() + 5 * 60 * 1000,
    });

    return data;
  } catch (error) {
    console.error("Failed to search GitHub repositories", error);
    throw error;
  }
}

export async function fetchTrendingCandidates() {
  const results: GitHubSearchResponse[] = [];

  for (const query of DEFAULT_QUERIES) {
    results.push(await searchRepositories({ query, sort: "stars", order: "desc" }));
  }

  return dedupeGitHubRepositories(results.flatMap((result) => result.items));
}

export async function fetchAIRepositories() {
  const results: GitHubSearchResponse[] = [];

  for (const query of ["topic:ai", "topic:llm", "topic:agent", "topic:mcp"]) {
    results.push(await searchRepositories({ query, sort: "stars", order: "desc" }));
  }

  return dedupeGitHubRepositories(results.flatMap((result) => result.items));
}

export async function fetchNewRisingRepositories() {
  const createdAfter = getDateDaysAgo(30);
  const result = await searchRepositories({
    query: `created:>${createdAfter} stars:>20`,
    sort: "stars",
    order: "desc",
  });

  return dedupeGitHubRepositories(result.items);
}

export function normalizeRepository(githubRepo: GitHubRepository): Repository {
  return {
    githubId: githubRepo.id,
    fullName: githubRepo.full_name,
    owner: githubRepo.owner.login,
    name: githubRepo.name,
    description: githubRepo.description,
    htmlUrl: githubRepo.html_url,
    language: githubRepo.language,
    topics: githubRepo.topics ?? [],
    license: githubRepo.license?.spdx_id ?? githubRepo.license?.key ?? null,
    stars: githubRepo.stargazers_count,
    forks: githubRepo.forks_count,
    openIssues: githubRepo.open_issues_count,
    createdAt: githubRepo.created_at,
    pushedAt: githubRepo.pushed_at,
    updatedAt: githubRepo.updated_at,
    avatarUrl: githubRepo.owner.avatar_url,
  };
}

export async function fetchAndSaveRepositories(): Promise<FetchAndSaveResult> {
  const token = await getGitHubToken();
  const repositories = await fetchTrendingCandidates();
  let saved = 0;

  for (const repository of repositories) {
    await saveRepository(normalizeRepository(repository));
    saved += 1;
  }

  return {
    fetched: repositories.length,
    saved,
    rateLimitWarning: !token,
  };
}

function dedupeGitHubRepositories(repositories: GitHubRepository[]) {
  return Array.from(new Map(repositories.map((repository) => [repository.full_name, repository])).values());
}
