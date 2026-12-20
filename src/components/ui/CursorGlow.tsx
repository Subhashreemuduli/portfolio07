"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function CursorGlow() {
  const canUsePointer = useMediaQuery("(pointer: fine) and (hover: hover)");
  const prefersReducedMotion = usePrefersReducedMotion();
  const glowRef = useRef<HTMLDivElement>(null);
  const enabled = canUsePointer && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const glow = glowRef.current;
    if (!glow) {
      return;
    }

    let frame = 0;
    let nextX = -200;
    let nextY = -200;

    const render = () => {
      glow.style.transform = `translate3d(${nextX}px, ${nextY}px, 0) translate(-50%, -50%)`;
      frame = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      nextX = event.clientX;
      nextY = event.clientY;
      if (frame === 0) {
        frame = window.requestAnimationFrame(render);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[70] hidden size-40 rounded-full bg-[radial-gradient(circle,var(--accent-glow),transparent_68%)] opacity-70 blur-2xl md:block"
      style={{
        transform: "translate3d(-200px, -200px, 0) translate(-50%, -50%)",
      }}
    />
  );
}
