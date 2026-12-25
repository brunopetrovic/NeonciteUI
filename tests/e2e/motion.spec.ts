import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function expectNoSeriousA11yViolations(page: import("@playwright/test").Page) {
  const results = await new AxeBuilder({ page }).exclude("pre").analyze();
  const serious = results.violations.filter((violation) =>
    ["serious", "critical"].includes(violation.impact ?? ""),
  );
  expect(
    serious.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      nodes: violation.nodes.map((node) => node.target),
    })),
  ).toEqual([]);
}

test("Motion Lab switches recipes, exposes source formats, and preserves keyboard semantics", async ({
  page,
}, testInfo) => {
  // Includes all lazy gallery rows, an axe scan and the full desktop screenshot.
  test.setTimeout(90_000);
  await page.goto("/docs/motion");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("heading", { level: 1, name: "Motion Lab" })).toBeVisible();
  await expect(page.getByRole("status")).toContainText("Full motion preview");

  // Verify the default recipe.
  await expect(page.getByTestId("motion-recipe-title")).toHaveText("Pressed surface");

  // Tune physics via keyboard.
  const stiffness = page.getByLabel("Stiffness");
  await expect(stiffness).toHaveValue("320");
  await stiffness.focus();
  await stiffness.press("ArrowRight");
  await expect(stiffness).toHaveValue("330");
  await expect(page.locator("pre")).toContainText("stiffness: 330");
  await page.getByRole("tab", { name: "CSS", exact: true }).click();
  await expect(page.locator("pre")).toContainText("stiffness: 330");
  await page.getByRole("tab", { name: "React", exact: true }).click();

  // Switch to the State morph recipe.
  await page.getByTestId("motion-recipe-state-morph").click();
  await expect(page.getByTestId("motion-recipe-title")).toHaveText("State morph");

  // Hold the real, read-only registry check so even a cached response has a testable busy state.
  let finish!: () => void;
  const gate = new Promise<void>((resolve) => {
    finish = resolve;
  });
  await page.route(
    "**/r/button.json",
    async (route) => {
      await gate;
      await route.continue();
    },
    { times: 1 },
  );
  const task = page.locator("button[data-result]");
  await expect(task).toHaveAccessibleName("Deploy build");
  await task.click();
  try {
    await expect(task).toHaveAccessibleName("Deploying…");
    await expect(task).toBeDisabled();
  } finally {
    finish();
  }
  await expect(task).toHaveAccessibleName("Deployed successfully");
  await page.getByLabel("Simulate next failure").check();
  await task.press("Enter");
  await expect(task).toHaveAccessibleName("Retry build");
  await expect(task).toBeFocused();
  await expect(page.getByLabel("Simulate next failure")).not.toBeChecked();
  await task.press("Space");
  await expect(task).toHaveAccessibleName("Deployed successfully");
  await expect(task).toBeFocused();

  // Switch to the Focus relay recipe.
  await page.getByTestId("motion-recipe-focus-relay").click();
  await expect(page.getByTestId("motion-recipe-title")).toHaveText("Focus relay");

  // Exercise keyboard semantics on the tab strip.
  const eventsTab = page.getByRole("tab", { name: "Events" });
  await eventsTab.click();
  await expect(page.locator("#motion-focus-panel")).toContainText("Events");

  // Switch source format to AI prompt and verify content.
  // The active recipe is "Focus relay" at this point, so its prompt is shown.
  await page.getByRole("tab", { name: "AI prompt" }).click();
  await expect(page.locator("pre")).toContainText("Create an accessible tab strip");

  if (testInfo.project.name === "chromium-desktop") {
    // All four rows load on approach. Visit them before checking accessibility
    // and recording the full-page visual baseline, including both canvases.
    const gallery = page.getByRole("region", { name: /Motion components/ });
    for (const name of ["Particle Field", "Distortion Grid", "Rolling Number", "Motion Control"]) {
      const preview = gallery.getByRole("group", { name: name + " preview" });
      await preview.scrollIntoViewIfNeeded();
      await expect(preview.getByRole("button").first()).toBeVisible();
    }
    await expect(gallery.locator("canvas")).toHaveCount(2);
    await expect(gallery.locator('canvas[width="300"][height="150"]')).toHaveCount(0);
    await expect(gallery.getByText("$4,342.18", { exact: true }).last()).toBeVisible();
    await expect(gallery.getByRole("region", { name: "Release history" })).toBeVisible();
    await gallery.getByRole("button", { name: "Pause waveform" }).click();
    await expect(gallery.getByRole("button", { name: "Play waveform" })).toBeVisible();
    await page.mouse.move(0, 0);
  }
  await expectNoSeriousA11yViolations(page);

  if (testInfo.project.name === "chromium-desktop") {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(page).toHaveScreenshot("motion-lab-desktop.png", { fullPage: true });
  }
});

test("Motion Lab reports reduced motion when the user requests it", async ({ page }) => {
  test.setTimeout(60_000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && /hydration|hydrate|#418/i.test(message.text()))
      errors.push(message.text());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/docs/motion");
  const status = page.getByRole("status");
  await expect(status).toContainText("Reduced motion active", { timeout: 20000 });
  await expect(page.getByText(/Reduced motion:/).first()).toBeVisible();
  const timeline = page.getByLabel("Timeline in milliseconds");
  await expect(timeline).toBeDisabled();
  await expect(page.getByTestId("motion-pressed-demo")).toHaveCSS("animation-name", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(status).toContainText("Full motion preview");
  await expect(timeline).toBeEnabled();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(status).toContainText("Reduced motion active");
  await expect(timeline).toBeDisabled();
  expect(errors).toEqual([]);
});

test("shared spring settings, scrubbing and playback work without layout overflow", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.goto("/docs/motion?recipe=glyph-rise&stiffness=410&damping=15&duration=1260&mass=1.5");
  await expect(page.getByRole("status")).toContainText("Full motion preview", { timeout: 25000 });
  await expect(page.getByTestId("motion-recipe-title")).toHaveText("Glyph rise");
  const source = page.locator("pre");
  await expect(source).toContainText("stiffness: 410, damping: 15, mass: 1.5");
  await expect(page.getByLabel("Duration", { exact: true })).toHaveValue("1260");
  const timeline = page.getByLabel("Timeline in milliseconds");
  await timeline.press("Home");
  await timeline.press("ArrowRight");
  await expect(timeline).toHaveValue("1");
  const clips = () =>
    page
      .locator(".lab-stage")
      .evaluate((el) => el.getAnimations({ subtree: true }).map((a) => a.playState));
  await expect.poll(clips).toEqual(Array(6).fill("paused"));
  await page.getByRole("button", { name: "Loop", exact: true }).click();
  await page.getByRole("button", { name: "Play motion" }).click();
  await expect.poll(clips).toEqual(Array(6).fill("running"));
  await page.getByRole("button", { name: "Pause motion" }).click();
  await expect.poll(clips).toEqual(Array(6).fill("paused"));
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(page.getByLabel("Duration", { exact: true })).toHaveValue("820");
  await page.getByRole("searchbox", { name: "Find a recipe" }).fill("menu unfold");
  await page.getByTestId("motion-recipe-menu-unfold").click();
  await expect(page.getByTestId("motion-recipe-title")).toHaveText("Menu unfold");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("the press demo moves only its face while held and releases on cancel", async ({ page }) => {
  await page.goto("/docs/motion");
  await expect(page.getByRole("status")).toContainText("Full motion preview", { timeout: 20000 });
  const button = page.getByTestId("motion-pressed-demo");
  const face = button.locator(".nc-pressed-surface");
  await button.scrollIntoViewIfNeeded();
  await button.hover();
  const target = await button.boundingBox();
  await page.mouse.down();
  await expect(button).toHaveAttribute("data-held", "true");
  await expect(face).toHaveCSS("transform", "matrix(0.96, 0, 0, 0.96, 0, 4)");
  expect(await button.boundingBox()).toEqual(target);
  await page.mouse.move(0, 0);
  await expect(button).not.toHaveAttribute("data-held", "true");
  await page.mouse.up();
  await button.focus();
  for (const key of ["Space", "Enter"]) {
    await page.keyboard.down(key);
    await expect(button).toHaveAttribute("data-held", "true");
    await page.keyboard.up(key);
    await expect(button).not.toHaveAttribute("data-held", "true");
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.keyboard.down("Space");
  await expect(face).toHaveCSS("transform", "none");
  await page.keyboard.up("Space");
});
