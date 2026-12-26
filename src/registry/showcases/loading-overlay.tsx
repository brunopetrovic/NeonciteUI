import { LoadingOverlay } from "@/registry/ui/loading-overlay";
export function Preview() {
  return (
    <div className="relative h-36 w-72 overflow-hidden rounded-[12px] border border-[color:var(--hairline)]">
      <LoadingOverlay label="Deploying" description="Syncing edge nodes" />
    </div>
  );
}
export const usage = `import { LoadingOverlay } from "@/components/neoncite/loading-overlay";

export function Demo() {
  return (
    <div className="relative h-36 w-72 overflow-hidden rounded-[12px] border border-[color:var(--hairline)]">
      <LoadingOverlay label="Deploying" description="Syncing edge nodes" />
    </div>
  );
}
`;
