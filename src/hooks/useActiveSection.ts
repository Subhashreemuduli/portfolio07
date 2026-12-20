"use client";

import { useEffect } from "react";
import { useUIStore } from "@/store/useUIStore";

export function useActiveSection(sectionIds: readonly string[]) {
  const setActiveSection = useUIStore((state) => state.setActiveSection);

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.4;
      let nextSection = sectionIds[0] ?? "hero";

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) {
          continue;
        }
        if (element.getBoundingClientRect().top <= marker) {
          nextSection = id;
        }
      }

      setActiveSection(nextSection);
    };

    const frame = window.requestAnimationFrame(updateActiveSection);
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [sectionIds, setActiveSection]);
}
