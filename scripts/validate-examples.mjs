import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

// Compile the copied snippets, including the consumer-facing import paths,
// without writing files or importing browser-only preview code into Node.
const root = process.cwd();
const files = new Map();
for (const name of ["items", "items-extra"]) {
  const items = JSON.parse(fs.readFileSync(`src/registry/${name}.json`, "utf8"));
  for (const { slug } of items) {
    const file = `src/registry/showcases/${slug}.tsx`;
    const source = ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest);
    const usage = source.statements
      .filter(ts.isVariableStatement)
      .flatMap((statement) => [...statement.declarationList.declarations])
      .find((decl) => ts.isIdentifier(decl.name) && decl.name.text === "usage")?.initializer;
    if (!usage || !ts.isStringLiteralLike(usage) || !usage.text.trim()) {
      throw new Error(`${file} must export a complete usage example as a string literal`);
    }
    files.set(path.resolve(root, `examples/${slug}.tsx`), usage.text);
  }
}
const { config } = ts.readConfigFile("tsconfig.json", ts.sys.readFile);
const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root);
options.paths = {
  ...options.paths,
  "@/components/neoncite/*": ["./src/registry/ui/*"],
};
const host = ts.createCompilerHost(options);
const read = host.readFile;
host.readFile = (file) => files.get(file) ?? read(file);
const program = ts.createProgram([...files.keys()], options, host);
const errors = ts.getPreEmitDiagnostics(program);
if (errors.length) {
  console.error(ts.formatDiagnostics(errors, host));
  process.exitCode = 1;
} else {
  console.log(`[examples] ${files.size} usage examples compiled successfully`);
}
