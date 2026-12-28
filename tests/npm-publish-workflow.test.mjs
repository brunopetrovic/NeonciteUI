import { execFileSync, spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import { existsSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const workflow = readFileSync(
  new URL("../.github/workflows/npm-publish.yml", import.meta.url),
  "utf8",
);
const rootDir = fileURLToPath(new URL("../", import.meta.url));
const cliDir = path.join(rootDir, "packages/cli");

const publishStepNames = ["Publish neoncite CLI", "Publish @neoncite/ui"];

function stepBlock(name) {
  const marker = `      - name: ${name}\n`;
  const start = workflow.indexOf(marker);
  assert.notEqual(start, -1, `workflow step not found: ${name}`);

  const end = workflow.indexOf("\n      - name:", start + marker.length);
  return workflow.slice(start, end === -1 ? workflow.length : end);
}

function stepCondition(name) {
  return stepBlock(name)
    .match(/^        if:\s*(.+)$/m)?.[1]
    ?.trim();
}

function evaluatesPublishCondition(name, dryRun) {
  const condition = stepCondition(name);
  assert.equal(condition, "${{ !inputs.dry_run }}", `${name} must be guarded by the dry_run input`);
  return !dryRun;
}

test("dry_run skips every npm publish step", () => {
  assert.match(workflow, /dry_run:\n(?: +[^\n]+\n)*? +default: true\n/);
  for (const name of publishStepNames) {
    assert.equal(evaluatesPublishCondition(name, true), false, name);
  }
});

test("a real run enables every npm publish step", () => {
  for (const name of publishStepNames) {
    assert.equal(evaluatesPublishCondition(name, false), true, name);
    assert.match(stepBlock(name), /npm publish --provenance --access public/);
  }
});

test("real publication is restricted to main", () => {
  const guard = stepBlock("Require main for publication");
  assert.equal(
    guard.match(/^        if:\s*(.+)$/m)?.[1]?.trim(),
    "${{ !inputs.dry_run && github.ref != 'refs/heads/main' }}",
  );
  assert.match(guard, /exit 1/);
});

test("release job audits every package graph and fully validates before packaging", () => {
  assert.match(stepBlock("Audit release dependency graph"), /npm audit --audit-level=moderate/);
  assert.match(
    stepBlock("Audit CLI package graph"),
    /npm audit --prefix packages\/cli --audit-level=moderate/,
  );
  assert.match(
    stepBlock("Audit UI package graph"),
    /npm audit --prefix packages\/ui --audit-level=moderate/,
  );
  assert.match(stepBlock("Install Chromium"), /playwright install --with-deps chromium/);
  assert.match(stepBlock("Run full validation gate"), /npm run validate/);
  const validation = workflow.indexOf(stepBlock("Run full validation gate"));
  for (const step of [
    "Install root dependencies",
    "Install CLI dependencies",
    "Install UI package dependencies",
    "Audit release dependency graph",
    "Audit CLI package graph",
    "Audit UI package graph",
  ]) {
    assert.ok(workflow.indexOf(stepBlock(step)) < validation, `${step} must precede validation`);
  }
  const consumer = stepBlock("Test CLI setup and isolated npm consumer");
  assert.match(consumer, /node --test tests\/cli-setup\.mjs tests\/package-smoke\.mjs/);
  assert.ok(consumer.includes("node tests/cli-smoke.mjs"));
  assert.ok(workflow.indexOf(consumer) > workflow.indexOf(stepBlock("Build CLI package")));
  assert.ok(workflow.indexOf(consumer) > workflow.indexOf(stepBlock("Build @neoncite/ui package")));
  assert.ok(workflow.indexOf(consumer) < workflow.indexOf(stepBlock("Pack CLI")));
  assert.ok(
    workflow.indexOf(stepBlock("Run full validation gate")) <
      workflow.indexOf(stepBlock("Pack CLI")),
    "full validation must finish before release tarballs are packed",
  );
});

test("dry_run still builds and packs both packages without publishing", () => {
  assert.match(
    workflow,
    /- name: Build @neoncite\/ui package[\s\S]*?run: npm --prefix packages\/ui run build/,
  );
  assert.match(workflow, /- name: Pack CLI[\s\S]*?run: npm pack --dry-run=false/);
  assert.match(workflow, /- name: Pack @neoncite\/ui[\s\S]*?run: npm pack --dry-run=false/);
});

test("builds the CLI before packing its declared executable and assets", () => {
  const buildStep = stepBlock("Build CLI package");
  const packStep = stepBlock("Pack CLI");
  assert.match(buildStep, /run: npm run build --prefix packages\/cli/);
  assert.ok(
    workflow.indexOf(buildStep) < workflow.indexOf(packStep),
    "CLI must be built before its package is packed",
  );

  const cliPackage = JSON.parse(readFileSync(path.join(cliDir, "package.json"), "utf8"));
  assert.equal(cliPackage.bin.neoncite, "dist/index.js");
  assert.ok(cliPackage.files.includes("dist"));
  assert.ok(cliPackage.files.includes("theme.css"));

  const generatedPaths = [path.join(cliDir, "dist"), path.join(cliDir, "theme.css")];
  const generatedBeforeTest = generatedPaths.map((generatedPath) => existsSync(generatedPath));
  let tarballPath;

  try {
    execFileSync("npm", ["run", "build", "--prefix", "packages/cli"], {
      cwd: rootDir,
      stdio: "inherit",
    });
    const packOutput = execFileSync("npm", ["pack", "--dry-run=false", "--json"], {
      cwd: cliDir,
      encoding: "utf8",
    });
    const [packMetadata] = JSON.parse(packOutput);
    assert.ok(packMetadata?.filename, "npm pack must produce a tarball");
    tarballPath = path.join(cliDir, packMetadata.filename);

    const packedEntries = new Set(
      execFileSync("tar", ["-tzf", tarballPath], { encoding: "utf8" }).trim().split("\n"),
    );
    assert.ok(
      packedEntries.has(`package/${cliPackage.bin.neoncite}`),
      "packed CLI must include its declared executable",
    );
    assert.ok(
      packedEntries.has("package/theme.css"),
      "packed CLI must include its declared theme asset",
    );
  } finally {
    if (tarballPath) rmSync(tarballPath, { force: true });
    generatedPaths.forEach((generatedPath, index) => {
      if (!generatedBeforeTest[index]) rmSync(generatedPath, { force: true, recursive: true });
    });
  }
});

test("real publish verifies npm and creates an idempotent GitHub release", () => {
  const verification = stepBlock("Verify published versions");
  assert.equal(verification.match(/^        if:\s*(.+)$/m)?.[1]?.trim(), "${{ !inputs.dry_run }}");
  assert.match(verification, /npm view neoncite@\$\{V\} version/);
  assert.match(verification, /npm view @neoncite\/ui@\$\{V\} version/);

  const githubRelease = stepBlock("Create coordinated GitHub release");
  assert.equal(githubRelease.match(/^        if:\s*(.+)$/m)?.[1]?.trim(), "${{ !inputs.dry_run }}");
  assert.match(githubRelease, /gh release view "v\$\{V\}"/);
  assert.match(githubRelease, /gh release create "v\$\{V\}"/);
  assert.match(githubRelease, /--target "\$GITHUB_SHA"/);
});

test("registry verification waits for both packages and fails if one stays unavailable", () => {
  const script = stepBlock("Verify published versions").split("        run: |\n")[1];
  // Exercise the real workflow loop with a delayed registry and no network or wall-clock wait.
  const simulate = (delay) =>
    spawnSync(
      "bash",
      [
        "-ec",
        `elapsed=0
         sleep() { elapsed=$((elapsed + $1)); }
         npm() {
           [[ "$1" == view ]] || exit 1
           if [[ "$2" == @neoncite/ui@* && $elapsed -lt ${delay} ]]; then return 1; fi
           echo "$V"
         }
         ${script}`,
      ],
      { cwd: rootDir, encoding: "utf8", timeout: 5000 },
    );
  const delayed = simulate(20);
  assert.equal(delayed.status, 0, delayed.stderr);
  assert.match(delayed.stdout, /@neoncite\/ui=pending/);
  const missing = simulate(3600);
  assert.equal(missing.status, 1, missing.stderr);
  assert.match(missing.stdout, /::error::npm did not confirm both packages/);
});

test("release workflow is OIDC-ready and uses a compatible runtime", () => {
  assert.match(workflow, /contents: write/);
  assert.match(workflow, /id-token: write/);
  assert.ok(workflow.includes("node-version-file: .nvmrc"));
  assert.equal(readFileSync(path.join(rootDir, ".nvmrc"), "utf8").trim(), "22.24.0");
  assert.match(workflow, /package-manager-cache: false/);
  assert.match(workflow, /npm install --global npm@11\.15\.0/);
});

test("release actions are pinned to immutable commits with readable versions", () => {
  assert.match(workflow, /uses: actions\/checkout@[0-9a-f]{40} # v7 as of 2026-08-21/);
  assert.match(workflow, /uses: actions\/setup-node@[0-9a-f]{40} # v6 as of 2026-08-21/);
});
