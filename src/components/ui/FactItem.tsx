import { MetaLabel } from "@/components/ui/MetaLabel";
import { cn } from "@/lib/utils";

type FactItemProps = {
  label: string;
  children: React.ReactNode;
  valueClassName?: string;
};

export function FactItem({ label, children, valueClassName }: FactItemProps) {
  return (
    <div>
      <MetaLabel as="dt">{label}</MetaLabel>
      <dd className={cn("mt-1 text-sm text-foreground", valueClassName)}>
        {children}
      </dd>
    </div>
  );
}
