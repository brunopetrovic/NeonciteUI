import { useState } from "react";

import { RippleButton } from "@/registry/ui/ripple-button";

export function Preview() {
  const [count, setCount] = useState(0);
  return (
    <RippleButton variant="outline" onClick={() => setCount(count + 1)}>
      Send pulse <span className="font-mono tabular-nums">{count.toString().padStart(2, "0")}</span>
    </RippleButton>
  );
}

export const usage = `import { useState } from "react";

import { RippleButton } from "@/components/neoncite/ripple-button";

export function Demo() {
  const [count, setCount] = useState(0);
  return (
    <RippleButton variant="outline" onClick={() => setCount(count + 1)}>
      Send pulse <span className="font-mono tabular-nums">{count.toString().padStart(2, "0")}</span>
    </RippleButton>
  );
}
`;
