"use client";

import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { footerContent } from "@/data/site";

export function BackToTop() {
  return (
    <Button
      variant="outline"
      onClick={() => {
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        window.scrollTo({
          top: 0,
          behavior: reduceMotion ? "auto" : "smooth",
        });
      }}
    >
      <ArrowUp className="size-4" />
      {footerContent.backToTop}
    </Button>
  );
}
