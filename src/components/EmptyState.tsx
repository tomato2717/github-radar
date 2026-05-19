type EmptyStateProps = {
  title?: string;
  description?: string;
};

export function EmptyState({
  title = "No repositories yet",
  description = "Refresh to fetch GitHub repositories and build rankings.",
}: EmptyStateProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] px-6 text-center">
      <div className="mb-3 h-10 w-10 rounded-2xl border border-violet-400/30 bg-violet-400/10" />
      <p className="text-sm font-medium text-slate-100">{title}</p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
    </div>
  );
}
