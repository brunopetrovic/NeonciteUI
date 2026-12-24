import * as React from "react";
import { cn } from "../lib/utils";

export function ButtonGroup({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="group"
      className={cn(
        "inline-flex items-center [&>*:not(:first-child)]:-ml-px [&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none",
        className,
      )}
      {...props}
    />
  );
}

export function ButtonGroupText({ className, ...props }: React.ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "inline-flex h-10 items-center rounded-md border border-hairline bg-surface-2 px-3 text-sm",
        className,
      )}
      {...props}
    />
  );
}

export function ButtonGroupSeparator({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"span">) {
  return <span className={cn("h-6 w-px bg-hairline", className)} {...props} />;
}
