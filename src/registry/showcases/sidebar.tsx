import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarTrigger,
} from "@/registry/ui/sidebar";
export function Preview() {
  return (
    <SidebarProvider className="rounded-lg border border-hairline">
      <Sidebar className="w-44">
        <SidebarHeader>Workspace</SidebarHeader>
        <SidebarContent aria-label="Workspace">
          <SidebarGroup>
            <SidebarGroupLabel as="h2">Library</SidebarGroupLabel>
            <a href="/components">Components</a>
            <a href="/blocks">Blocks</a>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="p-3">
        <SidebarTrigger />
      </SidebarInset>
    </SidebarProvider>
  );
}
export const usage = `import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarTrigger,
} from "@/components/neoncite/sidebar";
export function Demo() {
  return (
    <SidebarProvider className="rounded-lg border border-hairline">
      <Sidebar className="w-44">
        <SidebarHeader>Workspace</SidebarHeader>
        <SidebarContent aria-label="Workspace">
          <SidebarGroup>
            <SidebarGroupLabel as="h2">Library</SidebarGroupLabel>
            <a href="/components">Components</a>
            <a href="/blocks">Blocks</a>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="p-3">
        <SidebarTrigger />
      </SidebarInset>
    </SidebarProvider>
  );
}
`;
