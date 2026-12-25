"use client";
import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";
const sites = [
  {
    name: "North depot",
    hours: "08:00–16:00",
    distance: "1.2 km",
    x: 28,
    y: 25,
    note: "Collect from the side entrance beside the loading bay.",
  },
  {
    name: "Canal lockers",
    hours: "24 hours",
    distance: "2.4 km",
    x: 61,
    y: 52,
    note: "Find the blue lockers under the pedestrian bridge.",
  },
  {
    name: "South studio",
    hours: "10:00–20:00",
    distance: "3.8 km",
    x: 38,
    y: 78,
    note: "Use the lift to the second floor and ask at reception.",
  },
];
export function PickupLocator() {
  const [site, setSite] = useState(sites[0]);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
          Demo locations · Schematic map
        </p>
        <h2 className="text-2xl font-semibold tracking-tight mb-5">Choose a pickup point</h2>
        <div className="grid gap-4 @2xl:grid-cols-[1.25fr_1fr]">
          <div
            className="relative min-h-72 overflow-hidden rounded-xl border border-hairline bg-surface-0"
            dir="ltr"
          >
            <svg
              viewBox="0 0 400 320"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 size-full text-hairline"
            >
              <path
                d="M200 -10Q180 140 300 170T420 310"
                fill="none"
                stroke="var(--neon-cyan)"
                strokeOpacity=".22"
                strokeWidth="30"
              />
              {Array.from({ length: 10 }, (_, i) => (
                <path
                  key={i}
                  d={`M${i * 55 - 95} 0l100 320 M0 ${i * 50 - 15}l400 -100`}
                  stroke="currentColor"
                  strokeWidth="4"
                />
              ))}
              <path
                d={`M200 160 L${site.x * 4} ${site.y * 3.2}`}
                stroke="var(--neon-cyan)"
                strokeDasharray="4 5"
                strokeWidth={2}
              />
            </svg>
            <Navigation
              aria-label="Starting point"
              role="img"
              className="absolute top-1/2 left-1/2 -translate-1/2 text-neon-cyan"
              size={18}
            />
            {sites.map((s, i) => (
              <button
                type="button"
                key={s.name}
                aria-label={`Locate ${s.name}`}
                aria-pressed={site === s}
                className="absolute size-10 -translate-1/2 rounded-full border border-hairline bg-surface-3 font-mono aria-pressed:bg-neon-cyan aria-pressed:text-surface-0 focus-visible:outline-ring"
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
                onClick={() => setSite(s)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="grid gap-3">
            {sites.map((s, i) => (
              <button
                type="button"
                className="rounded-xl border border-hairline bg-surface-2 p-4 text-start hover:border-muted-foreground aria-pressed:border-neon-cyan aria-pressed:bg-neon-cyan/5 focus-visible:outline-ring"
                key={s.name}
                onClick={() => setSite(s)}
                aria-pressed={site === s}
              >
                <span className="flex flex-wrap items-center justify-between gap-3">
                  {i + 1}. {s.name}
                  <span className="text-xs text-muted-foreground">{s.distance}</span>
                </span>
                <span className="text-xs text-muted-foreground">{s.hours}</span>
              </button>
            ))}
          </div>
        </div>
        <p role="status" className="flex flex-wrap items-center gap-3 mt-5">
          <MapPin className="text-neon-cyan" size={18} />
          {site.note}
        </p>
      </div>
    </section>
  );
}
