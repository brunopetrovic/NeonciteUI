"use client";
import { useState } from "react";
import { CalendarClock } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { NativeSelect } from "@/registry/ui/native-select";
import { CopyButton } from "@/registry/ui/copy-button";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export function CronPlanner() {
  const [selected, setSelected] = useState([1, 2, 3, 4, 5]);
  const [hour, setHour] = useState(9);
  const [minute, setMinute] = useState(15);
  const cron = minute + " " + hour + " * * " + (selected.length === 7 ? "*" : selected.join(","));
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <CalendarClock aria-hidden className="text-neon-cyan" />
            Recurring job
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            UTC · 5 fields
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {days.map((day, i) => (
            <button
              type="button"
              key={day}
              className="rounded-lg border border-hairline bg-surface-1 px-3 py-2 text-xs hover:border-neon-cyan focus-visible:outline-ring aria-pressed:border-neon-cyan aria-pressed:bg-neon-cyan/10 aria-pressed:text-neon-cyan"
              aria-pressed={selected.includes(i)}
              onClick={() =>
                setSelected(
                  selected.includes(i) ? selected.filter((v) => v !== i) : [...selected, i].sort(),
                )
              }
            >
              {day}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {[
            { label: "Hour", value: hour, set: setHour, count: 24 },
            { label: "Minute", value: minute, set: setMinute, count: 60 },
          ].map(({ label, value, set, count }) => (
            <label key={label} className="grid gap-2 text-xs text-muted-foreground">
              {label}
              <NativeSelect value={value} onChange={(e) => set(+e.target.value)}>
                {Array.from({ length: count }, (_, i) => (
                  <option key={i} value={i}>
                    {String(i).padStart(2, "0")}
                  </option>
                ))}
              </NativeSelect>
            </label>
          ))}
          <Button
            type="button"
            className="self-end"
            variant="ghost"
            onClick={() => setSelected([0, 1, 2, 3, 4, 5, 6])}
          >
            Every day
          </Button>
        </div>
        <div className="rounded-xl border border-neon-cyan/20 bg-gradient-to-br from-neon-cyan/10 via-surface-1 to-surface-1 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <code className="font-mono text-xl tabular-nums" role="status">
              {selected.length ? cron : "Select a day"}
            </code>
            <CopyButton value={cron} disabled={!selected.length} />
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            {selected.length} runs per week · {String(hour).padStart(2, "0")}:
            {String(minute).padStart(2, "0")} UTC
          </p>
        </div>
      </div>
    </section>
  );
}
