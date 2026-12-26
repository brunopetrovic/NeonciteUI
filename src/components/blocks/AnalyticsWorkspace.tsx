"use client";
import { useId, useState } from "react";
import { Activity, Layers, Timer, TriangleAlert } from "lucide-react";
import { Badge } from "@/registry/ui/badge";

const metrics = [
  { name: "Requests", icon: Activity, unit: "req", color: "var(--neon-cyan)", scale: 140 },
  { name: "Latency", icon: Timer, unit: "ms", color: "var(--neon-pink)", scale: 2 },
  { name: "Errors", icon: TriangleAlert, unit: "errors", color: "var(--neon-yellow)", scale: 0.1 },
];
const endpoints = ["/v1/events", "/v1/builds", "/v1/metrics", "/v1/regions"];
const ranges = [
  { period: "24h", count: 24, step: "h" },
  { period: "7d", count: 7, step: "d" },
  { period: "30d", count: 30, step: "d" },
];
const sample = [
  32, 48, 42, 38, 51, 59, 48, 54, 67, 48, 56, 36, 23, 49, 53, 43, 61, 64, 55, 72, 61, 79, 63, 49,
  53, 51, 62, 57, 79, 85,
];
const format = (n: number) => n.toLocaleString("en-US");

export function AnalyticsWorkspace() {
  const [metric, setMetric] = useState(metrics[0]);
  const [range, setRange] = useState(ranges[0]);
  const [offset, setOffset] = useState(0);
  const gradient = useId();
  const values = sample
    .map((n, i) =>
      Math.round(
        (metric === metrics[0]
          ? n
          : metric === metrics[1]
            ? sample[(i + 9) % sample.length]
            : Math.abs(n - 59)) * metric.scale,
      ),
    )
    .slice(-range.count);
  const high = Math.max(...values);
  const point = values.length - 1 - offset;
  const x = (i: number) => (i * 600) / (values.length - 1);
  const y = (value: number) => 168 - (value * 148) / high;
  const path = values.map((value, i) => `${i === 0 ? "M" : "L"}${x(i)} ${y(value)}`).join(" ");
  const period = offset === 0 ? "Now" : `${offset}${range.step} ago`;
  const total = values[point];
  // Sample per-route distributions. Counts add up to the selected point.
  const cuts = [0, 0.45, 0.72, 0.91, 1].map((v) => Math.round(v * total));
  const rows = endpoints.map((endpoint, i) => ({
    endpoint,
    value:
      metric === metrics[1] ? Math.round(total * [0.8, 0.94, 1.1, 1.26][i]) : cuts[i + 1] - cuts[i],
  }));

  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-foreground">
      <div className="grid @3xl:grid-cols-[11rem_1fr]">
        <div className="border-b border-hairline p-4 @3xl:border-b-0 @3xl:border-e @3xl:py-7">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-tight">
            <Layers size={18} className="text-neon-pink" /> Orbit <Badge>Demo</Badge>
          </h2>
          <div role="group" aria-label="Metric" className="flex flex-wrap gap-1 @3xl:grid">
            {metrics.map((m) => (
              <button
                key={m.name}
                type="button"
                aria-pressed={m === metric}
                onClick={() => setMetric(m)}
                className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs text-muted-foreground hover:text-foreground aria-pressed:bg-surface-3 aria-pressed:text-foreground focus-visible:outline-ring"
              >
                <m.icon size={14} style={{ color: m.color }} />
                {m.name}
              </button>
            ))}
          </div>
        </div>
        <div className="min-w-0 p-4 @lg:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-lg font-semibold">API traffic</h3>
            <div
              className="flex gap-1 rounded-xl border border-hairline bg-surface-0 p-1"
              role="group"
              aria-label="Time range"
            >
              {ranges.map((r) => (
                <button
                  key={r.period}
                  type="button"
                  aria-pressed={r === range}
                  className="rounded-lg px-3 py-1 font-mono text-xs text-muted-foreground hover:text-foreground aria-pressed:bg-surface-3 aria-pressed:text-foreground focus-visible:outline-ring"
                  onClick={() => {
                    setRange(r);
                    setOffset(0);
                  }}
                >
                  {r.period}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
            <p className="font-mono text-xs text-muted-foreground">
              {metric.name} · {period}
              <span className="mt-1 block text-3xl tracking-tighter text-foreground">
                {format(total)}{" "}
                <span className="text-base" style={{ color: metric.color }}>
                  {metric.unit}
                </span>
              </span>
            </p>
            <p className="text-xs text-muted-foreground">
              Peak {format(high)} {metric.unit}
            </p>
          </div>
          <div
            className="relative my-4 h-40 rounded-lg focus-within:ring-2 focus-within:ring-ring @xl:h-52"
            dir="ltr"
          >
            <svg
              viewBox="0 0 600 180"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
                  <stop stopColor={metric.color} stopOpacity=".35" />
                  <stop offset="1" stopColor={metric.color} stopOpacity="0" />
                </linearGradient>
              </defs>
              {[20, 57, 94, 131, 168].map((top) => (
                <path
                  key={top}
                  d={`M0 ${top}H600`}
                  stroke="var(--hairline)"
                  strokeDasharray="3 5"
                />
              ))}
              <path d={path + " V168 H0 Z"} fill={`url(#${gradient})`} />
              <path
                d={path}
                fill="none"
                stroke={metric.color}
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
              />
              <path d={`M${x(point)} 0V168`} stroke={metric.color} strokeDasharray="4 5" />
            </svg>
            <span
              className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-foreground"
              style={{
                top: y(total) / 1.8 + "%",
                left: x(point) / 6 + "%",
                background: metric.color,
                boxShadow: `0 0 14px ${metric.color}`,
              }}
            />
            <input
              type="range"
              min={0}
              max={values.length - 1}
              value={point}
              aria-label="Inspect sample"
              aria-valuetext={`${period}, ${total} ${metric.unit}`}
              onChange={(event) => setOffset(values.length - 1 - event.target.valueAsNumber)}
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
          <p
            className="flex flex-wrap justify-between gap-2 font-mono text-xs text-muted-foreground"
            dir="ltr"
          >
            <span>
              {range.count - 1}
              {range.step} ago
            </span>
            <span>Drag to inspect</span>
            <span>Now</span>
          </p>
          <div className="mt-6 divide-y divide-hairline rounded-xl border border-hairline bg-surface-0 px-3">
            {rows.map((row) => (
              <div
                key={row.endpoint}
                className="grid grid-cols-[auto_1fr_auto] items-center gap-3 py-3 font-mono text-xs"
              >
                <span>{row.endpoint}</span>
                <span className="h-1 overflow-hidden rounded-full bg-surface-3">
                  <span
                    className="block h-full rounded-full motion-safe:transition-[width]"
                    style={{
                      background: metric.color,
                      width: (row.value / Math.max(1, ...rows.map((row) => row.value))) * 100 + "%",
                    }}
                  />
                </span>
                <span>
                  {format(row.value)} {metric.unit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
