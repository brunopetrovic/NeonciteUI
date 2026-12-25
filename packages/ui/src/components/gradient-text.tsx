import type * as React from "react";
import { cn } from "../lib/utils";

export function GradientText({
  className,
  variant = "prism",
  ...props
}: React.ComponentPropsWithoutRef<"span"> & { variant?: "prism" | "solar" | "polar" }) {
  return (
    <span
      {...props}
      className={cn(
        "bg-linear-to-r bg-size-[150%_100%] bg-clip-text bg-left text-transparent hover:bg-right motion-safe:transition-[background-position] motion-safe:duration-500 forced-colors:text-[CanvasText] print:text-foreground",
        {
          prism: "from-neon-pink via-foreground to-neon-cyan",
          solar: "from-neon-yellow via-neon-orange to-neon-pink",
          polar: "from-neon-green via-neon-cyan to-neon-blue",
        }[variant],
        className,
      )}
    />
  );
}
