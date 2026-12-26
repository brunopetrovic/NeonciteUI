import { Terminal, TerminalLine, TerminalOutput } from "@/registry/ui/terminal";
export function Preview() {
  return (
    <Terminal className="w-[420px] max-w-full" status="connected">
      <TerminalLine>neoncite add terminal</TerminalLine>
      <TerminalOutput>{`✓ resolved dependencies\n✓ component installed`}</TerminalOutput>
    </Terminal>
  );
}
export const usage = `import { Terminal, TerminalLine, TerminalOutput } from "@/components/neoncite/terminal";

export function Demo() {
  return (
    <Terminal className="w-[420px] max-w-full" status="connected">
      <TerminalLine>neoncite add terminal</TerminalLine>
      <TerminalOutput>{\`✓ resolved dependencies\\n✓ component installed\`}</TerminalOutput>
    </Terminal>
  );
}
`;
