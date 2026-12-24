import type * as React from "react";
import { cn } from "../lib/utils";
export function Message({
  align = "start",
  className,
  ...props
}: React.ComponentPropsWithoutRef<"article"> & { align?: "start" | "end" }) {
  return (
    <article
      className={cn(
        "flex items-start gap-3 text-sm leading-relaxed",
        align === "end" && "flex-row-reverse text-end",
        className,
      )}
      {...props}
    />
  );
}

export function MessageGroup({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("grid gap-4", className)} {...props} />;
}

export function MessageAvatar({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-surface-3 font-mono text-xs text-neon-cyan",
        className,
      )}
      {...props}
    />
  );
}

export function MessageContent({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn("min-w-0 flex-1 space-y-1 [overflow-wrap:anywhere]", className)}
      {...props}
    />
  );
}

export function MessageHeader({ className, ...props }: React.ComponentPropsWithoutRef<"header">) {
  return <header className={cn("text-xs font-medium", className)} {...props} />;
}

export function MessageFooter({ className, ...props }: React.ComponentPropsWithoutRef<"footer">) {
  return (
    <footer
      className={cn("flex items-center gap-2 text-xs text-muted-foreground", className)}
      {...props}
    />
  );
}
