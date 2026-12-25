"use client";
import { useState } from "react";
import { Copy, Terminal } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { SegmentedControl } from "@/registry/ui/segmented-control";
const examples = [
  { name: "cURL", body: "curl -s https://example.com/events" },
  {
    name: "Node",
    body: 'const response = await fetch("https://example.com/events")\nconsole.log(await response.text())',
  },
  {
    name: "Python",
    body: 'from urllib.request import urlopen\nwith urlopen("https://example.com/events") as response:\n    print(response.read())',
  },
];
export function DeveloperQuickstart() {
  const [language, setLanguage] = useState("cURL");
  const [message, setMessage] = useState("");
  const snippet = examples.find((e) => e.name === language)!.body;
  async function copy() {
    try {
      await navigator.clipboard.writeText(snippet);
      setMessage(`Copied ${language}`);
    } catch {
      setMessage("Select the snippet and copy it manually.");
    }
  }
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere] overflow-hidden">
      <div className="p-5 @lg:p-8 grid items-center gap-6 @3xl:grid-cols-[1fr_1.5fr]">
        <div>
          <Terminal size={36} className="mb-6 text-neon-cyan" />
          <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
            Quickstart · Example
          </p>
          <h2 className="text-2xl font-semibold tracking-tight my-2">Read an event stream</h2>
          <p className="text-sm text-muted-foreground">
            Pick a client and copy the request. Replace the sample URL with your own read endpoint
            before running it.
          </p>
        </div>
        <div className="min-w-0 overflow-hidden rounded-xl border border-hairline bg-surface-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline p-3">
            <SegmentedControl
              label="Client"
              value={language}
              onValueChange={(value) => {
                setLanguage(value);
                setMessage("");
              }}
              options={examples.map((e) => ({ label: e.name, value: e.name }))}
            />
            <Button type="button" size="sm" onClick={copy}>
              <Copy />
              Copy
            </Button>
          </div>
          <pre
            tabIndex={0}
            className="min-h-32 overflow-auto p-4 text-xs leading-6 text-neon-green"
          >
            <code>{snippet}</code>
          </pre>
          <p role="status" className="text-xs text-muted-foreground border-t border-hairline p-3">
            {message || "GET /events"}
          </p>
        </div>
      </div>
    </section>
  );
}
