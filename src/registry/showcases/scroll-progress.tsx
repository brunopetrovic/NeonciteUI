import { ScrollProgress } from "@/registry/ui/scroll-progress";

export function Preview() {
  return (
    <ScrollProgress label="Reading list" className="h-44 w-72 max-w-full">
      <ol className="grid gap-3 p-5 text-sm">
        {[
          "Foundations",
          "Layout",
          "Typography",
          "Colors",
          "Motion",
          "Components",
          "Patterns",
          "Themes",
          "Publishing",
        ].map((item, i) => (
          <li className="flex gap-4" key={item}>
            <span className="font-mono text-neon-cyan">0{i + 1}</span>
            {item}
          </li>
        ))}
      </ol>
    </ScrollProgress>
  );
}

export const usage = `import { ScrollProgress } from "@/components/neoncite/scroll-progress";

export function Demo() {
  return (
    <ScrollProgress label="Reading list" className="h-44 w-72 max-w-full">
      <ol className="grid gap-3 p-5 text-sm">
        {[
          "Foundations",
          "Layout",
          "Typography",
          "Colors",
          "Motion",
          "Components",
          "Patterns",
          "Themes",
          "Publishing",
        ].map((item, i) => (
          <li className="flex gap-4" key={item}>
            <span className="font-mono text-neon-cyan">0{i + 1}</span>
            {item}
          </li>
        ))}
      </ol>
    </ScrollProgress>
  );
}
`;
