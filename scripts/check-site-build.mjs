import { readFileSync, readdirSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { strict as assert } from "node:assert";

// Check the actual Worker asset directory, including build-only downloads.
const root = ".output/public";
const read = (file) => readFileSync(root + "/" + file);
const assets = readdirSync(root + "/assets");
function checkBudget(label, pattern, limit) {
  const files = assets.filter((file) => pattern.test(file));
  assert(files.length, "Missing " + label);
  const bytes = Math.max(...files.map((file) => gzipSync(read("assets/" + file)).length));
  const size = (bytes / 1000).toFixed(2);
  console.log(`[site] ${label} ${size} kB gzip (budget ${limit / 1000} kB)`);
  assert(bytes <= limit, label + " exceeds gzip budget");
}
checkBudget("largest index script", /^index-.*\.js$/, 155000);
checkBudget("Motion Lab route", /^docs\.motion-.*\.js$/, 22000);
checkBudget("main stylesheet", /^styles-.*\.css$/, 32000);

const { items } = JSON.parse(read("r/index.json"));
for (const { name, type } of items) {
  assert.deepEqual(read("r/" + name + ".json"), readFileSync("public/r/" + name + ".json"));
  if (type !== "registry:theme") {
    const file = "starters/" + name + ".zip";
    assert.deepEqual(read(file), readFileSync("public/" + file), "Stale archive for " + name);
  }
  if (type === "registry:block") assert(read("previews/" + name + ".jpg").length > 0);
}
console.log(`[site] Verified deployment assets for ${items.length} registry entries`);
