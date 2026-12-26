import { FileText, Folder } from "lucide-react";
import { TreeView } from "@/registry/ui/tree-view";
export function Preview() {
  return (
    <div className="w-72 max-w-full">
      <TreeView
        aria-label="Project files"
        defaultExpanded={["src"]}
        nodes={[
          {
            id: "src",
            label: "src",
            icon: <Folder className="h-3.5 w-3.5" />,
            children: [
              {
                id: "app",
                label: "App.tsx",
                icon: <FileText className="h-3.5 w-3.5" />,
              },
              { id: "ui", label: "components" },
            ],
          },
        ]}
      />
    </div>
  );
}
export const usage = `import { FileText, Folder } from "lucide-react";
import { TreeView } from "@/components/neoncite/tree-view";

export function Demo() {
  return (
    <div className="w-72 max-w-full">
      <TreeView
        aria-label="Project files"
        defaultExpanded={["src"]}
        nodes={[
          {
            id: "src",
            label: "src",
            icon: <Folder className="h-3.5 w-3.5" />,
            children: [
              { id: "app", label: "App.tsx", icon: <FileText className="h-3.5 w-3.5" /> },
              { id: "ui", label: "components" },
            ],
          },
        ]}
      />
    </div>
  );
}
`;
