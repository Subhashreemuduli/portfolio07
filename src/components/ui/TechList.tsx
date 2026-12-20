import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

type TechListProps = {
  items: string[];
  className?: string;
};

export function TechList({ items, className }: TechListProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <Badge key={item}>{item}</Badge>
      ))}
    </div>
  );
}
