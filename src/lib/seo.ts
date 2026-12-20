import { profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/site-url";

export const seoTitle =
  "Subhashree Muduli | Fullstack Engineer (Frontend Focused)";

export const seoDescription =
  "Fullstack Engineer (Frontend Focused) and AI Prompt Engineer with 3.10 years of experience building React, Next.js and TypeScript products, including banking workflows, AI SaaS, WebAssembly tools and PWAs.";

export const seoKeywords = [
  "Subhashree Muduli",
  "Fullstack Engineer (Frontend Focused)",
  "AI Prompt Engineer",
  "React",
  "Next.js",
  "TypeScript",
  "Microfrontends",
  "WebAssembly",
  "Prompt Engineering",
  "Bengaluru",
];

export function getPersonJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description: seoDescription,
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
