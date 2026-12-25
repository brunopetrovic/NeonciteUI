import { test, expect, type Locator, type Page } from "@playwright/test";
import { buildSync } from "esbuild";

// Use the native browser FileList, FormData and step algorithms with real callback consumers.
async function mountControls(page: Page) {
  const bundle = buildSync({
    entryPoints: ["tests/e2e/fixtures/form-controls.tsx"],
    bundle: true,
    write: false,
    define: { "process.env.NODE_ENV": '"production"' },
  });
  await page.setContent('<div id="root"></div>');
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
}

async function drop(input: Locator, files: [string, string][]) {
  const dataTransfer = await input.page().evaluateHandle((entries) => {
    const transfer = new DataTransfer();
    for (const [name, type] of entries) transfer.items.add(new File([name], name, { type }));
    return transfer;
  }, files);
  await input.dispatchEvent("drop", { dataTransfer });
  await dataTransfer.dispose();
}

async function expectFiles(input: Locator, names: string[], required = true) {
  const snapshot = await input.evaluate((field: HTMLInputElement) => ({
    files: Array.from(field.files!, (file) => file.name),
    submitted: new FormData(field.form!)
      .getAll(field.name)
      .map((file) => (file as File).name)
      .filter(Boolean),
    valid: field.checkValidity(),
  }));
  expect(snapshot).toEqual({
    files: names,
    submitted: names,
    valid: !required || names.length > 0,
  });
  await expect(input.page().locator("#files")).toHaveText(names.join(", "));
  const status = input.locator("..").getByRole("status");
  for (const name of names) await expect(status).toContainText(name);
}

test("picking, dropping, cancelling and clearing keep the native file selection in sync", async ({
  page,
}) => {
  await mountControls(page);
  const input = page.getByLabel("Drop files or browse", { exact: true });
  await expect(input).toHaveAccessibleName("Drop files or browse");
  const csv: [string, string] = ["new.CSV", "text/csv"];
  await expectFiles(input, []);
  await drop(input, [csv]);
  await expectFiles(input, ["new.CSV"]);
  await input.setInputFiles({ name: "old.csv", mimeType: "text/csv", buffer: Buffer.from("old") });
  await expectFiles(input, ["old.csv"]);
  await drop(input, [csv]);
  await input.dispatchEvent("cancel");
  await expectFiles(input, ["new.CSV"]);
  await drop(input, [csv, ["other.csv", "text/csv"]]);
  await expectFiles(input, []);
  await expect(page.getByText(/choose only one file/i)).toBeVisible();
  await input.setInputFiles({
    name: "bad.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("bad"),
  });
  await expectFiles(input, []);
  await expect(page.getByText(/choose files matching/i)).toBeVisible();
  await drop(input, [csv]);
  await page.getByRole("button", { name: "Clear selection" }).press("Enter");
  await expectFiles(input, []);
  await expect(input).toBeFocused();
  await drop(input, [csv]);
  await page.getByRole("button", { name: "Reset" }).click();
  await expectFiles(input, []);
  const multi = page.getByLabel("Images", { exact: true });
  await drop(multi, [
    ["image.png", "image/png"],
    ["note.txt", "text/plain"],
  ]);
  await expectFiles(multi, ["image.png", "note.txt"]);
  await drop(page.getByLabel("Locked"), [csv]);
  await expectFiles(multi, ["image.png", "note.txt"]);
  await drop(multi, [["image.png", "image/png"], csv]);
  await expectFiles(multi, [], false);
});

test("number entry and steppers share locks, limits and decimal precision", async ({ page }) => {
  await mountControls(page);
  const field = (name: string) => page.getByRole("spinbutton", { name, exact: true });
  const button = (input: Locator, direction: "Increase" | "Decrease") =>
    input.locator("..").getByRole("button", { name: direction + " value" });
  async function check(input: Locator, expected: string) {
    await expect(input).toHaveValue(expected);
    expect(await input.evaluate((node: HTMLInputElement) => node.checkValidity())).toBe(true);
  }
  for (const name of ["Read only", "Disabled"]) {
    const input = field(name);
    await expect(button(input, "Increase")).toBeDisabled();
    await expect(button(input, "Decrease")).toBeDisabled();
    if (name === "Read only") await input.press("ArrowUp");
    await check(input, name === "Read only" ? "5" : "6");
  }
  const bounded = field("Bounded");
  await expect(button(bounded, "Increase")).toBeDisabled();
  await bounded.press("ArrowUp");
  await check(bounded, "3");
  await expect(page.locator("#changes")).toBeEmpty();
  await bounded.fill("-3");
  await check(bounded, "1");
  await expect(button(bounded, "Decrease")).toBeDisabled();
  for (const name of ["Controlled", "Uncontrolled"]) {
    const input = field(name);
    await button(input, "Increase").press("Enter");
    await check(input, "0.3");
    await button(input, "Decrease").press("Space");
    await check(input, "0.2");
    await input.press("ArrowDown");
    await check(input, "0.1");
  }
  await expect(page.locator("#changes")).toHaveText("1, 0.3, 0.2, 0.1, 0.3, 0.2, 0.1");
});

test("date limits include both endpoints and exclude other days in the month", async ({ page }) => {
  await mountControls(page);
  await page.getByRole("button", { name: "Pick a date" }).press("Enter");
  const day = (date: string) => page.locator(`[data-day="2026-07-${date}"] button`);
  for (const date of ["07", "11", "26"]) await expect(day(date)).toBeDisabled();
  for (const date of ["12", "25"]) {
    await day(date).press("Enter");
    await expect(
      page.getByRole("button", { name: `July ${date}th, 2026`, exact: true }),
    ).toBeVisible();
  }
});

test("calendar columns stay aligned through a six-week month and adjacent-day navigation", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.goto("/components/calendar");
  const preview = page.locator("[data-preview-container]");
  const grid = preview.getByRole("grid");
  await expect(grid).toHaveAccessibleName("July 2026", { timeout: 30_000 });
  await grid.locator('[data-day="2026-07-31"] button').press("ArrowRight");
  await expect(grid).toHaveAccessibleName("August 2026");
  await expect(grid.locator('[data-day="2026-08-01"] button')).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(grid.locator('[data-day="2026-08-08"]')).toHaveAttribute("aria-selected", "true");
  await expect(grid.locator("tbody tr")).toHaveCount(6);
  for (const width of [320, 390, 1366]) {
    await page.setViewportSize({ width, height: 844 });
    const columns = await grid.locator("tr").evaluateAll((rows) =>
      rows.map((row) =>
        Array.from(row.children, (cell) => {
          const { x, width } = cell.getBoundingClientRect();
          return Math.round(x + width / 2);
        }),
      ),
    );
    expect(new Set(columns[0]).size).toBe(7);
    for (const week of columns.slice(1)) expect(week).toEqual(columns[0]);
    const controls = preview.locator("nav button");
    await expect(controls).toHaveCount(2);
    for (const button of await controls.all()) {
      const box = await button.boundingBox();
      expect(box!.width).toBeGreaterThanOrEqual(24);
      expect(box!.height).toBeGreaterThanOrEqual(24);
    }
  }
});
