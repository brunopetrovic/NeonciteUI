import { expect, test, type Page } from "@playwright/test";

test.setTimeout(60_000);

async function preview(page: Page, slug: string) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/components/" + slug);
  const panel = page.locator("[data-preview-container]").first();
  await expect(panel).toBeVisible({ timeout: 30_000 });
  return panel;
}

test("drawer contains keyboard focus until dismissed", async ({ page }) => {
  const panel = await preview(page, "drawer");
  const trigger = panel.getByRole("button", { name: "Open drawer" });
  const drawer = page.getByRole("dialog", { name: "Deployment controls" });
  const close = drawer.getByRole("button", { name: "Close" });
  for (const dismiss of ["Escape", "Enter"]) {
    await trigger.press("Enter");
    await expect(close).toBeFocused();
    for (const key of ["Tab", "Shift+Tab"]) {
      await page.keyboard.press(key);
      await expect(close).toBeFocused();
    }
    await page.keyboard.press(dismiss);
    await expect(drawer).toBeHidden();
    await expect(trigger).toBeFocused();
  }
});

test("dialog actions close, restore focus and report confirmation", async ({ page }) => {
  const panel = await preview(page, "dialog");
  const trigger = panel.getByRole("button", { name: "Open dialog" });
  const dialog = page.getByRole("dialog", { name: "Initiate sequence?" });
  for (const name of ["Confirm", "Cancel"]) {
    await trigger.press("Enter");
    await dialog.getByRole("button", { name }).press("Enter");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(panel.getByRole("status")).toHaveText(
      name === "Confirm" ? "Demo restart confirmed." : "",
    );
  }
});

test("arrow navigation changes the active replica without changing selection", async ({ page }) => {
  await preview(page, "combobox");
  const trigger = page.getByRole("combobox", { name: /Replicas/ });
  await trigger.press("ArrowDown");
  const list = page.getByRole("listbox");
  await expect(list).toHaveAttribute("aria-multiselectable", "true");
  const search = page.getByRole("dialog").getByRole("combobox");
  await expect(search).toBeFocused();
  const london = list.getByRole("option", { name: "London" });
  const selected = list.getByRole("option", { selected: true });
  await page.keyboard.press("ArrowDown");
  await expect(search).toHaveAttribute(
    "aria-activedescendant",
    (await london.getAttribute("id")) ?? "",
  );
  await expect(selected).toHaveCount(1);
  await expect(selected).toContainText("Frankfurt");
  await page.keyboard.press("Enter");
  await expect(selected).toHaveCount(2);
  await expect(london).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("transfer buttons move keyboard focus to the destination item", async ({ page }) => {
  const panel = await preview(page, "transfer-list");
  for (const [action, destination] of [
    ["Add", "Included"],
    ["Remove", "Available"],
  ]) {
    await panel.getByRole("checkbox", { name: "Paris" }).press("Space");
    await panel.getByRole("button", { name: action, exact: true }).press("Enter");
    const moved = panel
      .getByRole("group", { name: destination })
      .getByRole("checkbox", { name: "Paris" });
    await expect(moved).toBeFocused();
    await expect(moved).not.toBeChecked();
  }
});

test("sidebar has a named navigation landmark and a contextual heading", async ({
  page,
  isMobile,
}) => {
  const panel = await preview(page, "sidebar");
  if (isMobile) {
    const trigger = panel.getByRole("button", { name: "Toggle sidebar" });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await trigger.press("Enter");
  }
  const nav = page.getByRole("navigation", { name: "Workspace" });
  await expect(nav.getByRole("heading", { name: "Library", level: 2 })).toBeVisible();
});

test("default field placeholders meet normal text contrast", async ({ page }) => {
  for (const slug of ["input", "textarea"]) {
    const panel = await preview(page, slug);
    const contrast = await panel.getByRole("textbox").evaluate((field) => {
      // Composite the actual placeholder color, including alpha, over the field.
      const ctx = document.createElement("canvas").getContext("2d")!;
      const luminance = (color: string) => {
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data, (v) => {
          const c = v / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const bg = luminance(getComputedStyle(field).backgroundColor);
      const placeholder = getComputedStyle(field, "::placeholder");
      ctx.globalAlpha = Number(placeholder.opacity);
      return (luminance(placeholder.color) + 0.05) / (bg + 0.05);
    });
    expect(contrast).toBeGreaterThanOrEqual(4.5);
  }
});
