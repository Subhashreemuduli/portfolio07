"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronDown, Download, Mail, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { SkillMarquee } from "@/components/ui/SkillMarquee";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { StatusDot } from "@/components/ui/StatusDot";
import { heroContent } from "@/data/site";
import { profile } from "@/data/profile";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTypewriter } from "@/hooks/useTypewriter";
import { cn } from "@/lib/utils";

const yearsExperience = profile.stats.find(
  (stat) => stat.label === "Years Experience",
);

function HeroPortrait({
  className,
  preload = false,
}: {
  className?: string;
  preload?: boolean;
}) {
  return (
    <div className={cn("hero-portrait-frame", className)}>
      <div className="hero-portrait-media">
        <Image
          src={profile.photoSrc}
          alt={profile.photoAlt}
          width={576}
          height={760}
          sizes="(max-width: 1023px) 112px, 276px"
          preload={preload}
          fetchPriority={preload ? "high" : "auto"}
          className="h-full w-full"
        />
      </div>
    </div>
  );
}

export function Hero() {
  const typedTagline = useTypewriter(profile.taglines);
  const prefersReducedMotion = usePrefersReducedMotion();
  const canParallax = useMediaQuery(
    "(pointer: fine) and (hover: hover) and (min-width: 1024px)",
  );
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const enableParallax = canParallax && !prefersReducedMotion;

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!enableParallax) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 18;
    setParallax({ x, y });
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col overflow-x-clip pt-[calc(5.5rem+env(safe-area-inset-top))] pb-8 sm:pb-10"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
    >
      <Container className="grid min-w-0 flex-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(29rem,1.02fr)] lg:gap-12">
        <div className="min-w-0">
          <div className="flex items-start gap-4">
            <HeroPortrait className="w-[6.5rem] shrink-0 rounded-[1.35rem] lg:hidden" />
            <div className="min-w-0 pt-1">
              <Badge className="max-w-full gap-2 px-3 py-1.5">
                <StatusDot />
                <span className="truncate">{heroContent.availability}</span>
              </Badge>
              <h1
                id="hero-heading"
                className="mt-4 max-w-xl font-heading text-[clamp(1.85rem,7vw,3.75rem)] font-semibold tracking-tight break-words lg:mt-6"
              >
                {heroContent.greeting}{" "}
                <span className="text-gradient">{profile.name}</span>
              </h1>
            </div>
          </div>

          <p className="mt-4 text-base text-muted sm:text-xl">{profile.title}</p>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted">
            <MapPin className="size-4 text-accent" />
            {profile.location}
          </p>

          <p className="mt-4 min-h-8 text-base text-foreground sm:text-lg">
            <span className="sr-only">{profile.taglines[0]}</span>
            <span aria-hidden="true">
              {typedTagline}
              <span className="typewriter-caret ml-0.5 inline-block h-5 w-px translate-y-0.5 bg-accent" />
            </span>
          </p>

          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
            <Button
              href="#projects"
              className="hero-cta hero-cta-primary col-span-2 h-12 whitespace-nowrap px-4 text-sm sm:col-auto sm:h-[2.85rem] sm:px-5"
            >
              {heroContent.viewProjects}
              <ArrowRight className="size-4" />
            </Button>
            <Button
              href={heroContent.resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              className="hero-cta hero-cta-secondary h-12 min-w-0 whitespace-nowrap px-2.5 text-[13px] min-[360px]:px-3 min-[390px]:text-sm sm:h-[2.85rem] sm:px-5"
            >
              <Download className="hidden size-4 shrink-0 min-[360px]:block" />
              {heroContent.downloadResume}
            </Button>
            <Button
              href="#contact"
              variant="ghost"
              className="hero-cta hero-cta-contact h-12 min-w-0 whitespace-nowrap px-2.5 text-[13px] min-[360px]:px-3 min-[390px]:text-sm sm:h-[2.85rem] sm:px-5"
            >
              <Mail className="hidden size-4 shrink-0 min-[360px]:block" />
              {heroContent.contactMe}
            </Button>
          </div>

          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>

        <div
          className="relative mx-auto w-full min-w-0 max-w-xl lg:max-w-none"
          style={
            enableParallax
              ? { transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` }
              : undefined
          }
        >
          <div className="relative hidden pt-3 lg:block">
            <div className="hero-float-slow absolute top-8 left-0 z-20">
              <Badge>{heroContent.techChips[0]}</Badge>
            </div>
            <div className="hero-float-medium absolute top-16 right-0 z-20">
              <Badge>{heroContent.techChips[1]}</Badge>
            </div>
            <div className="hero-float-fast absolute top-44 left-1 z-20">
              <Badge>{heroContent.techChips[2]}</Badge>
            </div>
            <div className="hero-float-medium absolute top-52 right-1 z-20">
              <Badge>{heroContent.techChips[3]}</Badge>
            </div>

            <div className="relative mx-auto mb-7 w-[18rem]">
              <HeroPortrait preload className="w-full" />
              {yearsExperience ? (
                <div className="absolute -bottom-3 left-1/2 z-20 -translate-x-1/2">
                  <Badge className="gap-2 whitespace-nowrap shadow-[0_10px_24px_-16px_var(--accent-glow)]">
                    <StatusDot />
                    {yearsExperience.value}
                    {yearsExperience.suffix} years
                  </Badge>
                </div>
              ) : null}
            </div>
          </div>

          <GlassCard className="hero-code-card hero-float-slow relative z-10 hidden overflow-hidden p-0 sm:p-0 lg:block">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 text-xs text-muted">developer.ts</span>
            </div>
            <pre className="hero-code max-w-full overflow-x-hidden px-4 py-5 text-left text-sm leading-7 whitespace-pre">
              <code>{`type Developer = {
  name: "${profile.name}";
  title: "${profile.title}";
  stack: ["React", "Next.js", "TypeScript"];
};

export const developer: Developer = {
  name: "${profile.name}",
  title: "${profile.title}",
  stack: ["React", "Next.js", "TypeScript"],
};`}</code>
            </pre>
          </GlassCard>

          <GlassCard className="hero-code-card overflow-hidden p-0 sm:p-0 lg:hidden">
            <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2.5 sm:px-4 sm:py-3">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 text-xs text-muted">developer.ts</span>
            </div>
            <pre className="hero-code max-w-full overflow-x-hidden px-2 py-3 text-left text-[10px] leading-5 whitespace-pre-wrap break-words min-[390px]:px-3 min-[390px]:text-[11px] min-[390px]:leading-6 min-[390px]:whitespace-pre sm:px-4 sm:py-5 sm:text-sm sm:leading-7">
              <code>{`type Developer = {
  name: "${profile.name}";
  title: "${profile.title}";
  stack: ["React", "Next.js", "TypeScript"];
};

export const developer: Developer = {
  name: "${profile.name}",
  title: "${profile.title}",
  stack: ["React", "Next.js", "TypeScript"],
};`}</code>
            </pre>
          </GlassCard>
        </div>
      </Container>

      <SkillMarquee className="mt-10" />

      <a
        href="#about"
        className={cn(
          "tap-target mx-auto mt-6 hidden flex-col items-center justify-center gap-1 rounded-xl px-3 text-xs tracking-[0.2em] text-muted uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 [@media(min-height:720px)]:flex",
        )}
      >
        {heroContent.scrollLabel}
        <ChevronDown className="hero-bounce size-4" />
      </a>
    </section>
  );
}
