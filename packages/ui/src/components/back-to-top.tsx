"use client";
import { cn } from "../lib/utils";
import type { RefObject, ReactNode } from "react";
import { ArrowUp } from "lucide-react";
export function BackToTop({
  targetRef,
  children = "Back to top",
  smooth = true,
  className,
}: {
  targetRef?: RefObject<HTMLElement | null>;
  children?: ReactNode;
  smooth?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        const behavior =
          smooth && !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
            ? "smooth"
            : "instant";
        const el = targetRef?.current;
        if (el) {
          el.focus({ preventScroll: true });
          el.scrollIntoView({ behavior, block: "start" });
        } else window.scrollTo({ top: 0, behavior });
      }}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-hairline bg-surface-1 px-4 py-2 text-sm hover:border-neon-cyan",
        className,
      )}
    >
      <ArrowUp aria-hidden size={16} className="text-neon-cyan" />
      {children}
    </button>
  );
}
