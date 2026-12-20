import {
  Briefcase,
  Cpu,
  Download,
  GraduationCap,
  Layers,
  MapPin,
  Radio,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconBadge } from "@/components/ui/IconBadge";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { StatusDot } from "@/components/ui/StatusDot";
import { aboutContent } from "@/data/about";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { heroContent } from "@/data/site";
import { getInitials } from "@/lib/initials";

const highlightIcons = {
  layers: Layers,
  radio: Radio,
  cpu: Cpu,
} as const;

export function About() {
  const currentRole = experience.find((item) => item.endDate === "Present");
  const yearsExperience = profile.stats.find(
    (stat) => stat.label === "Years Experience",
  );
  const primaryEducation = education[0];

  const facts = [
    {
      label: aboutContent.labels.location,
      value: profile.location,
      icon: MapPin,
    },
    {
      label: aboutContent.labels.experience,
      value: yearsExperience
        ? `${yearsExperience.value}${yearsExperience.suffix} ${yearsExperience.label}`
        : null,
      icon: Sparkles,
    },
    {
      label: aboutContent.labels.role,
      value: currentRole ? `${currentRole.role} at ${currentRole.company}` : null,
      icon: Briefcase,
    },
    {
      label: aboutContent.labels.education,
      value: primaryEducation
        ? `${primaryEducation.degree}, ${primaryEducation.institution}`
        : null,
      icon: GraduationCap,
    },
  ].filter((fact) => fact.value);

  return (
    <Section
      id="about"
      eyebrow={aboutContent.eyebrow}
      title={aboutContent.title}
      subtitle={aboutContent.subtitle}
    >
      <div className="mt-12 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_21.5rem] lg:gap-8">
        <Reveal className="order-1">
          <GlassCard className="overflow-hidden p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-3 py-1.5 text-sm">
                <StatusDot />
                {aboutContent.availability}
              </span>
              <span className="text-sm text-muted">{profile.location}</span>
            </div>
            <p className="mt-5 max-w-3xl text-base leading-8 text-muted sm:text-lg">
              {profile.summary}
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {profile.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="stat-tile rounded-2xl border border-border px-4 py-4"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <p className="text-gradient font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                      {stat.value}
                      {stat.suffix}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted sm:text-sm">
                      {stat.label}
                    </p>
                    {stat.detail ? (
                      <p className="text-xs text-muted">{stat.detail}</p>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </GlassCard>
        </Reveal>

        <Reveal
          delay={0.08}
          className="order-2 lg:col-start-2 lg:row-start-1"
        >
          <GlassCard className="p-6">
            <div className="flex items-center gap-4">
              <span className="bg-accent-gradient inline-flex size-14 shrink-0 items-center justify-center rounded-2xl font-heading text-lg font-semibold text-white shadow-[0_12px_30px_-16px_var(--accent-glow)]">
                {getInitials(profile.name)}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium tracking-[0.18em] text-accent uppercase">
                  {aboutContent.quickFactsTitle}
                </p>
                <h3 className="mt-1 font-heading text-lg font-semibold tracking-tight break-words">
                  {profile.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{profile.title}</p>
              </div>
            </div>

            <dl className="mt-6 space-y-4">
              {facts.map((fact) => {
                const Icon = fact.icon;

                return (
                  <div key={fact.label} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-background/50 text-accent">
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <MetaLabel as="dt">{fact.label}</MetaLabel>
                      <dd className="mt-1 text-sm leading-6 break-words text-foreground">
                        {fact.value}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-3 py-1.5 text-sm">
              <StatusDot />
              {aboutContent.availability}
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <SocialLinks />
            </div>
            <Button
              href={heroContent.resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full"
            >
              <Download className="size-4" />
              {aboutContent.downloadResume}
            </Button>
          </GlassCard>
        </Reveal>

        <div className="order-3 grid gap-4 md:grid-cols-3 lg:col-span-2">
          {aboutContent.highlights.map((highlight, index) => {
            const Icon = highlightIcons[highlight.icon];

            return (
              <Reveal key={highlight.id} delay={0.08 * (index + 1)}>
                <GlassCard className="highlight-card hover-lift h-full overflow-hidden p-5 transition-transform duration-200">
                  <div className="flex items-start justify-between gap-3">
                    <IconBadge>
                      <Icon className="size-4" />
                    </IconBadge>
                    <span className="font-heading text-sm tracking-[0.18em] text-accent">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-base font-semibold tracking-tight">
                    {highlight.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {highlight.description}
                  </p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
