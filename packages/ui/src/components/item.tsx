import type * as React from "react";
import { cn } from "../lib/utils";
import { Slot } from "@radix-ui/react-slot";
export function Item({
  asChild,
  variant = "outline",
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div"> & {
  asChild?: boolean;
  variant?: "outline" | "plain" | "muted";
}) {
  const Root = asChild ? Slot : "div";
  return (
    <Root
      className={cn(
        "flex min-w-0 flex-wrap items-center gap-3 rounded-xl p-3 text-sm focus-visible:outline-2 focus-visible:outline-ring",
        variant === "outline" && "border border-hairline bg-surface-1",
        variant === "muted" && "bg-surface-2",
        asChild && "hover:bg-surface-3",
        className,
      )}
      {...props}
    />
  );
}

export function ItemGroup({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("grid gap-2", className)} {...props} />;
}

export function ItemSeparator({ className, ...props }: React.ComponentPropsWithoutRef<"hr">) {
  return <hr className={cn("border-hairline", className)} {...props} />;
}

export function ItemMedia({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-lg bg-surface-3 text-neon-cyan",
        className,
      )}
      {...props}
    />
  );
}

export function ItemContent({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("grid min-w-0 flex-1 gap-1", className)} {...props} />;
}

export function ItemTitle({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("font-medium text-foreground", className)} {...props} />;
}

export function ItemDescription({ className, ...props }: React.ComponentPropsWithoutRef<"p">) {
  return <p className={cn("text-xs text-muted-foreground", className)} {...props} />;
}

export function ItemActions({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("flex items-center gap-2", className)} {...props} />;
}

export function ItemHeader({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div className={cn("flex w-full items-center justify-between gap-2", className)} {...props} />
  );
}

export function ItemFooter({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div className={cn("flex w-full items-center justify-between gap-2", className)} {...props} />
  );
}
