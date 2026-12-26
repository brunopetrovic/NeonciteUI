"use client";
import * as Tabs from "@radix-ui/react-tabs";
import { useState, type ReactNode } from "react";
import { cn } from "../lib/utils";

export interface SlidingTabsProps {
  label: string;
  /** Use unique, stable values for the tab and panel associations. */
  items: ReadonlyArray<{ value: string; label: ReactNode; content: ReactNode; disabled?: boolean }>;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: "pill" | "underline";
  accent?: "cyan" | "pink";
  dir?: "ltr" | "rtl";
  className?: string;
}

export function SlidingTabs({
  items,
  label,
  value,
  defaultValue,
  onValueChange,
  variant = "pill",
  accent = "cyan",
  dir = "ltr",
  className,
}: SlidingTabsProps) {
  const [selected, setSelected] = useState(defaultValue);
  const current =
    items.find((item) => item.value === (value ?? selected) && !item.disabled) ??
    items.find((item) => !item.disabled);
  if (!items.length) return null;
  const index = current ? items.indexOf(current) : 0;
  const pill = variant === "pill";
  return (
    <Tabs.Root
      dir={dir}
      className={cn("min-w-0 max-w-full", className)}
      value={current?.value ?? ""}
      onValueChange={(next) => {
        if (value === undefined) setSelected(next);
        onValueChange?.(next);
      }}
    >
      <div className="max-w-full overflow-x-auto rounded-2xl border border-hairline bg-surface-1 p-1">
        <Tabs.List
          aria-label={label}
          className={cn(
            "relative isolate grid w-full min-w-max grid-flow-col auto-cols-fr",
            accent === "cyan" ? "[--slide:var(--neon-cyan)]" : "[--slide:var(--neon-pink)]",
          )}
        >
          {current && (
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute start-0 bottom-0 -z-10 bg-(--slide) shadow-[0_0_18px_color-mix(in_srgb,var(--slide)_25%,transparent)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(.2,.8,.2,1)]",
                pill ? "h-full rounded-xl" : "h-0.5 rounded-full",
              )}
              style={{
                width: 100 / items.length + "%",
                transform: "translateX(" + (dir === "rtl" ? -100 : 100) * index + "%)",
              }}
            />
          )}
          {items.map((item) => (
            <Tabs.Trigger
              key={item.value}
              value={item.value}
              disabled={item.disabled}
              className={cn(
                "flex min-h-10 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground outline-offset-[-3px] hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
                pill
                  ? "data-[state=active]:text-surface-0 data-[state=active]:focus-visible:outline-surface-0"
                  : "data-[state=active]:text-(--slide)",
              )}
            >
              {item.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </div>
      {items.map((item) => (
        <Tabs.Content
          key={item.value}
          value={item.value}
          className="mt-4 rounded-xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring motion-safe:data-[state=active]:animate-in motion-safe:fade-in motion-safe:duration-200"
        >
          {item.content}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
