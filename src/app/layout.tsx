import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { InlineScript } from "@/components/inline-script";
import { Providers } from "@/components/providers";
import { SkipLink } from "@/components/ui/SkipLink";
import { SiteBackground } from "@/components/ui/SiteBackground";
import { profile } from "@/data/profile";
import {
  getPersonJsonLd,
  seoDescription,
  seoKeywords,
  seoTitle,
} from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-url";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seoTitle,
    template: `%s | ${profile.name}`,
  },
  description: seoDescription,
  keywords: seoKeywords,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  applicationName: profile.name,
  category: "portfolio",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: profile.name,
    title: seoTitle,
    description: seoDescription,
    images: [
      {
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: seoTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: [`${siteUrl}/opengraph-image`],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07070f" },
    { media: "(prefers-color-scheme: light)", color: "#f5f6fb" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = getPersonJsonLd();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={themeInitScript} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="relative flex min-h-full flex-col bg-background font-sans text-foreground">
        <Providers>
          <SkipLink />
          <SiteBackground />
          {children}
        </Providers>
      </body>
    </html>
  );
}
