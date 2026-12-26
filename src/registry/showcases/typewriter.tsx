import { useState } from "react";

import { Typewriter } from "@/registry/ui/typewriter";

export function Preview() {
  const [run, replay] = useState(0);
  return (
    <div className="grid justify-items-center gap-5">
      <Typewriter
        key={run}
        text="Hello, orbit."
        className="text-2xl font-semibold tracking-tight text-neon-cyan"
      />
      <button
        type="button"
        className="rounded-full border border-hairline bg-surface-1 px-4 py-1.5 text-xs"
        onClick={() => replay(run + 1)}
      >
        Replay
      </button>
    </div>
  );
}

export const usage = `import { useState } from "react";

import { Typewriter } from "@/components/neoncite/typewriter";

export function Demo() {
  const [run, replay] = useState(0);
  return (
    <div className="grid justify-items-center gap-5">
      <Typewriter
        key={run}
        text="Hello, orbit."
        className="text-2xl font-semibold tracking-tight text-neon-cyan"
      />
      <button
        type="button"
        className="rounded-full border border-hairline bg-surface-1 px-4 py-1.5 text-xs"
        onClick={() => replay(run + 1)}
      >
        Replay
      </button>
    </div>
  );
}
`;
