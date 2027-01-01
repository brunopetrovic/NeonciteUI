"use client";
import { useState } from "react";
import { CalendarDays, Clock } from "lucide-react";
import { Button } from "@/registry/ui/button";
const dates = ["2027-01-11", "2027-01-12", "2027-01-13"];
const zones = ["UTC", "America/New_York", "Asia/Tokyo"];
export function MeetingPlanner() {
  const [date, setDate] = useState(dates[0]);
  const [slot, setSlot] = useState(14);
  const [zone, setZone] = useState("UTC");
  function format(hour: number) {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(new Date(`${date}T${hour}:00:00Z`));
  }
  const slots = date === dates[1] ? [12, 15, 16] : [13, 14, 18];
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="grid @2xl:grid-cols-[1fr_1.7fr]">
        <div className="p-5 @lg:p-8 bg-linear-to-br from-neon-cyan/10 to-transparent">
          <CalendarDays className="mb-6 text-neon-cyan" />
          <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
            Demo calendar
          </p>
          <h2 className="text-2xl font-semibold tracking-tight mt-2">Design review</h2>
          <p className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground my-4">
            <Clock size={16} />
            30 min · Video
          </p>
          <div aria-live="polite" className="rounded-xl border border-hairline bg-surface-0 p-4">
            <p className="text-xs text-muted-foreground">Selected local time</p>
            <strong className="my-1 block text-xl">{format(slot)}</strong>
            {zone}
          </div>
        </div>
        <div className="p-5 @lg:p-8">
          <h3 className="font-medium">January 2027 · UTC dates</h3>
          <div className="my-4 grid grid-cols-3 gap-2">
            {dates.map((d, i) => (
              <button
                type="button"
                key={d}
                className="rounded-xl border border-hairline bg-surface-2 p-4 text-start hover:border-muted-foreground aria-pressed:border-neon-cyan aria-pressed:bg-neon-cyan/5 focus-visible:outline-ring flex flex-col items-center"
                aria-pressed={date === d}
                onClick={() => {
                  setDate(d);
                  setSlot(i === 1 ? 12 : 13);
                }}
              >
                {["Mon", "Tue", "Wed"][i]}
                <span className="text-xl">{11 + i}</span>
              </button>
            ))}
          </div>
          <label className="grid gap-2">
            Display times in
            <select
              className="h-10 rounded-lg border border-hairline bg-surface-0 px-3 text-sm text-foreground focus-visible:outline-ring w-full [color-scheme:dark]"
              value={zone}
              onChange={(e) => setZone(e.target.value)}
            >
              {zones.map((z) => (
                <option key={z}>{z}</option>
              ))}
            </select>
          </label>
          <div className="flex flex-wrap items-center gap-3 my-4">
            {slots.map((h) => (
              <Button
                type="button"
                key={h}
                size="sm"
                variant={slot === h ? "neon" : "default"}
                aria-pressed={slot === h}
                onClick={() => setSlot(h)}
              >
                {format(h)}
              </Button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Times may roll into the next day. Preview only, no booking sent.
          </p>
        </div>
      </div>
    </section>
  );
}
