import {
  memo,
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
} from "react";
import { useRouterState } from "@tanstack/react-router";
import {
  Activity,
  Braces,
  ChevronRight,
  Layers,
  MousePointerClick,
  PanelsTopLeft,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Type,
  X,
} from "lucide-react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { CodeBlock } from "./CodeBlock";
import { motionRanges, clampSettings, springs, type Settings } from "@/lib/motion";
import {
  MOTION_RECIPES,
  compileMotion,
  getMotionRecipe,
  type MotionRecipe,
  type MotionView,
} from "@/lib/motion-recipes";
import { InstallMotion } from "@/components/motion/Showcase";
import { Stage } from "@/components/motion/Stage";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/ui/tabs";
import { CopyButton } from "@/registry/ui/copy-button";
import "./motion-lab.css";

const Source = memo(CodeBlock);
const groups = Array.from(new Set(MOTION_RECIPES.map((r) => r.group)));
const symbols = [MousePointerClick, Layers, Type, Activity, PanelsTopLeft, Sparkles];
const views = { react: "React", css: "CSS", prompt: "AI prompt" };
const Browser = memo(function Browser({
  current,
  select,
}: {
  current: MotionRecipe;
  select: (recipe: MotionRecipe) => void;
}) {
  const [query, setQuery] = useState("");
  const results = MOTION_RECIPES.filter((r) =>
    (r.group + " " + r.title + " " + r.description)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <section aria-label="Recipe library" className="lab-card flex min-w-0 flex-col overflow-hidden">
      <div className="flex items-center justify-between p-4 pb-3 font-semibold">
        <h2 className="text-sm">Recipes</h2>
        <span className="rounded-md border border-hairline bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-zinc-300">
          {results.length}
        </span>
      </div>
      <div className="relative mx-3 mb-2">
        <Search className="absolute start-3 top-3 text-zinc-500" size={14} aria-hidden />
        <input
          type="search"
          aria-label="Find a recipe"
          placeholder="Find a recipe"
          autoComplete="off"
          className="h-9 w-full rounded-lg border border-hairline bg-black ps-9 pe-2 text-[13px] text-zinc-100 placeholder:text-zinc-400"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="flex h-[106px] snap-x gap-3 overflow-auto overscroll-contain px-3 pb-3 [scrollbar-width:thin] lg:block lg:min-h-0 lg:flex-1 lg:[contain:size]">
        {groups.map((group, i) => {
          const recipes = results.filter((item) => item.group === group);
          const Icon = symbols[i];
          if (!recipes.length) return null;
          return (
            <div key={group} className="shrink-0 lg:mb-1">
              <h3 className="mb-1.5 flex items-center gap-2 px-2 pt-3 font-mono text-[10px] font-medium uppercase tracking-[.13em] text-zinc-400">
                <Icon size={13} aria-hidden />
                {group}
              </h3>
              <div className="flex gap-1 lg:block">
                {recipes.map((item) => {
                  const active = item === current;
                  return (
                    <button
                      type="button"
                      className="mb-0.5 flex h-9 w-full snap-start items-center gap-2 whitespace-nowrap rounded-lg border border-transparent px-3 text-start text-[13px] text-zinc-300 hover:bg-surface-2 aria-pressed:border-neon-pink/25 aria-pressed:bg-neon-pink/10 aria-pressed:text-white"
                      aria-pressed={active}
                      data-testid={"motion-recipe-" + item.id}
                      key={item.id}
                      onClick={() => select(item)}
                    >
                      <span
                        className={
                          "size-1.5 shrink-0 rounded-full " +
                          (active ? "bg-neon-pink shadow-[var(--glow-pink)]" : "bg-zinc-600")
                        }
                      />
                      {item.title}
                      {active && (
                        <ChevronRight size={14} className="ms-auto text-neon-pink" aria-hidden />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
        {!results.length && (
          <button
            type="button"
            className="flex items-center gap-1 self-start p-3 text-sm text-zinc-300"
            onClick={() => setQuery("")}
          >
            No matches · Clear <X size={15} />
          </button>
        )}
      </div>
    </section>
  );
});
const labels = { stiffness: "Stiffness", damping: "Damping", mass: "Mass", duration: "Duration" };
function Inspector({
  points,
  settings,
  change,
  reset,
}: {
  points: number[];
  settings: Settings;
  change: (s: Settings) => void;
  reset: () => void;
}) {
  const path = points
    .map((y, i) => (i ? "L" : "M") + i * 3 + " " + (79 - y * 47).toFixed(2))
    .join("");
  return (
    <section aria-label="Motion settings" className="lab-card min-w-0 p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <SlidersHorizontal size={15} aria-hidden />
          Spring
        </h2>
        <button
          type="button"
          className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white"
          onClick={reset}
        >
          <RotateCcw size={12} aria-hidden />
          Reset
        </button>
      </div>
      <svg
        aria-label="Spring response over time"
        role="img"
        className="mt-4 h-[106px] w-full overflow-visible rounded-lg border border-hairline bg-black p-2"
        viewBox="0 0 240 88"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="curve-fill" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="var(--neon-cyan)" stopOpacity=".23" />
            <stop offset="1" stopColor="var(--neon-cyan)" stopOpacity="0" />
          </linearGradient>
          <pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r=".75" fill="#777" opacity=".55" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <path d="M0 32H240" stroke="#52525b" strokeDasharray="3 4" />
        <path d={path + "L240 88H0Z"} fill="url(#curve-fill)" />
        <path
          d={path}
          fill="none"
          stroke="var(--neon-cyan)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
        <circle cx="240" cy="32" r="3" fill="var(--neon-cyan)" />
      </svg>
      <div className="mt-3 grid grid-cols-3 gap-1 rounded-lg border border-hairline bg-black p-1">
        {Object.entries(springs).map(([label, preset]) => (
          <button
            type="button"
            key={label}
            aria-pressed={
              preset.stiffness === settings.stiffness &&
              preset.mass === settings.mass &&
              preset.damping === settings.damping
            }
            className="h-7 rounded-md text-xs text-zinc-400 hover:text-white aria-pressed:bg-surface-3 aria-pressed:text-neon-cyan"
            onClick={() => change({ ...settings, ...preset })}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {(Object.keys(motionRanges) as (keyof Settings)[]).map((key) => {
          const [min, max, step] = motionRanges[key];
          return (
            <label key={key} className="block text-[13px] text-zinc-300">
              <span className="flex items-center justify-between">
                {labels[key]}
                <span
                  aria-hidden
                  className="min-w-[48px] rounded-md border border-hairline bg-black px-2 py-1 text-center font-mono text-xs text-zinc-100"
                >
                  {settings[key]}
                  {key === "duration" ? " ms" : ""}
                </span>
              </span>
              <input
                type="range"
                className="lab-range mt-1 block"
                aria-label={labels[key]}
                min={min}
                max={max}
                step={step}
                value={settings[key]}
                style={
                  {
                    "--progress": ((settings[key] - min) * 100) / (max - min) + "%",
                  } as CSSProperties
                }
                onChange={(e) => change({ ...settings, [key]: e.target.valueAsNumber })}
              />
            </label>
          );
        })}
      </div>
    </section>
  );
}

export function MotionLab() {
  const query = useRouterState({ select: (s) => s.location.search }) as Record<string, unknown>;
  const [recipe, setRecipe] = useState(() => getMotionRecipe(String(query.recipe ?? "")));
  const [settings, setSettings] = useState(() => clampSettings(query, recipe.settings));
  const reduced = useMotionPreference();
  const [expanded, setExpanded] = useState(false);
  const [view, setView] = useState<MotionView>("react");
  const track = useMemo(() => compileMotion(recipe, settings), [recipe, settings]);
  const code = useDeferredValue(track[view]);
  useEffect(() => {
    if (!expanded) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [expanded]);
  const select = useCallback((item: MotionRecipe) => {
    setRecipe(item);
    setSettings(item.settings);
  }, []);
  const params = new URLSearchParams({
    recipe: recipe.id,
    ...Object.fromEntries(Object.entries(settings).map(([key, value]) => [key, String(value)])),
  });
  const url = (typeof location === "undefined" ? "" : location.origin) + "/docs/motion?" + params;
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-8 sm:py-10">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.2em] text-neon-pink">
            <Activity size={16} />
            Neoncite Motion
          </p>
          <h1 className="text-[40px] font-semibold leading-tight tracking-[-.058em] text-white sm:text-[50px]">
            Motion Lab
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-4 sm:mb-1">
          <span role="status" className="flex items-center gap-2 text-xs text-zinc-300">
            <span
              className={"size-1.5 rounded-full " + (reduced ? "bg-neon-yellow" : "bg-neon-green")}
            />
            {reduced === null
              ? "Checking motion"
              : reduced
                ? "Reduced motion active"
                : "Full motion preview"}
          </span>
          <CopyButton
            value={url}
            idleLabel="Copy link"
            copiedLabel="Link copied"
            className="h-9 rounded-lg px-3 font-sans text-xs font-medium normal-case tracking-normal"
          />
        </div>
      </div>
      <div
        className={
          "grid items-stretch gap-4 " +
          (expanded
            ? ""
            : "lg:grid-cols-[216px_minmax(0,1fr)_264px] xl:grid-cols-[240px_minmax(0,1fr)_288px]")
        }
      >
        {!expanded && <Browser current={recipe} select={select} />}
        <Stage
          recipe={recipe}
          track={track}
          duration={settings.duration}
          reduced={reduced}
          expanded={expanded}
          onExpand={() => setExpanded(!expanded)}
        />
        {!expanded && (
          <Inspector
            points={track.points}
            settings={settings}
            change={setSettings}
            reset={() => setSettings(recipe.settings)}
          />
        )}
      </div>
      {reduced && (
        <p className="mt-4 text-sm text-zinc-300">
          <strong>Reduced motion:</strong> The preview shows the settled state. Playback follows
          your system setting. You can still adjust and export the spring.
        </p>
      )}
      <Tabs value={view} onValueChange={(v) => setView(v as MotionView)} className="mt-7 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <Braces size={18} className="text-neon-pink" aria-hidden />
            Copy-ready source
          </h2>
          <TabsList aria-label="Source format">
            {(Object.keys(views) as MotionView[]).map((v) => (
              <TabsTrigger
                key={v}
                value={v}
                className="px-3 font-sans text-xs font-medium normal-case tracking-normal"
              >
                {views[v]}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {(Object.keys(views) as MotionView[]).map((v) => (
          <TabsContent value={v} key={v} className="min-w-0">
            <Source
              code={code}
              filename={
                recipe.id + "." + (view === "react" ? "tsx" : view === "css" ? "css" : "txt")
              }
              className="[&_pre]:max-h-80"
              language={view === "react" ? "tsx" : view === "css" ? "css" : "text"}
            />
          </TabsContent>
        ))}
      </Tabs>
      <InstallMotion />
    </div>
  );
}
