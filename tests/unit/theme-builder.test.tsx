import { act, renderHook } from "@testing-library/react";
import { expect, test } from "vitest";
import { THEME_PRESETS, useThemeBuilder } from "@/hooks/use-theme-builder";

test("design tokens round trip and reject light surfaces without replacing the theme", () => {
  const { result } = renderHook(useThemeBuilder);
  act(() => result.current.applyPreset(THEME_PRESETS[1]));
  const expected = result.current.currentConfig;
  const tokens = result.current.generateDTCG();
  act(() => result.current.applyPreset(THEME_PRESETS[0]));
  act(() => {
    result.current.importThemeJSON(tokens);
  });
  expect(result.current.currentConfig).toEqual(expected);
  expect(() =>
    result.current.importThemeJSON(JSON.stringify({ ...expected, surface0: "#ffffff" })),
  ).toThrow();
  expect(result.current.currentConfig).toEqual(expected);
});
