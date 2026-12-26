"use client";
import { useState } from "react";
import { Box, Check, Truck, Warehouse } from "lucide-react";
import { Button } from "@/registry/ui/button";
const steps = [
  { title: "Packed", icon: Box, time: "09:10", detail: "Two items sealed in a single parcel." },
  {
    title: "At depot",
    icon: Warehouse,
    time: "11:45",
    detail: "The parcel passed its outbound scan.",
  },
  {
    title: "On route",
    icon: Truck,
    time: "13:20",
    detail: "The local courier collected the parcel.",
  },
  { title: "Delivered", icon: Check, time: "16:05", detail: "Reception signed for the parcel." },
];
export function OrderTracker() {
  const [index, setIndex] = useState(2);
  const current = steps[index];
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
            Shipment replay · Demo
          </p>
          <span className="rounded-full border border-hairline bg-surface-2 px-3 py-1 font-mono text-xs">
            PKG–0247
          </span>
        </div>
        <div className="my-8 flex items-center gap-4" role="status">
          <div className="rounded-xl border border-hairline bg-surface-0 p-4">
            <current.icon className="text-neon-cyan" size={30} />
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">{current.title}</h2>
            <p className="text-sm text-muted-foreground">{current.detail}</p>
          </div>
        </div>
        <ol className="grid gap-2 @lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} aria-current={index === i ? "step" : undefined}>
              <button
                type="button"
                className="w-full rounded-md text-start focus-visible:outline-ring"
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
              >
                <span
                  className={`mb-2 block h-1 rounded-full ${i <= index ? "bg-neon-cyan" : "bg-surface-3"}`}
                />
                <span className="font-mono text-xs text-muted-foreground">{s.time} UTC</span>
                <span className={index === i ? "block font-bold" : "block text-muted-foreground"}>
                  {s.title}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4 mt-6">
          <p className="text-xs text-muted-foreground">Select a scan to replay the journey.</p>
          <Button type="button" size="sm" onClick={() => setIndex((index + 1) % steps.length)}>
            {index === 3 ? "Restart" : "Next scan"}
          </Button>
        </div>
      </div>
    </section>
  );
}
