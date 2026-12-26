import { RelativeTime } from "@/registry/ui/relative-time";

export function Preview() {
  const now = Date.UTC(2026, 1, 1, 12);
  return (
    <div className="grid w-64 max-w-full gap-3 text-sm">
      {["Published", "Reviewed", "Drafted"].map((item, i) => (
        <div key={item} className="flex justify-between gap-3">
          <span>{item}</span>
          <RelativeTime now={now} date={now - [3, 90, 2880][i] * 60000} />
        </div>
      ))}
    </div>
  );
}

export const usage = `import { RelativeTime } from "@/components/neoncite/relative-time";

export function Demo() {
  const now = Date.UTC(2026, 1, 1, 12);
  return (
    <div className="grid w-64 max-w-full gap-3 text-sm">
      {["Published", "Reviewed", "Drafted"].map((item, i) => (
        <div key={item} className="flex justify-between gap-3">
          <span>{item}</span>
          <RelativeTime now={now} date={now - [3, 90, 2880][i] * 60000} />
        </div>
      ))}
    </div>
  );
}
`;
