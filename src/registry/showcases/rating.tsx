import { useState } from "react";

import { Rating } from "@/registry/ui/rating";

export function Preview() {
  const [value, setValue] = useState(4);
  return <Rating label="Rate your experience" value={value} onValueChange={setValue} />;
}

export const usage = `import { useState } from "react";

import { Rating } from "@/components/neoncite/rating";

export function Demo() {
  const [value, setValue] = useState(4);
  return <Rating label="Rate your experience" value={value} onValueChange={setValue} />;
}
`;
