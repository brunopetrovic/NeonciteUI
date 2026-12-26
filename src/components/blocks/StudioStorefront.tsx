"use client";
import { useId, useState } from "react";
import { AudioLines, ShoppingBag, Plus, Minus } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { SegmentedControl } from "@/registry/ui/segmented-control";
const products = [
  { name: "Fader", type: "Control", price: 86, caption: "Four channels of tactile level control." },
  {
    name: "Pulse",
    type: "Clock",
    price: 45,
    caption: "Send a steady beat to the rest of the rack.",
  },
  { name: "Blend", type: "Control", price: 72, caption: "Crossfade between two stereo sources." },
  {
    name: "Divide",
    type: "Clock",
    price: 54,
    caption: "Split a master pulse into rhythmic subdivisions.",
  },
];
function ModuleFace({ name }: { name: string }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto w-full max-w-48 rounded-xl border border-foreground/20 bg-linear-to-br from-surface-3 to-surface-0 p-4 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-widest">
        <span>⊕</span>
        {name}
        <span>⊕</span>
      </div>
      <div className="my-5 flex justify-around">
        {Array.from({ length: name === "Fader" ? 4 : 2 }, (_, i) =>
          name === "Fader" || name === "Blend" ? (
            <div
              key={i}
              className="relative h-24 w-1 rounded-full bg-surface-0 ring-1 ring-hairline"
            >
              <span
                style={{ top: [20, 55, 12, 30][i] }}
                className="absolute -left-2 h-6 w-5 rounded-sm border-y-4 border-surface-3 bg-neon-cyan shadow-md"
              />
            </div>
          ) : (
            <div
              key={i}
              className="my-5 flex size-14 justify-center rounded-full border border-hairline bg-linear-to-t from-surface-3 to-surface-0 shadow-lg"
              style={{ transform: `rotate(${i ? 55 : -30}deg)` }}
            >
              <span className="h-4 w-1 bg-neon-pink" />
            </div>
          ),
        )}
      </div>
      <div className="flex justify-around">
        {[1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className="size-4 rounded-full border-4 border-muted-foreground bg-surface-0"
          />
        ))}
      </div>
    </div>
  );
}
export function StudioStorefront() {
  const bag = useId();
  const [filter, setFilter] = useState("All");
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [review, setReview] = useState(false);
  function change(name: string, step: number) {
    setReview(false);
    setCounts((prev) => ({ ...prev, [name]: (prev[name] ?? 0) + step }));
  }
  const count = Object.values(counts).reduce((a, b) => a + b, 0);
  const total = products.reduce((sum, p) => sum + (counts[p.name] ?? 0) * p.price, 0);
  return (
    <article className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere] overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <strong className="flex flex-wrap items-center gap-3">
          <AudioLines className="text-neon-cyan" />
          Patch / Lab
        </strong>
        <a
          href={`#${bag}`}
          className="flex flex-wrap items-center gap-3 rounded-full border border-hairline px-4 py-2 hover:border-neon-cyan focus-visible:outline-ring"
        >
          <ShoppingBag size={16} />
          Bag ({count})
        </a>
      </header>
      <section className="grid items-center gap-8 border-y border-hairline bg-surface-0 px-6 py-12 @xl:grid-cols-2 @xl:px-12">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
            Modular collection · Demo store
          </p>
          <h2 className="text-[clamp(2rem,7cqw,5rem)] font-semibold tracking-[-.055em] leading-none my-5">
            Small parts.
            <br />
            Big sound.
          </h2>
          <p className="text-sm text-muted-foreground mb-5">
            Assemble a desktop rack. Start with a hands-on mixer or build up the pulse first.
          </p>
          <Button type="button" variant="neon" onClick={() => change("Fader", 1)}>
            <Plus />
            Add Fader · $86
          </Button>
        </div>
        <div className="bg-radial from-neon-cyan/20 to-transparent py-4">
          <div className="mx-auto max-w-48 rotate-6 motion-safe:transition-transform motion-safe:hover:rotate-0">
            <ModuleFace name="Fader" />
          </div>
        </div>
      </section>
      <section className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h3 className="text-2xl font-semibold tracking-tight">Modules</h3>
          <SegmentedControl
            label="Module category"
            value={filter}
            onValueChange={setFilter}
            options={["All", "Control", "Clock"].map((value) => ({ value, label: value }))}
          />
        </div>
        <div className="grid gap-4 @lg:grid-cols-2 @5xl:grid-cols-4">
          {products
            .filter((p) => filter === "All" || p.type === filter)
            .map((p) => (
              <div
                key={p.name}
                className="rounded-xl border border-hairline bg-surface-0 p-4 flex flex-col gap-4"
              >
                <ModuleFace name={p.name} />
                <h4 className="flex flex-wrap items-center justify-between gap-3 text-lg font-medium">
                  {p.name}
                  <span className="font-mono text-sm">${p.price}</span>
                </h4>
                <p className="text-sm text-muted-foreground flex-1">{p.caption}</p>
                <Button type="button" size="sm" onClick={() => change(p.name, 1)}>
                  <Plus />
                  Add {p.name}
                </Button>
              </div>
            ))}
        </div>
      </section>
      <section id={bag} className="p-5 @lg:p-8 scroll-mt-24 border-t border-hairline bg-surface-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-2xl font-semibold tracking-tight">Your rack</h3>
          <span role="status" className="font-mono">
            {count} selected · ${total}
          </span>
        </div>
        {count === 0 ? (
          <p className="text-sm text-muted-foreground mt-4">Add a module to begin.</p>
        ) : (
          products
            .filter((p) => counts[p.name])
            .map((p) => (
              <div
                key={p.name}
                className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4 mt-4"
              >
                {p.name}
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    size="icon"
                    aria-label={`Remove one ${p.name}`}
                    onClick={() => change(p.name, -1)}
                  >
                    <Minus />
                  </Button>
                  {counts[p.name]}
                  <Button
                    type="button"
                    size="icon"
                    aria-label={`Add one ${p.name}`}
                    onClick={() => change(p.name, 1)}
                  >
                    <Plus />
                  </Button>
                </div>
              </div>
            ))
        )}
        {count > 0 && (
          <Button
            type="button"
            variant="primary"
            className="mt-5"
            aria-pressed={review}
            onClick={() => setReview(!review)}
          >
            Review estimate
          </Button>
        )}
        {review && (
          <p role="status" className="rounded-xl border border-hairline bg-surface-0 p-4 mt-4">
            Parts ${total} + sample shipping $8 = ${total + 8} USD before tax. No order will be
            placed.
          </p>
        )}
      </section>
      <footer className="text-xs text-muted-foreground px-5 py-4">
        Patch / Lab · Illustrative products and prices in USD
      </footer>
    </article>
  );
}
