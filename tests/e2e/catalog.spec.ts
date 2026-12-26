import { test, expect } from "@playwright/test";

test("search, filter, switch views and inspect a live component", async ({ page }) => {
  test.setTimeout(90000);
  await page.goto("/components");
  await page.waitForLoadState("networkidle");
  const search = page.getByRole("textbox", { name: "Filter components" });
  await search.fill("does-not-exist");
  await expect(page.getByText("No matching components")).toBeVisible();
  await search.fill("questionnaire");
  const item = page.getByRole("link", { name: "Questionnaire", exact: true });
  await expect(item).toBeVisible();
  await page.getByRole("button", { name: "List view" }).click();
  await item.click();
  await expect(page.getByRole("heading", { name: "Questionnaire", level: 1 })).toBeVisible();
  await page.getByLabel("Production", { exact: true }).check();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("button", { name: "Skip", exact: true }).click();
  await expect(page.getByRole("button", { name: "Start again" })).toBeVisible();
});

test("open a standalone block preview from the command palette", async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Open command palette" }).click();
  const search = page.getByRole("combobox");
  await search.fill("Telemetry Dashboard");
  await expect(page.getByRole("option", { name: /Telemetry Dashboard/ })).toBeVisible();
  await search.press("Enter");
  await expect(page).toHaveURL(/blocks\/telemetry-dashboard$/);
  await expect(page.getByRole("heading", { name: "Telemetry Dashboard", level: 1 })).toBeVisible();
  await expect(page.frameLocator("iframe").getByText("Runtime overview")).toBeVisible({
    timeout: 30000,
  });
  const mobile = page.getByRole("button", { name: "Mobile", exact: true });
  await mobile.click();
  await expect(mobile).toHaveAttribute("aria-pressed", "true");
  await expect(page.frameLocator("iframe").getByText("Runtime overview")).toBeVisible({
    timeout: 30000,
  });
  await page.getByText("Canonical source").click();
  await expect(
    page.locator("details").getByRole("link", { name: /Registry JSON/ }),
  ).toHaveAttribute("href", "/r/telemetry-dashboard.json");
});

test("share a Studio component install selection", async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto("/components?collection=studio");
  await page.waitForLoadState("networkidle");
  for (const name of ["Action Dock", "Glow Field"]) {
    const button = page.getByRole("button", { name: "Select " + name + " for installation" });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
  }
  await expect(page.getByLabel("Install selection")).toContainText("2 selected");
  await page.reload();
  const bar = page.getByLabel("Install selection");
  await expect(page.getByLabel("Filter components")).toBeEnabled({ timeout: 30000 });
  await expect(bar).toContainText("2 selected");
  await expect(bar).toContainText("action-dock");
  await expect(bar).toContainText("glow-field");
  await page.waitForLoadState("networkidle");
  await page.getByLabel("Clear selection").click();
  await expect(bar).toHaveCount(0);
  await expect(page).toHaveURL(/collection=studio$/);
});

test("a draft survives device changes and the preview fits narrow screens", async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto("/blocks/support-desk");
  const frame = page.frameLocator("iframe");
  const draft = frame.getByRole("textbox", { name: "Reply draft" });
  await expect(draft).toBeVisible({ timeout: 25_000 });
  await draft.fill("Keep this draft");
  for (const name of ["Mobile", "Tablet", "Desktop"]) {
    const button = page.getByRole("button", { name, exact: true });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(draft).toHaveValue("Keep this draft");
    await expect
      .poll(() =>
        page
          .locator("iframe")
          .evaluate((el) => el.getBoundingClientRect().right <= window.innerWidth),
      )
      .toBe(true);
  }
  await expect(page.getByRole("button", { name: "Desktop", exact: true })).toBeFocused();
});
