import { cn } from "@/lib/utils";

const variantClasses = {
  primary:
    "bg-accent-gradient text-white shadow-[0_10px_30px_-12px_var(--accent-glow)] hover:shadow-[0_16px_36px_-12px_var(--accent-glow)]",
  outline:
    "border border-border bg-card text-foreground hover:border-accent/50 hover:bg-card-hover",
  ghost: "text-foreground hover:bg-card-hover",
} as const;

type ButtonVariant = keyof typeof variantClasses;

type SharedProps = {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = SharedProps &
  Omit<React.ComponentProps<"button">, keyof SharedProps> & {
    href?: undefined;
  };

type ButtonAsLink = SharedProps &
  Omit<React.ComponentProps<"a">, keyof SharedProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function buttonClassName(
  variant: ButtonVariant = "primary",
  className?: string,
) {
  return cn(
    "hover-lift inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium tracking-tight transition-[transform,box-shadow,background-color,border-color,color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    className,
  );
}

export function Button(props: ButtonProps) {
  const classes = buttonClassName(props.variant, props.className);

  if ("href" in props && props.href) {
    const { variant, className, children, ...anchorProps } = props;
    void variant;
    void className;

    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const {
    variant,
    className,
    children,
    type = "button",
    ...buttonProps
  } = props as ButtonAsButton;
  void variant;
  void className;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
