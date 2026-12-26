"use client";
import { useState } from "react";
import { FileText, Pencil } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
import { Textarea } from "@/registry/ui/textarea";
import { SegmentedControl } from "@/registry/ui/segmented-control";
export function ProjectBrief() {
  const [brief, setBrief] = useState({
    name: "Trace explorer",
    goal: "Help support locate a failing request without switching tools.",
    platform: "Web",
  });
  const [review, setReview] = useState(false);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8 mx-auto max-w-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <span className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
            Project intake · Local draft
          </span>
          <FileText className="text-muted-foreground" />
        </div>
        {review ? (
          <div className="space-y-5">
            <h2 className="text-2xl font-semibold tracking-tight">{brief.name}</h2>
            <span className="rounded-full border border-hairline bg-surface-2 px-3 py-1 font-mono text-xs">
              {brief.platform}
            </span>
            <p className="my-6 whitespace-pre-wrap border-s-2 border-neon-cyan ps-5 text-lg">
              {brief.goal}
            </p>
            <Button type="button" onClick={() => setReview(false)}>
              <Pencil />
              Edit brief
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
            <h2 className="text-2xl font-semibold tracking-tight">Write a project brief</h2>
            <label className="grid gap-2">
              Project name
              <Input
                required
                maxLength={70}
                value={brief.name}
                onChange={(e) => setBrief({ ...brief, name: e.target.value })}
              />
            </label>
            <label className="grid gap-2">
              Desired outcome
              <Textarea
                required
                rows={4}
                maxLength={320}
                value={brief.goal}
                onChange={(e) => setBrief({ ...brief, goal: e.target.value })}
              />
              <span className="text-xs text-muted-foreground text-end">
                {brief.goal.length}/320
              </span>
            </label>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SegmentedControl
                label="Platform"
                value={brief.platform}
                onValueChange={(platform) => setBrief({ ...brief, platform })}
                options={["Web", "Mobile", "Desktop"].map((value) => ({ value, label: value }))}
              />
              <Button
                type="submit"
                variant="neon"
                disabled={!brief.name.trim() || !brief.goal.trim()}
              >
                Preview brief
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
