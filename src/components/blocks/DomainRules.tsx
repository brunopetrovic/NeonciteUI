"use client";
import { useState } from "react";
import { Globe, LockKeyhole, X } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
const domainPattern = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;
export function DomainRules() {
  const [domains, setDomains] = useState(["example.com", "studio.example.org"]);
  const [value, setValue] = useState("");
  const [test, setTest] = useState("team@example.com");
  const key = value.toLowerCase().trim();
  const invalid = key && !domainPattern.test(key);
  const duplicate = domains.includes(key);
  const domain = test.trim().toLowerCase().split("@")[1];
  const valid = /^[^@\s]+@[^@\s]+$/.test(test.trim()) && domainPattern.test(domain);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
          Policy sandbox · Local only
        </p>
        <h2 className="text-2xl font-semibold tracking-tight">Invitation domains</h2>
        <p className="text-sm text-muted-foreground my-3">
          Match exact hostnames. A subdomain needs its own entry.
        </p>
        <form
          className="flex flex-wrap gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!key || invalid || duplicate) return;
            setDomains([...domains, key]);
            setValue("");
          }}
        >
          <Input
            value={value}
            className="min-w-36 flex-1"
            aria-label="Allowed hostname"
            aria-invalid={!!invalid || duplicate}
            placeholder="example.org"
            onChange={(e) => setValue(e.target.value)}
          />
          <Button type="submit" disabled={!key || !!invalid || duplicate}>
            <Globe />
            Add domain
          </Button>
        </form>
        <p className="text-xs text-muted-foreground mt-2" role="status">
          {invalid
            ? "Enter a hostname without a protocol or path."
            : duplicate
              ? "Domain already listed."
              : `${domains.length} domains allowed`}
        </p>
        <ul className="flex flex-wrap items-center gap-3 my-4">
          {domains.map((d) => (
            <li
              key={d}
              className="flex max-w-full items-center gap-2 rounded-lg border border-hairline bg-surface-2 ps-3 font-mono text-xs"
            >
              {d}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Remove ${d}`}
                onClick={() => setDomains(domains.filter((item) => item !== d))}
              >
                <X />
              </Button>
            </li>
          ))}
        </ul>
        <div className="rounded-xl border border-hairline bg-surface-0 p-4 grid gap-3">
          <label className="grid gap-2">
            Test a sample address
            <Input
              value={test}
              type="email"
              autoComplete="off"
              onChange={(e) => setTest(e.target.value)}
            />
          </label>
          <p role="status" className="flex flex-wrap items-center gap-3">
            <LockKeyhole className="text-neon-cyan" size={16} />
            {!valid
              ? "Enter a valid address"
              : domains.includes(domain)
                ? "Matches allowed domain"
                : "No matching domain"}
          </p>
        </div>
      </div>
    </section>
  );
}
