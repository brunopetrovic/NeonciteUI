import { useState } from "react";
import { TextReveal } from "@/registry/ui/text-reveal";

export function Preview() {
  const [iteration, replay] = useState(0);
  return (
    <div className="text-center">
      <p className="max-w-72 text-balance text-3xl font-semibold tracking-tight">
        <TextReveal key={iteration} text="Good things happen at the edge." stagger={100} />
      </p>
      <button
        type="button"
        className="mt-4 rounded-lg border border-hairline bg-surface-2 px-3 py-2 text-xs"
        onClick={() => replay(iteration + 1)}
      >
        Replay
      </button>
    </div>
  );
}

export const usage = `import { useState } from "react";
import { TextReveal } from "@/components/neoncite/text-reveal";

export function Demo() {
  const [iteration, replay] = useState(0);
  return (
    <div className="text-center">
      <p className="max-w-72 text-balance text-3xl font-semibold tracking-tight">
        <TextReveal key={iteration} text="Good things happen at the edge." stagger={100} />
      </p>
      <button
        type="button"
        className="mt-4 rounded-lg border border-hairline bg-surface-2 px-3 py-2 text-xs"
        onClick={() => replay(iteration + 1)}
      >
        Replay
      </button>
    </div>
  );
}
`;
