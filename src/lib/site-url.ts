export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return (configured && configured.length > 0
    ? configured
    : "http://localhost:3000"
  ).replace(/\/$/, "");
}
