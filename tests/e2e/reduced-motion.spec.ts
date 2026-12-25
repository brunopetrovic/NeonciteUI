import { expect, test } from "@playwright/test";

test("dialog and its portal follow live changes to reduced motion", async ({ page }) => {
  test.setTimeout(60_000);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/components/dialog");
  const trigger = page.getByRole("button", { name: "Open dialog", exact: true }).first();
  const dialog = page.getByRole("dialog", { name: "Initiate sequence?" });
  await expect(trigger).toBeVisible({ timeout: 30000 });
  await trigger.click();
  await expect(dialog).toHaveCSS("animation-name", /enter/);
  await expect(dialog.locator(".animate-scan")).toHaveCSS("animation-name", "scan");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(dialog).toHaveCSS("animation-name", "none");
  await expect(dialog.locator(".animate-scan")).toHaveCSS("animation-name", "none");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveCSS("transition-duration", "0s");
  await trigger.click();
  await expect(dialog).toHaveCSS("animation-name", "none");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(trigger).toHaveCSS("transition-duration", "0.14s");
});
