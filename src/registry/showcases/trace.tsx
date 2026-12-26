import { TraceGroup, Trace, TraceLine } from "@/registry/ui/trace";
export function Preview() {
  return (
    <TraceGroup className="w-72 max-w-full">
      <Trace label="Read config" status="complete">
        3 files loaded
      </Trace>
      <Trace label="Run checks" status="running">
        <TraceLine>Validating routes</TraceLine>
      </Trace>
    </TraceGroup>
  );
}
export const usage = `import { TraceGroup, Trace, TraceLine } from "@/components/neoncite/trace";
export function Demo() {
  return (
    <TraceGroup className="w-72 max-w-full">
      <Trace label="Read config" status="complete">
        3 files loaded
      </Trace>
      <Trace label="Run checks" status="running">
        <TraceLine>Validating routes</TraceLine>
      </Trace>
    </TraceGroup>
  );
}
`;
