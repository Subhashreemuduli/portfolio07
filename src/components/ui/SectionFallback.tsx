type SectionFallbackProps = {
  minHeight?: string;
  label?: string;
};

export function SectionFallback({
  minHeight = "28rem",
  label = "Loading section",
}: SectionFallbackProps) {
  return (
    <div
      className="section-space"
      style={{ minHeight }}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-4 w-24 rounded-full bg-card" />
        <div className="mt-4 h-10 w-56 max-w-full rounded-xl bg-card" />
        <div className="mt-3 h-4 w-full max-w-xl rounded-full bg-card" />
      </div>
    </div>
  );
}
