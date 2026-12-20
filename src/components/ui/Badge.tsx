import { cn } from "@/lib/utils";

type BadgeProps = React.ComponentProps<"span">;

export function Badge({ className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium tracking-wide text-muted backdrop-blur-md",
        className,
      )}
      {...props}
    />
  );
}

export const Tag = Badge;
