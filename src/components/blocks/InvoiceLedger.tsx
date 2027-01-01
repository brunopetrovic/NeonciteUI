"use client";
import { useState } from "react";
import { ReceiptText } from "lucide-react";
import { SegmentedControl } from "@/registry/ui/segmented-control";
const invoices = [
  { id: "INV-031", date: "Apr 03", title: "Lab equipment", amount: 648, status: "Open" },
  { id: "INV-029", date: "Mar 28", title: "Equipment servicing", amount: 192, status: "Paid" },
  { id: "INV-022", date: "Mar 14", title: "Prototype supplies", amount: 216, status: "Open" },
  { id: "INV-015", date: "Feb 26", title: "Workshop rental", amount: 370, status: "Paid" },
];
export function InvoiceLedger() {
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("Newest");
  const visible = invoices.filter((i) => status === "All" || i.status === status);
  if (sort !== "Newest") visible.sort((a, b) => b.amount - a.amount);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
          Demo ledger · USD
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold tracking-tight">Invoices</h2>
          <select
            className="h-10 rounded-lg border border-hairline bg-surface-0 px-3 text-sm text-foreground focus-visible:outline-ring [color-scheme:dark]"
            aria-label="Sort invoices"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option>Newest</option>
            <option>Largest amount</option>
          </select>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 my-5">
          <SegmentedControl
            label="Payment state"
            value={status}
            onValueChange={setStatus}
            options={["All", "Open", "Paid"].map((value) => ({ value, label: value }))}
          />
          <p role="status" className="font-mono">
            {visible.length} invoices · ${visible.reduce((sum, i) => sum + i.amount, 0)}
          </p>
        </div>
        <ul className="divide-y divide-hairline">
          {visible.map((i) => (
            <li key={i.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div className="flex flex-wrap items-center gap-3">
                <ReceiptText className="text-muted-foreground" />
                <div>
                  <h3>{i.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1 font-mono">
                    {i.id} / {i.date}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className={i.status === "Open" ? "text-neon-yellow" : "text-neon-green"}>
                  {i.status}
                </span>
                <strong className="w-16 text-end font-mono">${i.amount}</strong>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
