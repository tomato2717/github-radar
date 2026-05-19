export function LoadingState() {
  return (
    <div className="flex h-full flex-col gap-3 p-2">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="h-4 w-32 animate-pulse rounded bg-white/10" />
          <div className="mt-3 h-3 w-full animate-pulse rounded bg-white/5" />
          <div className="mt-2 h-3 w-2/3 animate-pulse rounded bg-white/5" />
        </div>
      ))}
    </div>
  );
}
