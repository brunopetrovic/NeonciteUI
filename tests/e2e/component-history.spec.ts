import { expect, test } from "@playwright/test";

test.setTimeout(90_000);

test("component filters, view, picks, scroll and focus survive history navigation", async ({
  page,
  isMobile,
}) => {
  if (isMobile) await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/components?pick=button", { waitUntil: "domcontentloaded" });
  const filter = page.getByLabel("Filter components");
  await expect(filter).toBeEnabled({ timeout: 30_000 });
  const form = page.getByRole("button", { name: /^Form\b/ });
  const list = page.getByRole("button", { name: "List view" });
  await form.click();
  await filter.pressSequentially("Date Picker");
  await list.click();
  const date = page.getByRole("link", { name: "Date Picker", exact: true });
  const checkCatalog = async () => {
    await expect(filter).toHaveValue("Date Picker");
    await expect(list).toHaveAttribute("aria-pressed", "true");
    await expect(form).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByLabel("Install selection")).toContainText("button");
    await expect(page.locator('main a[href^="/components/"]')).toHaveCount(2);
    expect(Object.fromEntries(new URL(page.url()).searchParams)).toEqual({
      category: "form",
      q: "Date Picker",
      view: "list",
      pick: "button",
    });
  };
  await checkCatalog();
  await date.evaluate((link) => link.scrollIntoView({ block: "center" }));
  await date.focus();
  const start = await page.evaluate(() => scrollY);
  expect(start).toBeGreaterThan(0);
  await date.press("Enter");
  const heading = page.getByRole("heading", { name: "Date Picker", level: 1 });
  await expect(heading).toBeVisible({ timeout: 30_000 });
  await page.goBack();
  await expect(date).toBeFocused();
  await checkCatalog();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(start, 0);
  await page.goForward();
  await expect(heading).toBeVisible();
  await expect(page.locator("main")).toBeFocused();
  await page.goBack();
  await expect(date).toBeFocused();
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(filter).toBeEnabled({ timeout: 30_000 });
  await checkCatalog();
  await filter.press("Escape");
  await expect(filter).toHaveValue("");
  await expect(page).not.toHaveURL(/[?&]q=/);
  await expect(form).toHaveAttribute("aria-pressed", "true");
});

test("long catalogs have a keyboard-accessible route back to search without clearing filters", async ({
  page,
}) => {
  await page.goto("/components?collection=studio&view=list", { waitUntil: "domcontentloaded" });
  const filter = page.getByLabel("Filter components");
  await expect(filter).toBeEnabled({ timeout: 30_000 });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const shortcut = page.getByRole("button", { name: "Back to filters" });
  await expect(shortcut).toBeInViewport();
  await shortcut.press("Enter");
  await expect(filter).toBeFocused();
  await expect(filter).toBeInViewport({ ratio: 0.99 });
  await filter.fill("no component like this");
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(filter).toBeFocused();
  await expect(filter).toHaveValue("");
  await expect(page).toHaveURL(/\/components\?view=list$/);
  await filter.fill("Button");
  await filter.selectText();
  await filter.pressSequentially("Date Picker");
  await expect(filter).toHaveValue("Date Picker");
  await expect(page).toHaveURL(/[?&]q=Date\+Picker/);
  await page.getByRole("button", { name: "Clear search" }).click();
  await page.getByRole("button", { name: "Grid view" }).click();
  await expect(page).toHaveURL(/\/components$/);
});
