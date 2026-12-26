"use client";
import { useState } from "react";
import { Cable, Cpu, Fan, Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/registry/ui/button";
const parts = [
  { icon: Cpu, name: "Sensor board", unit: 34 },
  { icon: Fan, name: "Quiet fan", unit: 12 },
  { icon: Cable, name: "USB-C cable", unit: 9 },
];
export function PartsCart() {
  const [cart, setCart] = useState([1, 2, 1]);
  const subtotal = parts.reduce((sum, p, i) => sum + p.unit * cart[i], 0);
  const shipping = subtotal === 0 || subtotal >= 80 ? 0 : 6;
  function update(index: number, count: number) {
    setCart((current) => current.map((value, i) => (index === i ? count : value)));
  }
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Sample basket · USD
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Bench supplies</h2>
          </div>
          <Button type="button" variant="ghost" size="sm" onClick={() => setCart([1, 2, 1])}>
            Restore sample
          </Button>
        </div>
        <ul className="my-5 divide-y divide-hairline">
          {parts.map(
            (p, i) =>
              cart[i] > 0 && (
                <li key={p.name} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="rounded-xl border border-hairline bg-surface-0 p-4">
                      <p.icon className="text-neon-cyan" />
                    </div>
                    <div>
                      <h3>{p.name}</h3>
                      <span className="text-xs text-muted-foreground">${p.unit} each</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      type="button"
                      size="sm"
                      aria-label={`Decrease ${p.name}`}
                      disabled={cart[i] === 1}
                      onClick={() => update(i, cart[i] - 1)}
                    >
                      <Minus />
                    </Button>
                    <span className="font-mono">{cart[i]}</span>
                    <Button
                      type="button"
                      size="sm"
                      disabled={cart[i] === 9}
                      aria-label={`Increase ${p.name}`}
                      onClick={() => update(i, cart[i] + 1)}
                    >
                      <Plus />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Remove ${p.name}`}
                      onClick={() => update(i, 0)}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </li>
              ),
          )}
        </ul>
        <div className="rounded-xl border border-hairline bg-surface-0 p-4" role="status">
          {subtotal === 0 ? (
            "Your basket is empty. Restore the sample to try again."
          ) : (
            <>
              <p className="text-neon-cyan">
                {shipping ? `Add $${80 - subtotal} for free shipping` : "Free shipping applied"}
              </p>
              <div className="my-4 h-1 overflow-hidden rounded-full bg-surface-3">
                <div
                  className="h-full bg-neon-cyan"
                  style={{ width: `${Math.min(100, (subtotal / 80) * 100)}%` }}
                />
              </div>
              <p className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
                Shipping <span>${shipping}</span>
              </p>
              <p className="flex flex-wrap items-center justify-between gap-3 mt-2 text-lg font-medium">
                Estimated total <span>${subtotal + shipping}</span>
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
