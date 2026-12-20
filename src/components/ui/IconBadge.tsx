import { cn } from "@/lib/utils";

type IconBadgeProps = {
  children: React.ReactNode;
  className?: string;
};

export function IconBadge({ children, className }: IconBadgeProps) {
  return (
    <span
      className={cn(
        "bg-accent-gradient inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-white",
        className,
      )}
    >
      {children}
    </span>
  );
}
