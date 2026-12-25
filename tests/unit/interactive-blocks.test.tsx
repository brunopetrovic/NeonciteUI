import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { OrbitalHero } from "@/components/blocks/OrbitalHero";
import { AnalyticsWorkspace } from "@/components/blocks/AnalyticsWorkspace";
import { IncidentCopilot } from "@/components/blocks/IncidentCopilot";
import { FeatureBento } from "@/components/blocks/FeatureBento";
import { UsagePricing } from "@/components/blocks/UsagePricing";
import { DevicePairing } from "@/components/blocks/DevicePairing";
import { FeedbackCarousel } from "@/components/blocks/FeedbackCarousel";

describe("Interactive demo blocks", () => {
  it("resets the simulated deployment when regions change", async () => {
    const user = userEvent.setup();
    render(<OrbitalHero />);
    await user.click(screen.getByRole("button", { name: "Launch demo" }));
    expect(screen.getByRole("status")).toHaveTextContent("Running · Frankfurt · 18 ms");
    await user.click(screen.getByRole("button", { name: "SIN" }));
    expect(screen.getByRole("status")).toHaveTextContent("Ready · Singapore · 84 ms");
  });
  it("updates the inspected sample, labels and bounds with the selected period", async () => {
    const user = userEvent.setup();
    render(<AnalyticsWorkspace />);
    const control = screen.getByRole("slider", { name: "Inspect sample" });
    fireEvent.change(control, { target: { value: "11" } });
    expect(control).toHaveAttribute("aria-valuetext", "12h ago, 8960 req");
    await user.click(screen.getByRole("button", { name: "7d" }));
    expect(control).toHaveAttribute("max", "6");
    expect(control).toHaveAttribute("aria-valuetext", "Now, 11900 req");
    await user.click(screen.getByRole("button", { name: "Latency" }));
    expect(control).toHaveAttribute("aria-valuetext", expect.stringMatching(/ms$/));
  });
  it("answers prompts, identifies unsupported queries and clears the local chat", async () => {
    const user = userEvent.setup();
    render(<IncidentCopilot />);
    await user.click(screen.getByRole("button", { name: "Show impact" }));
    expect(screen.getByText(/only service above/)).toBeVisible();
    await user.type(screen.getByLabelText("Ask about this incident"), "Unknown query{Enter}");
    expect(screen.getByText(/This local demo only answers/)).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Reset chat" }));
    expect(screen.queryByText(/only answers/)).toBeNull();
  });
  it("updates gain and tracks independently", async () => {
    const user = userEvent.setup();
    render(<FeatureBento />);
    await user.click(screen.getByRole("switch"));
    expect(screen.getByText(/Original gain/)).toBeVisible();
    screen.getByRole("slider").focus();
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByText(/Mix 10 channels/)).toBeVisible();
  });
  it("uses the chosen hourly rate and discounts the total", async () => {
    const user = userEvent.setup();
    render(<UsagePricing />);
    expect(screen.getByText("$19.20", { selector: "p" })).toBeVisible();
    await user.click(screen.getByRole("button", { name: /Shared/ }));
    await user.click(screen.getByRole("button", { name: "Reserved" }));
    expect(screen.getByText("$5.76")).toBeVisible();
  });
  it("rejects a mismatched code and allows unpairing", () => {
    render(<DevicePairing />);
    const code = screen.getByLabelText("Six-digit pairing code");
    fireEvent.change(code, { target: { value: "123456" } });
    fireEvent.click(screen.getByRole("button", { name: "Pair device" }));
    expect(screen.getByRole("alert")).toBeVisible();
    fireEvent.change(code, { target: { value: "264819" } });
    fireEvent.click(screen.getByRole("button", { name: "Pair device" }));
    expect(screen.getByText("Device paired")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Unpair device" }));
    expect(screen.getByLabelText("Six-digit pairing code")).toHaveValue("");
  });
  it("wraps around approved entries in both directions", async () => {
    const user = userEvent.setup();
    render(
      <FeedbackCarousel
        entries={["First", "Second"].map((quote) => ({ quote, author: "Demo", context: "Sample" }))}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Previous slide" }));
    expect(screen.getByText("Second")).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Next slide" }));
    expect(screen.getByText("First")).toBeVisible();
  });
});
