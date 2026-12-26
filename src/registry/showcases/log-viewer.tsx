import { LogViewer } from "@/registry/ui/log-viewer";
export function Preview() {
  return (
    <LogViewer
      className="h-40 w-[520px] max-w-full"
      entries={[
        {
          timestamp: "14:22:01",
          level: "info",
          message: "worker connected",
          source: "edge",
        },
        {
          timestamp: "14:22:03",
          level: "success",
          message: "health check passed",
          source: "api",
        },
        {
          timestamp: "14:22:08",
          level: "warn",
          message: "latency above target",
          source: "fra-1",
        },
      ]}
    />
  );
}
export const usage = `import { LogViewer } from "@/components/neoncite/log-viewer";

export function Demo() {
  return (
    <LogViewer
      className="h-40 w-[520px] max-w-full"
      entries={[
        {
          timestamp: "14:22:01",
          level: "info",
          message: "worker connected",
          source: "edge",
        },
        {
          timestamp: "14:22:03",
          level: "success",
          message: "health check passed",
          source: "api",
        },
        {
          timestamp: "14:22:08",
          level: "warn",
          message: "latency above target",
          source: "fra-1",
        },
      ]}
    />
  );
}
`;
