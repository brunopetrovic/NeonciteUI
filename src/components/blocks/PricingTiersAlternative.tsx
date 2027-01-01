"use client";
import { useState } from "react";
import { Columns2, ArrowRight } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Switch } from "@/registry/ui/switch";
const tiers = [
  {
    name: "Launch",
    price: 0,
    workspace: "1",
    history: "7 days",
    exports: "CSV",
    roles: "Owner",
    region: "US",
  },
  {
    name: "Operate",
    price: 29,
    workspace: "5",
    history: "30 days",
    exports: "CSV",
    roles: "Team",
    region: "US / EU",
  },
  {
    name: "Control",
    price: 99,
    workspace: "25",
    history: "90 days",
    exports: "CSV + API",
    roles: "Custom",
    region: "US / EU",
  },
];
const rows = [
  { key: "workspace", label: "Workspaces" },
  { key: "history", label: "Log history" },
  { key: "exports", label: "Exports" },
  { key: "roles", label: "Roles" },
  { key: "region", label: "Regions" },
] as const;
export function PricingTiersAlternative() {
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(1);
  const [diff, setDiff] = useState(false);
  const source = tiers[from];
  const target = tiers[to];
  const delta = target.price - source.price;
  const visible = rows.filter((row) => !diff || source[row.key] !== target[row.key]);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Comparison demo · USD
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Switch plans</h2>
          </div>
          <label className="flex flex-wrap items-center gap-3">
            Differences only
            <Switch checked={diff} onCheckedChange={setDiff} />
          </label>
        </div>
        <div className="my-5 grid items-end gap-3 @sm:grid-cols-[1fr_auto_1fr]">
          <label className="grid gap-2">
            Current plan
            <select
              className="h-10 rounded-lg border border-hairline bg-surface-0 px-3 text-sm text-foreground focus-visible:outline-ring w-full [color-scheme:dark]"
              value={from}
              onChange={(e) => {
                const next = +e.target.value;
                if (next === to) setTo(from);
                setFrom(next);
              }}
            >
              {tiers.map((t, i) => (
                <option value={i} key={t.name}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
          <ArrowRight className="mb-2 hidden text-neon-cyan @sm:block rtl:rotate-180" />
          <label className="grid gap-2">
            Compare with
            <select
              className="h-10 rounded-lg border border-hairline bg-surface-0 px-3 text-sm text-foreground focus-visible:outline-ring w-full [color-scheme:dark]"
              value={to}
              onChange={(e) => {
                const next = +e.target.value;
                if (next === from) setFrom(to);
                setTo(next);
              }}
            >
              {tiers.map((t, i) => (
                <option value={i} key={t.name}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <table className="w-full table-fixed text-xs @lg:text-sm">
          <caption className="sr-only">Sample plan comparison</caption>
          <thead>
            <tr>
              <th className="w-[36%] py-3 text-start font-medium">Feature</th>
              <th className="font-medium">{source.name}</th>
              <th className="rounded-t-lg bg-neon-cyan/5 font-medium text-neon-cyan">
                {target.name}
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.key} className="border-t border-hairline">
                <th scope="row" className="py-4 pe-2 text-start font-normal text-muted-foreground">
                  {row.label}
                </th>
                <td className="px-1 text-center">{source[row.key]}</td>
                <td className="bg-neon-cyan/5 px-1 text-center">{target[row.key]}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-hairline font-mono">
              <th scope="row" className="py-4 text-start font-medium">
                Monthly
              </th>
              <td className="text-center">${source.price}</td>
              <td className="rounded-b-lg bg-neon-cyan/5 text-center text-neon-cyan">
                ${target.price}
              </td>
            </tr>
          </tfoot>
        </table>
        <div className="rounded-xl border border-hairline bg-surface-0 p-4 flex flex-wrap items-center justify-between gap-3 mt-5">
          <p role="status">
            <strong>
              ${Math.abs(delta)} {delta < 0 ? "less" : "more"}
            </strong>{" "}
            per month with {target.name}
          </p>
          <Button
            type="button"
            size="sm"
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
          >
            <Columns2 />
            Swap
          </Button>
        </div>
      </div>
    </section>
  );
}
