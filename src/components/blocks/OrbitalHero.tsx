"use client";
import { useId, useState } from "react";
import { ArrowRight, RadioTower } from "lucide-react";
import { Button } from "@/registry/ui/button";

const regions = [
  { code: "FRA", city: "Frankfurt", latency: 18, color: "var(--neon-pink)" },
  { code: "SIN", city: "Singapore", latency: 84, color: "var(--neon-cyan)" },
  { code: "SFO", city: "San Francisco", latency: 59, color: "var(--neon-lime)" },
];

function Orbit({ region }: { region: (typeof regions)[number] }) {
  const id = useId();
  return (
    <svg viewBox="-250 -220 500 440" className="w-full" aria-hidden="true">
      <defs>
        <radialGradient id={id}>
          <stop stopColor={region.color} stopOpacity=".4" />
          <stop offset=".46" stopColor={region.color} stopOpacity=".17" />
          <stop offset="1" stopColor={region.color} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "-rim"} gradientTransform="rotate(58 .5 .5)">
          <stop stopColor="var(--foreground)" />
          <stop offset=".23" stopColor={region.color} />
          <stop offset=".64" stopColor="var(--neon-purple)" stopOpacity=".28" />
          <stop offset="1" stopColor={region.color} />
        </linearGradient>
      </defs>
      <circle r="220" fill={`url(#${id})`} />
      <g fill="none" stroke="var(--muted-foreground)" opacity=".55">
        <circle r="193" strokeDasharray="1 9" />
        <path d="M-225 0H225 M0 -204V204" strokeDasharray="2 6" />
        {[-1, 1].map((x) => (
          <path key={x} transform={`scale(${x} 1)`} d="M-161 -160h-16v16M-161 160h-16v-16" />
        ))}
      </g>
      <g
        style={{ transform: `rotate(${region.latency - 46}deg)` }}
        className="motion-safe:transition-transform motion-safe:duration-700"
      >
        <g fill="none" stroke={`url(#${id}-rim)`}>
          {Array.from({ length: 42 }, (_, i) => (
            <ellipse
              key={i}
              rx={143 + i * 0.74}
              ry={62 + i * 1.35}
              transform={`rotate(${i * 3})`}
              strokeWidth={i % 8 === 0 ? 1.7 : 0.95}
            />
          ))}
        </g>
        <ellipse rx="228" ry="76" stroke={region.color} fill="none" strokeOpacity=".6" />
        <circle
          cx="228"
          r="4"
          fill="var(--foreground)"
          style={{ filter: `drop-shadow(0 0 6px ${region.color})` }}
        />
      </g>
      <circle r="52" fill="var(--surface-0)" stroke="var(--hairline)" />
      <text textAnchor="middle" className="font-mono" fill="var(--foreground)" fontSize="27" y="2">
        {region.latency}ms
      </text>
      <text
        textAnchor="middle"
        className="font-mono"
        fill={region.color}
        fontSize="12"
        y="23"
        letterSpacing="3"
      >
        {region.code}
      </text>
    </svg>
  );
}

export function OrbitalHero() {
  const [region, setRegion] = useState(regions[0]);
  const [deployed, setDeployed] = useState(false);
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-foreground">
      <div className="grid items-center gap-4 px-[6%] py-12 @3xl:grid-cols-[1fr_48%]">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.2em] text-neon-cyan">
            <RadioTower size={15} /> Edge network · Demo
          </div>
          <h2 className="mt-6 text-[clamp(2rem,6.6cqw,5rem)] font-semibold leading-[.99] tracking-[-.065em]">
            Deploy at the
            <br />
            speed of <span style={{ color: region.color }}>light.</span>
          </h2>
          <p className="my-6 max-w-sm text-sm leading-6 text-muted-foreground @3xl:text-base">
            Choose a region to preview the round trip, then simulate launching your first edge
            function.
          </p>
          <div role="group" aria-label="Deployment region" className="mb-5 flex flex-wrap gap-2">
            {regions.map((item) => (
              <button
                type="button"
                className="rounded-full border border-hairline bg-surface-1 px-4 py-2 font-mono text-xs hover:bg-surface-3 aria-pressed:border-current focus-visible:outline-ring"
                key={item.code}
                aria-pressed={item === region}
                style={{ color: item === region ? item.color : undefined }}
                onClick={() => {
                  setRegion(item);
                  setDeployed(false);
                }}
              >
                {item.code}
              </button>
            ))}
          </div>
          <Button
            type="button"
            animated
            variant={deployed ? "default" : "primary"}
            onClick={() => setDeployed(!deployed)}
          >
            {deployed ? "Stop demo" : "Launch demo"} <ArrowRight />
          </Button>
          <p role="status" className="mt-4 font-mono text-xs text-muted-foreground">
            {deployed ? "Running" : "Ready"} · {region.city} · {region.latency} ms
          </p>
        </div>
        <Orbit region={region} />
      </div>
    </section>
  );
}
