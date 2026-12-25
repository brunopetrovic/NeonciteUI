import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { SprintStudio } from "@/components/blocks/SprintStudio";
import { SupportDesk } from "@/components/blocks/SupportDesk";
import { ReleaseCenter } from "@/components/blocks/ReleaseCenter";
import { JsonWorkbench } from "@/components/blocks/JsonWorkbench";
import { CssShadowLab } from "@/components/blocks/CssShadowLab";
import { CronPlanner } from "@/components/blocks/CronPlanner";
import { ApiPlayground } from "@/components/blocks/ApiPlayground";
import { GitHistory } from "@/components/blocks/GitHistory";
import { WebhookInspector } from "@/components/blocks/WebhookInspector";
import { DiffReview } from "@/components/blocks/DiffReview";
import { ConversionFunnel } from "@/components/blocks/ConversionFunnel";
import { RetentionCohorts } from "@/components/blocks/RetentionCohorts";
import { TrafficMix } from "@/components/blocks/TrafficMix";
import { ExperimentResults } from "@/components/blocks/ExperimentResults";
import { RevenueBridge } from "@/components/blocks/RevenueBridge";
import { SessionReplay } from "@/components/blocks/SessionReplay";
import { ActivityClock } from "@/components/blocks/ActivityClock";
import { OnCallRota } from "@/components/blocks/OnCallRota";
import { IncidentTimeline } from "@/components/blocks/IncidentTimeline";
import { QueueMonitor } from "@/components/blocks/QueueMonitor";
import { ServiceMap } from "@/components/blocks/ServiceMap";
import { ResourceBudget } from "@/components/blocks/ResourceBudget";
import { MaintenanceWindow } from "@/components/blocks/MaintenanceWindow";
import { FeatureRollout } from "@/components/blocks/FeatureRollout";
import { PromptStudio } from "@/components/blocks/PromptStudio";
import { ContextBudget } from "@/components/blocks/ContextBudget";
import { ModelRouter } from "@/components/blocks/ModelRouter";
import { AnswerGrading } from "@/components/blocks/AnswerGrading";
import { RetrievalPreview } from "@/components/blocks/RetrievalPreview";
import { ToolPermissions } from "@/components/blocks/ToolPermissions";
import { InferenceCosts } from "@/components/blocks/InferenceCosts";
import { FocusTimer } from "@/components/blocks/FocusTimer";
import { TimezoneOverlap } from "@/components/blocks/TimezoneOverlap";
import { DecisionPoll } from "@/components/blocks/DecisionPoll";
import { PriorityMatrix } from "@/components/blocks/PriorityMatrix";
import { NoteIndex } from "@/components/blocks/NoteIndex";
import { WeeklyHabits } from "@/components/blocks/WeeklyHabits";
import { TimeLedger } from "@/components/blocks/TimeLedger";
const button = (name: string | RegExp) => screen.getByRole("button", { name });
const click = (name: string | RegExp) => fireEvent.click(button(name));
const change = (label: string | RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const status = () => screen.getByRole("status");
const text = (value: string | RegExp) => expect(screen.getByText(value)).toBeVisible();

describe("Workspace templates", () => {
  it("tracks points as a new issue moves through filtered sprint views", () => {
    render(<SprintStudio />);
    click("New issue");
    change("Title", "Check touch targets");
    click("Create");
    change("Search issues", "touch targets");
    text("0 / 2 pts · 0%");
    change("Move NX-25", "2");
    text("2 / 2 pts · 100%");
    fireEvent.click(screen.getByLabelText("Workload"));
    text("Completed · 2 pts");
  });
  it("retains ticket-specific drafts, replies locally and reopens resolved cases", () => {
    render(<SupportDesk />);
    click("Insert greeting");
    click(/Theo Kim/);
    expect(screen.getByLabelText("Reply draft")).toHaveValue("");
    click(/Eva Chen/);
    click("Add reply");
    text(/Hi Eva,/);
    click("Resolve");
    click(/Resolved · 2/);
    text(/Hi Eva,/);
    click("Reopen");
    expect(status()).toHaveTextContent("#304 reopened");
  });
  it("blocks production without staging and expires approvals on target changes", () => {
    render(<ReleaseCenter />);
    click(/Production/);
    for (const box of screen.getAllByRole("checkbox")) fireEvent.click(box);
    expect(button("Simulate deploy")).toBeDisabled();
    click(/Staging/);
    expect(button("Simulate deploy")).toBeDisabled();
    for (const box of screen.getAllByRole("checkbox")) fireEvent.click(box);
    click("Simulate deploy");
    click(/Production/);
    expect(button("Simulate deploy")).toBeDisabled();
    for (const box of screen.getAllByRole("checkbox")) fireEvent.click(box);
    click("Simulate deploy");
    fireEvent.click(screen.getByLabelText("History"));
    text(/Production · v2.7.0 → v2.8.0/);
  });
});
describe("Developer tools", () => {
  it("prevents copying invalid JSON, then compacts valid input", () => {
    render(<JsonWorkbench />);
    change("JSON source", "[");
    expect(button("Copy")).toBeDisabled();
    change("JSON source", "[ 2 ]");
    fireEvent.click(screen.getByLabelText("Compact"));
    text("[2]");
  });
  it("switches the CSS token in the preview declaration", () => {
    render(<CssShadowLab />);
    click("cyan");
    text(/var\(--neon-cyan\)/);
  });
  it("writes wildcard days only when all days are selected", () => {
    render(<CronPlanner />);
    click("Every day");
    text("15 9 * * *");
    click("Tue");
    text("15 9 * * 0,1,3,4,5,6");
  });
  it("invalidates stale responses after endpoint changes", () => {
    render(<ApiPlayground />);
    change("Endpoint", "2");
    expect(status()).toHaveTextContent("Ready");
    click("Send");
    expect(status()).toHaveTextContent("404");
  });
  it("finds commits by changed file", () => {
    render(<GitHistory />);
    change("Filter commits", "menu.ts");
    text("Extract menu state");
    expect(screen.queryByText("Replace old icons")).toBeNull();
  });
  it("replays each failed delivery at most once", () => {
    render(<WebhookInspector />);
    click("Retry locally");
    expect(button("Accepted")).toBeDisabled();
    click(/task.moved/);
    click("Retry locally");
    text("#3 · 202");
  });
  it("hides only reviewed files", () => {
    render(<DiffReview />);
    fireEvent.click(screen.getByLabelText("Reviewed card.css"));
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.queryByText("card.css")).toBeNull();
    text("layout.css");
  });
});

describe("Analytics", () => {
  it("compares adjacent funnel steps for the selected channel", () => {
    render(<ConversionFunnel />);
    fireEvent.click(screen.getByLabelText("Paid"));
    click(/Upgraded/);
    expect(status()).toHaveTextContent("745 dropped off");
  });
  it("preserves the inspected cohort when changing units", () => {
    render(<RetentionCohorts />);
    click(/Jan month 3/);
    fireEvent.click(screen.getByLabelText("Users"));
    expect(status()).toHaveTextContent("152 of 320");
  });
  it("handles all traffic sources hidden and restores proportions", () => {
    render(<TrafficMix />);
    for (const name of [/Direct/, /Search/, /Social/, /Partners/]) click(name);
    expect(status()).toHaveTextContent("0Visits");
    click("Show all");
    expect(status()).toHaveTextContent("10,510");
  });
  it("distinguishes percent lift from percentage points", () => {
    render(<ExperimentResults />);
    text("+2.98 pp");
    fireEvent.click(screen.getByRole("switch"));
    text("+24.82%");
  });
  it("reconciles monthly revenue after contraction", () => {
    render(<RevenueBridge />);
    change("Reporting month", "May");
    text("Net -$1,800");
  });
  it("bounds replay navigation at the first event", () => {
    render(<SessionReplay />);
    click("Previous event");
    expect(button("Previous event")).toBeDisabled();
    expect(status()).toHaveTextContent("Opened catalog");
  });
  it("moves the clock peak with the UTC offset", () => {
    render(<ActivityClock />);
    change("UTC offset", "9");
    click("Find peak");
    expect(status()).toHaveTextContent("87k at 00:00");
  });
});
describe("Operations", () => {
  it("swaps assignments and prevents same-person swaps", () => {
    render(<OnCallRota />);
    click("Swap");
    expect(status()).toHaveTextContent("Tue and Fri");
    change("Swap with", "0");
    expect(button("Swap")).toBeDisabled();
  });
  it("finishes an incident drill and restarts it", () => {
    render(<IncidentTimeline />);
    click("Advance drill");
    click("Advance drill");
    expect(button("Advance drill")).toBeDisabled();
    click("Restart");
    expect(status()).toHaveTextContent("Detected");
  });
  it("reorders jobs before processing and recalculates remaining work", () => {
    render(<QueueMonitor />);
    click("Prioritize Prepare archive");
    click("Process next");
    text("52s");
  });
  it("removes the store on cache hits and restores a valid selection", () => {
    render(<ServiceMap />);
    click(/Store/);
    fireEvent.click(screen.getByRole("switch"));
    expect(status()).toHaveTextContent("43 ms");
    text("Serves hot records when available.");
  });
  it("enforces cluster capacity at the keyboard", () => {
    render(<ResourceBudget />);
    fireEvent.keyDown(screen.getByRole("slider", { name: "API cores" }), { key: "End" });
    expect(status()).toHaveTextContent("0 / 32");
  });
  it("checks protected hours before allowing a maintenance notice", () => {
    render(<MaintenanceWindow />);
    const slider = screen.getByRole("slider");
    for (let n = 0; n < 24; n++) fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(button("Copy notice")).toBeDisabled();
    fireEvent.keyDown(slider, { key: "End" });
    text("23:45 → 00:45 +1d");
  });
  it("separates preview from applied account exposure", () => {
    render(<FeatureRollout />);
    click("50%");
    expect(status()).toHaveTextContent("10 active · 40 added");
    click("Apply locally");
    fireEvent.click(screen.getByRole("switch"));
    expect(status()).toHaveTextContent("50 removed");
    click("Discard");
    expect(status()).toHaveTextContent("50 active · 0 added · 0 removed");
  });
});

describe("AI workspaces", () => {
  it("treats dollar signs in substitutions as literal input", () => {
    render(<PromptStudio />);
    change("{{topic}}", "$&");
    text(/Explain \$& to mobile engineers/);
    change("{{topic}}", "");
    expect(button("Copy")).toBeDisabled();
  });
  it("updates the available context when a source is removed", () => {
    render(<ContextBudget />);
    expect(status()).toHaveTextContent("856 tokens over budget");
    fireEvent.click(screen.getByLabelText(/Search results/));
    expect(status()).toHaveTextContent("1414 tokens available");
  });
  it("rejects all models outside constraints", () => {
    render(<ModelRouter />);
    fireEvent.keyDown(screen.getByRole("slider", { name: "Minimum score" }), { key: "End" });
    expect(status()).toHaveTextContent("No model");
  });
  it("keeps grades separate across answers", () => {
    render(<AnswerGrading />);
    fireEvent.click(screen.getByLabelText("Complete"));
    click(/Q2/);
    expect(screen.getByLabelText("Complete")).not.toBeChecked();
    click(/Q1/);
    expect(screen.getByLabelText("Complete")).toBeChecked();
  });
  it("ranks unique matches and disables empty context", () => {
    render(<RetrievalPreview />);
    change("Search documents", "weekly weekly");
    text("1. Scheduled reports");
    text("1/1 terms");
    change("Search documents", "absent");
    expect(button("Copy context")).toBeDisabled();
  });
  it("never permits publishing without review", () => {
    render(<ToolPermissions />);
    change("Tool to test", "2");
    click("Test rule");
    expect(status()).toHaveTextContent("Blocked");
    expect(screen.getAllByLabelText("Allow")).toHaveLength(2);
  });
  it("scales token estimates with request count", () => {
    render(<InferenceCosts />);
    fireEvent.keyDown(screen.getByRole("slider", { name: "Requests per day" }), { key: "Home" });
    text("$1.26");
  });
});
describe("Productivity workflows", () => {
  it("pauses without leaving a running interval", () => {
    vi.useFakeTimers();
    try {
      render(<FocusTimer />);
      click("Start");
      act(() => {
        vi.advanceTimersByTime(2000);
      });
      click("Pause");
      act(() => {
        vi.advanceTimersByTime(2000);
      });
      text("24:58");
      click("Reset timer");
      text("25:00");
    } finally {
      vi.useRealTimers();
    }
  });
  it("detects non-overlapping UTC offsets", () => {
    render(<TimezoneOverlap />);
    change(/Team 2/, "8");
    expect(button("No shared hour")).toBeDisabled();
  });
  it("moves a vote without double counting", () => {
    render(<DecisionPoll />);
    click(/Offline/);
    click("Vote");
    click(/Improve/);
    click("Change vote");
    text("38 votes");
    expect(status()).toHaveTextContent("Improve search");
  });
  it("moves tasks between quadrants", () => {
    render(<PriorityMatrix />);
    change("New task", "Draft a brief");
    click("Add");
    change("Move Draft a brief", "2");
    expect(screen.getByLabelText("Move Draft a brief")).toHaveValue("2");
  });
  it("preserves local edits when switching notes", () => {
    render(<NoteIndex />);
    click("New note");
    change("Note title", "Todo");
    change("Note body", "Plan demo");
    click("Research");
    click("Todo");
    expect(screen.getByLabelText("Note body")).toHaveValue("Plan demo");
  });
  it("restores initial check-ins", () => {
    render(<WeeklyHabits />);
    click("Walk outside Wed");
    expect(status()).toHaveTextContent("11 of 21");
    click("Restore demo");
    expect(status()).toHaveTextContent("10 of 21");
  });
  it("adds and removes a ledger entry", () => {
    render(<TimeLedger />);
    click("Log time");
    expect(status()).toHaveTextContent("5h 15m");
    click("Remove Design entry 4");
    expect(status()).toHaveTextContent("4h 30m");
  });
});
