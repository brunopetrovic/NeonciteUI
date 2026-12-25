import { useState } from "react";

import { RetroGrid } from "@/registry/ui/retro-grid";

export function Preview() {
  const [play, setPlay] = useState(false);
  return (
    <div className="relative grid h-48 w-80 max-w-full place-items-center overflow-hidden rounded-xl border border-hairline bg-surface-0">
      <RetroGrid animated={play} />
      <span className="relative text-3xl font-semibold tracking-tighter text-foreground [text-shadow:0_1px_10px_var(--surface-0)]">
        After hours
      </span>
      <button
        type="button"
        className="absolute bottom-3 end-3 rounded-full border border-hairline bg-surface-0 px-3 py-1 font-mono text-xs motion-reduce:hidden"
        onClick={() => setPlay(!play)}
      >
        {play ? "Pause" : "Animate"}
      </button>
    </div>
  );
}

export const usage = `import { useState } from "react";

import { RetroGrid } from "@/components/neoncite/retro-grid";

export function Demo() {
  const [play, setPlay] = useState(false);
  return (
    <div className="relative grid h-48 w-80 max-w-full place-items-center overflow-hidden rounded-xl border border-hairline bg-surface-0">
      <RetroGrid animated={play} />
      <span className="relative text-3xl font-semibold tracking-tighter text-foreground [text-shadow:0_1px_10px_var(--surface-0)]">
        After hours
      </span>
      <button
        type="button"
        className="absolute bottom-3 end-3 rounded-full border border-hairline bg-surface-0 px-3 py-1 font-mono text-xs motion-reduce:hidden"
        onClick={() => setPlay(!play)}
      >
        {play ? "Pause" : "Animate"}
      </button>
    </div>
  );
}
`;
