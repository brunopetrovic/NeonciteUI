"use client";
import { useState } from "react";
import { AppWindow, ArrowRight, Shield } from "lucide-react";
import { Button } from "@/registry/ui/button";
const scopes = [
  { label: "Read project names", required: true },
  { label: "Read deployment history", required: false },
  { label: "Create incident notes", required: false },
];
export function PermissionsConsent() {
  const [granted, setGranted] = useState([true, true, false]);
  const [result, setResult] = useState("");
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8 mx-auto max-w-lg">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="rounded-xl border border-hairline bg-surface-0 p-4">
            <AppWindow className="text-neon-pink" />
          </div>
          <ArrowRight className="text-muted-foreground" />
          <div className="rounded-xl border border-hairline bg-surface-0 p-4">
            <Shield className="text-neon-cyan" />
          </div>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
          OAuth consent demo
        </p>
        <h2 className="text-2xl font-semibold tracking-tight">Connect Log Viewer?</h2>
        <p className="text-sm text-muted-foreground mt-2">
          Choose what this sample app may do in your test workspace. No access is granted.
        </p>
        <fieldset disabled={!!result} className="my-5 divide-y divide-hairline">
          <legend className="sr-only">Requested permissions</legend>
          {scopes.map((s, i) => (
            <label key={s.label} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <span className="flex flex-wrap items-center gap-3">
                <input
                  type="checkbox"
                  className="size-4 shrink-0 accent-neon-cyan focus-visible:outline-ring"
                  disabled={s.required}
                  checked={granted[i]}
                  onChange={(e) =>
                    setGranted(granted.map((v, j) => (i === j ? e.target.checked : v)))
                  }
                />
                {s.label}
              </span>
              <span className="text-xs text-muted-foreground">
                {s.required ? "Required" : "Optional"}
              </span>
            </label>
          ))}
        </fieldset>
        <div role="status">
          {result && (
            <p className="rounded-xl border border-hairline bg-surface-0 p-4 mb-4">{result}</p>
          )}
        </div>
        {result ? (
          <Button type="button" onClick={() => setResult("")}>
            Review again
          </Button>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setResult("Request declined in this preview.")}
            >
              Deny
            </Button>
            <Button
              type="button"
              variant="neon"
              onClick={() =>
                setResult(`Demo approved with ${granted.filter(Boolean).length} permissions.`)
              }
            >
              Allow selected
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
