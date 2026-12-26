import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const slugs = [
  ...readJson("src/registry/items.json"),
  ...readJson("src/registry/items-extra.json"),
].map((item) => item.slug);

test("a packed UI consumer can SSR Button and build host and package Tailwind utilities", (t) => {
  // A checkout's node_modules can mask undeclared dependencies. Only use the tarball.
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "neoncite-package-"));
  t.after(() => fs.rmSync(cwd, { force: true, recursive: true }));
  const write = (file, content) => fs.writeFileSync(path.join(cwd, file), content);
  const npm = (...args) => execFileSync("npm", args, { cwd, encoding: "utf8" });
  const install = (...deps) =>
    npm("install", "--no-audit", "--no-fund", "--prefer-offline", ...deps);
  const run = (script) =>
    execFileSync(process.execPath, ["--input-type=module", "-e", script], { cwd });
  const tarball = npm("pack", path.resolve("packages/ui"), "--silent").trim();
  write(
    "package.json",
    JSON.stringify({
      name: "ui-smoke",
      private: true,
      type: "module",
      scripts: { build: "vite build --logLevel error" },
    }),
  );
  install(
    "./" + tarball,
    "react@19",
    "react-dom@19",
    "tailwindcss@4",
    "@tailwindcss/vite@4",
    "vite@^7.3.8",
  );
  const packageDir = path.join(cwd, "node_modules/@neoncite/ui");
  const { exports } = readJson(path.join(packageDir, "package.json"));
  const declarationPaths = [
    exports["."].types,
    ...slugs.map((slug) => exports["./*"].types.replace("*", slug)),
  ];
  for (const file of declarationPaths) {
    assert.ok(fs.existsSync(path.join(packageDir, file)), `Missing packed declaration ${file}`);
  }
  run(`
    import assert from "node:assert/strict";
    import {createElement} from "react";
    import {renderToString} from "react-dom/server";
    import {Button} from "@neoncite/ui";
    assert.throws(() => import.meta.resolve("recharts"), {code: "ERR_MODULE_NOT_FOUND"});
    assert.match(renderToString(createElement(Button, {}, "Ready")), /<button[^>]*>Ready<\\/button>/);
    for (const slug of ${JSON.stringify(slugs)}) {
      if (slug !== "chart") await import("@neoncite/ui/" + slug);
    }
  `);
  write(
    "vite.config.mjs",
    'import tailwind from "@tailwindcss/vite"; export default { plugins: [tailwind()] };',
  );
  write(
    "index.html",
    '<main class="p-[137px]"></main><script type="module" src="/main.jsx"></script>',
  );
  write(
    "main.jsx",
    `
    import React from "react";
    import {createRoot} from "react-dom/client";
    import {Button} from "@neoncite/ui";
    import "./main.css";
    createRoot(document.querySelector("main")).render(<Button variant="primary">Ready</Button>);
  `,
  );
  write("main.css", '@import "tailwindcss";\n@import "@neoncite/ui/tokens.css";\n');
  npm("run", "build");
  const assets = path.join(cwd, "dist/assets");
  const css = fs
    .readdirSync(assets)
    .filter((file) => file.endsWith(".css"))
    .map((file) => fs.readFileSync(path.join(assets, file), "utf8"))
    .join("\n");
  assert.match(css, /padding:\s*137px/, "host application utility missing");
  assert.match(css, /--tw-shadow:\s*var\(--glow-pink\)/, "Button shadow utility missing");
  install("recharts@3");
  run(`
    import assert from "node:assert/strict";
    import {ChartContainer} from "@neoncite/ui/chart";
    assert.ok(ChartContainer);
    for (const slug of ${JSON.stringify(slugs)}) await import("@neoncite/ui/" + slug);
  `);
});
