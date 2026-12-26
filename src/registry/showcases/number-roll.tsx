import { useState } from "react";
import { NumberRoll } from "@/registry/ui/number-roll";

export function Preview() {
  const [count, setCount] = useState(3286);
  return (
    <div className="text-center">
      <p className="mb-3 text-xs text-muted-foreground">Demo requests</p>
      <div className="flex items-center gap-5">
        <button
          aria-label="Decrease"
          type="button"
          className="grid size-9 place-items-center rounded-lg border border-hairline bg-surface-2"
          onClick={() => setCount(count - 137)}
        >
          −
        </button>
        <NumberRoll value={count} className="font-mono text-4xl font-bold text-neon-cyan" />
        <button
          aria-label="Increase"
          type="button"
          className="grid size-9 place-items-center rounded-lg border border-hairline bg-surface-2"
          onClick={() => setCount(count + 137)}
        >
          +
        </button>
      </div>
    </div>
  );
}

export const usage = `import { useState } from "react";
import { NumberRoll } from "@/components/neoncite/number-roll";

export function Demo() {
  const [count, setCount] = useState(3286);
  return (
    <div className="text-center">
      <p className="mb-3 text-xs text-muted-foreground">Demo requests</p>
      <div className="flex items-center gap-5">
        <button
          aria-label="Decrease"
          type="button"
          className="grid size-9 place-items-center rounded-lg border border-hairline bg-surface-2"
          onClick={() => setCount(count - 137)}
        >
          −
        </button>
        <NumberRoll value={count} className="font-mono text-4xl font-bold text-neon-cyan" />
        <button
          aria-label="Increase"
          type="button"
          className="grid size-9 place-items-center rounded-lg border border-hairline bg-surface-2"
          onClick={() => setCount(count + 137)}
        >
          +
        </button>
      </div>
    </div>
  );
}
`;
