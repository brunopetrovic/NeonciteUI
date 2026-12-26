"use client";
import { useState } from "react";
import { Network, Database, Server, Globe, HardDrive } from "lucide-react";
import { Switch } from "@/registry/ui/switch";

const services = [
  { label: "Gateway", icon: Globe, ms: 12, info: "Accepts and routes incoming requests." },
  { label: "API", icon: Server, ms: 26, info: "Validates requests and loads records." },
  { label: "Cache", icon: HardDrive, ms: 5, info: "Serves hot records when available." },
  { label: "Store", icon: Database, ms: 92, info: "Reads durable data on cache misses." },
];
export function ServiceMap() {
  const [hit, setHit] = useState(false);
  const [index, setIndex] = useState(1);
  const path = services.slice(0, hit ? 3 : 4);
  const active = services[index];
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Network aria-hidden className="text-neon-cyan" />
            Request path
          </h2>
          <label className="flex flex-wrap items-center gap-2">
            <Switch
              checked={hit}
              onCheckedChange={(v) => {
                setHit(v);
                if (v && index === 3) setIndex(2);
              }}
            />
            Cache hit
          </label>
        </div>
        <div className="rounded-xl border border-hairline bg-[radial-gradient(var(--hairline)_1px,transparent_1px)] bg-size-[16px_16px] p-5">
          <div className="mx-auto flex max-w-xl flex-col items-center @2xl:flex-row">
            {path.map(({ label, icon: Icon, ms }, i) => (
              <div className="contents" key={label}>
                {!!i && (
                  <span className="h-5 w-px bg-neon-cyan/60 @2xl:h-px @2xl:w-auto @2xl:flex-1" />
                )}
                <button
                  type="button"
                  className="grid w-32 justify-items-center gap-2 rounded-xl border border-hairline bg-surface-1 p-3 hover:border-neon-pink aria-pressed:border-neon-cyan aria-pressed:text-neon-cyan @2xl:w-24"
                  aria-pressed={index === i}
                  onClick={() => setIndex(i)}
                >
                  <Icon aria-hidden />
                  {label}
                  <span className="text-xs leading-relaxed text-muted-foreground">{ms} ms</span>
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs leading-relaxed text-muted-foreground">Simulated latency</p>
            <p role="status" className="font-mono text-3xl tracking-tight tabular-nums">
              {path.reduce((n, s) => n + s.ms, 0)} ms
            </p>
          </div>
          <div>
            <h3 className="text-base font-medium tracking-tight">{active.label}</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">{active.info}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
