import { expect, test } from "@playwright/test";

test("the homepage pauses offscreen, preserves a manual pause and follows system motion", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.goto("/");
  const background = page.locator("#hero-grid");
  const pause = page.getByRole("button", { name: "Pause background motion" });
  await expect(background).toHaveCSS("animation-play-state", "running", { timeout: 20000 });
  await pause.click();
  await expect(background).toHaveCSS("animation-play-state", "paused");
  const headline = page.getByRole("group", { name: "Headline animation" });
  await headline.getByText("Hinge").click();
  await expect(headline.getByText("Hinge")).toHaveAttribute("aria-pressed", "true");
  await page.evaluate(() => window.scrollTo(0, 0));
  const play = page.getByRole("button", { name: "Play background motion" });
  await expect(background).toHaveCSS("animation-play-state", "paused");
  await play.click();
  await expect(background).toHaveCSS("animation-play-state", "running");
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(background).toHaveCSS("animation-play-state", "paused");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(background).toHaveCSS("animation-name", "none");
  await expect(headline).toBeHidden();
  await expect(pause).toBeHidden();
});

test("timeline responds to native keyboard scrolling with a static reduced-motion alternative", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.goto("/components/timeline");
  const region = page.getByRole("region", { name: "Release history" }).first();
  const progress = region.locator("[data-timeline-progress]");
  await expect(region).toBeVisible({ timeout: 25000 });
  await expect(region.getByRole("listitem")).toHaveCount(6);
  await region.press("End");
  await expect
    .poll(() => progress.evaluate((node) => (node as HTMLElement).style.transform))
    .toBe("scaleY(1)");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(progress).toBeHidden();
  await region.press("Home");
  await expect.poll(() => region.evaluate((node) => node.scrollTop)).toBe(0);
  await expect(region.getByText("Build started")).toBeVisible();
  await expect(region).toBeFocused();
});

test("primary navigation marks exactly one section and skips transitions in reduced motion", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "chromium-desktop", "Desktop navigation");
  test.setTimeout(60_000);
  await page.goto("/docs/installation");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  const active = nav.locator("a[aria-current]");
  await expect(active).toHaveText("Docs");
  await expect(
    page.getByRole("button", { name: "Open navigation menu", includeHidden: true }),
  ).toBeEnabled({ timeout: 20000 });
  await nav.getByRole("link", { name: "Motion" }).click();
  await expect(active).toHaveText("Motion");
  await expect(active.locator(".site-line")).toHaveCSS("view-transition-name", "page-marker");
  await expect(page.getByTestId("motion-recipe-title")).toHaveText("Pressed surface");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(active.locator(".site-line")).toHaveCSS("view-transition-name", "none");
  await nav.getByRole("link", { name: "Changelog" }).click();
  await expect(active).toHaveText("Changelog");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Changelog");
});
