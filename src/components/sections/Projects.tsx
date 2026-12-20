"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Bot,
  Clapperboard,
  ExternalLink,
  FileStack,
  MessageCircle,
  Monitor,
  Landmark,
  Scale,
  Shield,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { BulletList } from "@/components/ui/BulletList";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { PillTabs } from "@/components/ui/PillTabs";
import { Section } from "@/components/ui/Section";
import { TechList } from "@/components/ui/TechList";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { projects, type Project, type ProjectCategory } from "@/data/projects";
import { projectsContent } from "@/data/site";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { trapTabKey } from "@/lib/focus";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/useUIStore";

const projectIcons = {
  "pdf-word-toolkit": FileStack,
  "banking-back-office": Landmark,
  "forgenite-ai-agent-saas": Bot,
  "embeddable-chat-voice-widget": MessageCircle,
  "idocx-rbac-permissions": Shield,
  "electron-scanner-desktop-app": Monitor,
  "irecon-reconciliation-uis": Scale,
  "netflix-gpt": Clapperboard,
} as const;

const coverThemes: Record<
  ProjectCategory,
  { from: string; via: string; to: string }
> = {
  saas: { from: "#4f46e5", via: "#7c3aed", to: "#22d3ee" },
  tools: { from: "#0f766e", via: "#6366f1", to: "#38bdf8" },
  ai: { from: "#be123c", via: "#7c3aed", to: "#f59e0b" },
  desktop: { from: "#1d4ed8", via: "#4338ca", to: "#06b6d4" },
};

function ProjectCover({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const Icon =
    projectIcons[project.id as keyof typeof projectIcons] ?? FileStack;
  const theme = coverThemes[project.category];

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        compact ? "h-20 sm:h-24" : "h-36 sm:h-40",
      )}
      style={{
        backgroundImage: `linear-gradient(135deg, ${theme.from}, ${theme.via} 52%, ${theme.to})`,
      }}
    >
      <div
        className="absolute -top-8 -right-6 size-28 rounded-full bg-white/20 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-10 left-8 size-32 rounded-full bg-black/20 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(255 255 255 / 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.18) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
        aria-hidden="true"
      />
      <span className="absolute top-4 left-4 inline-flex size-11 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-white shadow-lg backdrop-blur-md">
        <Icon className="size-5" />
      </span>
      {project.featured ? (
        <Badge className="absolute top-4 right-4 border-white/25 bg-black/25 text-white">
          {projectsContent.featuredBadge}
        </Badge>
      ) : null}
    </div>
  );
}

function ProjectLinks({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const hasGithub = Boolean(project.links.github);
  const hasLive = Boolean(project.links.live);

  if (!hasGithub && !hasLive) {
    return null;
  }

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {project.links.github ? (
        <Button
          href={project.links.github}
          variant="outline"
          className="min-h-11 px-3"
          target="_blank"
          rel="noreferrer"
          aria-label={`${projectsContent.github} for ${project.title}`}
          onClick={(event) => event.stopPropagation()}
        >
          <GithubIcon className="size-3.5" />
          {projectsContent.github}
        </Button>
      ) : null}
      {project.links.live ? (
        <Button
          href={project.links.live}
          variant="outline"
          className="min-h-11 px-3"
          target="_blank"
          rel="noreferrer"
          aria-label={`${projectsContent.live} demo for ${project.title}`}
          onClick={(event) => event.stopPropagation()}
        >
          <ExternalLink className="size-3.5" />
          {projectsContent.live}
        </Button>
      ) : null}
    </div>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const canTilt = useMediaQuery("(pointer: fine) and (hover: hover)");
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 220,
    damping: 20,
  });
  const previewHighlights = project.highlights.slice(0, 3);

  const updatePointer = (event: React.MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) {
      return;
    }

    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    card.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);

    if (!prefersReducedMotion && canTilt) {
      pointerX.set(x - 0.5);
      pointerY.set(y - 0.5);
    }
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <m.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <div className="h-full [perspective:1100px]">
        <m.div
          ref={cardRef}
          className="project-card group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl backdrop-blur-xl"
          style={
            prefersReducedMotion || !canTilt
              ? undefined
              : { rotateX, rotateY, transformStyle: "preserve-3d" }
          }
          onMouseMove={updatePointer}
          onMouseLeave={resetPointer}
          onClick={() => onOpen(project)}
        >
          <div className="glass-card-glow" aria-hidden="true" />
          <button
            type="button"
            className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
            aria-haspopup="dialog"
            aria-label={`${projectsContent.openDetails}: ${project.title}`}
            onClick={() => onOpen(project)}
          />
          <div className="relative z-20 flex h-full flex-col pointer-events-none">
            <ProjectCover project={project} />
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-heading text-lg font-semibold tracking-tight break-words">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-6 break-words text-muted">
                {project.description}
              </p>
              <BulletList items={previewHighlights} className="mt-4" />
              <div className="mt-auto pt-4">
                <TechList items={project.tech.slice(0, 4)} />
                <ProjectLinks
                  project={project}
                  className="pointer-events-auto relative z-30 mt-5"
                />
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </m.article>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!project) {
      return;
    }

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (dialogRef.current) {
        trapTabKey(event, dialogRef.current);
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused.current?.focus();
    };
  }, [project, onClose]);

  if (!mounted) {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {project ? (
        <m.div
          className="fixed inset-0 z-[80] flex items-end justify-center md:items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-background/70 backdrop-blur-md"
            aria-label={projectsContent.closeModal}
            onClick={onClose}
          />
          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
            className="project-card relative z-10 flex h-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-none flex-col overflow-hidden rounded-none shadow-2xl backdrop-blur-xl md:max-h-[calc(100dvh-3rem)] md:max-w-xl md:rounded-2xl"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-border bg-card/95 px-4 py-2 pt-[max(0.5rem,env(safe-area-inset-top))] backdrop-blur-xl md:px-5">
              <p className="min-w-0 truncate text-sm font-medium">{project.title}</p>
              <IconButton
                ref={closeButtonRef}
                label={projectsContent.closeModal}
                className="shrink-0 text-foreground"
                onClick={onClose}
              >
                <X className="size-4" />
              </IconButton>
            </div>
            <div className="min-h-0 flex-1 overflow-hidden">
              <ProjectCover project={project} compact />
              <div className="p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-4">
                <div className="min-w-0">
                  <MetaLabel tone="accent">
                    {project.categoryLabel ?? project.category}
                  </MetaLabel>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-heading text-lg font-semibold tracking-tight break-words sm:text-xl"
                  >
                    {project.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-5 break-words text-muted">
                  {project.description}
                </p>
                <div className="mt-3">
                  <h4 className="text-sm font-semibold tracking-tight">
                    {projectsContent.highlights}
                  </h4>
                  <BulletList items={project.highlights} className="mt-1.5" />
                </div>
                <div className="mt-3">
                  <h4 className="text-sm font-semibold tracking-tight">
                    {projectsContent.techStack}
                  </h4>
                  <TechList items={project.tech} className="mt-1.5" />
                </div>
                <ProjectLinks project={project} className="mt-3" />
              </div>
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

export function Projects() {
  const projectFilter = useUIStore((state) => state.projectFilter);
  const setProjectFilter = useUIStore((state) => state.setProjectFilter);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const visibleProjects = useMemo(() => {
    if (projectFilter === "all") {
      return projects;
    }

    return projects.filter((project) =>
      (project.categories ?? [project.category]).includes(projectFilter),
    );
  }, [projectFilter]);

  return (
    <>
      <Section
        id="projects"
        eyebrow={projectsContent.eyebrow}
        title={projectsContent.title}
        subtitle={projectsContent.subtitle}
      >
        <PillTabs
          tabs={projectsContent.filters}
          value={projectFilter}
          onChange={(id) => setProjectFilter(id as typeof projectFilter)}
          ariaLabel={projectsContent.filterLabel}
          layoutId="project-filter-indicator"
          panelId="projects-panel"
          className="mt-10"
        />

        <div
          id="projects-panel"
          role="tabpanel"
          className="mt-8 grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={setSelectedProject}
            />
          ))}
        </div>
      </Section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
