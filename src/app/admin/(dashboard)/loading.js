export default function AdminLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="space-y-6 py-4"
    >
      <div className="space-y-2 border-b border-border pb-6">
        <p className="font-mono text-xs text-muted-foreground">
          Loading admin view...
        </p>
        <div className="h-7 w-48 rounded-md bg-muted" />
        <div className="h-4 w-72 max-w-full rounded-md bg-muted/70" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-32 rounded-md border border-border bg-card" />
        <div className="h-32 rounded-md border border-border bg-card" />
      </div>
    </div>
  );
}