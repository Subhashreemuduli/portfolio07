"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";
import { ChevronDown, GraduationCap, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { BulletList } from "@/components/ui/BulletList";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconBadge } from "@/components/ui/IconBadge";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { Section } from "@/components/ui/Section";
import { TechList } from "@/components/ui/TechList";
import { education } from "@/data/education";
import { experience, type ExperienceItem } from "@/data/experience";
import { experienceContent } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

function TimelineDot({ active }: { active: boolean }) {
  return (
    <span className="absolute top-8 left-4 z-10 -translate-x-1/2 md:left-1/2">
      <span
        className={cn(
          "timeline-dot block size-3.5 rounded-full border border-accent/70 bg-background",
          active && "timeline-dot-active",
        )}
      />
    </span>
  );
}

function TimelineConnector({ align }: { align: "left" | "right" }) {
  return (
    <span
      className={cn(
        "absolute top-[2.4rem] hidden h-px w-8 bg-border md:block",
        align === "left" ? "right-1/2 mr-2" : "left-1/2 ml-2",
      )}
      aria-hidden="true"
    />
  );
}

function HighlightList({ highlights }: { highlights: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const preview = highlights.slice(0, experienceContent.previewCount);
  const extra = highlights.slice(experienceContent.previewCount);
  const canExpand = extra.length > 0;

  return (
    <div>
      <BulletList items={preview} gap="md" animate="inView" />

      <AnimatePresence initial={false}>
        {expanded ? (
          <m.div
            key="extra-highlights"
            className="mt-3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
          >
            <BulletList items={extra} gap="md" animate="mount" />
          </m.div>
        ) : null}
      </AnimatePresence>

      {canExpand ? (
        <Button
          variant="ghost"
          className="mt-4 min-h-11 px-0 text-accent hover:bg-transparent"
          aria-expanded={expanded}
          onClick={() => setExpanded((current) => !current)}
        >
          {expanded ? experienceContent.showLess : experienceContent.showMore}
          <ChevronDown
            className={cn(
              "size-4 transition-transform",
              expanded && "rotate-180",
            )}
          />
        </Button>
      ) : null}
    </div>
  );
}

function ExperienceCard({
  item,
  align,
}: {
  item: ExperienceItem;
  align: "left" | "right";
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { amount: 0.35, margin: "0px 0px -10% 0px" });
  const isCurrent = item.endDate === "Present";

  return (
    <div ref={cardRef} className="relative">
      <TimelineDot active={inView} />
      <TimelineConnector align={align} />
      <div
        className={cn(
          "min-w-0 pl-10 md:w-[calc(50%-1.75rem)] md:pl-0 lg:w-[calc(50%-2.25rem)]",
          align === "right" && "md:ml-auto",
        )}
      >
        <GlassCard className="hover-lift p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-heading text-lg font-semibold tracking-tight break-words sm:text-xl">
                {item.role}
              </h3>
              <p className="mt-1 text-sm break-words text-foreground">{item.company}</p>
            </div>
            {isCurrent ? (
              <Badge className="border-success/30 text-success">
                {experienceContent.currentBadge}
              </Badge>
            ) : null}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" />
              {item.location}
            </span>
            <span>
              {item.startDate} – {item.endDate}
            </span>
          </div>
          <div className="mt-5">
            <HighlightList highlights={item.highlights} />
          </div>
          <TechList items={item.tech} className="mt-5" />
        </GlassCard>
      </div>
    </div>
  );
}

function EducationCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { amount: 0.4 });
  const item = education[0];

  if (!item) {
    return null;
  }

  return (
    <div ref={cardRef} className="relative">
      <TimelineDot active={inView} />
      <TimelineConnector align="left" />
      <div className="min-w-0 pl-10 md:w-[calc(50%-1.75rem)] md:pl-0 lg:w-[calc(50%-2.25rem)]">
        <GlassCard className="hover-lift p-5">
          <MetaLabel tone="accent">{experienceContent.educationLabel}</MetaLabel>
          <div className="mt-3 flex items-start gap-3">
            <IconBadge>
              <GraduationCap className="size-4" />
            </IconBadge>
            <div>
              <h3 className="font-heading text-lg font-semibold tracking-tight break-words">
                {item.degree}
              </h3>
              <p className="mt-1 text-sm break-words text-foreground">{item.institution}</p>
              <p className="mt-2 text-sm break-words text-muted">
                {item.location} · {item.startDate} – {item.endDate}
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.8", "end 0.35"],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <Section
      id="experience"
      eyebrow={experienceContent.eyebrow}
      title={experienceContent.title}
      subtitle={experienceContent.subtitle}
    >
      <div ref={timelineRef} className="relative mt-14">
        <div className="absolute top-0 bottom-0 left-4 w-px -translate-x-1/2 bg-border md:left-1/2">
          <m.div
            className="bg-accent-gradient h-full w-full origin-top"
            style={{ scaleY: prefersReducedMotion ? 1 : lineProgress }}
          />
        </div>

        <div className="space-y-10">
          {experience.map((item, index) => (
            <ExperienceCard
              key={item.id}
              item={item}
              align={index % 2 === 0 ? "left" : "right"}
            />
          ))}
          <EducationCard />
        </div>
      </div>
    </Section>
  );
}
