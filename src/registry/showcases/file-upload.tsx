import { FileUpload } from "@/registry/ui/file-upload";
export function Preview() {
  return (
    <FileUpload
      name="attachment"
      accept=".json,.csv,.log"
      className="w-80"
      description="JSON, CSV, or LOG"
    />
  );
}
export const usage = `import { FileUpload } from "@/components/neoncite/file-upload";

export function Demo() {
  return <FileUpload name="attachment" accept=".json,.csv,.log" className="w-80" description="JSON, CSV, or LOG" />;
}
`;
