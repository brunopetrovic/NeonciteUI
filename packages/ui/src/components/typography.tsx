import type * as React from "react";
import { cn } from "../lib/utils";
const styles = {
  h1: "text-4xl font-semibold tracking-tight text-balance sm:text-5xl",
  h2: "text-3xl font-semibold tracking-tight",
  h3: "text-2xl font-semibold tracking-tight",
  h4: "text-lg font-semibold",
  p: "leading-7",
  blockquote: "border-s-2 border-primary ps-4 italic text-muted-foreground",
  code: "rounded-md bg-surface-2 px-1.5 py-1 font-mono text-sm text-neon-cyan",
  ul: "list-disc space-y-1 ps-6 marker:text-primary",
  ol: "list-decimal space-y-1 ps-6 marker:text-primary",
  small: "text-xs text-muted-foreground",
  span: "font-mono text-xs uppercase tracking-widest text-primary",
};
export function Typography({
  as: Tag = "p",
  className,
  ...props
}: React.HTMLAttributes<HTMLElement> & { as?: keyof typeof styles }) {
  return (
    <Tag
      className={cn("scroll-mt-24 [overflow-wrap:anywhere]", styles[Tag], className)}
      {...props}
    />
  );
}
