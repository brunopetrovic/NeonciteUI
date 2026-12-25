import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { MOTION_RECIPES, compileMotion } from "../scripts/motion-catalog.mjs";

test("each motion recipe produces live, reduced-motion-aware React, CSS and prompt output", () => {
  const ids = new Set(MOTION_RECIPES.map((recipe) => recipe.id));
  assert.equal(ids.size, MOTION_RECIPES.length);
  assert.ok(ids.size >= 30);
  for (const id of ["pressed-surface", "state-morph", "focus-relay"]) assert.ok(ids.has(id));
  for (const recipe of MOTION_RECIPES) {
    const settings = { stiffness: 330, damping: 19, mass: 1.4, duration: 920 };
    const source = compileMotion(recipe, settings);
    assert.ok(source.react.includes(source.css));
    assert.match(source.css, /prefers-reduced-motion: no-preference/);
    assert.ok(source.css.includes("linear(" + source.points.join(", ") + ")"));
    assert.ok(source.react.includes(source.name));
    for (const view of ["css", "react", "prompt"]) {
      assert.match(source[view], /stiffness: 330, damping: 19, mass: 1.4/);
      assert.notEqual(source[view], compileMotion(recipe, recipe.settings)[view]);
    }
    assert.equal(source.points.at(0), 0);
    assert.equal(source.points.at(-1), 1);
    assert.ok(source.points.every(Number.isFinite));
    assert.ok(source.parts.length === 1 || source.stagger > 0);
  }
});

test("motion lab exposes the documented route and keyboard controls", () => {
  const read = (file) => fs.readFileSync(file, "utf8");
  assert.match(read("src/routes/docs.motion.tsx"), /createFileRoute\("\/docs\/motion"\)/);
  const lab = read("src/components/docs/MotionLab.tsx");
  assert.match(lab, /useMotionPreference/);
  assert.match(lab, /TabsList aria-label="Source format"/);
  assert.match(lab, /Copy-ready source/);
  assert.match(read("src/hooks/use-motion-preference.ts"), /useSyncExternalStore/);
});
