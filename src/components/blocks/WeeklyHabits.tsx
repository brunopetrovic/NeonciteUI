"use client";
import { useState } from "react";
import { Sprout, Undo2 } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Progress } from "@/registry/ui/progress";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const habits = ["Walk outside", "Read 10 pages", "Journal"];
const initial = [
  [true, true, false, true, false, false, false],
  [true, false, true, true, true, false, false],
  [false, true, true, true, false, false, false],
];
export function WeeklyHabits() {
  const [week, setWeek] = useState(initial);
  const count = week.flat().filter(Boolean).length;
  const target = days.length * habits.length;
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Sprout aria-hidden className="text-neon-green" />
            Weekly habits
          </h2>
          <Button type="button" variant="ghost" size="sm" onClick={() => setWeek(initial)}>
            <Undo2 />
            Restore demo
          </Button>
        </div>
        <div className="rounded-xl border border-neon-cyan/20 bg-gradient-to-br from-neon-cyan/10 via-surface-1 to-surface-1 p-5">
          <p className="font-mono text-3xl tracking-tight tabular-nums" role="status">
            {count}{" "}
            <span className="text-xs leading-relaxed text-muted-foreground">
              of {target} check-ins
            </span>
          </p>
          <Progress
            className="mt-4"
            aria-label="Weekly completion"
            value={(100 * count) / target}
          />
        </div>
        {habits.map((habit, i) => (
          <div key={habit} className="grid items-center gap-3 @xl:grid-cols-[9rem_1fr]">
            <h3 className="text-base font-medium tracking-tight">{habit}</h3>
            <div className="grid grid-cols-7 gap-1">
              {days.map((day, j) => (
                <button
                  type="button"
                  key={day}
                  aria-label={habit + " " + day}
                  aria-pressed={week[i][j]}
                  className="h-11 rounded-lg border border-hairline bg-surface-1 font-mono text-[11px] hover:border-neon-cyan aria-pressed:border-neon-green/50 aria-pressed:bg-neon-green/15 aria-pressed:text-neon-green"
                  onClick={() =>
                    setWeek(
                      week.map((row, r) => (r === i ? row.map((v, c) => (c === j ? !v : v)) : row)),
                    )
                  }
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
