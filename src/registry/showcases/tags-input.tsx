import { useState } from "react";

import { TagsInput } from "@/registry/ui/tags-input";

export function Preview() {
  const [value, setValue] = useState(["Design", "React"]);
  return (
    <TagsInput label="Topics" className="w-80 max-w-full" value={value} onValueChange={setValue} />
  );
}

export const usage = `import { useState } from "react";

import { TagsInput } from "@/components/neoncite/tags-input";

export function Demo() {
  const [value, setValue] = useState(["Design", "React"]);
  return (
    <TagsInput label="Topics" className="w-80 max-w-full" value={value} onValueChange={setValue} />
  );
}
`;
