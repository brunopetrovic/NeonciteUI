"use client";
import { useState } from "react";
import { PackageOpen, RotateCcw } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { SegmentedControl } from "@/registry/ui/segmented-control";
export function ReturnRequest() {
  const [reason, setReason] = useState("");
  const [item, setItem] = useState("Desk mount");
  const [resolution, setResolution] = useState("Exchange");
  const [review, setReview] = useState(false);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8 mx-auto max-w-lg">
        <PackageOpen className="mb-4 text-neon-cyan" size={34} />
        <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
          Demo order / 1048
        </p>
        <h2 className="text-2xl font-semibold tracking-tight mb-6">Start a return</h2>
        {review ? (
          <div className="rounded-xl border border-hairline bg-surface-0 p-4 space-y-4">
            <h3 role="status" className="font-semibold">
              {resolution} draft · {item}
            </h3>
            <p>{reason}</p>
            <p className="text-sm text-muted-foreground">
              {resolution === "Exchange"
                ? "Check stock for a replacement before collecting the item."
                : "Inspect the item before approving the refund."}{" "}
              No request has been submitted.
            </p>
            <Button type="button" onClick={() => setReview(false)}>
              <RotateCcw />
              Edit request
            </Button>
          </div>
        ) : (
          <form
            className="grid gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              setReview(true);
            }}
          >
            <label className="grid gap-2">
              Item
              <select
                className="h-10 rounded-lg border border-hairline bg-surface-0 px-3 text-sm text-foreground focus-visible:outline-ring [color-scheme:dark]"
                value={item}
                onChange={(e) => setItem(e.target.value)}
              >
                <option>Desk mount</option>
                <option>Monitor arm</option>
              </select>
            </label>
            <label className="grid gap-2">
              Reason
              <select
                required
                className="h-10 rounded-lg border border-hairline bg-surface-0 px-3 text-sm text-foreground focus-visible:outline-ring [color-scheme:dark]"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              >
                <option value="">Choose a reason</option>
                <option>Arrived damaged</option>
                <option>Wrong model</option>
                <option>No longer needed</option>
              </select>
            </label>
            <fieldset>
              <legend className="mb-2">Preferred resolution</legend>
              <SegmentedControl
                label="Resolution"
                value={resolution}
                onValueChange={setResolution}
                options={["Exchange", "Refund"].map((value) => ({ value, label: value }))}
              />
            </fieldset>
            <Button type="submit" variant="neon" disabled={!reason}>
              Review return
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
