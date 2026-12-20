import { Badge } from "@/components/ui/Badge";
import { skills } from "@/data/skills";
import { cn } from "@/lib/utils";

const marqueeItems = skills.flatMap((group) => group.items);
const firstRow = marqueeItems.filter((_, index) => index % 2 === 0);
const secondRow = marqueeItems.filter((_, index) => index % 2 === 1);

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const loopItems = [...items, ...items];

  return (
    <div className="skill-marquee">
      <div
        className={cn(
          "skill-marquee-track",
          reverse && "skill-marquee-track-reverse",
        )}
      >
        {loopItems.map((item, index) => (
          <Badge
            key={`${item}-${index}`}
            className="skill-chip px-3 py-1.5 text-xs text-foreground sm:px-4 sm:py-2 sm:text-sm"
            aria-hidden={index >= items.length ? true : undefined}
          >
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}

export function SkillMarquee({ className }: { className?: string }) {
  return (
    <div
      className={cn("space-y-3 overflow-x-clip sm:space-y-4", className)}
    >
      <MarqueeRow items={firstRow} />
      <MarqueeRow items={secondRow} reverse />
    </div>
  );
}
