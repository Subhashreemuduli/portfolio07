import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const iconButtonClassName =
  "tap-target inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70";

type IconButtonBase = {
  label: string;
  className?: string;
  children: React.ReactNode;
};

type IconButtonAsButton = IconButtonBase &
  Omit<React.ComponentProps<"button">, keyof IconButtonBase | "aria-label"> & {
    href?: undefined;
  };

type IconButtonAsLink = IconButtonBase &
  Omit<React.ComponentProps<"a">, keyof IconButtonBase | "aria-label"> & {
    href: string;
  };

export const IconButton = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  IconButtonAsButton | IconButtonAsLink
>(function IconButton(props, ref) {
  const classes = cn(iconButtonClassName, props.className);

  if ("href" in props && props.href) {
    const { label, className, children, ...anchorProps } = props;
    void className;

    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={classes}
        aria-label={label}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const {
    label,
    className,
    children,
    type = "button",
    ...buttonProps
  } = props as IconButtonAsButton;
  void className;

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      className={classes}
      aria-label={label}
      {...buttonProps}
    >
      {children}
    </button>
  );
});
