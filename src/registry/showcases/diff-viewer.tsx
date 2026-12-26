import { DiffViewer } from "@/registry/ui/diff-viewer";

export function Preview() {
  return (
    <DiffViewer
      className="w-80 max-w-full"
      label="theme.css"
      lines={[
        { type: "context", text: ".focus {" },
        { type: "remove", text: "  outline: none;" },
        { type: "add", text: "  outline: 2px solid;" },
        { type: "context", text: "}" },
      ]}
    />
  );
}

export const usage = `import { DiffViewer } from "@/components/neoncite/diff-viewer";

export function Demo() {
  return (
    <DiffViewer
      className="w-80 max-w-full"
      label="theme.css"
      lines={[
        { type: "context", text: ".focus {" },
        { type: "remove", text: "  outline: none;" },
        { type: "add", text: "  outline: 2px solid;" },
        { type: "context", text: "}" },
      ]}
    />
  );
}
`;
