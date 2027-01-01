import { pageHead } from "@/lib/page-head";
import { SiteMain } from "@/components/site/SiteMain";
import { MotionShelf } from "@/components/site/MotionShelf";
import { Button } from "@/registry/ui/button";
import { RollingNumber } from "@/registry/ui/rolling-number";
import { TextReveal } from "@/registry/ui/text-reveal";
import { HeroGrid, HeroStack } from "@/components/site/HeroStack";
import { TemplateShelf } from "@/components/site/TemplateShelf";
import { useRegistrySetup } from "@/hooks/use-registry-setup";
import { Studio } from "@/components/site/Studio";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  Command,
  Layers3,
  SlidersHorizontal,
  Terminal,
} from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useCommandPalette } from "@/components/site/CommandPalette";
import summary from "@/registry/landing.json";
import { Switch } from "@/registry/ui/switch";
import { CopyButton } from "@/registry/ui/copy-button";
import { Slider } from "@/registry/ui/slider";

export const Route = createFileRoute("/")({
  head: ({ match }) =>
    pageHead(
      match.pathname,
      "Neoncite/UI — Machined components for the web",
      "An opinionated React component library with OLED-black surfaces, hardware rim lighting, and neon accents. Built on Radix UI and Tailwind CSS v4.",
      "home",
    ),
  component: Landing,
});

const samples = [
  {
    range: "1H",
    value: 12846,
    change: "+18.4%",
    line: "M0 68 11 63 21 66 33 51 46 58 59 42 70 48 78 35 89 39 100 59 113 55 124 64 137 47 152 51 162 33 175 37 189 16 201 27 214 21 228 43 239 34 251 44 263 28 273 35 285 13 300 18 315 6",
  },
  {
    range: "24H",
    value: 281309,
    change: "+9.7%",
    line: "M0 70 15 54 28 59 40 37 54 43 66 29 78 35 89 26 104 48 120 62 132 51 146 55 158 48 168 51 180 33 193 48 210 42 230 26 242 30 255 20 273 29 292 21 305 31 315 19",
  },
  {
    range: "7D",
    value: 1608291,
    change: "+6.2%",
    line: "M0 45 12 55 24 40 40 56 50 50 63 64 80 46 95 54 106 48 122 22 137 36 150 45 161 33 180 54 191 47 209 55 224 47 237 30 250 35 261 23 274 30 290 24 302 12 315 16",
  },
];
function Traffic() {
  const [sample, setSample] = useState(samples[0]);
  return (
    <article className="demo-panel flex flex-col">
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex gap-2 items-center text-sm font-medium">
          <Activity className="text-neon-cyan" size={17} />
          Requests
        </h3>
        <div
          role="group"
          aria-label="Time range"
          className="flex rounded-lg border border-hairline bg-black p-0.5"
        >
          {samples.map((s) => (
            <button
              type="button"
              className="rounded-md px-2 py-1 font-mono text-[11px] text-muted-foreground aria-pressed:bg-surface-3 aria-pressed:text-white hover:text-white"
              aria-pressed={s === sample}
              key={s.range}
              onClick={() => setSample(s)}
            >
              {s.range}
            </button>
          ))}
        </div>
      </div>
      <p
        className="mt-4 flex items-center gap-3 text-3xl font-semibold tracking-tight tabular-nums"
        aria-live="polite"
      >
        <RollingNumber value={sample.value} from={samples[0].value} duration={340} />
        <span className="rounded-md bg-neon-green/10 px-2 py-1 font-mono text-xs font-medium text-neon-green">
          {sample.change}
        </span>
      </p>
      <svg
        aria-hidden
        className="mt-4 w-full flex-1"
        viewBox="0 0 320 88"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="traffic" x1="0" x2="0" y2="1">
            <stop stopColor="var(--neon-cyan)" stopOpacity=".34" />
            <stop offset="1" stopColor="var(--neon-cyan)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 18H320M0 45H320M0 72H320" stroke="var(--hairline)" strokeDasharray="3 4" />
        <g key={sample.range} className="traffic-plot">
          <path d={sample.line + "V88H0Z"} fill="url(#traffic)" />
          <path
            d={sample.line}
            fill="none"
            stroke="var(--neon-cyan)"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </article>
  );
}
function Controls() {
  return (
    <article className="demo-panel">
      <h3 className="flex gap-2 items-center text-sm font-medium">
        <SlidersHorizontal className="text-neon-pink" size={16} />
        Deployment settings
      </h3>
      <div className="mt-3 divide-y divide-hairline">
        {["Auto deploy", "Edge caching", "Debug logs"].map((name, i) => (
          <label
            className="flex cursor-pointer items-center justify-between gap-2 py-3.5 text-sm text-zinc-300"
            key={name}
          >
            {name}
            <Switch defaultChecked={i !== 2} />
          </label>
        ))}
      </div>
    </article>
  );
}
const accents = ["pink", "purple", "blue", "cyan", "green", "yellow", "orange"];
function Appearance() {
  const [accent, setAccent] = useState("purple");
  const [radius, setRadius] = useState(10);
  const color = "var(--neon-" + accent + ")";
  return (
    <article className="demo-panel">
      <div className="flex items-center justify-between">
        <h3 className="flex gap-2 items-center text-sm font-medium">
          <Layers3 size={17} className="text-purple-300" />
          Appearance
        </h3>
        <Link
          to="/themes"
          aria-label="Open theme builder"
          className="text-muted-foreground hover:text-white"
        >
          <ArrowUpRight size={17} />
        </Link>
      </div>
      <div role="group" aria-label="Accent" className="my-5 flex justify-between">
        {accents.map((c) => (
          <button
            type="button"
            key={c}
            aria-label={c + " accent"}
            aria-pressed={accent === c}
            onClick={() => setAccent(c)}
            className="grid size-7 place-items-center rounded-full text-black aria-pressed:ring-1 aria-pressed:ring-white aria-pressed:ring-offset-2 aria-pressed:ring-offset-black"
            style={{ background: `var(--neon-${c})` }}
          >
            {accent === c && <Check size={16} strokeWidth={3} />}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-4 text-xs text-zinc-300">
        Radius
        <Slider
          aria-label="Corner radius"
          max={24}
          value={[radius]}
          onValueChange={([v]) => setRadius(v)}
        />
        <output className="font-mono">{radius}px</output>
      </div>
      <div
        className="mt-5 grid h-10 place-items-center border text-sm font-medium"
        style={{
          borderRadius: radius,
          borderColor: color,
          background: `color-mix(in srgb,${color} 15%,transparent)`,
        }}
      >
        Preview
      </div>
    </article>
  );
}
function Landing() {
  const { command, recommendStarter } = useRegistrySetup();
  const [playing, setPlaying] = useState(true);
  const { setOpen } = useCommandPalette();
  return (
    <div className="min-h-screen bg-black">
      <SiteHeader />
      <SiteMain>
        <section className="relative isolate overflow-hidden border-b border-hairline">
          <HeroGrid playing={playing} />
          <div className="mx-auto grid max-w-[1280px] items-center px-6 sm:px-10 lg:grid-cols-[1.05fr_1fr]">
            <div className="relative z-10 pt-14 sm:pt-20 lg:py-[clamp(56px,5.25vw,84px)]">
              <Link
                to="/components"
                className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[.13em] text-zinc-300 hover:text-white"
              >
                <span className="size-1.5 rounded-full bg-neon-pink shadow-[0_0_10px_var(--neon-pink)]" />
                {summary.components} components <span className="text-zinc-600">/</span>{" "}
                {summary.blocks} blocks <ArrowUpRight size={13} className="text-muted-foreground" />
              </Link>
              <h1 className="mt-6 max-w-[610px] text-[clamp(36px,10.8vw,64px)] font-[620] leading-[1.015] tracking-[-.054em] text-white lg:text-[clamp(56px,5.55vw,78px)]">
                <TextReveal text="Machined components for the modern web." stagger={36} />
              </h1>
              <p className="mt-6 max-w-[485px] text-[16px] leading-[1.65] text-zinc-400 sm:text-[17px]">
                Build dark interfaces for developer tools, AI products and dashboards. Customize
                React components and copy the source.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold max-[380px]:[&>a]:w-full max-[380px]:[&>a]:justify-center">
                <Button
                  asChild
                  variant="primary"
                  className="group h-11 gap-3 rounded-[10px] px-5 font-sans text-sm font-semibold normal-case tracking-normal shadow-[inset_0_1px_0_#ffffff55,0_4px_24px_#ff2a9d33] hover:bg-pink-300"
                >
                  <Link to="/docs/installation">
                    Get started{" "}
                    <ArrowRight
                      size={16}
                      className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                    />
                  </Link>
                </Button>
                <Link
                  to="/components"
                  className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-zinc-700 bg-surface-2 px-4 font-medium shadow-[inset_0_1px_0_#ffffff0d] transition-colors hover:bg-surface-3"
                >
                  Browse components
                </Link>
              </div>
              {recommendStarter ? (
                <a
                  href="/starters/button.zip"
                  download="neoncite-button.zip"
                  className="mt-5 flex min-h-10 w-fit items-center gap-2 font-mono text-xs leading-5 text-zinc-400 hover:text-neon-cyan"
                >
                  <ArrowUpRight aria-hidden size={15} /> Download Button starter ZIP with preview
                  theme
                </a>
              ) : (
                <div className="mt-5 flex items-center gap-2 text-zinc-400">
                  <Terminal aria-hidden size={15} className="hidden sm:block" />
                  <code className="min-w-0 max-w-[390px] [overflow-wrap:anywhere] font-mono text-[11px] leading-5 sm:text-xs">
                    {command}
                  </code>
                  <CopyButton
                    className="h-7 border-0 bg-transparent px-1.5 text-zinc-400 shadow-none hover:bg-surface-2 hover:text-white"
                    value={command}
                    idleLabel="Copy install command"
                    iconOnly
                  />
                </div>
              )}
            </div>
            <div className="relative -mx-4 -my-3 sm:mx-auto sm:w-[70%] lg:-mx-8 lg:my-0 lg:w-[114%]">
              <HeroStack playing={playing} onPlayingChange={setPlaying} />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[1280px] px-6 pt-10 sm:px-10 sm:pt-12">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold tracking-[-.04em] sm:text-[28px]">
              Component playground
            </h2>
            <Link
              to="/components/$slug"
              params={{ slug: "button" }}
              search={{ customize: true }}
              className="flex shrink-0 items-center gap-2 text-sm text-zinc-400 hover:text-white"
            >
              Try editor <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Traffic />
            <Controls />
            <Appearance />
          </div>
          <p className="mt-3 font-mono text-[11px] text-muted-foreground">
            Interactive demos · Sample data
          </p>
          <MotionShelf />
          <TemplateShelf />
          <Studio />
          <nav aria-label="Explore" className="mt-12 grid gap-3 sm:grid-cols-3">
            <Link
              className="demo-panel flex items-center justify-between hover:border-zinc-500"
              to="/blocks"
            >
              Browse blocks <ArrowUpRight size={16} />
            </Link>
            <Link
              className="demo-panel flex items-center justify-between hover:border-zinc-500"
              to="/changelog"
            >
              Release timeline <ArrowUpRight size={16} />
            </Link>
            <button
              type="button"
              className="demo-panel flex items-center justify-between hover:border-zinc-500"
              onClick={(event) => setOpen(true, event.currentTarget)}
            >
              Search the library <Command size={16} />
            </button>
          </nav>
        </section>
      </SiteMain>
      <SiteFooter />
    </div>
  );
}
