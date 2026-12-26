"use client";
import { useState } from "react";
import { Activity, RotateCcw } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Badge } from "@/registry/ui/badge";
const services = [
  { name: "API", passes: 100, resolved: 100 },
  { name: "Database", passes: 96, resolved: 99 },
  { name: "CDN", passes: 78, resolved: 100 },
  { name: "Workers", passes: 100, resolved: 100 },
];
export function StatusHealth() {
  const [resolved, setResolved] = useState(false);
  const checks = services.map((s) => ({ name: s.name, rate: resolved ? s.resolved : s.passes }));
  const degraded = checks.filter((c) => c.rate < 95);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex flex-wrap items-center gap-3 text-xl font-medium">
            <Activity size={20} />
            System health
          </h2>
          <Badge variant={degraded.length ? "yellow" : "green"}>
            {degraded.length ? "Degraded" : "Healthy"}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          Demo checks · Healthy at 95 or more passes per 100 probes
        </p>
        <ul className="my-7 space-y-5">
          {checks.map((c) => (
            <li key={c.name}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2 font-mono text-xs">
                <span>{c.name}</span>
                <span>
                  {c.rate < 95 ? "Degraded · " : ""}
                  {c.rate}/100
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-surface-3">
                <div
                  className={`h-full rounded-full motion-safe:transition-[width] ${c.rate < 95 ? "bg-neon-yellow" : "bg-neon-cyan"}`}
                  style={{ width: `${c.rate}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
          <p role="status">
            {degraded.length
              ? `${degraded.map((c) => c.name).join(", ")} below threshold`
              : "All checks above threshold"}
          </p>
          <Button type="button" size="sm" onClick={() => setResolved(!resolved)}>
            <RotateCcw />
            {resolved ? "Replay incident" : "Simulate recovery"}
          </Button>
        </div>
      </div>
    </section>
  );
}
