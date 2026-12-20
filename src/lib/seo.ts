import { profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/site-url";

export const seoTitle = "Subhashree Muduli | Full Stack Developer (Frontend Focused)";

export const seoDescription = profile.summary;

export const seoKeywords = [
  "Subhashree Muduli",
  "Full Stack Developer",
  "Frontend Developer",
  "React",
  "Next.js",
  "TypeScript",
  "Microfrontends",
  "WebAssembly",
  "Bengaluru",
];

export function getPersonJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description: profile.summary,
    email: profile.email,
    telephone: profile.phone,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    sameAs: [profile.linkedin, profile.github],
  };
}
