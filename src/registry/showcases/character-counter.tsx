import { useState } from "react";

import { CharacterCounter } from "@/registry/ui/character-counter";

export function Preview() {
  const [value, setValue] = useState("Exploring light, motion and sound.");
  return (
    <CharacterCounter
      className="w-72 max-w-full"
      label="Bio"
      limit={48}
      value={value}
      onValueChange={setValue}
    />
  );
}

export const usage = `import { useState } from "react";

import { CharacterCounter } from "@/components/neoncite/character-counter";

export function Demo() {
  const [value, setValue] = useState("Exploring light, motion and sound.");
  return (
    <CharacterCounter
      className="w-72 max-w-full"
      label="Bio"
      limit={48}
      value={value}
      onValueChange={setValue}
    />
  );
}
`;
