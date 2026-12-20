import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { SectionFallback } from "@/components/ui/SectionFallback";
import { seoTitle } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  openGraph: {
    images: [
      {
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: seoTitle,
      },
    ],
  },
};

const About = dynamic(
  () => import("@/components/sections/About").then((mod) => mod.About),
  {
    loading: () => <SectionFallback minHeight="42rem" label="Loading about" />,
  },
);

const Skills = dynamic(
  () => import("@/components/sections/Skills").then((mod) => mod.Skills),
  {
    loading: () => <SectionFallback minHeight="40rem" label="Loading skills" />,
  },
);

const Experience = dynamic(
  () => import("@/components/sections/Experience").then((mod) => mod.Experience),
  {
    loading: () => (
      <SectionFallback minHeight="56rem" label="Loading experience" />
    ),
  },
);

const Projects = dynamic(
  () => import("@/components/sections/Projects").then((mod) => mod.Projects),
  {
    loading: () => (
      <SectionFallback minHeight="52rem" label="Loading projects" />
    ),
  },
);

const Contact = dynamic(
  () => import("@/components/sections/Contact").then((mod) => mod.Contact),
  {
    loading: () => <SectionFallback minHeight="48rem" label="Loading contact" />,
  },
);

const Footer = dynamic(
  () => import("@/components/sections/Footer").then((mod) => mod.Footer),
  {
    loading: () => (
      <div className="h-28 border-t border-border" aria-hidden="true" />
    ),
  },
);

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-w-0 flex-1 overflow-x-clip outline-none">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
