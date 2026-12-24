import type * as React from "react";
import { cn } from "../lib/utils";
export function Bubble({
  align = "start",
  variant = "default",
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div"> & {
  align?: "start" | "end";
  variant?: "default" | "accent" | "quiet";
}) {
  return (
    <div
      className={cn(
        "w-fit max-w-[90%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed [overflow-wrap:anywhere]",
        align === "end" ? "ms-auto rounded-ee-sm" : "rounded-es-sm",
        variant === "accent"
          ? "border border-primary/30 bg-primary/10"
          : variant === "default"
            ? "border border-hairline bg-surface-2"
            : "bg-surface-1",
        className,
      )}
      {...props}
    />
  );
}

export function BubbleContent({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("space-y-2", className)} {...props} />;
}

export function BubbleGroup({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("grid gap-1", className)} {...props} />;
}

export function BubbleReactions({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("flex flex-wrap gap-1 text-xs", className)} {...props} />;
}
