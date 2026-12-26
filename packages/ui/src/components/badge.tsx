import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest border motion-safe:transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[color:var(--surface-2)] text-foreground border-[color:var(--hairline)]",
        pink: "bg-[color:var(--neon-pink)]/10 text-[color:var(--neon-pink)] border-[color:var(--neon-pink)]/40 [text-shadow:var(--text-glow-pink)]",
        cyan: "bg-[color:var(--neon-cyan)]/10 text-[color:var(--neon-cyan)] border-[color:var(--neon-cyan)]/40 [text-shadow:var(--text-glow-cyan)]",
        green:
          "bg-[color:var(--neon-green)]/10 text-[color:var(--neon-green)] border-[color:var(--neon-green)]/40 [text-shadow:var(--text-glow-green)]",
        yellow:
          "bg-[color:var(--neon-yellow)]/10 text-[color:var(--neon-yellow)] border-[color:var(--neon-yellow)]/40 [text-shadow:var(--text-glow-yellow)]",
        red: "bg-[color:var(--neon-red)]/10 text-[color:var(--neon-red)] border-[color:var(--neon-red)]/40 [text-shadow:var(--text-glow-red)]",
        outline: "bg-transparent text-muted-foreground border-[color:var(--hairline)]",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
  /** Enables reduced-motion-aware press/hover movement. */
  animated?: boolean;
}

export function Badge({ className, variant, animated = false, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        badgeVariants({ variant }),
        animated &&
          "motion-safe:transition-transform motion-safe:hover:-translate-y-px motion-safe:hover:scale-105 motion-safe:active:scale-95",
        className,
      )}
      {...props}
    />
  );
}
export { badgeVariants };
