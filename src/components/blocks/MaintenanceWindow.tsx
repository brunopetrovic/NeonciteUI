"use client";
import { useState } from "react";
import { CalendarRange } from "lucide-react";
import { NativeSelect } from "@/registry/ui/native-select";
import { Slider } from "@/registry/ui/slider";
import { CopyButton } from "@/registry/ui/copy-button";

const periods = [15, 30, 60, 90, 120];
const time = (minutes: number) =>
  String(Math.floor(minutes / 60) % 24).padStart(2, "0") +
  ":" +
  String(minutes % 60).padStart(2, "0");
export function MaintenanceWindow() {
  const [start, setStart] = useState(180);
  const [length, setLength] = useState(60);
  const end = start + length;
  const blocked = start < 1080 && end > 540;
  const summary =
    "Maintenance · " +
    time(start) +
    "–" +
    time(end) +
    (end >= 1440 ? " (+1 day)" : "") +
    " UTC · " +
    length +
    " minutes";
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <CalendarRange className="text-neon-cyan" aria-hidden />
            Maintenance window
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            Daily · UTC
          </span>
        </div>
        <div className="rounded-xl border border-hairline bg-surface-1 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs leading-relaxed text-muted-foreground">00:00</span>
            <span className="text-xs leading-relaxed text-muted-foreground">12:00</span>
            <span className="text-xs leading-relaxed text-muted-foreground">24:00</span>
          </div>
          <div className="relative my-4 h-10 overflow-hidden rounded-lg bg-surface-3" aria-hidden>
            <div
              className="absolute inset-y-0 bg-neon-yellow/25"
              style={{ left: "37.5%", width: "37.5%" }}
            />
            <div
              className="absolute inset-y-1 rounded bg-neon-cyan"
              style={{ left: start / 14.4 + "%", width: length / 14.4 + "%" }}
            />
            {end > 1440 && (
              <div
                className="absolute inset-y-1 left-0 rounded bg-neon-cyan"
                style={{ width: (end - 1440) / 14.4 + "%" }}
              />
            )}
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Protected hours · 09:00 to 18:00 UTC
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xl tabular-nums">
            {time(start)} → {time(end)}
            {end >= 1440 ? " +1d" : ""}
          </p>
          <NativeSelect
            aria-label="Duration"
            value={length}
            onChange={(e) => setLength(+e.target.value)}
          >
            {periods.map((v) => (
              <option key={v} value={v}>
                {v} min
              </option>
            ))}
          </NativeSelect>
        </div>
        <Slider
          min={0}
          step={15}
          max={1425}
          value={[start]}
          onValueChange={([v]) => setStart(v)}
          aria-label="Start in minutes after midnight UTC"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span role="status" className={blocked ? "text-neon-yellow" : "text-neon-green"}>
            {blocked ? "Conflicts with protected hours" : "No overlap"}
          </span>
          <CopyButton value={summary} idleLabel="Copy notice" disabled={blocked} />
        </div>
      </div>
    </section>
  );
}
