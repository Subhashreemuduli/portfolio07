import { cn } from "@/lib/utils";

type StatusDotProps = {
  className?: string;
};

export function StatusDot({ className }: StatusDotProps) {
  return (
    <span className={cn("relative flex size-2 shrink-0", className)}>
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-70" />
      <span className="relative inline-flex size-2 rounded-full bg-success" />
    </span>
  );
}
