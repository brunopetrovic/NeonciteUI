import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/registry/ui/resizable";
export function Preview() {
  return (
    <div className="h-36 w-[420px] max-w-full overflow-hidden rounded-[12px] border border-[color:var(--hairline)]">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="35%">
          <div className="flex h-full items-center justify-center bg-[color:var(--surface-1)] text-xs text-muted-foreground">
            Navigator
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="65%">
          <div className="flex h-full items-center justify-center bg-[color:var(--surface-2)] text-xs text-muted-foreground">
            Workspace
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
export const usage = `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/neoncite/resizable";

export function Demo() {
  return (
    <div className="h-36 w-[420px] max-w-full overflow-hidden rounded-[12px] border border-[color:var(--hairline)]">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="35%">
          <div className="flex h-full items-center justify-center bg-[color:var(--surface-1)] text-xs text-muted-foreground">
            Navigator
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="65%">
          <div className="flex h-full items-center justify-center bg-[color:var(--surface-2)] text-xs text-muted-foreground">
            Workspace
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
`;
