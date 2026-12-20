"use client";

import { useSyncExternalStore } from "react";

function subscribe(query: string, onStoreChange: () => void) {
  const mediaQuery = window.matchMedia(query);
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

export function useMediaQuery(query: string, serverValue = false) {
  return useSyncExternalStore(
    (onStoreChange) => subscribe(query, onStoreChange),
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export function useIsTouchDevice() {
  return useMediaQuery("(hover: none), (pointer: coarse)");
}

export function useIsMobileViewport() {
  return useMediaQuery("(max-width: 767px)");
}
