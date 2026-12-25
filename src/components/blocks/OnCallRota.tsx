"use client";
import { useState } from "react";
import { Headset, ArrowLeftRight } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { NativeSelect } from "@/registry/ui/native-select";

const names = ["Lee", "Ana", "Sam", "Noa"];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const initial = [0, 1, 2, 3, 0, 1, 2];
export function OnCallRota() {
  const [schedule, setSchedule] = useState(initial);
  const [from, setFrom] = useState(1);
  const [to, setTo] = useState(4);
  const [note, setNote] = useState("Select a day to begin a shift swap.");
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Headset className="text-neon-yellow" aria-hidden />
            On-call rota
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            Week 14 · demo
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2 @xl:grid-cols-7">
          {days.map((day, i) => (
            <button
              type="button"
              key={day}
              aria-pressed={from === i}
              onClick={() => setFrom(i)}
              className="grid justify-items-center gap-3 rounded-xl border border-hairline bg-surface-1 py-3 hover:border-neon-pink aria-pressed:border-neon-cyan"
            >
              <span className="text-xs leading-relaxed text-muted-foreground">{day}</span>
              <span
                className={
                  "grid size-8 place-items-center rounded-full " +
                  [
                    "bg-neon-yellow/15 text-neon-yellow",
                    "bg-neon-cyan/15 text-neon-cyan",
                    "bg-neon-pink/15 text-neon-pink",
                    "bg-neon-green/15 text-neon-green",
                  ][schedule[i]]
                }
              >
                {names[schedule[i]][0]}
              </span>
              <span>{names[schedule[i]]}</span>
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-hairline bg-surface-1 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>
              {days[from]} · {names[schedule[from]]}
            </span>
            <ArrowLeftRight aria-hidden size={16} />
            <NativeSelect
              aria-label="Swap with"
              value={to}
              onChange={(e) => setTo(+e.target.value)}
            >
              {days.map((d, i) => (
                <option value={i} key={d}>
                  {d} · {names[schedule[i]]}
                </option>
              ))}
            </NativeSelect>
            <Button
              type="button"
              variant="primary"
              size="sm"
              disabled={schedule[from] === schedule[to]}
              onClick={() => {
                const next = [...schedule];
                next[from] = schedule[to];
                next[to] = schedule[from];
                setSchedule(next);
                setNote(days[from] + " and " + days[to] + " swapped locally.");
              }}
            >
              Swap
            </Button>
          </div>
        </div>
        <p role="status" className="text-xs leading-relaxed text-muted-foreground">
          {schedule[from] === schedule[to] ? "Choose another teammate." : note}
        </p>
      </div>
    </section>
  );
}
