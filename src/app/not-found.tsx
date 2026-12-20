import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Page not found",
  description: `The page you requested is not part of ${profile.name}'s portfolio.`,
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="flex min-h-svh items-center py-24 outline-none"
    >
      <Container className="max-w-2xl text-center">
        <p className="text-xs tracking-[0.22em] text-accent uppercase">404</p>
        <h1 className="mt-4 font-heading text-[clamp(2rem,6vw,3.25rem)] font-semibold tracking-tight">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-7 text-muted">
          That link does not match a page on this portfolio. Head back home to
          view experience, projects, and contact details.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/">Back to home</Button>
        </div>
      </Container>
    </main>
  );
}
