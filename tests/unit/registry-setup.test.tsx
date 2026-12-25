import { fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { InstallTabs } from "@/components/docs/InstallTabs";
import { useRegistrySetup } from "@/hooks/use-registry-setup";

vi.mock("@/lib/release-status", () => ({
  PUBLIC_VERSION: "0.2.0",
  SOURCE_VERSION: "0.3.0",
  SOURCE_IS_PUBLIC: false,
}));

vi.mock("@tanstack/react-router", () => ({
  useHydrated: () => true,
  Link: ({ to, children }: { to: string; children: string }) => <a href={to}>{children}</a>,
}));

afterEach(() => {
  vi.unstubAllGlobals();
});

it("uses the matching local CLI for preview setup, never the older published CLI", () => {
  const origin = "https://neoncite-ui-pr-18.thorus.workers.dev";
  vi.stubGlobal("location", new URL(origin));
  const { result } = renderHook(useRegistrySetup);
  expect(result.current.recommendStarter).toBe(true);
  expect(result.current.command).toBe(
    `npx --no-install neoncite@0.3.0 init -y --registry ${origin}/r`,
  );
});

it("offers the matching starter and local package commands for an unpublished chart", () => {
  const { container } = render(<InstallTabs slug="chart" />);
  expect(screen.getByRole("link", { name: /starter ZIP/ })).toHaveAttribute(
    "href",
    "/starters/chart.zip",
  );
  expect(screen.getByRole("link", { name: /build the v0.3.0/ })).toHaveAttribute(
    "href",
    "/docs/installation",
  );
  expect(container).toHaveTextContent("npx --no-install neoncite@0.3.0 add chart");
  fireEvent.click(screen.getByRole("button", { name: "npm" }));
  expect(container).toHaveTextContent("npm install ./neoncite-ui-0.3.0.tgz recharts");
});
