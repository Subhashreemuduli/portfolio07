export default function Loading() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="flex min-h-svh items-center justify-center px-4 outline-none"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="bg-accent-gradient inline-flex size-14 items-center justify-center rounded-2xl text-lg font-semibold text-white">
          SM
        </span>
        <p className="text-sm text-muted">Loading portfolio…</p>
      </div>
    </main>
  );
}
