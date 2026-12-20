import { create } from "zustand";
import type { ProjectCategory } from "@/data/projects";
import {
  THEME_STORAGE_KEY,
  applyThemeClass,
  isTheme,
  type Theme,
} from "@/lib/theme";

export type { Theme };

export type ProjectFilter = "all" | ProjectCategory;

type UIState = {
  theme: Theme;
  toggleTheme: () => void;
  hydrateTheme: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  projectFilter: ProjectFilter;
  setProjectFilter: (filter: ProjectFilter) => void;
};

function persistTheme(theme: Theme) {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(THEME_STORAGE_KEY, theme);
  applyThemeClass(theme);
}

export const useUIStore = create<UIState>((set) => ({
  theme: "dark",
  toggleTheme: () => {
    const currentTheme: Theme =
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("light")
        ? "light"
        : "dark";
    const theme: Theme = currentTheme === "dark" ? "light" : "dark";
    persistTheme(theme);
    set({ theme });
  },
  hydrateTheme: () => {
    if (typeof window === "undefined") {
      return;
    }

    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    const theme: Theme = isTheme(stored) ? stored : "dark";
    applyThemeClass(theme);
    set({ theme });
  },
  activeSection: "hero",
  setActiveSection: (section) => set({ activeSection: section }),
  isMobileMenuOpen: false,
  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  projectFilter: "all",
  setProjectFilter: (filter) => set({ projectFilter: filter }),
}));
