import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { DashboardActivity } from "@/components/blocks/DashboardActivity";
import { DashboardShell } from "@/components/blocks/DashboardShell";
import { DeploymentDashboard } from "@/components/blocks/DeploymentDashboard";
import { AiAgentConsole } from "@/components/blocks/AiAgentConsole";
import { SettingsPanel } from "@/components/blocks/SettingsPanel";
import { OnboardingPanel } from "@/components/blocks/OnboardingPanel";
import { ErrorStatePage } from "@/components/blocks/ErrorStatePage";
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const visible = (text: string | RegExp) => expect(screen.getByText(text)).toBeVisible();

describe("Interactive dashboard workflows", () => {
  it("exposes the chart samples in the log view and CSV download", () => {
    render(<DashboardActivity />);
    click("View logs");
    expect(screen.getAllByRole("row")).toHaveLength(8);
    visible("980 ms");
    const link = screen.getByRole("link", { name: "Export CSV" });
    expect(link).toHaveAttribute("download", "network-activity.csv");
    expect(decodeURIComponent(link.getAttribute("href") ?? "")).toContain("Wed,2000,980");
    click("View chart");
    expect(screen.queryByRole("table")).toBeNull();
  });
  it("filters both systems and events and honors display preferences", () => {
    render(<DashboardShell />);
    click(/Search systems and events/);
    change("Filter systems and events", "backup");
    visible("edge-11 · Backup complete");
    expect(screen.queryByText("edge-07")).toBeNull();
    click("Activity");
    visible("edge-07 · Deploy complete");
    click("Display settings");
    fireEvent.click(screen.getByLabelText("Storage usage"));
    click("Operations");
    expect(screen.queryByText("Storage")).toBeNull();
    expect(screen.getAllByText("Memory")).toHaveLength(2);
  });
  it("progresses through diagnostics, deployment and reset", () => {
    render(<DeploymentDashboard />);
    click("Recheck latency");
    visible("171 ms, target 180 ms");
    click("Deploy worker");
    visible("worker-sync deployed");
    click("Finish preview");
    expect(screen.getAllByText("Ready")).toHaveLength(3);
    click("Reset demo");
    visible("Queued");
  });
  it("updates the agent answer and terminal for suggested and typed queries", () => {
    render(<AiAgentConsole />);
    click("Cache");
    visible(/The hit rate fell/);
    visible("inspect cache fra-1");
    change("Ask the demo agent", "Show p95");
    click("Send");
    visible("compare latency --p95");
    expect(screen.getByLabelText("Ask the demo agent")).toHaveValue("");
    change("Ask the demo agent", "Unrecognized");
    click("Send");
    visible(/This local demo can inspect/);
  });
});
describe("Account and recovery workflows", () => {
  it("validates the profile across tabs and discards edits back to saved values", () => {
    render(<SettingsPanel />);
    change("Email", "oops");
    click("Security");
    click("Save changes");
    visible("Enter a valid email address.");
    change("Email", "team@example.com");
    click("Notifications");
    fireEvent.click(screen.getByLabelText("Weekly digest"));
    click("Save changes");
    visible("All changes saved locally.");
    fireEvent.click(screen.getByLabelText("Weekly digest"));
    click("Discard");
    expect(screen.getByLabelText("Weekly digest")).toBeChecked();
    click("Profile");
    expect(screen.getByLabelText("Email")).toHaveValue("team@example.com");
  });
  it("keeps the selected deployment region when revisiting configuration", () => {
    render(<OnboardingPanel />);
    click("Review config");
    change("Region", "Singapore");
    click("Continue to deploy");
    click("Back");
    expect(screen.getByLabelText("Region")).toHaveValue("Singapore");
    click("Continue to deploy");
    click("Simulate deploy");
    visible("Demo deployed to Singapore.");
    click("Reset demo");
    visible("Preview · Frankfurt");
  });
  it("distinguishes cached data from a successful retry", () => {
    render(<ErrorStatePage />);
    click("Dashboard");
    visible("99 ms");
    click("Retry");
    visible("84 ms");
    click("Reset demo");
    click("Retry");
    visible("Connection restored");
    click("Dashboard");
    visible("Latest sample data");
  });
});
