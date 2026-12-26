import { useState } from "react";
import { MagneticButton } from "@/registry/ui/magnetic-button";

export function Preview() {
  const [level, setLevel] = useState(2);
  return (
    <div className="grid justify-items-center gap-8 p-4">
      <MagneticButton strength={12} variant="pink" onClick={() => setLevel((level + 1) % 6)}>
        <svg aria-hidden viewBox="0 0 24 24" fill="currentColor">
          <path d="M14 1 3 14h7L9 23l12-14h-8z" />
        </svg>
        {level === 5 ? "Reset signal" : "Boost signal"}
      </MagneticButton>
      <div role="status" className="flex items-center gap-3">
        <span aria-hidden className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              className={"h-3 w-2 rounded-sm " + (n <= level ? "bg-neon-cyan" : "bg-surface-3")}
            />
          ))}
        </span>
        <span className="font-mono text-xs text-muted-foreground">{level * 20}% power</span>
      </div>
    </div>
  );
}
export const usage = `import { useState } from "react";
import { MagneticButton } from "@/components/neoncite/magnetic-button";

export function Demo() {
  const [level, setLevel] = useState(2);
  return (
    <div className="grid justify-items-center gap-8 p-4">
      <MagneticButton
        strength={12}
        variant="pink"
        onClick={() => setLevel((level + 1) % 6)}
      >
        <svg aria-hidden viewBox="0 0 24 24" fill="currentColor">
          <path d="M14 1 3 14h7L9 23l12-14h-8z" />
        </svg>
        {level === 5 ? "Reset signal" : "Boost signal"}
      </MagneticButton>
      <div role="status" className="flex items-center gap-3">
        <span aria-hidden className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              className={"h-3 w-2 rounded-sm " + (n <= level ? "bg-neon-cyan" : "bg-surface-3")}
            />
          ))}
        </span>
        <span className="font-mono text-xs text-muted-foreground">{level * 20}% power</span>
      </div>
    </div>
  );
}`;
