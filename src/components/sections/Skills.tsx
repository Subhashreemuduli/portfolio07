"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { PillTabs } from "@/components/ui/PillTabs";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { skills } from "@/data/skills";
import { skillsContent } from "@/data/site";

const ALL_TAB = "all";

function getTabId(id: string) {
  return `skills-tab-${id.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function Skills() {
  const tabs = useMemo(
    () => [
      { id: ALL_TAB, label: skillsContent.allTab },
      ...skills.map((group) => ({ id: group.category, label: group.category })),
    ],
    [],
  );
  const [activeTab, setActiveTab] = useState(ALL_TAB);

  const visibleSkills = useMemo(() => {
    if (activeTab === ALL_TAB) {
      return skills.flatMap((group) => group.items);
    }

    return skills.find((group) => group.category === activeTab)?.items ?? [];
  }, [activeTab]);

  return (
    <Section
      id="skills"
      eyebrow={skillsContent.eyebrow}
      title={skillsContent.title}
      subtitle={skillsContent.subtitle}
    >
      <Reveal className="mt-10">
        <PillTabs
          tabs={tabs}
          value={activeTab}
          onChange={setActiveTab}
          ariaLabel={skillsContent.tablistLabel}
          layoutId="skills-tab-indicator"
          panelId="skills-panel"
          getTabId={getTabId}
        />
      </Reveal>

      <div
        role="tabpanel"
        id="skills-panel"
        aria-labelledby={getTabId(activeTab)}
        className="mt-8"
      >
        <AnimatePresence mode="wait">
          <m.ul
            key={activeTab}
            className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:flex lg:flex-wrap"
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.04 } },
              exit: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
            }}
          >
            {visibleSkills.map((skill) => (
              <m.li
                key={skill}
                className="min-w-0 lg:w-auto"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: -8 },
                }}
                transition={{ duration: 0.22 }}
              >
                <Badge className="skill-chip flex min-h-11 w-full justify-center px-3 py-2.5 text-center text-sm break-words text-foreground lg:w-auto">
                  {skill}
                </Badge>
              </m.li>
            ))}
          </m.ul>
        </AnimatePresence>
      </div>
    </Section>
  );
}
