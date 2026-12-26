import { useState } from "react";

import { PinPad } from "@/registry/ui/pin-pad";

export function Preview() {
  const [value, setValue] = useState("");
  return <PinPad label="Demo PIN" value={value} onValueChange={setValue} />;
}

export const usage = `import { useState } from "react";

import { PinPad } from "@/components/neoncite/pin-pad";

export function Demo() {
  const [value, setValue] = useState("");
  return <PinPad label="Demo PIN" value={value} onValueChange={setValue} />;
}
`;
