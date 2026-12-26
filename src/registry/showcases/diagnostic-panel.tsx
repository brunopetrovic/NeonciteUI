import { DiagnosticPanel } from "@/registry/ui/diagnostic-panel";
export function Preview() {
  return (
    <DiagnosticPanel
      className="w-[420px] max-w-full"
      items={[
        { severity: "pass", title: "Registry reachable" },
        {
          severity: "warning",
          title: "Latency elevated",
          detail: "p95 is 184ms",
        },
        { severity: "info", title: "New runtime available" },
      ]}
    />
  );
}
export const usage = `import { DiagnosticPanel } from "@/components/neoncite/diagnostic-panel";

export function Demo() {
  return (
    <DiagnosticPanel
      className="w-[420px] max-w-full"
      items={[
        { severity: "pass", title: "Registry reachable" },
        { severity: "warning", title: "Latency elevated", detail: "p95 is 184ms" },
        { severity: "info", title: "New runtime available" },
      ]}
    />
  );
}
`;
