import { TelemetryHeader, TelemetryPanel, TelemetryRow } from "@/registry/ui/telemetry-panel";
export function Preview() {
  return (
    <TelemetryPanel className="w-80">
      <TelemetryHeader>
        <span>Runtime</span>
        <span>live</span>
      </TelemetryHeader>
      <TelemetryRow label="CPU" value="34%" tone="green" />
      <TelemetryRow label="Memory" value="6.2 GB" tone="cyan" />
    </TelemetryPanel>
  );
}
export const usage = `import {
  TelemetryHeader,
  TelemetryPanel,
  TelemetryRow,
} from "@/components/neoncite/telemetry-panel";

export function Demo() {
  return (
    <TelemetryPanel className="w-80">
      <TelemetryHeader>
        <span>Runtime</span>
        <span>live</span>
      </TelemetryHeader>
      <TelemetryRow label="CPU" value="34%" tone="green" />
      <TelemetryRow label="Memory" value="6.2 GB" tone="cyan" />
    </TelemetryPanel>
  );
}
`;
