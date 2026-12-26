"use client";
import { useState } from "react";
import { ShieldCheck, FileSearch, Pencil, Send } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { NativeSelect } from "@/registry/ui/native-select";
import { SegmentedControl } from "@/registry/ui/segmented-control";

const tools = [
  {
    key: "read",
    label: "Search docs",
    icon: FileSearch,
    detail: "Read the project knowledge base.",
  },
  { key: "write", label: "Edit draft", icon: Pencil, detail: "Update a local working copy." },
  { key: "send", label: "Publish", icon: Send, detail: "Share a reviewed draft outside the team." },
];
const initial = ["Allow", "Ask", "Deny"];
export function ToolPermissions() {
  const [policy, setPolicy] = useState(initial);
  const [selected, setSelected] = useState(1);
  const [result, setResult] = useState("");
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <ShieldCheck aria-hidden className="text-neon-green" />
            Tool permissions
          </h2>
          <Button
            type="button"
            size="sm"
            onClick={() => {
              setPolicy(initial);
              setResult("");
            }}
          >
            Reset
          </Button>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Rule simulator · No tools run and no permissions change.
        </p>
        {tools.map(({ key, label, icon: Icon, detail }, i) => (
          <div
            key={key}
            className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4"
          >
            <div>
              <h3 className="flex flex-wrap items-center gap-2">
                <Icon className="text-neon-cyan" aria-hidden size={16} />
                {label}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
            </div>
            <SegmentedControl
              label={label + " permission"}
              options={(key === "send" ? ["Ask", "Deny"] : ["Allow", "Ask", "Deny"]).map(
                (value) => ({ value, label: value }),
              )}
              value={policy[i]}
              onValueChange={(value) => {
                setPolicy(policy.map((p, n) => (n === i ? value : p)));
                setResult("");
              }}
            />
          </div>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <NativeSelect
            aria-label="Tool to test"
            value={selected}
            onChange={(e) => {
              setSelected(+e.target.value);
              setResult("");
            }}
          >
            {tools.map((t, i) => (
              <option key={t.key} value={i}>
                {t.label}
              </option>
            ))}
          </NativeSelect>
          <Button
            type="button"
            size="sm"
            variant="neon"
            onClick={() =>
              setResult(
                policy[selected] === "Allow"
                  ? "Would run"
                  : policy[selected] === "Ask"
                    ? "Approval required"
                    : "Blocked",
              )
            }
          >
            Test rule
          </Button>
        </div>
        <p className="font-mono text-xs tracking-wide text-neon-cyan" role="status">
          {result || "Publishing always requires review."}
        </p>
      </div>
    </section>
  );
}
