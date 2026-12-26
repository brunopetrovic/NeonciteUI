import type * as React from "react";
import { cn } from "../lib/utils";
export function Field({
  orientation = "vertical",
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div"> & {
  orientation?: "vertical" | "horizontal" | "responsive";
}) {
  return (
    <div
      role="group"
      data-orientation={orientation}
      className={cn(
        "flex min-w-0 gap-2 text-sm text-foreground",
        orientation === "vertical"
          ? "flex-col"
          : orientation === "horizontal"
            ? "items-center"
            : "flex-col sm:flex-row sm:items-center",
        className,
      )}
      {...props}
    />
  );
}
export function FieldError({
  errors,
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div"> & { errors?: Array<{ message?: string } | undefined> }) {
  const messages = [...new Set(errors?.map((e) => e?.message).filter(Boolean))];
  if (!children && !messages.length) return null;
  return (
    <div role="alert" className={cn("text-xs text-neon-red", className)} {...props}>
      {children ?? messages.map((message) => <p key={message}>{message}</p>)}
    </div>
  );
}

export function FieldSet({ className, ...props }: React.ComponentPropsWithoutRef<"fieldset">) {
  return <fieldset className={cn("grid min-w-0 gap-4", className)} {...props} />;
}

export function FieldLegend({ className, ...props }: React.ComponentPropsWithoutRef<"legend">) {
  return <legend className={cn("mb-2 font-semibold text-foreground", className)} {...props} />;
}

export function FieldGroup({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("grid min-w-0 gap-4", className)} {...props} />;
}

export function FieldLabel({ className, ...props }: React.ComponentPropsWithoutRef<"label">) {
  return <label className={cn("text-sm font-medium text-foreground", className)} {...props} />;
}

export function FieldTitle({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("text-sm font-medium text-foreground", className)} {...props} />;
}

export function FieldContent({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("grid min-w-0 flex-1 gap-1", className)} {...props} />;
}

export function FieldDescription({ className, ...props }: React.ComponentPropsWithoutRef<"p">) {
  return (
    <p className={cn("text-xs leading-relaxed text-muted-foreground", className)} {...props} />
  );
}

export function FieldSeparator({ className, ...props }: React.ComponentPropsWithoutRef<"hr">) {
  return <hr className={cn("border-hairline", className)} {...props} />;
}
