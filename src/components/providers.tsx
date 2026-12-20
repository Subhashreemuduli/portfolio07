"use client";

import { useLayoutEffect, useEffect, useState } from "react";
import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { Toaster } from "@/components/ui/Toaster";
import { useUIStore } from "@/store/useUIStore";

type ProvidersProps = {
  children: React.ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  const hydrateTheme = useUIStore((state) => state.hydrateTheme);
  const [enhancementsReady, setEnhancementsReady] = useState(false);

  useLayoutEffect(() => {
    hydrateTheme();
  }, [hydrateTheme]);

  useEffect(() => {
    const timeout = window.setTimeout(() => setEnhancementsReady(true), 1200);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        {children}
        {enhancementsReady ? <CursorGlow /> : null}
        <Toaster />
      </MotionConfig>
    </LazyMotion>
  );
}
