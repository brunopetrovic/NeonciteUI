"use client";

import * as React from "react";
import { DayPicker } from "react-day-picker";
import { cn } from "../lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

const monthButton =
  "absolute top-0 z-10 inline-flex size-8 items-center justify-center rounded-[8px] border border-[color:var(--hairline)] bg-transparent text-muted-foreground hover:bg-white/5 hover:text-foreground motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-[color:var(--ring)] aria-disabled:cursor-not-allowed aria-disabled:opacity-40";

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  components,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("w-fit max-w-full p-3 sm:p-4", className)}
      classNames={{
        months: "relative flex max-w-full flex-col gap-4 sm:flex-row",
        month: "relative min-w-0 w-[15.75rem] max-w-full space-y-3",
        month_caption: "flex min-h-8 items-center justify-center px-8",
        caption_label: "text-[13px] font-mono font-semibold text-foreground",
        nav: "absolute inset-x-0 top-0 z-10",
        button_previous: cn(monthButton, "start-0"),
        button_next: cn(monthButton, "end-0"),
        month_grid: "w-full table-fixed border-collapse",
        weekday:
          "h-7 text-muted-foreground font-mono text-[10px] uppercase tracking-widest font-normal",
        day: "relative h-9 p-0 text-center text-[13px] text-foreground focus-within:z-10",
        day_button: cn(
          "flex h-9 w-full items-center justify-center rounded-[8px] p-0 font-normal motion-safe:transition-colors",
          "enabled:hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-[color:var(--ring)]",
        ),
        today:
          "[&>button]:border [&>button]:border-[color:var(--primary)]/40 text-[color:var(--primary)]",
        outside: "text-muted-foreground",
        disabled: "opacity-40 [&>button]:cursor-not-allowed",
        selected:
          "[&>button]:bg-[color:var(--primary)] [&>button]:text-[color:var(--surface-0)] [&>button]:shadow-[var(--glow-pink)] [&>button:hover]:bg-[color:var(--primary)]",
        range_middle:
          "[&>button]:bg-[color:var(--primary)]/15 [&>button]:text-foreground [&>button]:shadow-none",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === "left" ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          ),
        ...components,
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
