"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = React.ComponentProps<"div"> & {
  glow?: boolean;
};

export function GlassCard({
  children,
  className,
  glow = true,
  onMouseMove,
  onMouseLeave,
  ...props
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const updateGlowPosition = (event: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card || !glow) {
      return;
    }

    const rect = card.getBoundingClientRect();
    card.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      className={cn(
        "glass-card group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-xl sm:p-6",
        className,
      )}
      onMouseMove={(event) => {
        updateGlowPosition(event);
        onMouseMove?.(event);
      }}
      onMouseLeave={(event) => {
        onMouseLeave?.(event);
      }}
      {...props}
    >
      {glow ? <div className="glass-card-glow" aria-hidden="true" /> : null}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
