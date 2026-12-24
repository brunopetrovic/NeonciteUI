import { Timeline } from "@/registry/ui/timeline";
export function Preview() {
  return (
    <div className="w-80">
      <Timeline
        items={[
          { title: "Build started", time: "14:22" },
          { title: "Tests passed", time: "14:23" },
          { title: "Deployed", time: "14:24" },
        ]}
      />
    </div>
  );
}
export const usage = `import { Timeline } from "@/components/neoncite/timeline";

export function Demo() {
  return (
    <div className="w-80">
      <Timeline
        items={[
          { title: "Build started", time: "14:22" },
          { title: "Tests passed", time: "14:23" },
          { title: "Deployed", time: "14:24" },
        ]}
      />
    </div>
  );
}
`;
