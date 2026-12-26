// With the dev site running, capture real previews. Provide slugs as arguments
// to refresh individual blocks without opening the whole catalog.
import { chromium } from "@playwright/test";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
const blocks = JSON.parse(await readFile("src/registry/blocks.json", "utf8"));
const requested = process.argv.slice(2);
const queue = blocks.filter(({ slug }) => !requested.length || requested.includes(slug));
if (requested.some((slug) => !queue.some((b) => b.slug === slug)))
  throw new Error("Unregistered block");
const results = new Map();
const browser = await chromium.launch();
async function capture() {
  const page = await browser.newPage({
    baseURL: process.env.PREVIEW_ORIGIN ?? "http://127.0.0.1:4173",
    viewport: { width: 1024, height: 640 },
    deviceScaleFactor: 0.625,
    reducedMotion: "reduce",
    timezoneId: "UTC",
    locale: "en-US",
  });
  page.setDefaultTimeout(45000);
  while (queue.length) {
    const { slug } = queue.shift();
    try {
      await page.goto("/preview/" + slug, { waitUntil: "domcontentloaded" });
      await page.locator("main > :not(p):not(script):not([role=status])").first().waitFor();
      await page.getByText("Loading preview…", { exact: true }).waitFor({ state: "hidden" });
      // Give the block the whole frame. Keep the gallery's sample-data notice outside the image.
      await page.addStyleTag({
        content:
          "main > p:first-child {display:none} main {width:100%; min-height:100vh; display:grid; align-content:center; padding:24px; background:radial-gradient(ellipse at 30% 20%,var(--surface-2),var(--surface-0))}",
      });
      if (slug === "dashboard-activity")
        await page.locator("svg.recharts-surface").first().waitFor();
      await page.evaluate(async () => {
        await document.fonts.ready;
        window.scrollTo(0, 0);
      });
      const picture = await page.screenshot({
        type: "jpeg",
        quality: 86,
        animations: "disabled",
        caret: "hide",
      });
      if (picture.length < 2800) throw new Error("Unexpectedly small image");
      results.set(slug, picture);
      console.log("Captured", slug, picture.length);
    } catch (error) {
      console.error("Capture failed", slug, error.message.slice(0, 300));
      process.exitCode = 1;
    }
  }
}
try {
  await Promise.all([capture(), capture()]);
} finally {
  await browser.close();
}
const dir = process.env.PREVIEW_DIR ?? "public/previews";
await mkdir(dir, { recursive: true });
for (const [slug, bytes] of results) await writeFile(path.join(dir, slug + ".jpg"), bytes);
