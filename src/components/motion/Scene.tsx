import { useState, useRef, useEffect, type CSSProperties } from "react";
import {
  Bell,
  Check,
  ChevronRight,
  CircleCheck,
  Command,
  Heart,
  Layers,
  LoaderCircle,
  MousePointer2,
  Plus,
  Rocket,
  Search,
  TriangleAlert,
  X,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/registry/ui/tabs";
import type { MotionRecipe } from "@/lib/motion-recipes";

export function Scene({
  recipe,
  name,
  parts,
  replay,
}: {
  recipe: MotionRecipe;
  name: string;
  parts: string[];
  replay: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [travel, setTravel] = useState(1);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const action = "lab-action";
  const panel =
    "rounded-2xl border border-white/20 bg-zinc-950 p-5 text-left text-white shadow-2xl";
  const error = recipe.id === "input-error";
  const labels = ["Overview", "Events", "Logs"];
  const switchTab = (value: string) => {
    const next = labels.indexOf(value);
    setTravel(index - next);
    setIndex(next);
    replay();
  };
  const toggle = () => {
    setIndex(index ? 0 : 1);
    replay();
  };
  const deploy = () => {
    if (index === 1) return;
    setIndex(1);
    replay();
    timer.current = window.setTimeout(() => {
      setIndex(2);
      replay();
    }, 850);
  };
  const stamp = { className: name };
  switch (recipe.scene) {
    case "button":
      return (
        <button
          type="button"
          className={action + " " + name}
          data-testid="motion-pressed-demo"
          onClick={replay}
        >
          <span>
            <Rocket size={20} aria-hidden />
            Deploy build
          </span>
        </button>
      );
    case "deploy":
      return (
        <button
          type="button"
          onClick={deploy}
          aria-disabled={index === 1}
          aria-live="polite"
          aria-label={["Deploy build", "Deploying…", "Deployed successfully"][index]}
          className={action}
        >
          <span {...stamp}>
            <span className="flex items-center justify-center gap-2">
              {index === 0 ? (
                <Rocket size={19} />
              ) : index === 1 ? (
                <LoaderCircle aria-hidden size={19} className="motion-safe:animate-spin" />
              ) : (
                <Check size={19} />
              )}
              <span>{["Deploy build", "Deploying…", "Deployed"][index]}</span>
            </span>
          </span>
        </button>
      );
    case "tabs":
      return (
        <div className="w-full max-w-[340px]">
          <Tabs value={labels[index]} onValueChange={switchTab}>
            <TabsList
              aria-label="Deployment view"
              className="relative grid h-12 w-full grid-cols-3 gap-0 border-white/20 bg-zinc-950 p-1"
            >
              <div aria-hidden className="pointer-events-none absolute inset-1">
                <span
                  className={
                    "absolute inset-y-0 w-1/3 rounded-lg border border-neon-pink/50 bg-neon-pink/25 " +
                    name
                  }
                  style={
                    {
                      left: (index * 100) / 3 + "%",
                      "--travel": travel * 100 + "%",
                    } as CSSProperties
                  }
                />
              </div>
              {labels.map((label) => (
                <TabsTrigger
                  key={label}
                  value={label}
                  aria-controls="motion-focus-panel"
                  className="relative px-1 text-[10px] normal-case sm:text-xs data-[state=active]:!border-transparent data-[state=active]:!bg-transparent data-[state=active]:!shadow-none data-[state=active]:!text-white"
                >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
            <div
              id="motion-focus-panel"
              role="tabpanel"
              aria-label={labels[index]}
              className="mt-4 text-center text-sm text-zinc-200"
            >
              Active view · {labels[index]}
            </div>
          </Tabs>
        </div>
      );
    case "switch":
      return (
        <button
          type="button"
          role="switch"
          aria-label="Preview lights"
          aria-checked={!!index}
          className={
            "relative h-12 w-24 rounded-full border border-white/30 shadow-xl " +
            (index ? "bg-neon-pink" : "bg-zinc-800")
          }
          onClick={toggle}
        >
          <span
            className={"absolute top-1 rounded-full bg-white shadow-lg size-[38px] " + name}
            style={{ left: index ? 52 : 4, "--travel": (index ? -48 : 48) + "px" } as CSSProperties}
          />
        </button>
      );
    case "heart":
      return (
        <button
          type="button"
          aria-pressed={!!index}
          aria-label="Save as favorite"
          onClick={toggle}
          className="rounded-full border border-white/20 bg-black p-5"
        >
          <Heart
            size={40}
            strokeWidth={1.6}
            className={name + " text-neon-pink " + (index ? "fill-current" : "")}
          />
        </button>
      );
    case "bell":
      return (
        <button
          type="button"
          aria-label="Ring bell"
          className="rounded-full border border-white/20 bg-black p-5"
          onClick={replay}
        >
          <Bell size={44} className={name + " text-neon-yellow"} />
        </button>
      );
    case "word":
      return (
        <span className={name + " text-5xl font-semibold tracking-[-.07em] text-white sm:text-7xl"}>
          Neoncite
        </span>
      );
    case "digits":
    case "letters":
      return (
        <span
          aria-label={parts.join("")}
          className="text-5xl font-semibold tracking-[-.07em] text-white sm:text-7xl"
        >
          {parts.map((part, i) => (
            <span key={i} aria-hidden className={name} style={{ "--index": i } as CSSProperties}>
              {part}
            </span>
          ))}
        </span>
      );
    case "line":
      return (
        <span className="relative text-4xl font-semibold tracking-tighter text-white">
          Ship faster
          <span
            className={
              name +
              " absolute -bottom-2 left-0 h-1 w-full rounded-full bg-neon-pink shadow-[var(--glow-pink)]"
            }
          />
        </span>
      );
    case "cursor":
      return (
        <span className="relative grid size-24 place-items-center rounded-full border border-dashed border-neon-cyan/50 bg-neon-cyan/10">
          <MousePointer2 size={40} className={name + " fill-neon-cyan text-black"} />
        </span>
      );
    case "orb":
      return (
        <span className="relative grid size-16 place-items-center rounded-full bg-black">
          {recipe.id === "status-ping" && (
            <span className="absolute size-10 rounded-full bg-neon-cyan" />
          )}
          <span
            className={
              name +
              " size-12 rounded-full bg-neon-cyan shadow-[var(--glow-cyan)] motion-reduce:opacity-100"
            }
          />
        </span>
      );
    case "check":
      return <CircleCheck size={86} strokeWidth={1.2} className={name + " text-neon-green"} />;
    case "tile":
      return (
        <span className={panel + " " + name}>
          <img src="/neoncite.svg" alt="Neoncite" width={76} />
        </span>
      );
    case "badge":
      return (
        <span
          className={
            name +
            " rounded-full border border-neon-green/50 bg-black px-5 py-2 font-mono text-lg text-neon-green"
          }
        >
          Online
        </span>
      );
    case "notice":
      return (
        <span className={panel + " " + name}>
          <span className="flex items-center gap-3 text-sm">
            {error ? (
              <TriangleAlert className="text-neon-yellow" />
            ) : (
              <CircleCheck className="text-neon-green" />
            )}
            {error ? "Invalid access key" : "Deployment ready"}
          </span>
        </span>
      );
    case "tooltip":
      return (
        <div className="text-center">
          <div className={panel + " " + name + " !p-3 text-sm"}>New workspace</div>
          <Plus className="mx-auto mt-3" />
        </div>
      );
    case "chart":
    case "stack":
    case "loader":
      return (
        <div className="flex h-32 items-center gap-2" aria-label={recipe.title}>
          {parts.map((_, i) => (
            <span
              key={i}
              className={
                name +
                " " +
                (recipe.scene === "chart"
                  ? "w-4 self-end rounded-t-sm bg-linear-to-t from-neon-purple to-neon-pink"
                  : recipe.scene === "stack"
                    ? "rounded-xl border border-white/20 bg-zinc-950 p-4 text-neon-pink"
                    : "size-4 rounded-full bg-neon-cyan")
              }
              style={
                {
                  "--index": i,
                  height:
                    recipe.scene === "chart"
                      ? [38, 85, 54, 76, 108, 68, 124, 80, 54][i]
                      : undefined,
                } as CSSProperties
              }
            >
              {recipe.scene === "stack" && <Layers size={26} />}
            </span>
          ))}
        </div>
      );
    case "menu":
    case "drawer":
      return (
        <span className={name + " " + panel + " w-56"}>
          <span className="flex items-center gap-3">
            <Command size={17} className="text-neon-pink" /> Workspace
          </span>
          {["Projects", "Settings"].map((label) => (
            <span
              key={label}
              className="mt-3 flex items-center justify-between border-t border-white/15 pt-2 text-sm text-zinc-300"
            >
              {label}
              <ChevronRight size={14} />
            </span>
          ))}
        </span>
      );
    case "page":
    case "panel":
      return (
        <span className={panel + " " + name + " w-60"}>
          <span className="flex items-center justify-between">
            <span className="font-semibold">
              {recipe.scene === "page" ? "Overview" : "Launch project"}
            </span>
            {recipe.scene === "page" ? <Search size={16} /> : <X size={16} />}
          </span>
          <span className="my-4 block h-2 rounded-full bg-zinc-700" />
          <span className="block h-2 w-2/3 rounded-full bg-zinc-700" />
          <span className="mt-6 block h-6 w-24 rounded-md bg-neon-pink" />
        </span>
      );
  }
}
