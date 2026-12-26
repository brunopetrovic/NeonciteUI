import { ConnectionStatus } from "@/registry/ui/connection-status";
export function Preview() {
  return <ConnectionStatus state="connected" endpoint="fra-1" latency={42} />;
}
export const usage = `import { ConnectionStatus } from "@/components/neoncite/connection-status";

export function Demo() {
  return <ConnectionStatus state="connected" endpoint="fra-1" latency={42} />;
}
`;
