import type { Language, translations } from "../i18n";
import type { RankedRepository } from "../types/repository";

type RepoText = typeof translations.en.repo;

type RepoCardProps = {
  repository: RankedRepository;
  language: Language;
  text: RepoText;
  onOpen: (url: string) => void;
  onSave: (repoId: number) => void;
  onIgnore: (repoId: number) => void;
};

export function RepoCard({ repository, language, text, onOpen, onSave, onIgnore }: RepoCardProps) {
  const repoId = repository.id;

  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/20 transition hover:border-violet-400/30 hover:bg-white/[0.06]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-100">{repository.fullName}</p>
          <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
            {repository.description || text.noDescription}
          </p>
        </div>
        <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-xs font-semibold text-emerald-300">
          {repository.starGrowth === null ? text.notAvailable : `+${repository.starGrowth}`}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-slate-400">
        {repository.language && <span className="rounded-full bg-white/5 px-2 py-1">{repository.language}</span>}
        <span className="rounded-full bg-white/5 px-2 py-1">★ {formatNumber(repository.stars, language)}</span>
        <span className="rounded-full bg-white/5 px-2 py-1">⑂ {formatNumber(repository.forks, language)}</span>
        <span className="rounded-full bg-white/5 px-2 py-1">{text.pushed} {formatDate(repository.pushedAt, language, text.notAvailable)}</span>
      </div>

      <div className="mt-3 flex gap-2">
        <button className="flex-1 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-950" onClick={() => onOpen(repository.htmlUrl)} type="button">
          {text.openGitHub}
        </button>
        <button className="rounded-xl border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/10" disabled={!repoId} onClick={() => repoId && onSave(repoId)} type="button">
          {text.save}
        </button>
        <button className="rounded-xl border border-white/10 px-3 py-2 text-xs font-medium text-slate-500 hover:bg-red-500/10 hover:text-red-300" disabled={!repoId} onClick={() => repoId && onIgnore(repoId)} type="button">
          {text.ignore}
        </button>
      </div>
    </article>
  );
}

function formatNumber(value: number, language: Language) {
  return new Intl.NumberFormat(language, { notation: "compact" }).format(value);
}

function formatDate(value: string | null, language: Language, notAvailable: string) {
  if (!value) {
    return notAvailable;
  }

  return new Intl.DateTimeFormat(language, { month: "short", day: "numeric" }).format(new Date(value));
}
