import { GanttChart } from "@/registry/ui/gantt-chart";

export function Preview() {
  return (
    <GanttChart
      className="w-80 max-w-full"
      label="Release plan"
      format={(n) => "Day " + n}
      tasks={[
        { label: "Design", start: 1, end: 5, progress: 100 },
        { label: "Build", start: 4, end: 10, progress: 68 },
        { label: "Test", start: 7, end: 14, progress: 35 },
        { label: "Ship", start: 13, end: 16 },
      ]}
    />
  );
}

export const usage = `import { GanttChart } from "@/components/neoncite/gantt-chart";

export function Demo() {
  return (
    <GanttChart
      className="w-80 max-w-full"
      label="Release plan"
      format={(n) => "Day " + n}
      tasks={[
        { label: "Design", start: 1, end: 5, progress: 100 },
        { label: "Build", start: 4, end: 10, progress: 68 },
        { label: "Test", start: 7, end: 14, progress: 35 },
        { label: "Ship", start: 13, end: 16 },
      ]}
    />
  );
}
`;
