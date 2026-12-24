import { useState } from "react";
import { Attachment } from "@/registry/ui/attachment";
export function Preview() {
  const [removed, setRemoved] = useState(false);
  return removed ? (
    <button type="button" onClick={() => setRemoved(false)}>
      Restore file
    </button>
  ) : (
    <Attachment
      className="w-64 max-w-full"
      name="metrics.csv"
      description="24 KB · CSV"
      onRemove={() => setRemoved(true)}
    />
  );
}
export const usage = `import { useState } from "react";
import { Attachment } from "@/components/neoncite/attachment";
export function Demo() {
  const [removed, setRemoved] = useState(false);
  return removed ? (
    <button type="button" onClick={() => setRemoved(false)}>
      Restore file
    </button>
  ) : (
    <Attachment
      className="w-64 max-w-full"
      name="metrics.csv"
      description="24 KB · CSV"
      onRemove={() => setRemoved(true)}
    />
  );
}
`;
