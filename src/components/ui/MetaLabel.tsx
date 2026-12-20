import { cn } from "@/lib/utils";

type MetaLabelProps = {
  children: React.ReactNode;
  tone?: "muted" | "accent";
  as?: "p" | "span" | "dt";
  className?: string;
};

export function MetaLabel({
  children,
  tone = "muted",
  as: Comp = "p",
  className,
}: MetaLabelProps) {
  return (
    <Comp
      className={cn(
        "text-xs tracking-[0.18em] uppercase",
        tone === "accent" ? "text-accent" : "text-muted",
        className,
      )}
    >
      {children}
    </Comp>
  );
}
