export function SiteBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="site-grid absolute inset-0" />
      <div className="site-blob site-blob-a" />
      <div className="site-blob site-blob-b" />
      <div className="site-blob site-blob-c hidden md:block" />
      <div className="site-hero-glow absolute inset-x-0 top-0 h-[28rem] sm:h-[42rem]" />
      <div className="site-noise absolute inset-0 hidden md:block" />
    </div>
  );
}
