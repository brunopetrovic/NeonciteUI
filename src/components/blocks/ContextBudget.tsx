"use client";
import { useState } from "react";
import { Layers } from "lucide-react";
import { NativeSelect } from "@/registry/ui/native-select";
import { Slider } from "@/registry/ui/slider";
import { Gauge } from "@/registry/ui/gauge";

const sources = [
  { name: "System instructions", tokens: 1050 },
  { name: "Conversation", tokens: 3680 },
  { name: "Project files", tokens: 6110 },
  { name: "Search results", tokens: 2270 },
];
export function ContextBudget() {
  const [limit, setLimit] = useState(8192);
  const [reserved, setReserved] = useState(2048);
  const [included, setIncluded] = useState([0, 1, 3]);
  const used = included.reduce((n, i) => n + sources[i].tokens, reserved);
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Layers aria-hidden className="text-neon-cyan" />
            Context planner
          </h2>
          <NativeSelect
            aria-label="Context window"
            value={limit}
            onChange={(e) => setLimit(+e.target.value)}
          >
            {[8192, 16384, 32768].map((n) => (
              <option value={n} key={n}>
                {n} tokens
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="grid items-center gap-5 @xl:grid-cols-[1fr_1.5fr]">
          <div className="grid justify-items-center gap-3">
            <Gauge
              value={Math.round((used * 100) / limit)}
              max={Math.max(100, Math.round((used * 100) / limit))}
              unit="%"
              label="Allocated"
              accent={used > limit ? "var(--neon-yellow)" : "var(--neon-cyan)"}
            />
            <p role="status" className="text-xs leading-relaxed text-muted-foreground">
              {Math.abs(limit - used)} tokens {used > limit ? "over budget" : "available"}
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-surface-1 p-4">
            {sources.map((s, i) => (
              <label
                className="flex items-center justify-between gap-2 border-b border-hairline py-3 last:border-none"
                key={s.name}
              >
                <span className="flex flex-wrap items-center gap-2">
                  <input
                    type="checkbox"
                    className="size-4 accent-neon-cyan"
                    checked={included.includes(i)}
                    onChange={(e) =>
                      setIncluded(
                        e.target.checked ? [...included, i] : included.filter((n) => n !== i),
                      )
                    }
                  />
                  {s.name}
                </span>
                <code>{s.tokens}</code>
              </label>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Sample token counts · Reserve for reply
          </p>
          <span className="font-mono text-xs tracking-wide text-neon-cyan">{reserved}</span>
        </div>
        <Slider
          aria-label="Reply reserve"
          min={256}
          max={4096}
          step={256}
          value={[reserved]}
          onValueChange={([v]) => setReserved(v)}
        />
      </div>
    </section>
  );
}
