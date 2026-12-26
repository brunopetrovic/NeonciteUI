import { useState } from "react";
import { MousePointer2, Pencil, Hand, Type, Frame } from "lucide-react";
import { ActionDock } from "@/registry/ui/action-dock";

export function Preview() {
  const [active, setActive] = useState("Select");
  const tools = [
    ["Select", MousePointer2],
    ["Draw", Pencil],
    ["Pan", Hand],
    ["Text", Type],
    ["Frame", Frame],
  ] as const;
  return (
    <div className="grid justify-items-center gap-4">
      <ActionDock
        label="Editing tools"
        actions={tools.map(([label, Icon]) => ({
          label,
          icon: <Icon />,
          pressed: active === label,
          onClick: () => setActive(label),
        }))}
      />
      <span className="font-mono text-xs text-muted-foreground">{active} tool</span>
    </div>
  );
}

export const usage = `import { useState } from "react";
import { MousePointer2, Pencil, Hand, Type, Frame } from "lucide-react";
import { ActionDock } from "@/components/neoncite/action-dock";

export function Demo() {
  const [active, setActive] = useState("Select");
  const tools = [
    ["Select", MousePointer2],
    ["Draw", Pencil],
    ["Pan", Hand],
    ["Text", Type],
    ["Frame", Frame],
  ] as const;
  return (
    <div className="grid justify-items-center gap-4">
      <ActionDock
        label="Editing tools"
        actions={tools.map(([label, Icon]) => ({
          label,
          icon: <Icon />,
          pressed: active === label,
          onClick: () => setActive(label),
        }))}
      />
      <span className="font-mono text-xs text-muted-foreground">{active} tool</span>
    </div>
  );
}
`;
