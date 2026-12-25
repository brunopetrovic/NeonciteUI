import { useState } from "react";

import { CheckboxCards } from "@/registry/ui/checkbox-cards";

export function Preview() {
  const [value, setValue] = useState(["alerts"]);
  return (
    <CheckboxCards
      label="Notifications"
      className="w-72 max-w-full"
      options={[
        { label: "Alerts", value: "alerts", description: "Urgent events only" },
        { label: "Digest", value: "digest", description: "A summary every Friday" },
      ]}
      value={value}
      onValueChange={setValue}
    />
  );
}

export const usage = `import { useState } from "react";

import { CheckboxCards } from "@/components/neoncite/checkbox-cards";

export function Demo() {
  const [value, setValue] = useState(["alerts"]);
  return (
    <CheckboxCards
      label="Notifications"
      className="w-72 max-w-full"
      options={[
        { label: "Alerts", value: "alerts", description: "Urgent events only" },
        { label: "Digest", value: "digest", description: "A summary every Friday" },
      ]}
      value={value}
      onValueChange={setValue}
    />
  );
}
`;
