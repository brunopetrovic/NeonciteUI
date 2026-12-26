import { useState } from "react";

import { ShortcutRecorder } from "@/registry/ui/shortcut-recorder";

export function Preview() {
  const [value, setValue] = useState("Ctrl + K");
  return <ShortcutRecorder label="Search" value={value} onValueChange={setValue} />;
}

export const usage = `import { useState } from "react";

import { ShortcutRecorder } from "@/components/neoncite/shortcut-recorder";

export function Demo() {
  const [value, setValue] = useState("Ctrl + K");
  return <ShortcutRecorder label="Search" value={value} onValueChange={setValue} />;
}
`;
