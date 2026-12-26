import { test, expect } from "@playwright/test";
import { strFromU8, unzipSync } from "fflate";
import { readFile } from "node:fs/promises";

test("edit real component props, export a safe TSX starter and reset", async ({ page }) => {
  test.setTimeout(80000);
  await page.goto("/components/button?customize=true");
  const panel = page.getByRole("region", { name: "Live properties" });
  await expect(panel).toBeVisible({ timeout: 30000 });
  await panel.getByRole("combobox", { name: "Variant" }).selectOption("destructive");
  const example = 'Archive {v1} "test"';
  await panel.getByRole("textbox", { name: "Button text" }).fill(example);
  const button = page.getByRole("button", { name: example, exact: true });
  await expect(button).toBeVisible();
  await panel.getByRole("checkbox", { name: "Disabled" }).check();
  await expect(button).toBeDisabled();
  const code = page.locator("pre").first();
  await expect(code).toContainText('variant={"destructive"}');
  await expect(code).toContainText(JSON.stringify(example));
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    panel.getByRole("button", { name: "Download custom ZIP" }).click(),
  ]);
  const archive = unzipSync(await readFile(await download.path()));
  const source = strFromU8(archive["neoncite-button/src/Demo.tsx"]);
  expect(source).toContain(JSON.stringify(example));
  expect(source).toContain('variant={"destructive"}');
  expect(archive["neoncite-button/src/components/neoncite/button.tsx"]).toBeDefined();
  await page
    .getByRole("button", { name: /^code$/i })
    .first()
    .click();
  await expect(code).toContainText(JSON.stringify(example));
  await page.getByRole("button", { name: /^customize$/i }).click();
  await panel.getByRole("button", { name: "Reset" }).click();
  await expect(panel.getByRole("textbox", { name: "Button text" })).toHaveValue("Deploy");
});

test("filter application templates and switch to live demos", async ({ page }) => {
  test.setTimeout(70000);
  await page.goto("/blocks?category=Template");
  const input = page.getByRole("searchbox", { name: "Filter blocks" });
  await expect(input).toBeEnabled({ timeout: 30000 });
  await input.fill("sprint");
  const card = page.getByRole("link", { name: /Sprint Studio/ });
  await expect(card).toBeVisible();
  await expect
    .poll(() => card.locator("img").evaluate((el) => (el as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
  await page.getByRole("button", { name: "Live", exact: true }).click();
  await expect(page.locator("#sprint-studio")).toBeVisible();
  await expect(
    page.locator("#sprint-studio").getByRole("heading", { name: /Backlog/ }),
  ).toBeVisible({
    timeout: 20000,
  });
  await page.getByRole("button", { name: "Gallery", exact: true }).click();
  await card.click();
  await expect(page.getByRole("link", { name: /Download starter/ })).toHaveAttribute(
    "href",
    "/starters/sprint-studio.zip",
  );
});
