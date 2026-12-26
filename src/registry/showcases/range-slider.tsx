import { useState } from "react";

import { RangeSlider } from "@/registry/ui/range-slider";

export function Preview() {
  const [value, setValue] = useState<[number, number]>([25, 80]);
  return (
    <RangeSlider
      label="Budget"
      className="max-w-72"
      format={(n) => "$" + n}
      value={value}
      onValueChange={setValue}
    />
  );
}

export const usage = `import { useState } from "react";

import { RangeSlider } from "@/components/neoncite/range-slider";

export function Demo() {
  const [value, setValue] = useState<[number, number]>([25, 80]);
  return (
    <RangeSlider
      label="Budget"
      className="max-w-72"
      format={(n) => "$" + n}
      value={value}
      onValueChange={setValue}
    />
  );
}
`;
