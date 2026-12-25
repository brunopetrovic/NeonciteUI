"use client";
import { useState } from "react";
import { Blend } from "lucide-react";
import { Slider } from "@/registry/ui/slider";
import { CopyButton } from "@/registry/ui/copy-button";

const hues = ["pink", "cyan", "purple", "yellow"];
export function CssShadowLab() {
  const [hue, setHue] = useState("pink");
  const [blur, setBlur] = useState(44);
  const [offset, setOffset] = useState(12);
  const [alpha, setAlpha] = useState(50);
  const shadow =
    "0 " +
    offset +
    "px " +
    blur +
    "px color-mix(in srgb, var(--neon-" +
    hue +
    ") " +
    alpha +
    "%, transparent)";
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
          <Blend className="text-neon-pink" aria-hidden />
          Shadow lab
        </h2>
        <div className="grid gap-5 @2xl:grid-cols-2">
          <div
            className="grid min-h-64 place-items-center overflow-hidden rounded-xl border border-hairline bg-[radial-gradient(var(--hairline)_1px,transparent_1px)] bg-size-[14px_14px]"
            aria-hidden
          >
            <div
              className="grid size-32 place-items-center rounded-3xl border border-hairline bg-surface-1"
              style={{ boxShadow: shadow }}
            >
              <Blend size={58} style={{ color: "var(--neon-" + hue + ")" }} />
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              {hues.map((h) => (
                <button
                  type="button"
                  key={h}
                  className="grid size-10 place-items-center rounded-full border border-transparent aria-pressed:border-foreground"
                  aria-label={h}
                  aria-pressed={hue === h}
                  onClick={() => setHue(h)}
                >
                  <span
                    className="size-7 rounded-full"
                    style={{ background: "var(--neon-" + h + ")" }}
                  />
                </button>
              ))}
            </div>
            {[
              { label: "Vertical", value: offset, set: setOffset, min: -32, max: 32 },
              { label: "Blur", value: blur, set: setBlur, min: 0, max: 80 },
              { label: "Opacity", value: alpha, set: setAlpha, min: 0, max: 100 },
            ].map(({ label, value, set, min, max }) => (
              <div key={label} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {label}
                  <span className="font-mono text-xs tracking-wide text-neon-cyan">
                    {value}
                    {label === "Opacity" ? "%" : "px"}
                  </span>
                </div>
                <Slider
                  aria-label={label}
                  value={[value]}
                  onValueChange={([v]) => set(v)}
                  min={min}
                  max={max}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 rounded-xl bg-surface-2 p-4">
          <code className="min-w-0 flex-1 text-xs leading-6 [overflow-wrap:anywhere]">
            box-shadow: {shadow};
          </code>
          <CopyButton value={"box-shadow: " + shadow + ";"} />
        </div>
      </div>
    </section>
  );
}
