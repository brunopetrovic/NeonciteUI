import { useState } from "react";

import { ScrambleText } from "@/registry/ui/scramble-text";

export function Preview() {
  const [run, replay] = useState(0);
  return (
    <div className="grid justify-items-center gap-5">
      <ScrambleText
        key={run}
        text="NODE ONLINE"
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

import { ScrambleText } from "@/components/neoncite/scramble-text";

export function Demo() {
  const [run, replay] = useState(0);
  return (
    <div className="grid justify-items-center gap-5">
      <ScrambleText
        key={run}
        text="NODE ONLINE"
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
