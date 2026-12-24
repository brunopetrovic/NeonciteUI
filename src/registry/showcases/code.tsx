import { CodeBlock, InlineCode } from "@/registry/ui/code";
export function Preview() {
  return (
    <div className="w-80 max-w-full space-y-3 text-sm">
      <p>
        Run <InlineCode>neoncite add button</InlineCode>
      </p>
      <CodeBlock>{`const ready = true\nship(ready)`}</CodeBlock>
    </div>
  );
}
export const usage = `import { CodeBlock, InlineCode } from "@/components/neoncite/code";

export function Demo() {
  return (
    <div className="w-80 max-w-full space-y-3 text-sm">
      <p>
        Run <InlineCode>neoncite add button</InlineCode>
      </p>
      <CodeBlock>{\`const ready = true\\nship(ready)\`}</CodeBlock>
    </div>
  );
}
`;
