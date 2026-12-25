import { build } from "esbuild";

// Use the same TypeScript generator as the browser without booting the docs app.
const compiled = await build({
  entryPoints: ["src/lib/motion-recipes.ts"],
  bundle: true,
  write: false,
  platform: "node",
  format: "esm",
});
const moduleUrl =
  "data:text/javascript;base64," + Buffer.from(compiled.outputFiles[0].contents).toString("base64");
export const { MOTION_RECIPES, compileMotion } = await import(moduleUrl);
