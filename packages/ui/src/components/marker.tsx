import type * as React from "react";
import { cn } from "../lib/utils";
export function Marker({
  variant = "separator",
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div"> & { variant?: "status" | "separator" | "bordered" }) {
  return (
    <div
      role={variant === "status" ? "status" : undefined}
      className={cn(
        "flex items-center justify-center gap-2 font-mono text-xs text-muted-foreground",
        variant === "separator" &&
          "before:h-px before:flex-1 before:bg-hairline after:h-px after:flex-1 after:bg-hairline",
        variant === "bordered" && "rounded-lg border border-hairline p-2",
        variant === "status" && "text-neon-cyan",
        className,
      )}
      {...props}
    />
  );
}

export function MarkerContent({ className, ...props }: React.ComponentPropsWithoutRef<"span">) {
  return <span className={cn("text-xs", className)} {...props} />;
}

export function MarkerIcon({ className, ...props }: React.ComponentPropsWithoutRef<"span">) {
  return <span className={cn("inline-flex size-4 items-center", className)} {...props} />;
}
