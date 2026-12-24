import { SystemHealth } from "@/registry/ui/system-health";
export function Preview() {
  return (
    <SystemHealth
      className="w-80"
      checks={[
        { label: "API", status: "online", value: "42ms" },
        { label: "Queue", status: "warning", value: "1.2s" },
        { label: "Database", status: "online", value: "18ms" },
      ]}
    />
  );
}
export const usage = `import { SystemHealth } from "@/components/neoncite/system-health";

export function Demo() {
  return (
    <SystemHealth
      className="w-80"
      checks={[
        { label: "API", status: "online", value: "42ms" },
        { label: "Queue", status: "warning", value: "1.2s" },
        { label: "Database", status: "online", value: "18ms" },
      ]}
    />
  );
}
`;
