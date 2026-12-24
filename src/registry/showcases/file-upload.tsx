import { FileUpload } from "@/registry/ui/file-upload";
export function Preview() {
  return <FileUpload className="w-80" description="JSON, CSV, or log bundles" />;
}
export const usage = `import { FileUpload } from "@/components/neoncite/file-upload";

export function Demo() {
  return <FileUpload className="w-80" description="JSON, CSV, or log bundles" />;
}
`;
