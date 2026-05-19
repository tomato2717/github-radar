import { EmptyState } from "./EmptyState";
import { RepoCard } from "./RepoCard";
import type { RankedRepository } from "../types/repository";

type RepoListProps = {
  repositories: RankedRepository[];
  onOpen: (url: string) => void;
  onSave: (repoId: number) => void;
  onIgnore: (repoId: number) => void;
};

export function RepoList({ repositories, onOpen, onSave, onIgnore }: RepoListProps) {
  if (repositories.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="flex flex-col gap-3 pb-4">
      {repositories.map((repository) => (
        <RepoCard
          key={repository.id ?? repository.fullName}
          onIgnore={onIgnore}
          onOpen={onOpen}
          onSave={onSave}
          repository={repository}
        />
      ))}
    </div>
  );
}
