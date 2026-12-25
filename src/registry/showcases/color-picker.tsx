import { useState } from "react";

import { ColorPicker } from "@/registry/ui/color-picker";

export function Preview() {
  const [value, setValue] = useState("#ff2599");
  return (
    <ColorPicker
      label="Accent"
      swatches={["#ff2599", "#965cff", "#006bff", "#00eeff", "#08ef86", "#ffdb37"]}
      value={value}
      onValueChange={setValue}
    />
  );
}

export const usage = `import { useState } from "react";

import { ColorPicker } from "@/components/neoncite/color-picker";

export function Demo() {
  const [value, setValue] = useState("#ff2599");
  return (
    <ColorPicker
      label="Accent"
      swatches={["#ff2599", "#965cff", "#006bff", "#00eeff", "#08ef86", "#ffdb37"]}
      value={value}
      onValueChange={setValue}
    />
  );
}
`;
