import { useState } from "react";

import { TransferList } from "@/registry/ui/transfer-list";

export function Preview() {
  const [value, setValue] = useState(["Tokyo", "Oslo"]);
  return (
    <TransferList
      label="Locations"
      options={["Tokyo", "Paris", "Oslo", "Lima", "Perth"]}
      className="w-80 max-w-full"
      value={value}
      onValueChange={setValue}
    />
  );
}

export const usage = `import { useState } from "react";

import { TransferList } from "@/components/neoncite/transfer-list";

export function Demo() {
  const [value, setValue] = useState(["Tokyo", "Oslo"]);
  return (
    <TransferList
      label="Locations"
      options={["Tokyo", "Paris", "Oslo", "Lima", "Perth"]}
      className="w-80 max-w-full"
      value={value}
      onValueChange={setValue}
    />
  );
}
`;
