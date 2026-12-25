import { useState } from "react";

import { Highlight } from "@/registry/ui/highlight";

export function Preview() {
  const [query, setQuery] = useState("light");
  return (
    <div className="grid max-w-64 gap-3 text-sm">
      <input
        aria-label="Find text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="rounded-xl border border-hairline bg-surface-1 px-3 py-2"
      />
      <Highlight
        text="Light and shadow give the interface depth. A subtle highlight draws the eye."
        query={query}
      />
    </div>
  );
}

export const usage = `import { useState } from "react";

import { Highlight } from "@/components/neoncite/highlight";

export function Demo() {
  const [query, setQuery] = useState("light");
  return (
    <div className="grid max-w-64 gap-3 text-sm">
      <input
        aria-label="Find text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="rounded-xl border border-hairline bg-surface-1 px-3 py-2"
      />
      <Highlight
        text="Light and shadow give the interface depth. A subtle highlight draws the eye."
        query={query}
      />
    </div>
  );
}
`;
