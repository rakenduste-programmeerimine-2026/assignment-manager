// Kuvatakse seni, kuni avaleht oma andmeid laeb.
export default function Loading() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true">
      <p className="sr-only" role="status">
        Laen töid...
      </p>

      <div className="flex flex-col gap-2">
        <div className="h-8 w-40 animate-pulse rounded-md bg-border" />
        <div className="h-5 w-72 max-w-full animate-pulse rounded-md bg-border" />
      </div>

      <div className="h-48 animate-pulse rounded-lg border border-border bg-surface" />

      <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
        {[1, 2, 3, 4].map((row) => (
          <li key={row} className="flex items-center gap-3 px-4 py-3">
            <div className="size-5 animate-pulse rounded bg-border" />
            <div className="flex flex-1 flex-col gap-2">
              <div className="h-4 w-1/2 animate-pulse rounded bg-border" />
              <div className="h-3 w-1/4 animate-pulse rounded bg-border" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
