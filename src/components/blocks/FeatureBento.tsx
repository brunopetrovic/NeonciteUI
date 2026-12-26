"use client";
import { useState } from "react";
import { AudioLines, GitBranch, Zap } from "lucide-react";
import { Switch } from "@/registry/ui/switch";
import { Slider } from "@/registry/ui/slider";
import { Badge } from "@/registry/ui/badge";

const presets = ["Voice", "Music", "Studio"];
const panel =
  "relative isolate min-w-0 overflow-hidden rounded-2xl border border-hairline bg-surface-1 p-6";
export function FeatureBento() {
  const [preset, setPreset] = useState(1);
  const [boost, setBoost] = useState(true);
  const [tracks, setTracks] = useState(6);
  return (
    <section className="@container bg-surface-0 text-foreground">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h2 className="text-[clamp(1.7rem,5cqw,3rem)] font-semibold tracking-[-.05em]">
          Shape your sound.
        </h2>
        <Badge variant="cyan">Visual demo</Badge>
      </div>
      <div className="grid gap-3 @2xl:grid-cols-[1.25fr_1fr]">
        <article className={panel + " flex flex-col justify-between gap-6 @2xl:row-span-2"}>
          <div>
            <AudioLines className="mb-4 text-neon-pink" />
            <h3 className="text-2xl font-semibold tracking-tight">Precision in every band</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Switch profiles to reshape the spectrum.
            </p>
          </div>
          <div className="relative flex h-48 items-center gap-[1%]" aria-hidden="true">
            <div className="absolute inset-8 -z-10 rounded-full bg-neon-pink/20 blur-3xl" />
            {Array.from({ length: 48 }, (_, i) => {
              const wave = Math.abs(
                Math.sin((i + 1) * (preset + 1) * 0.14) * Math.cos(i * 0.063 + 1.6),
              );
              return (
                <span
                  key={i}
                  style={{
                    height: Math.round(8 + wave * (boost ? 89 : 56)) + "%",
                    transitionDelay: i * 4 + "ms",
                  }}
                  className="flex-1 rounded-full bg-gradient-to-t from-neon-purple via-neon-pink to-neon-orange motion-safe:transition-[height] motion-safe:duration-300 motion-reduce:transition-none"
                />
              );
            })}
          </div>
          <div
            role="group"
            aria-label="Audio profile"
            className="flex flex-wrap gap-1 rounded-xl border border-hairline bg-surface-0 p-1"
          >
            {presets.map((name, i) => (
              <button
                type="button"
                key={name}
                onClick={() => setPreset(i)}
                aria-pressed={preset === i}
                className="flex-1 rounded-lg px-2 py-2 text-xs text-muted-foreground hover:text-foreground aria-pressed:bg-surface-3 aria-pressed:text-foreground focus-visible:outline-ring"
              >
                {name}
              </button>
            ))}
          </div>
        </article>
        <article className={panel}>
          <div className="flex items-center justify-between">
            <Zap className="text-neon-yellow" />
            <Switch aria-label="Boost signal" checked={boost} onCheckedChange={setBoost} />
          </div>
          <h3 className="mt-4 text-xl font-semibold tracking-tight">Signal boost</h3>
          <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">
            {boost ? "Higher gain · +4 dB" : "Original gain · 0 dB"}
          </p>
          <div aria-hidden className="mt-6 flex gap-1">
            {Array.from({ length: 32 }, (_, i) => (
              <span
                key={i}
                className={
                  "h-7 flex-1 rounded-sm " +
                  (i < (boost ? 28 : 18)
                    ? i < 23
                      ? "bg-neon-green"
                      : "bg-neon-yellow"
                    : "bg-surface-3")
                }
              />
            ))}
          </div>
        </article>
        <article className={panel}>
          <GitBranch className="text-neon-cyan" />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-semibold tracking-tight">Parallel tracks</h3>
            <span className="font-mono text-neon-cyan">{tracks} / 12</span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Mix {tracks * 2} channels in stereo pairs.
          </p>
          <Slider
            className="my-7"
            aria-label="Parallel tracks"
            min={1}
            max={12}
            value={[tracks]}
            onValueChange={([value]) => setTracks(value)}
          />
        </article>
      </div>
    </section>
  );
}
