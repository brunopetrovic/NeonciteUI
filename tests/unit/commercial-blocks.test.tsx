import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { SignalSummit } from "@/components/blocks/SignalSummit";
import { StudioStorefront } from "@/components/blocks/StudioStorefront";
import { WaveformHero } from "@/components/blocks/WaveformHero";
import { IntegrationDirectory } from "@/components/blocks/IntegrationDirectory";
import { ReleaseTimeline } from "@/components/blocks/ReleaseTimeline";
import { BenchmarkLab } from "@/components/blocks/BenchmarkLab";
import { DeveloperQuickstart } from "@/components/blocks/DeveloperQuickstart";
import { WorkshopAgenda } from "@/components/blocks/WorkshopAgenda";
import { ResourceShelf } from "@/components/blocks/ResourceShelf";
import { ProjectBrief } from "@/components/blocks/ProjectBrief";
import { MeetingPlanner } from "@/components/blocks/MeetingPlanner";
import { ProposalBuilder } from "@/components/blocks/ProposalBuilder";
import { InvoiceLedger } from "@/components/blocks/InvoiceLedger";
import { LeadPipeline } from "@/components/blocks/LeadPipeline";
import { HardwareConfigurator } from "@/components/blocks/HardwareConfigurator";
import { PartsCart } from "@/components/blocks/PartsCart";
import { ShippingQuote } from "@/components/blocks/ShippingQuote";
import { PickupLocator } from "@/components/blocks/PickupLocator";
import { ReturnRequest } from "@/components/blocks/ReturnRequest";
import { OrderTracker } from "@/components/blocks/OrderTracker";
import { SeatPlanner } from "@/components/blocks/SeatPlanner";
import { VolumeRates } from "@/components/blocks/VolumeRates";
import { BudgetEnvelope } from "@/components/blocks/BudgetEnvelope";
import { CreditPack } from "@/components/blocks/CreditPack";
import { WorkspaceInvite } from "@/components/blocks/WorkspaceInvite";
import { CodeVerification } from "@/components/blocks/CodeVerification";
import { ProfileStudio } from "@/components/blocks/ProfileStudio";
import { ActiveSessions } from "@/components/blocks/ActiveSessions";
import { RecoveryChecklist } from "@/components/blocks/RecoveryChecklist";
import { PermissionsConsent } from "@/components/blocks/PermissionsConsent";
import { AccountExport } from "@/components/blocks/AccountExport";
import { NotificationMatrix } from "@/components/blocks/NotificationMatrix";
import { QuietHours } from "@/components/blocks/QuietHours";
import { LocalePreview } from "@/components/blocks/LocalePreview";
import { DomainRules } from "@/components/blocks/DomainRules";
import { RetentionPolicy } from "@/components/blocks/RetentionPolicy";
import { WorkspaceTransfer } from "@/components/blocks/WorkspaceTransfer";

function click(name: string | RegExp, role = "button") {
  fireEvent.click(screen.getByRole(role, { name }));
}
function change(control: HTMLElement, value: string) {
  fireEvent.change(control, { target: { value } });
}

describe("Commercial templates", () => {
  it("keeps a personal agenda when switching tracks", () => {
    render(<SignalSummit />);
    click(/Save Designing/);
    click("Systems", "radio");
    expect(screen.queryByText("Designing for split attention")).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("1 saved · 09:00");
    click("Clear schedule");
    expect(screen.getByRole("status")).toHaveTextContent("0 saved");
  });
  it("reconciles item counts, removes stale estimates and handles an empty rack", () => {
    render(<StudioStorefront />);
    click("Add Pulse");
    click("Add one Pulse");
    click("Review estimate");
    expect(screen.getByText(/Parts \$90/)).toHaveTextContent("$98 USD");
    click("Remove one Pulse");
    expect(screen.queryByText(/Parts \$90/)).toBeNull();
    click("Remove one Pulse");
    expect(screen.getByText("Add a module to begin.")).toBeVisible();
  });
});

describe("Marketing blocks", () => {
  it("changes oscillator frequency and waveform together", () => {
    render(<WaveformHero />);
    click("Triangle", "radio");
    change(screen.getByRole("slider"), "8");
    expect(screen.getByRole("img")).toHaveAccessibleName("Triangle wave at 8 hertz");
    click("Reset");
    expect(screen.getByRole("img")).toHaveAccessibleName("Sine wave at 3 hertz");
  });
  it("synchronizes the integration details with the search results", () => {
    render(<IntegrationDirectory />);
    const input = screen.getByRole("searchbox");
    change(input, "archive");
    expect(screen.getByText("Append rows to one table")).toBeVisible();
    change(input, "none found");
    click("Clear search");
    expect(screen.getByText("Source control", { selector: "strong" })).toBeVisible();
  });
  it("filters updates without showing irrelevant releases", () => {
    render(<ReleaseTimeline />);
    click("API", "radio");
    expect(screen.queryByText("Jump to a span")).toBeNull();
    expect(screen.getByText("Cursor pagination")).toBeVisible();
  });
  it("updates benchmark values for a different percentile", () => {
    render(<BenchmarkLab />);
    click("P95", "radio");
    expect(screen.getByText("622 ms")).toBeVisible();
  });
  it("changes the code example for a different runtime", () => {
    render(<DeveloperQuickstart />);
    click("Python", "radio");
    expect(screen.getByText(/from urllib.request/)).toBeVisible();
  });
  it("recalculates the remaining duration when reopening a lesson", () => {
    render(<WorkshopAgenda />);
    click("Mark complete");
    expect(screen.getByRole("status")).toHaveTextContent("55 min left");
    click(/Collect a sample/);
    click("Reopen lesson");
    expect(screen.getByRole("status")).toHaveTextContent("65 min left");
  });
  it("accounts for the final bookmark being removed while filtering", () => {
    render(<ResourceShelf />);
    click("Bookmark Keyboard map");
    click(/Saved only/);
    click("Bookmark Keyboard map");
    expect(screen.getByRole("status")).toHaveTextContent("No saved notes");
  });
});

describe("Business workflows", () => {
  it("preserves the project draft between editing and preview", () => {
    render(<ProjectBrief />);
    change(screen.getByLabelText("Project name"), "Signal source");
    click("Preview brief");
    expect(screen.getByRole("heading")).toHaveTextContent("Signal source");
    click("Edit brief");
    expect(screen.getByLabelText("Project name")).toHaveValue("Signal source");
  });
  it("displays the correct local day when the time crosses midnight", () => {
    render(<MeetingPlanner />);
    change(screen.getByRole("combobox"), "Asia/Tokyo");
    click("Tue 03:00");
    expect(screen.getByText("Tue 03:00", { selector: "strong" })).toBeVisible();
  });
  it("totals work days and sample rates", () => {
    render(<ProposalBuilder />);
    click(/Interactive prototype/, "checkbox");
    change(screen.getByRole("slider"), "800");
    expect(screen.getByRole("status")).toHaveTextContent("$1,600");
  });
  it("calculates the subtotal for filtered invoices", () => {
    render(<InvoiceLedger />);
    click("Paid", "radio");
    expect(screen.getByRole("status")).toHaveTextContent("2 invoices · $562");
  });
  it("constrains proposals to the available stages", () => {
    render(<LeadPipeline />);
    click("Move Release tooling back");
    expect(screen.getByRole("status")).toHaveTextContent("moved to Scoping");
    click("Move Release tooling forward");
    expect(screen.getByRole("button", { name: "Move Release tooling forward" })).toBeDisabled();
  });
});

describe("Commerce and pricing", () => {
  it("applies both hardware options to the base price", () => {
    render(<HardwareConfigurator />);
    click("Tactile", "radio");
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.getByRole("status")).toHaveTextContent("$124");
  });
  it("updates shipping when quantities cross the threshold", () => {
    render(<PartsCart />);
    click("Increase Sensor board");
    expect(screen.getByRole("status")).toHaveTextContent("Free shipping applied");
    click("Remove Sensor board");
    expect(screen.getByRole("status")).toHaveTextContent("$39");
  });
  it("rounds fractional shipping weights up before applying the zone", () => {
    render(<ShippingQuote />);
    click("Regional", "radio");
    change(screen.getByRole("slider"), "2.5");
    expect(screen.getByRole("status")).toHaveTextContent("Ground · $12.64");
  });
  it("synchronizes pickup map and list selection", () => {
    render(<PickupLocator />);
    click("Locate Canal lockers");
    expect(screen.getByRole("button", { name: /^2. Canal lockers/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("status")).toHaveTextContent("pedestrian bridge");
  });
  it("requires a reason before reviewing a return draft", () => {
    render(<ReturnRequest />);
    expect(screen.getByRole("button", { name: "Review return" })).toBeDisabled();
    change(screen.getByLabelText("Reason"), "Wrong model");
    click("Refund", "radio");
    click("Review return");
    expect(screen.getByRole("status")).toHaveTextContent("Refund draft");
  });
  it("replays the shipment from the first scan", () => {
    render(<OrderTracker />);
    click("Next scan");
    click("Restart");
    expect(screen.getByRole("status")).toHaveTextContent("Packed");
  });
  it("applies the annual seat discount once", () => {
    render(<SeatPlanner />);
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.getByRole("status")).toHaveTextContent("$1,200");
  });
  it("charges only marginal units at the lower rate", () => {
    render(<VolumeRates />);
    change(screen.getByRole("slider"), "51");
    expect(screen.getByRole("status")).toHaveTextContent("$68.60");
  });
  it("allocates a non-divisible budget with no unaccounted dollars", () => {
    render(<BudgetEnvelope />);
    change(screen.getByRole("combobox"), "800");
    click("Split evenly");
    expect(screen.getByRole("status")).toHaveTextContent("$0");
  });
  it("shows leftover credits after whole renders", () => {
    render(<CreditPack />);
    click(/100 credits/);
    click("Final", "radio");
    expect(screen.getByRole("status")).toHaveTextContent("8 renders");
    expect(screen.getByRole("status")).toHaveTextContent("4 left over");
  });
});

describe("Account and settings", () => {
  it("deduplicates guest addresses before adding them to a draft", () => {
    render(<WorkspaceInvite />);
    const input = screen.getByRole("textbox");
    change(input, "member@example.com");
    click("Add to list");
    change(input, "Member@EXAMPLE.com");
    expect(screen.getByRole("alert")).toHaveTextContent("Already on the guest list");
    expect(screen.getByRole("button", { name: "Add to list" })).toBeDisabled();
  });
  it("recovers from a mismatched sample verification code", () => {
    render(<CodeVerification />);
    const code = screen.getByLabelText("Sample verification code");
    change(code, "111111");
    click("Verify");
    expect(code).toHaveAttribute("aria-invalid", "true");
    change(code, "482916");
    click("Verify");
    expect(screen.getByRole("status")).toHaveTextContent("Sample code verified");
  });
  it("keeps bio content available in the editor even when hidden", () => {
    render(<ProfileStudio />);
    click("Display bio", "switch");
    expect(screen.getByLabelText("Bio")).toHaveValue("Building tools for distributed teams.");
    expect(screen.queryByText(/Building tools/, { selector: "p" })).toBeNull();
  });
  it("confirms removals and protects the current device", () => {
    render(<ActiveSessions />);
    click("End session on Test phone");
    click("Confirm");
    expect(screen.queryByText("Test phone")).toBeNull();
    expect(screen.queryByRole("button", { name: "End session on Studio laptop" })).toBeNull();
  });
  it("tracks recovery checklist progress", () => {
    render(<RecoveryChecklist />);
    click(/backup address/, "checkbox");
    expect(screen.getByRole("status")).toHaveTextContent("1 of 4");
    click("Reset review");
    expect(screen.getByRole("status")).toHaveTextContent("0 of 4");
  });
  it("keeps required permissions and allows denial", () => {
    render(<PermissionsConsent />);
    expect(screen.getByRole("checkbox", { name: /Read project names/ })).toBeDisabled();
    click("Deny");
    expect(screen.getByRole("status")).toHaveTextContent("declined");
  });
  it("exports only selected sample sections", () => {
    render(<AccountExport />);
    click("Profile", "checkbox");
    const href = screen.getByRole("link").getAttribute("href")!;
    expect(JSON.parse(decodeURIComponent(href.split(",")[1]))).toEqual({
      preferences: { digest: "weekly", motion: "reduced" },
    });
  });
  it("can mute all delivery routes and restore defaults", () => {
    render(<NotificationMatrix />);
    click("Mute all");
    expect(screen.getByRole("status")).toHaveTextContent("0 active routes");
    click("Restore");
    expect(screen.getByRole("status")).toHaveTextContent("7 active routes");
  });
  it("supports overnight quiet hours and matching start/end times", () => {
    render(<QuietHours />);
    expect(screen.getByRole("status")).toHaveTextContent("9 h");
    change(screen.getByLabelText("End"), "22");
    expect(screen.getByRole("status")).toHaveTextContent("24 h");
  });
  it("updates number formatting across locales", () => {
    render(<LocalePreview />);
    change(screen.getByLabelText("Locale"), "de-DE");
    expect(screen.getByText("12.345,67")).toHaveAttribute("lang", "de-DE");
  });
  it("keeps subdomains separate from their parent domain", () => {
    render(<DomainRules />);
    change(screen.getByLabelText("Test a sample address"), "guest@team.example.com");
    expect(screen.getByText("No matching domain")).toBeVisible();
    change(screen.getByLabelText("Allowed hostname"), "TEAM.EXAMPLE.COM");
    click("Add domain");
    expect(screen.getByText("Matches allowed domain")).toBeVisible();
  });
  it("suspends expiration while legal hold is active", () => {
    render(<RetentionPolicy />);
    click("Legal hold", "switch");
    expect(screen.getByRole("status")).toHaveTextContent("120 GB retained");
    expect(screen.getByRole("radio", { name: "90 days" })).toBeDisabled();
  });
  it("requires the exact workspace name before a simulated transfer", () => {
    render(<WorkspaceTransfer />);
    click("Review change");
    change(screen.getByRole("textbox"), "Trace-Lab");
    expect(screen.getByRole("button", { name: "Simulate transfer" })).toBeDisabled();
    change(screen.getByRole("textbox"), "trace-lab");
    click("Simulate transfer");
    expect(screen.getByRole("status")).toHaveTextContent("Demo transfer complete");
  });
});
