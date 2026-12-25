"use client";
import { useState } from "react";
import { UserRound } from "lucide-react";
import { Input } from "@/registry/ui/input";
import { Textarea } from "@/registry/ui/textarea";
import { SegmentedControl } from "@/registry/ui/segmented-control";
import { Switch } from "@/registry/ui/switch";
const colors = [
  { name: "Cyan", value: "var(--neon-cyan)" },
  { name: "Pink", value: "var(--neon-pink)" },
  { name: "Yellow", value: "var(--neon-yellow)" },
];
export function ProfileStudio() {
  const [name, setName] = useState("Demo Operator");
  const [bio, setBio] = useState("Building tools for distributed teams.");
  const [color, setColor] = useState(colors[0]);
  const [showBio, setShowBio] = useState(true);
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => Array.from(p)[0])
    .join("")
    .toUpperCase();
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8 grid items-center gap-7 @2xl:grid-cols-2">
        <div className="grid gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Local preview
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Identity card</h2>
          </div>
          <label className="grid gap-2">
            Display name
            <Input value={name} maxLength={48} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="grid gap-2">
            Bio
            <Textarea value={bio} maxLength={128} onChange={(e) => setBio(e.target.value)} />
          </label>
          <label className="flex flex-wrap items-center justify-between gap-3">
            Display bio
            <Switch checked={showBio} onCheckedChange={setShowBio} />
          </label>
          <SegmentedControl
            label="Accent"
            value={color.name}
            onValueChange={(v) => setColor(colors.find((c) => c.name === v)!)}
            options={colors.map((c) => ({ value: c.name, label: c.name }))}
          />
        </div>
        <article className="overflow-hidden rounded-2xl border border-hairline bg-surface-0">
          <div
            className="h-28 opacity-70"
            style={{
              background: `repeating-linear-gradient(130deg,${color.value} 0 1px,transparent 1px 9px)`,
            }}
          />
          <div className="relative px-6 pb-7">
            <div
              className="-mt-10 mb-4 grid size-20 place-items-center rounded-full border-4 border-surface-0 text-2xl font-semibold text-surface-0"
              style={{ backgroundColor: color.value }}
            >
              {initials || <UserRound />}
            </div>
            <h3 className="text-xl font-medium">{name.trim() || "Anonymous"}</h3>
            {showBio && (
              <p className="text-sm text-muted-foreground mt-2 whitespace-pre-wrap">{bio}</p>
            )}
            <p className="text-xs text-muted-foreground mt-6 font-mono">DEMO / LOCAL PROFILE</p>
          </div>
        </article>
      </div>
    </section>
  );
}
