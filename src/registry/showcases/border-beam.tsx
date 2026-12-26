import { useState } from "react";
import { RotateCw } from "lucide-react";
import { BorderBeam } from "@/registry/ui/border-beam";

export function Preview() {
  const [run, setRun] = useState(0);
  return (
    <button
      type="button"
      className="relative flex items-center gap-3 rounded-xl bg-surface-2 px-7 py-4 font-mono text-sm"
      onClick={() => setRun(run + 1)}
    >
      <BorderBeam key={run} />
      <RotateCw aria-hidden size={16} className="text-neon-pink" />
      Replay beam
    </button>
  );
}

export const usage = `import { useState } from "react";
import { RotateCw } from "lucide-react";
import { BorderBeam } from "@/components/neoncite/border-beam";

export function Demo() {
  const [run, setRun] = useState(0);
  return (
    <button
      type="button"
      className="relative flex items-center gap-3 rounded-xl bg-surface-2 px-7 py-4 font-mono text-sm"
      onClick={() => setRun(run + 1)}
    >
      <BorderBeam key={run} />
      <RotateCw aria-hidden size={16} className="text-neon-pink" />
      Replay beam
    </button>
  );
}
`;
