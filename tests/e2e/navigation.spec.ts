import { expect, test, type Page } from "@playwright/test";

test.setTimeout(120_000);

async function visit(page: Page, path: string) {
  await page.goto(path, { waitUntil: "domcontentloaded" });
  const button = page.getByRole("button", { name: "Open command palette" });
  await expect(button).toBeEnabled({ timeout: 30_000 });
  return button;
}

test("skip bypasses site and docs navigation and search returns focus to its invoker", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const palette = page.getByRole("dialog", { name: "Command palette" });
  for (const path of ["/", "/components", "/docs/installation", "/docs/motion"]) {
    const trigger = await visit(page, path);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main#main-content")).toBeFocused();
    await page.keyboard.press("Tab");
    const first = page.locator("main :focus");
    await expect(first).toHaveCount(1);
    const handle = await first.elementHandle();
    await page.keyboard.press("Control+k");
    await expect(palette.getByRole("combobox")).toBeFocused({ timeout: 30_000 });
    await page.keyboard.press("Escape");
    await expect.poll(() => handle!.evaluate((el) => el === document.activeElement)).toBe(true);
    await page.keyboard.press("Meta+k");
    await expect(palette.getByRole("combobox")).toBeFocused({ timeout: 30_000 });
    await page.keyboard.press("Meta+k");
    await expect.poll(() => handle!.evaluate((el) => el === document.activeElement)).toBe(true);
    await handle!.dispose();
    await trigger.press("Enter");
    await expect(palette.getByRole("combobox")).toBeFocused({ timeout: 30_000 });
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.locator(".site-bar :focus")).toHaveCount(1);
  }
});

test("command search follows live reduced motion changes for the dialog and backdrop", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const button = await visit(page, "/changelog");
  const dialog = page.getByRole("dialog", { name: "Command palette" });
  const animations = () =>
    dialog.evaluate((el) =>
      [el.previousElementSibling!, el].map((node) => getComputedStyle(node).animationName),
    );
  await button.click();
  await expect(dialog.getByRole("combobox")).toBeFocused({ timeout: 30_000 });
  await expect.poll(animations).toEqual(["enter", "enter"]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(animations).toEqual(["none", "none"]);
  await page.evaluate(() => {
    document.addEventListener("animationstart", (event) => {
      if (event.animationName === "enter" || event.animationName === "exit")
        document.body.dataset.unexpectedAnimation = event.animationName;
    });
  });
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await button.click();
  await expect(dialog.getByRole("combobox")).toBeFocused({ timeout: 30_000 });
  await expect.poll(animations).toEqual(["none", "none"]);
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await expect(page.locator("body")).not.toHaveAttribute("data-unexpected-animation", /.+/);
});

test("landscape menus scroll and the active search result follows the visible viewport", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const button = await visit(page, "/changelog");
  const menuButton = page.getByRole("button", { name: "Open navigation menu" });
  const menu = page.getByRole("dialog", { name: "Navigation" });
  const dialog = page.getByRole("dialog", { name: "Command palette" });
  const active = dialog.getByRole("option", { selected: true });
  const touch = isMobile && (await page.context().newCDPSession(page));
  for (const [width, height] of [
    [320, 240],
    [667, 320],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height });
    if (touch) await menuButton.tap();
    else await menuButton.click();
    await expect(menu).toBeVisible();
    const close = menu.getByRole("button", { name: "Close" });
    await expect(close).toBeFocused();
    // A fling can continue after touchEnd. Finish the gesture before testing keyboard focus.
    const scroll = await menu.evaluateHandle((el) => ({
      done: new Promise<void>((resolve) =>
        el.addEventListener("scrollend", () => resolve(), { once: true }),
      ),
    }));
    if (touch) {
      for (let y = height - 20; y > 10; y -= 25) {
        await touch.send("Input.dispatchTouchEvent", {
          type: y === height - 20 ? "touchStart" : "touchMove",
          touchPoints: [{ x: 130, y }],
        });
      }
      await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    } else {
      await page.mouse.move(130, 170);
      await page.mouse.wheel(0, 500);
    }
    await expect.poll(() => menu.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
    await scroll.evaluate(({ done }) => done);
    await scroll.dispose();
    for (const link of await menu.getByRole("link").all()) {
      await page.keyboard.press("Tab");
      await expect(link).toBeFocused();
      await expect(link).toBeInViewport({ ratio: 0.99 });
    }
    await page.keyboard.press("Tab");
    await expect(close).toBeFocused();
    await expect(close).toBeInViewport({ ratio: 0.99 });
    await page.keyboard.press("Escape");
    await expect(menuButton).toBeFocused();
    await button.click();
    await expect(dialog.getByRole("combobox")).toBeFocused({ timeout: 30_000 });
    for (let i = 0; i < 8; i++) await page.keyboard.press("ArrowDown");
    await expect(active).toBeInViewport({ ratio: 0.99 });
    await page.keyboard.press("End");
    await expect(active).toBeInViewport({ ratio: 0.99 });
    await expect(dialog).toBeInViewport({ ratio: 0.99 });
    await page.keyboard.press("Home");
    await expect(active).toBeInViewport({ ratio: 0.99 });
    if (height !== 390) await page.keyboard.press("Escape");
  }
  // An on-screen keyboard can leave the layout viewport unchanged and pan the visual viewport.
  await page.keyboard.press("End");
  await page.evaluate(() => {
    const viewport = window.visualViewport!;
    Object.defineProperties(viewport, { height: { value: 150 }, offsetTop: { value: 40 } });
    viewport.dispatchEvent(new Event("resize"));
    viewport.dispatchEvent(new Event("scroll"));
  });
  await expect
    .poll(() =>
      dialog.evaluate((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        const list = el.querySelector('[role="listbox"]')!.getBoundingClientRect();
        const option = el.querySelector('[aria-selected="true"]')!.getBoundingClientRect();
        return (
          top >= 40 && bottom <= 190 && option.top >= list.top && option.bottom <= list.bottom + 1
        );
      }),
    )
    .toBe(true);
});

test("search ranks exact titles, slugs and menu aliases after typing, paste and clearing", async ({
  page,
}) => {
  const button = await visit(page, "/docs/motion");
  const dialog = page.getByRole("dialog", { name: "Command palette" });
  const input = dialog.getByRole("combobox");
  const active = dialog.getByRole("option", { selected: true });
  await button.click();
  await expect(input).toBeFocused({ timeout: 30_000 });
  for (const [query, path] of [
    ["Button", "/components/button"],
    ["Date Picker", "/components/date-picker"],
    ["Calendar", "/components/calendar"],
    ["Table", "/components/table"],
    ["data-table", "/components/data-table"],
    ["tree-view", "/components/tree-view"],
    ["timeline", "/components/timeline"],
    ["telemetry-dashboard", "/blocks/telemetry-dashboard"],
    ["Documentation", "/docs"],
    ["Overview", "/docs"],
    ["CLI Reference", "/docs/cli"],
    ["Motion Lab", "/docs/motion"],
    ["/docs/installation", "/docs/installation"],
    ["theme-builder", "/themes"],
    ["", "/"],
  ]) {
    await input.fill(query);
    await expect(active).toHaveAttribute("data-value", path);
  }
  await input.pressSequentially("Changelog");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/changelog$/);
  await expect(dialog).toHaveCount(0);
  await button.click();
  await expect(input).toBeFocused({ timeout: 30_000 });
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.evaluate(() => navigator.clipboard.writeText("Theme Builder"));
  await input.press("Control+v");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/themes$/);
});
