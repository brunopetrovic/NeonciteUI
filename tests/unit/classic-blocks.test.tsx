import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { HeroBrutal } from "@/components/blocks/HeroBrutal";
import { StatsStrip } from "@/components/blocks/StatsStrip";
import { PricingThreeTiers } from "@/components/blocks/PricingThreeTiers";
import { StatusHealth } from "@/components/blocks/StatusHealth";
import { AuthSignin } from "@/components/blocks/AuthSignin";
import { FeaturesGrid } from "@/components/blocks/FeaturesGrid";
import { TestimonialsNotes } from "@/components/blocks/TestimonialsNotes";
import { FaqFolded } from "@/components/blocks/FaqFolded";
import { PricingTiersAlternative } from "@/components/blocks/PricingTiersAlternative";
import { CtaBanner } from "@/components/blocks/CtaBanner";

function click(name: string | RegExp, role = "button") {
  fireEvent.click(screen.getByRole(role, { name }));
}

describe("Standalone catalog blocks", () => {
  it("switches the hero between setup steps and component links", () => {
    render(<HeroBrutal />);
    click("Get started");
    expect(screen.getByText("npx neoncite add button card dialog")).toBeVisible();
    click("View components");
    expect(screen.queryByText("npx neoncite add button card dialog")).toBeNull();
    expect(screen.getByRole("link", { name: /dialog/i })).toHaveAttribute(
      "href",
      expect.stringMatching(/components\/dialog$/),
    );
  });
  it("updates the sample traffic window and its latency", () => {
    render(<StatsStrip />);
    click("7d", "radio");
    expect(screen.getByText("2.3M")).toBeVisible();
    expect(screen.getByText("91 ms")).toBeVisible();
  });
  it("applies the same billing period to the cards and estimate", () => {
    render(<PricingThreeTiers />);
    click("Choose Scale");
    expect(screen.getByRole("status")).toHaveTextContent("$1188");
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.getByRole("status")).toHaveTextContent("Scale · $990 yearly");
  });
  it("reflects failed probes and recovery in the overall status", () => {
    render(<StatusHealth />);
    expect(screen.getByRole("status")).toHaveTextContent("CDN below threshold");
    click("Simulate recovery");
    expect(screen.getByRole("status")).toHaveTextContent("All checks above threshold");
    click("Replay incident");
    expect(screen.getByRole("status")).toHaveTextContent("CDN below threshold");
  });
  it("limits the local sign-in exercise to the example address and clears it on sign-out", () => {
    render(<AuthSignin />);
    const email = screen.getByRole("textbox");
    fireEvent.change(email, { target: { value: "another@example.com" } });
    click("Continue");
    expect(screen.getByRole("alert")).toHaveTextContent("sample address");
    fireEvent.change(email, { target: { value: "operator@example.com" } });
    click("Continue");
    click("Open workspace");
    expect(screen.getByRole("status")).toHaveTextContent("operator@example.com");
    click("Sign out");
    expect(screen.getByRole("textbox")).toHaveValue("");
  });
  it("expands keyboard guidance without navigating elsewhere", () => {
    render(<FeaturesGrid />);
    const title = screen.getByText("Keyboard controls");
    fireEvent.click(title);
    expect(title.closest("details")).toHaveAttribute("open");
    expect(screen.getByText(/Open a dialog with Enter/)).toBeVisible();
  });
  it("renders supplied text in place of writing prompts", () => {
    render(
      <TestimonialsNotes notes={[{ name: "Sample", role: "Testing", quote: "Provided note" }]} />,
    );
    expect(screen.queryByText("Contributor name")).toBeNull();
    click("Compact layout", "switch");
    expect(screen.getByRole("switch")).toBeChecked();
    expect(screen.getByText("Provided note")).toBeVisible();
  });
  it("searches FAQ answers and recovers from empty results", () => {
    render(<FaqFolded />);
    const field = screen.getByRole("searchbox");
    fireEvent.change(field, { target: { value: "Tailwind" } });
    expect(screen.getByText("What does my project need?")).toBeVisible();
    expect(screen.queryByText("Which license applies?")).toBeNull();
    fireEvent.change(field, { target: { value: "No matches here" } });
    click("Clear search");
    expect(screen.getByText("Which license applies?")).toBeVisible();
  });
  it("compares distinct tiers, filters shared capabilities, and reverses the price delta", () => {
    render(<PricingTiersAlternative />);
    expect(screen.getByText("Exports")).toBeVisible();
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.queryByText("Exports")).toBeNull();
    click("Swap");
    expect(screen.getByRole("status")).toHaveTextContent("$29 less");
    fireEvent.change(screen.getByLabelText("Compare with"), { target: { value: "1" } });
    expect(screen.getByLabelText("Current plan")).toHaveValue("0");
    expect(screen.getByRole("status")).toHaveTextContent("$29 more");
  });
  it("updates the displayed installation command and handles missing clipboard access", async () => {
    render(<CtaBanner />);
    click("pnpm", "radio");
    expect(screen.getByText("pnpm dlx neoncite add button card dialog")).toBeVisible();
    click("Copy command");
    expect(await screen.findByText("Copy the command above manually.")).toBeVisible();
  });
});
