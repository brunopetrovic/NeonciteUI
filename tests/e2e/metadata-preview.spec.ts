import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const origin = "https://neoncite-ui.thorus.workers.dev";

test("share metadata follows navigation without exposing filter or theme state", async ({
  page,
}) => {
  const canonical = page.locator('head link[rel="canonical"]');
  const ogURL = page.locator('head meta[property="og:url"]');
  await page.goto("/components/button?customize=true");
  await expect(canonical).toHaveAttribute("href", origin + "/components/button");
  await expect(ogURL).toHaveAttribute("content", origin + "/components/button");
  await expect(page.locator('head meta[property="og:title"]')).toHaveAttribute(
    "content",
    await page.title(),
  );
  await expect(page.locator('head meta[property="og:image"]')).toHaveAttribute(
    "content",
    origin + "/share/components.jpg",
  );
  await expect(page.locator('head meta[name="robots"]')).toHaveAttribute("content", "index,follow");
  await page.locator("main a[href='/components']").first().click();
  await expect(canonical).toHaveAttribute("href", origin + "/components");
  await expect(ogURL).toHaveAttribute("content", origin + "/components");
  await expect(page.locator('head meta[property="og:title"]')).toHaveAttribute(
    "content",
    "Components — Neoncite/UI",
  );
});

test("unknown routes return a distinct title and a readable escape link", async ({ page }) => {
  const response = await page.goto("/unknown-production-qa");
  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle(/Page not found/);
  await expect(page.locator("link[rel=canonical]")).toHaveCount(0);
  await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", "noindex");
  const results = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
  expect(results.violations).toEqual([]);
  await page.getByRole("link", { name: "Return home" }).click();
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", origin + "/");
  await expect(page).toHaveTitle(/Machined components/);
});

test("embedded previews keep their document and settle after repeated viewport changes", async ({
  page,
}) => {
  const resizeErrors: string[] = [];
  page.on("pageerror", (error) => {
    if (error.message.includes("ResizeObserver")) resizeErrors.push(error.message);
  });
  await page.goto("/blocks/telemetry-dashboard");
  const iframe = page.locator('iframe[title*="preview"]');
  const preview = iframe.contentFrame();
  await expect(
    preview.getByRole("heading", { level: 1, name: /Telemetry Dashboard interactive demo/ }),
  ).toBeAttached();
  await expect(preview.locator("meta[name=robots]")).toHaveAttribute("content", "noindex");
  await expect(preview.locator("link[rel=canonical]")).toHaveCount(0);
  const main = preview.locator("main");
  await expect(main).toBeVisible();
  const original = await main.elementHandle();
  for (const name of ["Mobile", "Tablet", "Desktop", "Mobile"]) {
    await page.getByRole("button", { name, exact: true }).click();
    await expect(iframe).toHaveAttribute("title", new RegExp(name + " preview", "i"));
    await iframe.evaluate(async (frame) => {
      await Promise.allSettled(frame.getAnimations().map((anim) => anim.finished));
    });
    await expect
      .poll(() =>
        iframe.evaluate((frame) => {
          const content = (frame as HTMLIFrameElement).contentDocument?.querySelector("main");
          return content
            ? Math.abs(frame.clientHeight - content.getBoundingClientRect().height)
            : Infinity;
        }),
      )
      .toBeLessThanOrEqual(1);
  }
  expect(await original!.evaluate((el) => el.isConnected)).toBe(true);
  expect(resizeErrors).toEqual([]);
});
