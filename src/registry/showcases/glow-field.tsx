import { useState } from "react";
import { GlowField } from "@/registry/ui/glow-field";

export function Preview() {
  const [mode, setMode] = useState<"spectrum" | "ice" | "ember">("spectrum");
  return (
    <div className="relative w-80 max-w-full overflow-hidden rounded-xl border border-hairline bg-surface-0">
      <GlowField variant={mode} />
      <div className="relative flex h-48 flex-col justify-between p-4">
        <p className="text-sm font-semibold">Waveform</p>
        <div role="group" aria-label="Palette" className="flex gap-2">
          {(["spectrum", "ice", "ember"] as const).map((item) => (
            <button
              type="button"
              className="rounded-full border border-hairline bg-surface-0 px-3 py-1 text-xs capitalize aria-pressed:border-neon-cyan aria-pressed:text-neon-cyan"
              key={item}
              aria-pressed={mode === item}
              onClick={() => setMode(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export const usage = `import { useState } from "react";
import { GlowField } from "@/components/neoncite/glow-field";

export function Demo() {
  const [mode, setMode] = useState<"spectrum" | "ice" | "ember">("spectrum");
  return (
    <div className="relative w-80 max-w-full overflow-hidden rounded-xl border border-hairline bg-surface-0">
      <GlowField variant={mode} />
      <div className="relative flex h-48 flex-col justify-between p-4">
        <p className="text-sm font-semibold">Waveform</p>
        <div role="group" aria-label="Palette" className="flex gap-2">
          {(["spectrum", "ice", "ember"] as const).map((item) => (
            <button
              type="button"
              className="rounded-full border border-hairline bg-surface-0 px-3 py-1 text-xs capitalize aria-pressed:border-neon-cyan aria-pressed:text-neon-cyan"
              key={item}
              aria-pressed={mode === item}
              onClick={() => setMode(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
`;
