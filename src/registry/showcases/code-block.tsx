import { CodeBlock } from "@/registry/ui/code-block";
export function Preview() {
  return (
    <CodeBlock
      filename="worker.ts"
      lineNumbers
      highlight={[2]}
      code={"export function ping() {\n  return true\n}"}
    />
  );
}
export const usage = `import { CodeBlock } from "@/components/neoncite/code-block";
export function Demo() {
  return (
    <CodeBlock
      filename="worker.ts"
      lineNumbers
      highlight={[2]}
      code={"export function ping() {\\n  return true\\n}"}
    />
  );
}
`;
