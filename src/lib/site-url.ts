const productionSiteUrl = "https://portfolio07-omega.vercel.app";

function normalizeSiteUrl(value: string) {
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  return withProtocol.replace(/\/$/, "");
}

export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return normalizeSiteUrl(configured);
  }

  // Keep canonical, sitemap, robots, and Open Graph URLs on the live site
  // when NEXT_PUBLIC_SITE_URL is unset.
  return productionSiteUrl;
}
