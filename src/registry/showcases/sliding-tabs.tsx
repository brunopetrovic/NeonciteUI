import { SlidingTabs } from "@/registry/ui/sliding-tabs";

export function Preview() {
  const phases = [
    {
      label: "Build",
      caption: "Checks passed",
      metric: "149 / 150",
      samples: [2, 4, 3, 5, 6, 8, 8, 9],
    },
    { label: "Ship", caption: "Regions live", metric: "9 / 12", samples: [1, 1, 2, 3, 3, 5, 6, 7] },
    { label: "Watch", caption: "Latency p95", metric: "84 ms", samples: [8, 4, 7, 5, 3, 6, 4, 3] },
  ];
  return (
    <SlidingTabs
      label="Release phase"
      className="w-80 max-w-full"
      variant="pill"
      accent="cyan"
      defaultValue="build"
      items={phases.map(({ label, caption, metric, samples }) => ({
        label,
        value: label.toLowerCase(),
        content: (
          <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-hairline bg-surface-1 p-5">
            <div>
              <p className="mb-1 text-xs text-muted-foreground">{caption}</p>
              <p className="font-mono text-xl font-semibold">{metric}</p>
            </div>
            <div aria-hidden className="flex h-12 items-end gap-1">
              {samples.map((n, i) => (
                <span
                  key={i}
                  className="w-2 rounded-sm bg-gradient-to-t from-neon-purple to-neon-pink"
                  style={{ height: n * 10 + "%" }}
                />
              ))}
            </div>
          </div>
        ),
      }))}
    />
  );
}
export const usage = `import { SlidingTabs } from "@/components/neoncite/sliding-tabs";

export function Demo() {
  const phases = [
    { label: "Build", caption: "Checks passed", metric: "149 / 150", samples: [2, 4, 3, 5, 6, 8, 8, 9] },
    { label: "Ship", caption: "Regions live", metric: "9 / 12", samples: [1, 1, 2, 3, 3, 5, 6, 7] },
    { label: "Watch", caption: "Latency p95", metric: "84 ms", samples: [8, 4, 7, 5, 3, 6, 4, 3] },
  ];
  return (
    <SlidingTabs
      label="Release phase"
      className="w-80 max-w-full"
      variant="pill"
      accent="cyan"
      defaultValue="build"
      items={phases.map(({ label, caption, metric, samples }) => ({
        label,
        value: label.toLowerCase(),
        content: (
          <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-hairline bg-surface-1 p-5">
            <div>
              <p className="mb-1 text-xs text-muted-foreground">{caption}</p>
              <p className="font-mono text-xl font-semibold">{metric}</p>
            </div>
            <div aria-hidden className="flex h-12 items-end gap-1">
              {samples.map((n, i) => (
                <span
                  key={i}
                  className="w-2 rounded-sm bg-gradient-to-t from-neon-purple to-neon-pink"
                  style={{ height: n * 10 + "%" }}
                />
              ))}
            </div>
          </div>
        ),
      }))}
    />
  );
}`;
