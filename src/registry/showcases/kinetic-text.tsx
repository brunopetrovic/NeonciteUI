import { useState } from "react";
import { KineticText } from "@/registry/ui/kinetic-text";

export function Preview() {
  const [playing, setPlaying] = useState(true);
  return (
    <div className="max-w-sm text-center">
      <div aria-hidden className="mb-6 flex h-9 items-center justify-center gap-1">
        {[8, 14, 28, 17, 7, 12, 24, 36, 27, 16, 8, 13, 30, 18, 8].map((height, i) => (
          <span
            key={i}
            className="w-1 rounded-full bg-gradient-to-b from-neon-pink to-neon-purple"
            style={{ height }}
          />
        ))}
      </div>
      <KineticText
        text="Frequency"
        effect="wave"
        duration={1800}
        amplitude={10}
        animated={playing}
        className="text-4xl font-bold tracking-tighter text-neon-cyan"
      />
      <div className="mt-5 motion-reduce:hidden">
        <button
          type="button"
          className="rounded-full border border-hairline bg-surface-1 px-4 py-2 text-xs hover:border-neon-cyan"
          onClick={() => setPlaying(!playing)}
        >
          {playing ? "Pause motion" : "Play motion"}
        </button>
      </div>
    </div>
  );
}
export const usage = `import { useState } from "react";
import { KineticText } from "@/components/neoncite/kinetic-text";

export function Demo() {
  const [playing, setPlaying] = useState(true);
  return (
    <div className="max-w-sm text-center">
      <div aria-hidden className="mb-6 flex h-9 items-center justify-center gap-1">
        {[8, 14, 28, 17, 7, 12, 24, 36, 27, 16, 8, 13, 30, 18, 8].map((height, i) => (
          <span
            key={i}
            className="w-1 rounded-full bg-gradient-to-b from-neon-pink to-neon-purple"
            style={{ height }}
          />
        ))}
      </div>
      <KineticText
        text="Frequency"
        effect="wave"
        duration={1800}
        amplitude={10}
        animated={playing}
        className="text-4xl font-bold tracking-tighter text-neon-cyan"
      />
      <div className="mt-5 motion-reduce:hidden">
        <button
          type="button"
          className="rounded-full border border-hairline bg-surface-1 px-4 py-2 text-xs hover:border-neon-cyan"
          onClick={() => setPlaying(!playing)}
        >
          {playing ? "Pause motion" : "Play motion"}
        </button>
      </div>
    </div>
  );
}`;
