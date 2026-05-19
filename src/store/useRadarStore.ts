import { create } from "zustand";
import { openUrl } from "@tauri-apps/plugin-opener";
import {
  getRankedRepositories,
  getSavedRepositories,
  ignoreRepository,
  saveRepositoryToFavorites,
} from "../services/database";
import { fetchAndSaveRepositories } from "../services/github";
import { calculateAllRankings, createTodaySnapshot } from "../services/ranking";
import { getGitHubToken, updateGitHubToken } from "../services/settings";
import type { RankedRepository } from "../types/repository";
import type { RadarTab } from "../types/ui";

type RadarState = {
  activeTab: RadarTab;
  repositories: RankedRepository[];
  searchQuery: string;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  lastUpdated: string | null;
  isSettingsOpen: boolean;
  isSavingSettings: boolean;
  githubToken: string;
  setActiveTab: (tab: RadarTab) => Promise<void>;
  setSearchQuery: (query: string) => void;
  loadCurrentTab: () => Promise<void>;
  refresh: () => Promise<void>;
  saveRepository: (repoId: number) => Promise<void>;
  ignoreRepository: (repoId: number) => Promise<void>;
  openRepository: (url: string) => Promise<void>;
  openSettings: () => Promise<void>;
  closeSettings: () => void;
  setGitHubToken: (token: string) => void;
  saveGitHubToken: () => Promise<void>;
};

export const useRadarStore = create<RadarState>((set, get) => ({
  activeTab: "today",
  repositories: [],
  searchQuery: "",
  isLoading: false,
  isRefreshing: false,
  error: null,
  lastUpdated: null,
  isSettingsOpen: false,
  isSavingSettings: false,
  githubToken: "",

  setActiveTab: async (tab) => {
    set({ activeTab: tab });
    await get().loadCurrentTab();
  },

  setSearchQuery: (query) => set({ searchQuery: query }),

  loadCurrentTab: async () => {
    set({ isLoading: true, error: null });

    try {
      const { activeTab } = get();
      const repositories = activeTab === "saved" ? await getSavedRepositories() : await getRankedRepositories(activeTab);
      set({ repositories, isLoading: false });
    } catch (error) {
      set({ error: getErrorMessage(error), isLoading: false });
    }
  },

  refresh: async () => {
    set({ isRefreshing: true, error: null });

    try {
      await fetchAndSaveRepositories();
      await createTodaySnapshot();
      await calculateAllRankings();
      await get().loadCurrentTab();
      set({ lastUpdated: new Date().toISOString(), isRefreshing: false });
    } catch (error) {
      set({ error: getErrorMessage(error), isRefreshing: false });
    }
  },

  saveRepository: async (repoId) => {
    await saveRepositoryToFavorites(repoId);
  },

  ignoreRepository: async (repoId) => {
    await ignoreRepository(repoId);
    set({ repositories: get().repositories.filter((repository) => repository.id !== repoId) });
  },

  openRepository: async (url) => {
    await openUrl(url);
  },

  openSettings: async () => {
    const token = await getGitHubToken();
    set({ githubToken: token ?? "", isSettingsOpen: true });
  },

  closeSettings: () => set({ isSettingsOpen: false }),

  setGitHubToken: (token) => set({ githubToken: token }),

  saveGitHubToken: async () => {
    set({ isSavingSettings: true, error: null });

    try {
      await updateGitHubToken(get().githubToken);
      set({ isSettingsOpen: false, isSavingSettings: false });
    } catch (error) {
      set({ error: getErrorMessage(error), isSavingSettings: false });
    }
  },
}));

export function selectFilteredRepositories(state: RadarState) {
  const query = state.searchQuery.trim().toLowerCase();

  if (!query) {
    return state.repositories;
  }

  return state.repositories.filter((repository) =>
    [
      repository.fullName,
      repository.description ?? "",
      repository.language ?? "",
      repository.topics.join(" "),
    ]
      .join(" ")
      .toLowerCase()
      .includes(query),
  );
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Unknown error";
}
