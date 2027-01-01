import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const cli = path.resolve("packages/cli/dist/index.js");
const schema = JSON.parse(fs.readFileSync("public/neoncite.schema.json", "utf8"));
const registry = "https://example.test/preview/r";
const entry = "src/app/globals.css";

function project(t) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "neoncite-config-"));
  t.after(() => fs.rmSync(cwd, { force: true, recursive: true }));
  const file = (name) => path.join(cwd, name);
  const read = (name) => fs.readFileSync(file(name), "utf8");
  const write = (name, value) => fs.writeFileSync(file(name), value);
  const init = (...args) =>
    spawnSync(process.execPath, [cli, "init", "-y", ...args], { cwd, encoding: "utf8" });
  const snapshot = () =>
    Object.fromEntries(
      fs
        .readdirSync(cwd, { recursive: true })
        .map((name) => [name, fs.statSync(file(name)).isDirectory() ? null : read(name)]),
    );
  fs.mkdirSync(file("src/app"), { recursive: true });
  write(
    "package.json",
    JSON.stringify({
      dependencies: { tailwindcss: "^4", clsx: "*", "tailwind-merge": "*", "tw-animate-css": "*" },
    }),
  );
  write(entry, '@import "tailwindcss";\n');
  return { file, read, write, init, snapshot };
}

for (const [label, config, error] of [
  [
    "malformed JSON",
    `{"registry":"${registry}","aliases":{"components":"./widgets"},}`,
    /Invalid neoncite.json/,
  ],
  ["invalid registry", '{"registry":"bad"}', /Invalid neoncite.json.*registry/],
  [
    "invalid aliases",
    JSON.stringify({ registry, aliases: { components: false } }),
    /Invalid neoncite.json.*aliases.components/,
  ],
  ["unreadable config", null, /Cannot read .*neoncite.json/],
]) {
  test(`init preserves the entire project on ${label}`, (t) => {
    const { file, write, init, snapshot } = project(t);
    if (config === null) fs.mkdirSync(file("neoncite.json"));
    else write("neoncite.json", config);
    const before = snapshot();
    const result = init("--update-theme");
    assert.equal(result.status, 1);
    assert.match(result.stderr, error);
    assert.deepEqual(snapshot(), before);
  });
}

test("init requires explicit defaults when no terminal can answer setup questions", (t) => {
  const { file, snapshot } = project(t);
  const before = snapshot();
  const result = spawnSync(process.execPath, [cli, "init"], {
    cwd: file("."),
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /init -y/);
  assert.deepEqual(snapshot(), before);
});

test("init uses app globals, references the project schema and rejects registry conflicts", (t) => {
  const { init, read, snapshot } = project(t);
  const result = init("--registry", registry);
  assert.equal(result.status, 0, result.stderr);
  const config = JSON.parse(read("neoncite.json"));
  assert.equal(config.registry, registry);
  assert.equal(config.$schema, schema.$id);
  assert.equal(schema.$id, "https://neoncite-ui.thorus.workers.dev/neoncite.schema.json");
  assert.match(read(entry), /@import "\.\/neoncite\.css";/);
  assert.equal(read("src/app/neoncite.css"), fs.readFileSync("packages/cli/theme.css", "utf8"));
  const before = snapshot();
  assert.ok(!("src/globals.css" in before));
  assert.equal(init().status, 0);
  assert.equal(init("--registry", registry + "/").status, 0);
  const conflict = init("--registry", "https://example.test/other");
  assert.equal(conflict.status, 1);
  assert.match(conflict.stderr, /conflicts with neoncite.json/);
  assert.deepEqual(snapshot(), before);
});

test("an official preview uses its own schema before the production release", (t) => {
  const { init, read } = project(t);
  const preview = "https://neoncite-ui-pr-18.thorus.workers.dev";
  const result = init("--registry", preview + "/r");
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(read("neoncite.json")).$schema, preview + "/neoncite.schema.json");
});

test("theme migration adds defaults once and preserves local edits and custom aliases", (t) => {
  const { write, read, init, snapshot } = project(t);
  const config = JSON.stringify({
    registry,
    aliases: { components: "./app/widgets", utils: "./app/cn" },
  });
  const local = "/* keep me */\n:root { --neon-pink: hotpink; }\n";
  write("neoncite.json", config);
  write("src/app/neoncite.css", local);
  write(entry, "@import 'tailwindcss';\r\n@import './neoncite.css';\r\n");
  assert.equal(init().status, 0);
  assert.ok(!read(entry).includes("neoncite-"));
  const result = init("--update-theme");
  assert.equal(result.status, 0, result.stderr);
  assert.equal(read("neoncite.json"), config);
  assert.match(read("app/cn.ts"), /function cn/);
  assert.equal(read("src/app/neoncite.css"), local);
  const version = JSON.parse(fs.readFileSync("packages/cli/package.json", "utf8")).version;
  const defaults = `neoncite-${version}.css`;
  assert.equal(
    read(entry),
    `@import 'tailwindcss';\r\n@import "./${defaults}";\r\n@import './neoncite.css';\r\n`,
  );
  assert.equal(read("src/app/" + defaults), fs.readFileSync("packages/cli/theme.css", "utf8"));
  const after = snapshot();
  assert.equal(init("--update-theme").status, 0);
  assert.deepEqual(snapshot(), after);
  write(entry, read(entry).replaceAll('"', "'"));
  const formatted = snapshot();
  assert.equal(init("--update-theme").status, 0);
  assert.deepEqual(snapshot(), formatted);
  write("src/app/" + defaults, local);
  const edited = snapshot();
  assert.equal(init("--update-theme").status, 1);
  assert.deepEqual(snapshot(), edited);
});
