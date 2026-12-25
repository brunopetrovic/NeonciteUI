"use client";
import { useState } from "react";
import { Check, Rocket, ShieldCheck, Terminal } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Stepper } from "@/registry/ui/stepper";
import { NativeSelect } from "@/registry/ui/native-select";

export function OnboardingPanel() {
  const steps = [{ title: "Connect" }, { title: "Configure" }, { title: "Deploy" }];
  const [step, setStep] = useState(1);
  const [review, setReview] = useState(false);
  const [region, setRegion] = useState("Frankfurt");
  const [environment, setEnvironment] = useState("Preview");
  return (
    <div className="@container rounded-[18px] border border-hairline bg-surface-0 p-5">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[14px] border border-neon-pink/35 bg-neon-pink/10 text-neon-pink">
            <Rocket aria-hidden className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-mono text-2xl font-bold text-foreground">
            Initialize your workspace
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Local demo · Configure a sample runtime and simulate a deployment.
          </p>
        </div>
        <div className="my-8">
          <Stepper items={steps} current={step} />
        </div>
        <div className="grid gap-3 @xl:grid-cols-2">
          <div className="rounded-[13px] border border-hairline bg-surface-1 p-4">
            <Terminal aria-hidden className="h-4 w-4 text-neon-cyan" />
            <div className="mt-3 font-mono text-[11px] uppercase tracking-wider text-foreground">
              CLI connected
            </div>
            <div className="mt-1 text-xs text-muted-foreground">Sample runtime · edge-07</div>
            <div className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] text-neon-green">
              <Check className="h-3 w-3" /> Ready
            </div>
          </div>
          <div className="rounded-[13px] border border-hairline bg-surface-1 p-4">
            <ShieldCheck aria-hidden className="h-4 w-4 text-neon-purple" />
            <div className="mt-3 font-mono text-[11px] uppercase tracking-wider text-foreground">
              Configuration
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              {environment} · {region}
            </div>
            {step === 1 && (
              <Button
                type="button"
                aria-expanded={review}
                onClick={() => setReview(!review)}
                className="mt-3"
                size="sm"
                variant="outline"
              >
                {review ? "Hide config" : "Review config"}
              </Button>
            )}
          </div>
        </div>
        {step === 1 && review && (
          <div className="mt-4 grid gap-4 @xl:grid-cols-2">
            <label className="grid gap-2 text-sm">
              Environment
              <NativeSelect value={environment} onChange={(e) => setEnvironment(e.target.value)}>
                <option>Preview</option>
                <option>Staging</option>
              </NativeSelect>
            </label>
            <label className="grid gap-2 text-sm">
              Region
              <NativeSelect value={region} onChange={(e) => setRegion(e.target.value)}>
                <option>Frankfurt</option>
                <option>Singapore</option>
                <option>Virginia</option>
              </NativeSelect>
            </label>
          </div>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <p role="status" className="me-auto text-sm text-neon-cyan">
            {step === 3
              ? "Demo deployed to " + region + "."
              : step === 2
                ? "Ready to simulate " + environment + "."
                : ""}
          </p>
          {step === 2 && (
            <Button type="button" onClick={() => setStep(1)}>
              Back
            </Button>
          )}
          {step < 3 ? (
            <Button type="button" size="sm" variant="primary" onClick={() => setStep(step + 1)}>
              {step === 1 ? "Continue to deploy" : "Simulate deploy"}
            </Button>
          ) : (
            <Button
              type="button"
              onClick={() => {
                setStep(1);
                setReview(false);
                setEnvironment("Preview");
                setRegion("Frankfurt");
              }}
            >
              Reset demo
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
