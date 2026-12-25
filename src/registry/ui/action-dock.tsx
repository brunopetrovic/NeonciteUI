"use client";
import type * as React from "react";
import { cn } from "@/lib/utils";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/registry/ui/tooltip";

export function ActionDock({
  actions,
  label,
  className,
}: {
  label: string;
  actions: ReadonlyArray<{
    label: string;
    icon: React.ReactNode;
    onClick: React.MouseEventHandler<HTMLButtonElement>;
    disabled?: boolean;
    pressed?: boolean;
  }>;
  className?: string;
}) {
  return (
    <TooltipProvider delayDuration={250}>
      <div
        role="group"
        aria-label={label}
        className={cn(
          "inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-hairline bg-linear-to-b from-surface-3 to-surface-1 p-2 shadow-[var(--shadow-floating)]",
          className,
        )}
      >
        {actions.map((action) => (
          <Tooltip key={action.label}>
            <TooltipTrigger asChild>
              <button
                type="button"
                disabled={action.disabled}
                onClick={action.onClick}
                aria-label={action.label}
                aria-pressed={action.pressed}
                className="relative grid size-10 place-items-center rounded-xl border border-hairline bg-surface-2 text-foreground shadow-[var(--shadow-button)] hover:text-neon-cyan focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40 aria-pressed:border-primary/50 aria-pressed:text-primary motion-safe:transition-transform motion-safe:enabled:hover:-translate-y-1 motion-safe:enabled:hover:scale-110 motion-safe:focus-visible:-translate-y-1 motion-safe:enabled:active:scale-95 [&_svg]:size-5"
              >
                <span aria-hidden>{action.icon}</span>
                {action.pressed && (
                  <span
                    aria-hidden
                    className="absolute -bottom-1 size-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]"
                  />
                )}
              </button>
            </TooltipTrigger>
            <TooltipContent>{action.label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
