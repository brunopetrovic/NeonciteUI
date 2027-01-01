"use client";
import { useState } from "react";
import { ArrowRightLeft, AlertTriangle } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
const workspace = "trace-lab";
export function WorkspaceTransfer() {
  const [owner, setOwner] = useState("Demo admin");
  const [target, setTarget] = useState("Build lead");
  const [confirm, setConfirm] = useState("");
  const [step, setStep] = useState(0);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8 mx-auto max-w-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ArrowRightLeft className="text-neon-yellow" />
          <span className="rounded-full border border-hairline bg-surface-2 px-3 py-1 font-mono text-xs">
            Simulation only
          </span>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight mt-6">Transfer ownership</h2>
        <p className="text-sm text-muted-foreground my-3">
          Change the owner of the sample workspace{" "}
          <strong className="font-mono text-foreground">{workspace}</strong>. This cannot affect a
          real account.
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-surface-0 p-4 my-5">
          <span>Current owner</span>
          <strong>{owner}</strong>
        </div>
        {step === 0 ? (
          <div className="grid gap-5">
            <label className="grid gap-2">
              New owner
              <select
                className="h-10 rounded-lg border border-hairline bg-surface-0 px-3 text-sm text-foreground focus-visible:outline-ring [color-scheme:dark]"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
              >
                <option>Build lead</option>
                <option>Operations lead</option>
              </select>
            </label>
            <Button type="button" onClick={() => setStep(1)}>
              Review change
            </Button>
          </div>
        ) : step === 1 ? (
          <form
            className="grid gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (confirm !== workspace) return;
              setOwner(target);
              setStep(2);
            }}
          >
            <p className="flex gap-3 text-neon-yellow">
              <AlertTriangle size={18} className="shrink-0" />
              {target} will replace {owner} in this simulation.
            </p>
            <label className="grid gap-2">
              Type {workspace} to confirm
              <Input
                autoComplete="off"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setConfirm("");
                  setStep(0);
                }}
              >
                Cancel
              </Button>
              <Button type="submit" variant="destructive" disabled={confirm !== workspace}>
                Simulate transfer
              </Button>
            </div>
          </form>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p role="status">Demo transfer complete</p>
            <Button
              type="button"
              onClick={() => {
                setOwner("Demo admin");
                setConfirm("");
                setStep(0);
              }}
            >
              Reset demo
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
