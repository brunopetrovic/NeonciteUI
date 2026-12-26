"use client";
import { useState } from "react";
import { Keyboard } from "lucide-react";
import { SegmentedControl } from "@/registry/ui/segmented-control";
import { Switch } from "@/registry/ui/switch";
const finishes = [
  { name: "Ice", color: "var(--neon-cyan)" },
  { name: "Flare", color: "var(--neon-pink)" },
  { name: "Citrus", color: "var(--neon-lime)" },
];
const rows = ["1234567890", "QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
export function HardwareConfigurator() {
  const [finish, setFinish] = useState(finishes[0]);
  const [feel, setFeel] = useState("Linear");
  const [wireless, setWireless] = useState(false);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere] overflow-hidden">
      <div className="grid @3xl:grid-cols-[1.25fr_1fr]">
        <div className="grid place-items-center bg-surface-0 p-6">
          <div className="w-full max-w-lg py-8">
            <div
              className="-rotate-6 space-y-1 rounded-xl border bg-surface-3 p-3 shadow-xl"
              style={{ borderColor: finish.color, boxShadow: `0 10px 60px -22px ${finish.color}` }}
              aria-hidden="true"
              dir="ltr"
            >
              {rows.map((row, i) => (
                <div key={row} className="flex justify-center gap-1">
                  {row.split("").map((key, j) => (
                    <span
                      key={key}
                      className="grid aspect-square min-w-0 max-w-[10%] flex-1 place-items-center rounded-sm border-b-2 border-surface-0 bg-surface-1 font-mono text-[clamp(.5rem,1.3cqw,.9rem)]"
                      style={
                        (i === 0 && j === 0) || "WASD".includes(key)
                          ? { backgroundColor: finish.color, color: "var(--surface-0)" }
                          : {}
                      }
                    >
                      {key}
                    </span>
                  ))}
                </div>
              ))}
              <div
                className="mx-auto h-5 w-1/2 rounded-sm border-b-2 border-surface-0"
                style={{ backgroundColor: finish.color }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-12 text-center">
              {finish.name} accents / {feel} switches / {wireless ? "Dual mode" : "USB-C"}
            </p>
          </div>
        </div>
        <div className="p-5 @lg:p-8 grid gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Product demo · USD
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Arc keyboard</h2>
          </div>
          <fieldset>
            <legend className="mb-3">Accent · {finish.name}</legend>
            <div className="flex flex-wrap items-center gap-3">
              {finishes.map((f) => (
                <button
                  type="button"
                  key={f.name}
                  aria-label={f.name}
                  aria-pressed={finish === f}
                  className="size-9 rounded-full border-4 border-surface-1 aria-pressed:ring-2 aria-pressed:ring-foreground focus-visible:outline-ring"
                  style={{ backgroundColor: f.color }}
                  onClick={() => setFinish(f)}
                />
              ))}
            </div>
          </fieldset>
          <div>
            <p className="mb-2">Switch feel</p>
            <SegmentedControl
              label="Switch feel"
              value={feel}
              onValueChange={setFeel}
              options={["Linear", "Tactile"].map((value) => ({ value, label: value }))}
            />
          </div>
          <label className="flex flex-wrap items-center justify-between gap-3">
            Wireless module (+$20)
            <Switch checked={wireless} onCheckedChange={setWireless} />
          </label>
          <div className="border-t border-hairline pt-4 flex flex-wrap items-center justify-between gap-3">
            <Keyboard />
            <span role="status" className="text-3xl font-semibold">
              ${96 + (feel === "Tactile" ? 8 : 0) + (wireless ? 20 : 0)}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">Sample base $96 · Tactile switches add $8</p>
        </div>
      </div>
    </section>
  );
}
