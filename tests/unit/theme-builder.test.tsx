import { act, renderHook } from "@testing-library/react";
import { expect, test, vi } from "vitest";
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

test("a broken list of local themes cannot mask a valid shared link", () => {
  localStorage.setItem("neoncite-saved-themes", "[}");
  window.history.replaceState(
    null,
    "",
    "?theme=" + encodeURIComponent(JSON.stringify(THEME_PRESETS[2])),
  );
  try {
    const { result } = renderHook(useThemeBuilder);
    expect(result.current.primary).toBe(THEME_PRESETS[2].primary);
    expect(result.current.activePreset).toBe("Shared");
    expect(result.current.savedThemes).toEqual([]);
  } finally {
    window.history.replaceState(null, "", "/");
    localStorage.clear();
  }
});

test("storage failures leave active and saved themes consistent", () => {
  const { result } = renderHook(useThemeBuilder);
  act(() => result.current.saveNamedTheme("Original"));
  const original = localStorage.getItem("neoncite-theme");
  act(() => result.current.applyPreset(THEME_PRESETS[1]));
  const writer = Storage.prototype.setItem;
  const fail = vi.spyOn(Storage.prototype, "setItem").mockImplementation(function (
    this: Storage,
    key,
    value,
  ) {
    if (key === "neoncite-saved-themes")
      throw new DOMException("Quota exceeded", "QuotaExceededError");
    writer.call(this, key, value);
  });
  const remove = vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
    throw new DOMException("Storage blocked", "SecurityError");
  });
  try {
    act(() => {
      expect(() => result.current.saveNamedTheme("Failed")).toThrow();
    });
    expect(result.current.savedThemes.map((t) => t.name)).toEqual(["Original"]);
    expect(localStorage.getItem("neoncite-theme")).toEqual(original);
    act(() => {
      expect(() => result.current.deleteSavedTheme("Original")).toThrow();
    });
    expect(result.current.savedThemes.map((t) => t.name)).toEqual(["Original"]);
    act(() => {
      expect(() => result.current.resetToDefaults()).toThrow();
    });
    expect(result.current.primary).toBe(THEME_PRESETS[1].primary);
  } finally {
    fail.mockRestore();
    remove.mockRestore();
    localStorage.clear();
  }
});
