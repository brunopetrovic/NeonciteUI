import fs from "node:fs";
import { strFromU8, unzipSync } from "fflate";
import ts from "typescript";
import assert from "node:assert/strict";
const entries = JSON.parse(fs.readFileSync("public/r/index.json", "utf8")).items.filter(
  (i) => i.type !== "registry:theme",
);
const cache = new Map();
for (const { name, type } of entries) {
  const files = unzipSync(fs.readFileSync("public/starters/" + name + ".zip"));
  const root = "neoncite-" + name + "/";
  for (const path of [
    "README.md",
    "LICENSE",
    "package.json",
    "src/main.tsx",
    "src/styles.css",
    "src/Demo.tsx",
    "vite.config.ts",
    "tsconfig.json",
  ]) {
    assert.ok(files[root + path]?.length, name + " is missing " + path);
  }
  if (type === "registry:block") {
    assert.ok(
      fs.statSync("public/previews/" + name + ".jpg").size > 2800,
      "Missing preview for " + name,
    );
  }
  const pkg = JSON.parse(strFromU8(files[root + "package.json"]));
  for (const [path, bytes] of Object.entries(files)) {
    if (!/\.tsx?$/.test(path)) continue;
    const content = strFromU8(bytes);
    if (!cache.has(content))
      cache.set(
        content,
        ts.preProcessFile(content, true, true).importedFiles.map((i) => i.fileName),
      );
    for (const module of cache.get(content)) {
      if (module.startsWith("node:")) continue;
      if (module.startsWith("@/") || module.startsWith("./")) {
        const location = module.replace(/^(@|\.)\//, root + "src/");
        assert.ok(
          ["", ".tsx", ".ts"].some((suffix) => files[location + suffix]),
          path + " needs " + module,
        );
      } else {
        const dep = module
          .split("/")
          .slice(0, module.startsWith("@") ? 2 : 1)
          .join("/");
        assert.ok(pkg.dependencies[dep] || pkg.devDependencies[dep], path + " needs " + dep);
      }
    }
  }
}
console.log(
  "[starters] Checked archive contents, previews and import dependencies for",
  entries.length,
  "projects",
);
