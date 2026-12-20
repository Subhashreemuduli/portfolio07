"use client";

import { m } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { useUIStore } from "@/store/useUIStore";

export function ThemeToggle() {
  const theme = useUIStore((state) => state.theme);
  const toggleTheme = useUIStore((state) => state.toggleTheme);

  return (
    <IconButton
      label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
      className="text-foreground hover-lift"
      onClick={toggleTheme}
    >
      <m.span
        className="inline-flex"
        animate={{ rotate: theme === "light" ? 180 : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      >
        <Sun className="theme-toggle-sun size-4" />
        <Moon className="theme-toggle-moon size-4" />
      </m.span>
    </IconButton>
  );
}
