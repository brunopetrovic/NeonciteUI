import { useState } from "react";
import { RollingNumber } from "@/registry/ui/rolling-number";

export function Preview() {
  const months = [
    { label: "Jan", total: 4342.18 },
    { label: "Feb", total: 3289.54 },
    { label: "Mar", total: 6482.97 },
  ];
  const [month, setMonth] = useState(0);
  return (
    <div className="grid justify-items-center gap-4">
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        Net revenue
      </p>
      <RollingNumber
        value={months[month].total}
        from={0}
        duration={1100}
        locale="en-US"
        options={{ style: "currency", currency: "USD" }}
        aria-live="polite"
        className="text-4xl font-semibold tracking-tight text-neon-green"
      />
      <div className="flex gap-1 rounded-full border border-hairline bg-surface-1 p-1">
        {months.map(({ label }, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === month}
            className="rounded-full px-4 py-2 text-xs hover:text-neon-green aria-pressed:bg-neon-green/10 aria-pressed:text-neon-green"
            onClick={() => setMonth(i)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
export const usage = `import { useState } from "react";
import { RollingNumber } from "@/components/neoncite/rolling-number";

export function Demo() {
  const months = [
    { label: "Jan", total: 4342.18 },
    { label: "Feb", total: 3289.54 },
    { label: "Mar", total: 6482.97 },
  ];
  const [month, setMonth] = useState(0);
  return (
    <div className="grid justify-items-center gap-4">
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Net revenue</p>
      <RollingNumber
        value={months[month].total}
        from={0}
        duration={1100}
        locale="en-US"
        options={{ style: "currency", currency: "USD" }}
        aria-live="polite"
        className="text-4xl font-semibold tracking-tight text-neon-green"
      />
      <div className="flex gap-1 rounded-full border border-hairline bg-surface-1 p-1">
        {months.map(({ label }, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === month}
            className="rounded-full px-4 py-2 text-xs hover:text-neon-green aria-pressed:bg-neon-green/10 aria-pressed:text-neon-green"
            onClick={() => setMonth(i)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}`;
