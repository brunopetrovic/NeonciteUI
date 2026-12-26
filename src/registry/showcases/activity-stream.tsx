import { ActivityStream } from "@/registry/ui/activity-stream";
export function Preview() {
  return (
    <div className="w-80">
      <ActivityStream
        items={[
          {
            title: "Deployment ready",
            detail: "api-edge · production",
            time: "now",
            status: "online",
          },
          {
            title: "Config changed",
            detail: "rate limit updated",
            time: "4m",
            status: "info",
          },
        ]}
      />
    </div>
  );
}
export const usage = `import { ActivityStream } from "@/components/neoncite/activity-stream";

export function Demo() {
  return (
    <div className="w-80">
      <ActivityStream
        items={[
          {
            title: "Deployment ready",
            detail: "api-edge · production",
            time: "now",
            status: "online",
          },
          {
            title: "Config changed",
            detail: "rate limit updated",
            time: "4m",
            status: "info",
          },
        ]}
      />
    </div>
  );
}
`;
