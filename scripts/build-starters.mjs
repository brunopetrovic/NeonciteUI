import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { strToU8, zipSync } from "fflate";
import { readUsage } from "./playground.mjs";

// A static archive for each example keeps source downloads independent of npm
// releases and adds no packaging code to the site bundle.
const read = (file) => fs.readFileSync(file, "utf8");
const { packages } = JSON.parse(read("package-lock.json"));
const out = "public/starters";
fs.mkdirSync(out, { recursive: true });
const registry = new Map(
  JSON.parse(read("public/r/index.json"))
    .items.filter((item) => item.type !== "registry:theme")
    .map(({ name }) => [name, JSON.parse(read("public/r/" + name + ".json"))]),
);
const blocks = JSON.parse(read("src/registry/blocks.json"));
const licenses = read("LICENSE");
// The starter's local components are covered by Tailwind's app scan.
const styles =
  '@import "tailwindcss";\n' + read("packages/ui/tokens.css").replace(/^@source .+$/gm, "");
const base = {
  LICENSE: licenses,
  ".gitignore": "node_modules/\ndist/\n",
  "index.html":
    '<!DOCTYPE html><html lang="en" class="dark"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Neoncite/UI demo</title></head><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>',
  "src/lib/utils.ts": read("src/lib/utils.ts"),
  "src/styles.css": styles,
  "vite.config.ts": `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [react(), tailwind()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
`,
  "tsconfig.json": JSON.stringify(
    {
      compilerOptions: {
        target: "ES2022",
        module: "ESNext",
        jsx: "react-jsx",
        lib: ["ES2022", "DOM", "DOM.Iterable"],
        moduleResolution: "Bundler",
        noEmit: true,
        strict: true,
        skipLibCheck: true,
        paths: { "@/*": ["./src/*"] },
      },
      include: ["src", "vite.config.ts"],
    },
    null,
    2,
  ),
};
function versions(deps) {
  return Object.fromEntries(
    [...deps].sort().map((pkg) => {
      const resolved = packages["node_modules/" + pkg]?.version;
      if (!resolved) throw Error("Missing package version for " + pkg);
      return [pkg, resolved];
    }),
  );
}
const devDependencies = versions([
  "@types/node",
  "@types/react",
  "@types/react-dom",
  "@vitejs/plugin-react",
  "@tailwindcss/vite",
  "vite",
  "typescript",
  "tailwindcss",
  "tw-animate-css",
]);
function archive(slug) {
  const block = blocks.find((b) => b.slug === slug);
  const files = { ...base };
  const deps = new Set([
    "react",
    "react-dom",
    "clsx",
    "tailwind-merge",
    "@fontsource-variable/inter",
    "@fontsource-variable/jetbrains-mono",
  ]);
  const visited = new Set();
  function include(name) {
    if (visited.has(name)) return;
    const item = registry.get(name);
    if (!item) throw Error("No registry source for " + name + " in " + slug);
    visited.add(name);
    for (const module of item.dependencies) deps.add(module.replace(/@[^/]+$/, ""));
    for (const dep of item.registryDependencies) include(dep);
    for (const { path: target, content } of item.files) {
      files["src/" + target] = content.replaceAll("@/registry/ui/", "@/components/neoncite/");
    }
  }
  include(slug);
  const file = "src/registry/showcases/" + slug + ".tsx";
  const usage = block
    ? `import { ${path.basename(block.source, ".tsx")} as Demo } from "@/components/neoncite/blocks/${slug}";\nexport { Demo };\n`
    : readUsage(file, read(file));
  const source = ts.createSourceFile("demo.tsx", usage, ts.ScriptTarget.Latest);
  for (const node of source.statements.filter(ts.isImportDeclaration)) {
    const spec = node.moduleSpecifier.text;
    if (spec.startsWith("@/components/neoncite/")) include(spec.split("/").pop());
    else
      deps.add(
        spec
          .split("/")
          .slice(0, spec.startsWith("@") ? 2 : 1)
          .join("/"),
      );
  }
  const notify = visited.has("sonner");
  files["src/Demo.tsx"] = usage;
  files["src/main.tsx"] = `import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./styles.css";
import { Demo } from "./Demo";
${notify ? 'import { Toaster } from "@/components/neoncite/sonner";\n' : ""}
createRoot(document.getElementById("root")!).render(
  <main className="${block ? "mx-auto max-w-7xl p-4" : "grid min-h-screen place-items-center p-6"}">
    <Demo />
    ${notify ? "<Toaster />" : ""}
  </main>,
);
`;
  files["package.json"] = JSON.stringify(
    {
      name: "neoncite-" + slug,
      version: "0.0.0",
      private: true,
      type: "module",
      scripts: { dev: "vite", build: "tsc --noEmit && vite build" },
      dependencies: versions(deps),
      devDependencies,
    },
    null,
    2,
  );
  files["README.md"] =
    "# Neoncite/UI · " +
    slug +
    "\n\nUse Node 22.13+ and npm. Run `npm install` and `npm run dev` from this folder. Run `npm run build` for a type-checked production build.\n\nStart with `src/Demo.tsx` and the editable React source in `src/components/neoncite`. Replace sample content and connect your own services before shipping. The example runs locally with no backend.\n";
  const bytes = zipSync(
    Object.fromEntries(
      Object.entries(files).map(([name, value]) => [
        "neoncite-" + slug + "/" + name,
        strToU8(value),
      ]),
    ),
    { level: 6, mtime: new Date(2026, 0, 1) },
  );
  fs.writeFileSync(path.join(out, slug + ".zip"), bytes);
}
for (const slug of registry.keys()) archive(slug);
console.log("[starters] Built", registry.size, "standalone Vite projects");
