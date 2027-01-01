import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.setTimeout(90_000);

test("search dismisses on the first focused keystroke and exposes valid groups", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/components");
  const trigger = page.getByRole("button", { name: "Open command palette" });
  const filter = page.getByRole("textbox", { name: "Filter components" });
  const palette = page.getByRole("dialog", { name: "Command palette" });
  const input = palette.getByRole("combobox");
  await expect(trigger).toBeEnabled({ timeout: 30_000 });
  const isApple = await page.evaluate(() => /Mac|iPhone|iPad|iPod/.test(navigator.platform));
  await expect(trigger.locator("kbd")).toHaveText(isApple ? "⌘K" : "Ctrl+K");
  await filter.focus();
  await page.keyboard.press("Control+k");
  await expect(input).toBeFocused({ timeout: 30_000 });
  const scan = await new AxeBuilder({ page })
    .include('[role="dialog"]')
    .withRules(["aria-required-children"])
    .analyze();
  expect(scan.violations.map((v) => v.id)).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(filter).toBeFocused();

  // With the module already cached the input autofocus can precede Radix's document listener.
  await filter.evaluate(
    (element) =>
      new Promise<void>((resolve) => {
        document.addEventListener("focusin", function dismiss(event) {
          if (!(event.target instanceof HTMLElement) || !event.target.matches("[cmdk-input]"))
            return;
          document.removeEventListener("focusin", dismiss);
          event.target.dispatchEvent(
            new KeyboardEvent("keydown", {
              key: "Escape",
              bubbles: true,
              cancelable: true,
            }),
          );
          resolve();
        });
        element.dispatchEvent(
          new KeyboardEvent("keydown", {
            key: "k",
            ctrlKey: true,
            bubbles: true,
            cancelable: true,
          }),
        );
      }),
  );
  await expect(palette).toHaveCount(0);
  await expect(filter).toBeFocused();
});

test("narrow catalog search and theme commands fit and copy the active preset", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/components");
  const filter = page.getByRole("textbox", { name: "Filter components" });
  await expect(filter).toBeEnabled({ timeout: 30_000 });
  await expect(filter).toHaveAttribute("placeholder", "Search…");
  await page.goto("/themes");
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  const copy = page.getByRole("button", { name: "Copy preset command" });
  for (const name of ["Neoncite", "Ultraviolet"]) {
    await page.getByRole("button", { name, exact: true }).click();
    const command = page.locator("code").filter({ hasText: ` add theme-${name.toLowerCase()}` });
    await expect(command).toBeVisible();
    expect(await command.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    await copy.click();
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toBe(await command.innerText());
  }
  await page.getByRole("button", { name: "Primary: Green" }).click();
  await expect(copy).toHaveCount(0);
});

test("native select controls use a dark color scheme", async ({ page }) => {
  for (const path of [
    "/components/button?customize=true",
    "/docs/motion",
    "/preview/quiet-hours",
  ]) {
    await page.goto(path);
    const selects = page.locator("select:visible");
    await expect(selects.first()).toBeVisible({ timeout: 30_000 });
    for (const select of await selects.all())
      await expect(select).toHaveCSS("color-scheme", "dark");
  }
});
