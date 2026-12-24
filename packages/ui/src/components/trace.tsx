import type * as React from "react";
import { cn } from "../lib/utils";
const states = {
  pending: "text-muted-foreground",
  running: "text-neon-cyan",
  complete: "text-neon-green",
  failed: "text-neon-red",
};
export function Trace({
  label,
  status = "pending",
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<"details"> & {
  label: React.ReactNode;
  status?: keyof typeof states;
}) {
  return (
    <details
      className={cn("rounded-lg border border-hairline bg-surface-1 text-sm", className)}
      {...props}
    >
      <summary className="cursor-pointer rounded-lg p-3 marker:text-muted-foreground focus-visible:outline-ring">
        <span
          className={cn("float-end ms-3 font-mono text-xs uppercase leading-5", states[status])}
        >
          {status}
        </span>
        {label}
      </summary>
      <div className="border-t border-hairline px-4 py-3 text-muted-foreground [overflow-wrap:anywhere]">
        {children}
      </div>
    </details>
  );
}

export function TraceGroup({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("grid gap-2", className)} {...props} />;
}

export function TraceLine({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("border-s border-hairline ps-3 text-sm", className)} {...props} />;
}
