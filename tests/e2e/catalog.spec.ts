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
  await expect(page.getByText("Runtime overview")).toBeVisible();
  const mobile = page.getByRole("button", { name: "Mobile", exact: true });
  await mobile.click();
  await expect(mobile).toHaveAttribute("aria-pressed", "true");
});
