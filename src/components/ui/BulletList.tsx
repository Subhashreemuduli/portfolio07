"use client";

import { m } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type BulletListProps = {
  items: string[];
  className?: string;
  itemClassName?: string;
  gap?: "sm" | "md";
  animate?: "inView" | "mount";
};

export function BulletList({
  items,
  className,
  itemClassName,
  gap = "sm",
  animate,
}: BulletListProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const itemGap = gap === "md" ? "gap-3" : "gap-2";
  const listSpacing = gap === "md" ? "space-y-3" : "space-y-2";

  return (
    <ul className={cn(listSpacing, className)}>
      {items.map((item, index) => {
        const content = (
          <>
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
            <span className="min-w-0 break-words">{item}</span>
          </>
        );
        const itemClass = cn(
          "flex text-sm leading-6 text-muted",
          itemGap,
          itemClassName,
        );

        if (!animate) {
          return (
            <li key={item} className={itemClass}>
              {content}
            </li>
          );
        }

        if (animate === "mount") {
          return (
            <m.li
              key={item}
              className={itemClass}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.3 }}
            >
              {content}
            </m.li>
          );
        }

        return (
          <m.li
            key={item}
            className={itemClass}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: index * 0.08, duration: 0.35 }}
          >
            {content}
          </m.li>
        );
      })}
    </ul>
  );
}
