import { useState } from "react";

import { DurationInput } from "@/registry/ui/duration-input";

export function Preview() {
  const [value, setValue] = useState(5465);
  return (
    <DurationInput
      className="w-72 max-w-full"
      label="Session duration"
      value={value}
      onValueChange={setValue}
    />
  );
}

export const usage = `import { useState } from "react";

import { DurationInput } from "@/components/neoncite/duration-input";

export function Demo() {
  const [value, setValue] = useState(5465);
  return (
    <DurationInput
      className="w-72 max-w-full"
      label="Session duration"
      value={value}
      onValueChange={setValue}
    />
  );
}
`;
