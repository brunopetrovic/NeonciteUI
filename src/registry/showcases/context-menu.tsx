import { Settings, Trash2 } from "lucide-react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/registry/ui/context-menu";
export function Preview() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-28 w-64 items-center justify-center rounded-[12px] border border-dashed border-[color:var(--hairline)] bg-[color:var(--surface-1)] font-mono text-[11px] text-muted-foreground">
        Right-click this surface
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Settings className="h-3.5 w-3.5" /> Settings
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem className="text-[color:var(--neon-red)]">
          <Trash2 className="h-3.5 w-3.5" /> Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
export const usage = `import { Settings, Trash2 } from "lucide-react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/neoncite/context-menu";

export function Demo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-28 w-64 items-center justify-center rounded-[12px] border border-dashed border-[color:var(--hairline)] bg-[color:var(--surface-1)] font-mono text-[11px] text-muted-foreground">
        Right-click this surface
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Settings className="h-3.5 w-3.5" /> Settings
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem className="text-[color:var(--neon-red)]">
          <Trash2 className="h-3.5 w-3.5" /> Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
`;
