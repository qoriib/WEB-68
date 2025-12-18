import { cloneElement, type ButtonHTMLAttributes, type ReactElement, type ReactNode } from "react";
import { cn } from "@/components/utils";

type ButtonVariant = "default" | "secondary" | "ghost";

type ButtonProps = {
  variant?: ButtonVariant;
  asChild?: boolean;
  className?: string;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "default",
  asChild,
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:pointer-events-none disabled:opacity-50";

  const variants: Record<ButtonVariant, string> = {
    default:
      "bg-primary text-primary-foreground shadow-sm hover:opacity-90 active:opacity-90",
    secondary:
      "border border-border bg-card text-foreground shadow-sm hover:bg-muted/40 active:bg-muted/40",
    ghost: "bg-transparent text-foreground hover:bg-muted/60 active:bg-muted/60"
  };

  const classes = cn(base, variants[variant], className);

  if (asChild) {
    const child = children as ReactElement<{ className?: string }>;
    return cloneElement(child, {
      className: cn(classes, child.props.className)
    });
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
