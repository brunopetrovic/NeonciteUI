import { useState } from "react";
import { DistortionGrid } from "@/registry/ui/distortion-grid";

export function Preview() {
  const [running, setRunning] = useState(false);
  return (
    <div className="relative isolate h-48 w-80 max-w-full overflow-hidden rounded-xl border border-hairline bg-surface-0">
      <DistortionGrid variant="mint" animated={running} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-surface-0/95 to-transparent px-4 pb-4 pt-12">
        <p className="text-xl font-medium tracking-tight">Gravity</p>
        <button
          type="button"
          className="pointer-events-auto rounded-full border border-foreground/30 bg-surface-0/80 px-3 py-1.5 font-mono text-xs hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:hidden"
          onClick={() => setRunning((current) => !current)}
        >
          {running ? "Pause" : "Animate"}
        </button>
      </div>
    </div>
  );
}

export const usage = `import { useState } from "react";
import { DistortionGrid } from "@/components/neoncite/distortion-grid";

export function Demo() {
  const [running, setRunning] = useState(false);
  return (
    <div className="relative isolate h-48 w-80 max-w-full overflow-hidden rounded-xl border border-hairline bg-surface-0">
      <DistortionGrid variant="mint" animated={running} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-surface-0/95 to-transparent px-4 pb-4 pt-12">
        <p className="text-xl font-medium tracking-tight">Gravity</p>
        <button
          type="button"
          className="pointer-events-auto rounded-full border border-foreground/30 bg-surface-0/80 px-3 py-1.5 font-mono text-xs hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:hidden"
          onClick={() => setRunning((current) => !current)}
        >
          {running ? "Pause" : "Animate"}
        </button>
      </div>
    </div>
  );
}
`;
