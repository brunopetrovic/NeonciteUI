"use client";
import { useState } from "react";
import { Moon } from "lucide-react";
import { Switch } from "@/registry/ui/switch";
const hours = Array.from({ length: 24 }, (_, i) => i);
function clock(h: number) {
  return `${String(h).padStart(2, "0")}:00`;
}
export function QuietHours() {
  const [start, setStart] = useState(22);
  const [end, setEnd] = useState(7);
  const [enabled, setEnabled] = useState(true);
  const duration = (end - start + 24) % 24 || 24;
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Local schedule demo · UTC
            </p>
            <h2 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
              <Moon size={21} />
              Quiet hours
            </h2>
          </div>
          <Switch aria-label="Enable quiet hours" checked={enabled} onCheckedChange={setEnabled} />
        </div>
        <div className="rounded-xl border border-hairline bg-surface-0 p-4 my-6">
          <div dir="ltr" aria-hidden="true">
            <div className="flex gap-1">
              {hours.map((h) => (
                <div
                  key={h}
                  className={`h-16 flex-1 rounded-sm ${enabled && (h - start + 24) % 24 < duration ? "bg-neon-cyan" : "bg-surface-3"}`}
                />
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground mt-3 font-mono">
              <span>00</span>
              <span>06</span>
              <span>12</span>
              <span>18</span>
              <span>24</span>
            </div>
          </div>
        </div>
        <fieldset disabled={!enabled} className="grid grid-cols-2 gap-3 disabled:opacity-50">
          <legend className="sr-only">Daily quiet interval</legend>
          <label className="grid gap-2">
            Start
            <select
              className="h-10 rounded-lg border border-hairline bg-surface-0 px-3 text-sm text-foreground focus-visible:outline-ring [color-scheme:dark]"
              value={start}
              onChange={(e) => setStart(+e.target.value)}
            >
              {hours.map((h) => (
                <option key={h} value={h}>
                  {clock(h)}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2">
            End
            <select
              className="h-10 rounded-lg border border-hairline bg-surface-0 px-3 text-sm text-foreground focus-visible:outline-ring [color-scheme:dark]"
              value={end}
              onChange={(e) => setEnd(+e.target.value)}
            >
              {hours.map((h) => (
                <option key={h} value={h}>
                  {clock(h)}
                </option>
              ))}
            </select>
          </label>
        </fieldset>
        <p role="status" className="mt-5">
          {enabled
            ? `Quiet for ${duration} h · ${clock(start)} to ${clock(end)}${end <= start ? " next day" : ""}`
            : "No quiet hours scheduled"}
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          Matching times mute all day. This preview does not change delivery settings.
        </p>
      </div>
    </section>
  );
}
