import { useEffect } from "react";
import { LoadingState } from "./LoadingState";
import { RepoList } from "./RepoList";
import { SearchBar } from "./SearchBar";
import { SettingsModal } from "./SettingsModal";
import { TabBar } from "./TabBar";
import { selectFilteredRepositories, useRadarStore } from "../store/useRadarStore";

export function AppShell() {
  const activeTab = useRadarStore((state) => state.activeTab);
  const error = useRadarStore((state) => state.error);
  const githubToken = useRadarStore((state) => state.githubToken);
  const isLoading = useRadarStore((state) => state.isLoading);
  const isRefreshing = useRadarStore((state) => state.isRefreshing);
  const isSettingsOpen = useRadarStore((state) => state.isSettingsOpen);
  const isSavingSettings = useRadarStore((state) => state.isSavingSettings);
  const lastUpdated = useRadarStore((state) => state.lastUpdated);
  const searchQuery = useRadarStore((state) => state.searchQuery);
  const repositories = useRadarStore(selectFilteredRepositories);
  const closeSettings = useRadarStore((state) => state.closeSettings);
  const ignoreRepository = useRadarStore((state) => state.ignoreRepository);
  const loadCurrentTab = useRadarStore((state) => state.loadCurrentTab);
  const openRepository = useRadarStore((state) => state.openRepository);
  const openSettings = useRadarStore((state) => state.openSettings);
  const refresh = useRadarStore((state) => state.refresh);
  const saveGitHubToken = useRadarStore((state) => state.saveGitHubToken);
  const saveRepository = useRadarStore((state) => state.saveRepository);
  const setActiveTab = useRadarStore((state) => state.setActiveTab);
  const setGitHubToken = useRadarStore((state) => state.setGitHubToken);
  const setSearchQuery = useRadarStore((state) => state.setSearchQuery);

  useEffect(() => {
    void loadCurrentTab();
  }, [loadCurrentTab]);

  return (
    <main className="relative flex h-screen w-screen flex-col overflow-hidden bg-[#090a0f] text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.22),transparent_55%)]" />

      <section className="relative z-10 flex min-h-0 flex-1 flex-col p-4">
        <header className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">GitHub Radar</h1>
            <p className="mt-1 text-xs text-slate-500">Last updated {formatLastUpdated(lastUpdated)}</p>
          </div>
          <div className="flex gap-2">
            <button className="rounded-xl bg-violet-400 px-3 py-2 text-xs font-semibold text-slate-950 disabled:opacity-60" disabled={isRefreshing} onClick={refresh} type="button">
              {isRefreshing ? "Refreshing" : "Refresh"}
            </button>
            <button className="rounded-xl border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/10" onClick={openSettings} type="button">
              Settings
            </button>
          </div>
        </header>

        <div className="mt-4 space-y-3">
          <TabBar activeTab={activeTab} onTabChange={(tab) => void setActiveTab(tab)} />
          <SearchBar onChange={setSearchQuery} value={searchQuery} />
        </div>

        {error && <div className="mt-3 rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-xs text-red-200">{error}</div>}

        <div className="mt-4 min-h-0 flex-1 overflow-y-auto pr-1">
          {isLoading ? (
            <LoadingState />
          ) : (
            <RepoList
              onIgnore={(repoId) => void ignoreRepository(repoId)}
              onOpen={(url) => void openRepository(url)}
              onSave={(repoId) => void saveRepository(repoId)}
              repositories={repositories}
            />
          )}
        </div>
      </section>

      <SettingsModal
        isOpen={isSettingsOpen}
        isSaving={isSavingSettings}
        onClose={closeSettings}
        onSave={() => void saveGitHubToken()}
        onTokenChange={setGitHubToken}
        token={githubToken}
      />
    </main>
  );
}

function formatLastUpdated(value: string | null) {
  if (!value) {
    return "never";
  }

  return new Intl.DateTimeFormat("en", {
    hour: "2-digit",
    minute: "2-digit",
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}
