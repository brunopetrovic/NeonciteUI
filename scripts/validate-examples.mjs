import { MOTION_RECIPES, compileMotion } from "./motion-catalog.mjs";
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { readUsage, playground } from "./playground.mjs";

// Compile the copied snippets, including the consumer-facing import paths,
// without writing files or importing browser-only preview code into Node.
const root = process.cwd();
const files = new Map();
for (const name of ["items", "items-extra"]) {
  const items = JSON.parse(fs.readFileSync(`src/registry/${name}.json`, "utf8"));
  for (const { slug } of items) {
    const file = `src/registry/showcases/${slug}.tsx`;
    const usage = readUsage(file, fs.readFileSync(file, "utf8"));
    files.set(path.resolve(root, `examples/${slug}.tsx`), usage);
    const { fields, runtime } = playground(slug, usage);
    const settings = fields.map(
      (f) => f.options?.map((option) => JSON.stringify(option)).join(" | ") ?? typeof f.initial,
    );
    files.set(
      path.resolve(root, `examples/${slug}-lab.tsx`),
      runtime.replace("Demo({__live})", `Demo({__live}:{__live:[${settings.join(",")}]})`),
    );
  }
}
for (const recipe of MOTION_RECIPES) {
  const { react } = compileMotion(recipe, recipe.settings);
  files.set(path.resolve(root, `examples/motion-${recipe.id}.tsx`), react);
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
