import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { InstallTabs } from "@/components/docs/InstallTabs";
import { Route } from "@/routes/docs.installation";

vi.mock("@/lib/release-status", () => ({
  PUBLIC_VERSION: "1.2.3",
  SOURCE_VERSION: "1.2.3",
  SOURCE_IS_PUBLIC: true,
}));

it("shows matching npm commands once the CLI and UI package are public", () => {
  const Installation = Route.options.component!;
  const { container } = render(<Installation />);
  expect(container).toHaveTextContent("npx neoncite@1.2.3 init -y --registry");
  expect(container).toHaveTextContent("npm install @neoncite/ui@1.2.3");
  expect(container).not.toHaveTextContent(/\.tgz|--no-install/);
});

it("pins the published versions and includes the optional peer for charts", () => {
  const { container } = render(<InstallTabs slug="chart" />);
  expect(container).toHaveTextContent("npx neoncite@1.2.3 add chart");
  fireEvent.click(screen.getByRole("button", { name: "npm" }));
  expect(container).toHaveTextContent("npm install @neoncite/ui@1.2.3 recharts");
});
