import { StatusIndicator } from "@/registry/ui/status-indicator";
export function Preview() {
  return (
    <div className="flex gap-4">
      <StatusIndicator status="online">Healthy</StatusIndicator>
      <StatusIndicator status="warning" pulse>
        Degraded
      </StatusIndicator>
    </div>
  );
}
export const usage = `import { StatusIndicator } from "@/components/neoncite/status-indicator";

export function Demo() {
  return (
    <div className="flex gap-4">
      <StatusIndicator status="online">Healthy</StatusIndicator>
      <StatusIndicator status="warning" pulse>
        Degraded
      </StatusIndicator>
    </div>
  );
}
`;
