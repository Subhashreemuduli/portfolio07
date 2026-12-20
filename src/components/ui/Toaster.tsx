"use client";

import { AnimatePresence, m } from "framer-motion";
import { Check, CircleAlert } from "lucide-react";
import { useToastStore } from "@/store/useToastStore";
import { cn } from "@/lib/utils";

export function Toaster() {
  const toasts = useToastStore((state) => state.toasts);
  const dismissToast = useToastStore((state) => state.dismissToast);

  return (
    <div
      className="pointer-events-none fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-[90] flex w-[min(100%-2rem,20rem)] flex-col gap-2 sm:right-6 sm:bottom-6"
      aria-live="polite"
      aria-relevant="additions"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <m.div
            key={toast.id}
            role="status"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "pointer-events-auto flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm shadow-lg backdrop-blur-xl",
              toast.variant === "success"
                ? "border-success/30 bg-card text-foreground"
                : "border-danger/30 bg-card text-foreground",
            )}
          >
            <span
              className={cn(
                "inline-flex size-7 items-center justify-center rounded-full",
                toast.variant === "success"
                  ? "bg-success/15 text-success"
                  : "bg-danger/15 text-danger",
              )}
            >
              {toast.variant === "success" ? (
                <Check className="size-3.5" />
              ) : (
                <CircleAlert className="size-3.5" />
              )}
            </span>
            <p className="flex-1 font-medium">{toast.message}</p>
            <button
              type="button"
              className="tap-target inline-flex items-center justify-center px-2 text-xs text-muted transition-colors hover:text-foreground"
              onClick={() => dismissToast(toast.id)}
            >
              Close
            </button>
          </m.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
