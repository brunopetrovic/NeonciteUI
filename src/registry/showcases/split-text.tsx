import { useState } from "react";
import { SplitText } from "@/registry/ui/split-text";

export function Preview() {
  const [iteration, setIteration] = useState(0);
  return (
    <div className="max-w-sm text-center">
      <p className="text-balance text-4xl font-bold tracking-tighter text-neon-pink">
        <SplitText
          key={iteration}
          text="Take the leap."
          by="character"
          effect="hinge"
          stagger={42}
          duration={620}
        />
      </p>
      <button
        type="button"
        onClick={() => setIteration(iteration + 1)}
        className="mt-6 rounded-full border border-hairline bg-surface-1 px-4 py-2 text-xs hover:border-neon-pink motion-reduce:hidden"
      >
        ↻ Replay
      </button>
    </div>
  );
}
export const usage = `import { useState } from "react";
import { SplitText } from "@/components/neoncite/split-text";

export function Demo() {
  const [iteration, setIteration] = useState(0);
  return (
    <div className="max-w-sm text-center">
      <p className="text-balance text-4xl font-bold tracking-tighter text-neon-pink">
        <SplitText
          key={iteration}
          text="Take the leap."
          by="character"
          effect="hinge"
          stagger={42}
          duration={620}
        />
      </p>
      <button
        type="button"
        onClick={() => setIteration(iteration + 1)}
        className="mt-6 rounded-full border border-hairline bg-surface-1 px-4 py-2 text-xs hover:border-neon-pink motion-reduce:hidden"
      >
        ↻ Replay
      </button>
    </div>
  );
}`;
