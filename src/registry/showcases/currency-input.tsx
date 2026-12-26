import { useState } from "react";

import { CurrencyInput } from "@/registry/ui/currency-input";

export function Preview() {
  const [value, setValue] = useState("1250.75");
  return (
    <CurrencyInput
      className="w-72 max-w-full grid-cols-1"
      currency="EUR"
      label="Monthly limit"
      value={value}
      onValueChange={setValue}
    />
  );
}

export const usage = `import { useState } from "react";

import { CurrencyInput } from "@/components/neoncite/currency-input";

export function Demo() {
  const [value, setValue] = useState("1250.75");
  return (
    <CurrencyInput
      className="w-72 max-w-full grid-cols-1"
      currency="EUR"
      label="Monthly limit"
      value={value}
      onValueChange={setValue}
    />
  );
}
`;
