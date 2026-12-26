import { useState } from "react";

import { RevealOnScroll } from "@/registry/ui/reveal-on-scroll";

export function Preview() {
  const [version, setVersion] = useState(0);
  return (
    <div className="grid gap-3 text-center">
      <RevealOnScroll
        key={version}
        variant="zoom"
        className="rounded-2xl border border-neon-pink/30 bg-neon-pink/10 px-8 py-5"
      >
        <p className="font-mono text-xs text-neon-pink">RELEASE 0{version % 10}</p>
        <p className="mt-1 text-xl font-semibold">Ready to ship</p>
      </RevealOnScroll>
      <button
        type="button"
        className="text-xs underline underline-offset-4"
        onClick={() => setVersion(version + 1)}
      >
        Replay entrance
      </button>
    </div>
  );
}

export const usage = `import { useState } from "react";

import { RevealOnScroll } from "@/components/neoncite/reveal-on-scroll";

export function Demo() {
  const [version, setVersion] = useState(0);
  return (
    <div className="grid gap-3 text-center">
      <RevealOnScroll
        key={version}
        variant="zoom"
        className="rounded-2xl border border-neon-pink/30 bg-neon-pink/10 px-8 py-5"
      >
        <p className="font-mono text-xs text-neon-pink">RELEASE 0{version % 10}</p>
        <p className="mt-1 text-xl font-semibold">Ready to ship</p>
      </RevealOnScroll>
      <button
        type="button"
        className="text-xs underline underline-offset-4"
        onClick={() => setVersion(version + 1)}
      >
        Replay entrance
      </button>
    </div>
  );
}
`;
