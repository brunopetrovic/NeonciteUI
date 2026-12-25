import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("offscreen spring edits and preference changes respect playback intent", async ({ page }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 390, height: 667 });
  await page.goto("/docs/motion");
  const stage = page.locator(".lab-stage");
  const play = page.getByRole("button", { name: "Play motion", exact: true });
  const pause = page.getByRole("button", { name: "Pause motion", exact: true });
  const ruler = page.getByLabel("Timeline in milliseconds");
  const isPlaying = () =>
    stage.evaluate((el) =>
      el.getAnimations({ subtree: true }).some((a) => a.playState === "running"),
    );
  const controls = page.getByRole("region", { name: "Motion settings" });
  const loop = page.getByRole("button", { name: "Loop", exact: true });
  await loop.click();
  await expect(loop).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Replay", exact: true }).click();
  await expect.poll(isPlaying).toBe(true);
  await controls.evaluate((node) => node.scrollIntoView({ block: "start" }));
  await expect(stage).not.toBeInViewport();
  await expect(play).toBeVisible();
  await page.getByLabel("Duration", { exact: true }).press("ArrowRight");
  await expect(stage).not.toBeInViewport();
  await expect.poll(isPlaying).toBe(false);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(ruler).toBeDisabled();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(ruler).toBeEnabled();
  await expect.poll(isPlaying).toBe(false);
  await stage.scrollIntoViewIfNeeded();
  await expect.poll(isPlaying).toBe(true);
  await pause.click();
  await expect(play).toBeVisible();
  const stopped = await ruler.inputValue();
  await controls.evaluate((node) => node.scrollIntoView({ block: "start" }));
  await expect(stage).not.toBeInViewport();
  await stage.scrollIntoViewIfNeeded();
  await expect(stage).toBeInViewport();
  await expect(play).toBeVisible();
  await expect(ruler).toHaveValue(stopped);
  await expect.poll(isPlaying).toBe(false);
});

test("narrow theming docs announce clipboard errors and allow retry", async ({ page }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 320, height: 780 });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    let denied = true;
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (value: string) => {
          if (denied) {
            denied = false;
            throw new DOMException("Clipboard denied", "NotAllowedError");
          }
          document.body.dataset.copied = value;
        },
      },
    });
  });
  await page.goto("/docs/theming");
  await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeEnabled({
    timeout: 25_000,
  });
  const swatch = page.getByRole("button", { name: /Copy Neon Pink/ });
  await swatch.click();
  await expect(swatch.getByText(/Copy failed/)).toBeVisible();
  await swatch.click();
  await expect(swatch.getByText("Copied", { exact: true })).toBeVisible();
  await expect(page.locator("body")).toHaveAttribute("data-copied", "#ff2a9d");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
  expect(errors).toEqual([]);
});

test("theme saving, deleting and reset keep state on storage failures", async ({ page }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto("/themes");
  const name = page.getByLabel("Theme name");
  await page.getByRole("button", { name: "Primary: Green" }).click();
  await name.fill("Keep me");
  const save = page.getByRole("button", { name: "Save", exact: true });
  await save.click();
  const remove = page.getByLabel("Delete Keep me");
  await expect(remove).toBeVisible();
  await page.evaluate(() => {
    const reject = () => {
      throw new DOMException("Storage blocked", "SecurityError");
    };
    Storage.prototype.setItem = reject;
    Storage.prototype.removeItem = reject;
  });
  await name.fill("Failed");
  await save.click();
  await expect(page.getByRole("status").filter({ hasText: "Could not save" })).toBeVisible();
  await expect(page.getByLabel("Delete Failed")).toHaveCount(0);
  await remove.click();
  await expect(page.getByRole("status").filter({ hasText: "Could not remove" })).toBeVisible();
  await expect(remove).toBeVisible();
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: "Could not reset" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Primary: Green" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  const kpi = page.getByText("14.2K", { exact: true });
  expect(await kpi.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  const css = page.getByLabel("Generated CSS");
  await css.focus();
  await css.press("End");
  await expect.poll(() => css.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
});
