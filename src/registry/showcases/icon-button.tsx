import { Settings } from "lucide-react";
import { IconButton } from "@/registry/ui/icon-button";
export function Preview() {
  return (
    <IconButton label="Settings">
      <Settings />
    </IconButton>
  );
}
export const usage = `import { Settings } from "lucide-react";
import { IconButton } from "@/components/neoncite/icon-button";

export function Demo() {
  return (
    <IconButton label="Settings">
      <Settings />
    </IconButton>
  );
}
`;
