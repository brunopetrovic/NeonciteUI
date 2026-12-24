import { MessageScroller } from "@/registry/ui/message-scroller";
export function Preview() {
  return (
    <MessageScroller aria-label="Demo log" className="h-40 w-64 max-w-full">
      {Array.from({ length: 10 }, (_, i) => (
        <p key={i} className="text-sm">
          Build {i + 1} · Complete
        </p>
      ))}
    </MessageScroller>
  );
}
export const usage = `import { MessageScroller } from "@/components/neoncite/message-scroller";
export function Demo() {
  return (
    <MessageScroller aria-label="Demo log" className="h-40 w-64 max-w-full">
      {Array.from({ length: 10 }, (_, i) => (
        <p key={i} className="text-sm">
          Build {i + 1} · Complete
        </p>
      ))}
    </MessageScroller>
  );
}
`;
