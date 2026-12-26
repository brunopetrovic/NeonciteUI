import * as React from "react";
import { cn } from "../lib/utils";

export function InputGroup({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "group flex h-10 has-[textarea]:h-auto w-full items-center rounded-[10px] border border-[color:var(--hairline)] bg-[color:var(--recessed-bg)] shadow-[var(--recessed-shadow)] motion-safe:transition-all focus-within:border-[color:var(--ring)] focus-within:shadow-[0_0_0_1px_var(--ring),0_0_18px_color-mix(in_srgb,var(--ring)_20%,transparent)]",
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupAddon({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex h-full shrink-0 items-center px-3 font-mono text-[11px] text-muted-foreground [&_svg]:h-4 [&_svg]:w-4",
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-full min-w-0 flex-1 bg-transparent px-3 text-[13px] text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupText({ className, ...props }: React.ComponentPropsWithoutRef<"span">) {
  return <span className={cn("font-mono text-xs text-muted-foreground", className)} {...props} />;
}

export function InputGroupTextarea({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-16 w-full resize-y bg-transparent px-3 py-2 text-sm outline-none",
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupButton({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"button">) {
  return (
    <button
      type="button"
      className={cn(
        "mx-1 inline-flex h-8 items-center gap-2 rounded-lg bg-surface-3 px-2 text-xs hover:text-primary focus-visible:outline-ring disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
