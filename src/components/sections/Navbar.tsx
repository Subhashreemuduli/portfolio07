"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconBadge } from "@/components/ui/IconBadge";
import { IconButton } from "@/components/ui/IconButton";
import { StatusDot } from "@/components/ui/StatusDot";
import { heroContent, navLinks, sectionIds } from "@/data/site";
import { profile } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { trapTabKey } from "@/lib/focus";
import { getInitials } from "@/lib/initials";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/useUIStore";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });
  const activeSection = useUIStore((state) => state.activeSection);
  const isMobileMenuOpen = useUIStore((state) => state.isMobileMenuOpen);
  const toggleMobileMenu = useUIStore((state) => state.toggleMobileMenu);
  const setMobileMenuOpen = useUIStore((state) => state.setMobileMenuOpen);
  const menuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLSpanElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : originalOverflow;

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const closeMenu = () => setMobileMenuOpen(false);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    window.addEventListener("hashchange", closeMenu);
    window.addEventListener("popstate", closeMenu);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("hashchange", closeMenu);
      window.removeEventListener("popstate", closeMenu);
    };
  }, [setMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const menuButton = menuButtonRef.current?.querySelector<HTMLButtonElement>("button");
    const frame = window.requestAnimationFrame(() => {
      const firstLink = menuRef.current?.querySelector<HTMLElement>("a, button");
      firstLink?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (menuRef.current) {
        trapTabKey(event, menuRef.current);
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      const restoreTarget = previouslyFocused.current ?? menuButton;
      restoreTarget?.focus();
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <m.div
        aria-hidden="true"
        className="bg-accent-gradient fixed inset-x-0 top-[env(safe-area-inset-top)] z-[60] h-0.5 origin-left"
        style={{ scaleX: progress }}
      />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 pt-[calc(0.85rem+env(safe-area-inset-top))] pb-3 transition-[background-color,backdrop-filter] duration-300",
          isScrolled && "nav-header-scrolled",
        )}
      >
        <Container className="hidden items-center lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <a
            href="#hero"
            className="tap-target flex shrink-0 items-center gap-2.5 justify-self-start rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
            aria-label={`SM, ${profile.name}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <IconBadge className="size-10 rounded-full text-xs font-semibold shadow-[0_10px_24px_-12px_var(--accent-glow)]">
              {getInitials(profile.name)}
            </IconBadge>
            <span className="hidden truncate font-heading text-sm font-semibold tracking-tight xl:inline">
              {profile.name}
            </span>
          </a>

          <nav
            className={cn(
              "nav-shell flex items-center gap-0.5 rounded-full p-1",
              isScrolled && "nav-shell-scrolled",
            )}
            aria-label="Primary"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={cn(
                    "nav-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70",
                    isActive && "nav-link-active",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center justify-self-end gap-2">
            <ThemeToggle />
            <span className="nav-status hidden xl:inline-flex">
              <StatusDot />
              Open to work
            </span>
            <Button
              href={heroContent.resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4"
            >
              Resume
            </Button>
          </div>
        </Container>

        <Container className="lg:hidden">
          <div
            className={cn(
              "nav-shell mx-auto flex h-12 w-full items-center justify-between gap-2 rounded-full px-1.5 sm:w-max sm:justify-start sm:gap-8 sm:px-2",
              isScrolled && "nav-shell-scrolled",
            )}
          >
            <a
              href="#hero"
              className="tap-target flex min-w-0 items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
              aria-label={`SM, ${profile.name}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <IconBadge className="size-9 text-xs font-semibold shadow-[0_8px_24px_-12px_var(--accent-glow)]">
                {getInitials(profile.name)}
              </IconBadge>
              <span className="truncate font-heading text-sm font-semibold tracking-tight">
                {profile.name}
              </span>
            </a>

            <div className="flex items-center gap-1.5">
              <ThemeToggle />
              <span ref={menuButtonRef}>
                <IconButton
                  label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                  className="text-foreground hover-lift"
                  aria-expanded={isMobileMenuOpen}
                  aria-controls="mobile-menu"
                  onClick={toggleMobileMenu}
                >
                  {isMobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
                </IconButton>
              </span>
            </div>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <m.div
            id="mobile-menu"
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-background/70 backdrop-blur-sm"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
            />
            <m.nav
              ref={menuRef}
              aria-label="Mobile"
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-menu-title"
              className="absolute inset-y-0 right-0 flex h-dvh w-[min(20rem,88vw)] flex-col border-l border-border bg-card/95 px-5 pt-[calc(5.25rem+env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] shadow-2xl backdrop-blur-xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              <p id="mobile-menu-title" className="sr-only">
                Site navigation
              </p>
              <div className="flex flex-col gap-2 overflow-y-auto">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;

                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      className={cn(
                        "inline-flex min-h-11 items-center rounded-xl px-3 py-3 text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70",
                        isActive
                          ? "bg-card-hover text-foreground"
                          : "text-muted hover:bg-card-hover hover:text-foreground",
                      )}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
              <Button
                href={heroContent.resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Resume
              </Button>
            </m.nav>
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
