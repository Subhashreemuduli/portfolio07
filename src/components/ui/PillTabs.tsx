"use client";

import { useRef } from "react";
import { m } from "framer-motion";
import { cn } from "@/lib/utils";

export type PillTab = {
  id: string;
  label: string;
};

type PillTabsProps = {
  tabs: readonly PillTab[];
  value: string;
  onChange: (id: string) => void;
  ariaLabel: string;
  layoutId: string;
  panelId?: string;
  getTabId?: (id: string) => string;
  className?: string;
};

export function PillTabs({
  tabs,
  value,
  onChange,
  ariaLabel,
  layoutId,
  panelId,
  getTabId,
  className,
}: PillTabsProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = (index: number) => {
    const nextIndex = (index + tabs.length) % tabs.length;
    const nextTab = tabs[nextIndex];
    if (!nextTab) {
      return;
    }

    onChange(nextTab.id);
    tabRefs.current[nextIndex]?.focus();
  };

  const onTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      focusTab(index + 1);
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      focusTab(index - 1);
    }

    if (event.key === "Home") {
      event.preventDefault();
      focusTab(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      focusTab(tabs.length - 1);
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn("filter-tabs", className)}
    >
      {tabs.map((tab, index) => {
        const isActive = value === tab.id;

        return (
          <button
            key={tab.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={getTabId?.(tab.id)}
            aria-selected={isActive}
            aria-controls={panelId}
            tabIndex={isActive ? 0 : -1}
            className={cn("filter-tab", isActive && "filter-tab-active")}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => onTabKeyDown(event, index)}
          >
            {isActive ? (
              <m.span
                layoutId={layoutId}
                className="filter-tab-indicator"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
