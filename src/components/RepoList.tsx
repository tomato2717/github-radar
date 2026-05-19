import { EmptyState } from "./EmptyState";
import { RepoCard } from "./RepoCard";
import type { Language, translations } from "../i18n";
import type { RankedRepository } from "../types/repository";

type RepoListText = Pick<typeof translations.en, "empty" | "repo">;

type RepoListProps = {
  repositories: RankedRepository[];
  language: Language;
  text: RepoListText;
  onOpen: (url: string) => void;
  onSave: (repoId: number) => void;
  onIgnore: (repoId: number) => void;
};

export function RepoList({ repositories, language, text, onOpen, onSave, onIgnore }: RepoListProps) {
  if (repositories.length === 0) {
    return <EmptyState description={text.empty.description} title={text.empty.title} />;
  }

  return (
    <div className="flex flex-col gap-3 pb-4">
      {repositories.map((repository) => (
        <RepoCard
          key={repository.id ?? repository.fullName}
          language={language}
          onIgnore={onIgnore}
          onOpen={onOpen}
          onSave={onSave}
          repository={repository}
          text={text.repo}
        />
      ))}
    </div>
  );
}
