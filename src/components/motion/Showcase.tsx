import { lazy, memo, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { MotionControl } from "@/registry/ui/motion-control";
import { ArrowUpRight } from "lucide-react";

// Keep the lab's initial download independent of the gallery and its examples.
const Particles = lazy(() =>
  import("@/registry/ui/particle-field").then(({ ParticleField }) => ({ default: ParticleField })),
);
const Fluid = lazy(() =>
  import("@/registry/ui/fluid-gradient").then(({ FluidGradient }) => ({ default: FluidGradient })),
);
const Rays = lazy(() =>
  import("@/registry/ui/light-rays").then(({ LightRays }) => ({ default: LightRays })),
);
const Grid = lazy(() =>
  import("@/registry/ui/distortion-grid").then(({ DistortionGrid }) => ({
    default: DistortionGrid,
  })),
);
const Kinetic = lazy(() =>
  import("@/registry/ui/kinetic-text").then(({ KineticText }) => ({ default: KineticText })),
);
const Magnetic = lazy(() =>
  import("@/registry/showcases/magnetic-button").then(({ Preview }) => ({ default: Preview })),
);
const Tabs = lazy(() =>
  import("@/registry/showcases/sliding-tabs").then(({ Preview }) => ({ default: Preview })),
);
const Split = lazy(() =>
  import("@/registry/showcases/split-text").then(({ Preview }) => ({ default: Preview })),
);
const NumberDemo = lazy(() =>
  import("@/registry/showcases/rolling-number").then(({ Preview }) => ({ default: Preview })),
);

const TimelineDemo = lazy(() =>
  import("@/registry/showcases/timeline").then(({ Preview }) => ({ default: Preview })),
);
const Waveform = lazy(() =>
  import("@/registry/showcases/motion-control").then(({ Preview }) => ({ default: Preview })),
);
const Ripple = lazy(() =>
  import("@/registry/showcases/ripple-button").then(({ Preview }) => ({ default: Preview })),
);

interface Example {
  slug: string;
  name: string;
  group: "Background" | "Interaction" | "Type" | "Scroll";
  preview: (playing: boolean) => ReactNode;
  loop?: boolean;
}

const examples: Example[] = [
  {
    slug: "fluid-gradient",
    name: "Fluid Gradient",
    group: "Background",
    loop: true,
    preview: (playing) => <Fluid animated={playing} variant="sunset" />,
  },
  {
    slug: "particle-field",
    name: "Particle Field",
    group: "Background",
    loop: true,
    preview: (playing) => <Particles animated={playing} count={240} />,
  },
  {
    slug: "light-rays",
    name: "Light Rays",
    group: "Background",
    loop: true,
    preview: (playing) => <Rays animated={playing} />,
  },
  {
    slug: "magnetic-button",
    name: "Magnetic Button",
    group: "Interaction",
    preview: () => <Magnetic />,
  },
  {
    slug: "distortion-grid",
    name: "Distortion Grid",
    group: "Background",
    loop: true,
    preview: (playing) => <Grid animated={playing} variant="mint" spacing={23} />,
  },
  { slug: "sliding-tabs", name: "Sliding Tabs", group: "Interaction", preview: () => <Tabs /> },
  { slug: "split-text", name: "Split Text", group: "Type", preview: () => <Split /> },
  { slug: "rolling-number", name: "Rolling Number", group: "Type", preview: () => <NumberDemo /> },
  {
    slug: "kinetic-text",
    name: "Kinetic Text",
    group: "Type",
    loop: true,
    preview: (playing) => (
      <div className="grid justify-items-center gap-4">
        <div aria-hidden className="flex items-center gap-1">
          {[6, 11, 18, 26, 15, 8, 16, 30, 39, 25, 11, 18, 33, 23, 10, 5].map((height, i) => (
            <span
              key={i}
              style={{ height }}
              className="w-1 rounded-full bg-linear-to-t from-neon-purple to-neon-pink"
            />
          ))}
        </div>
        <Kinetic
          text="Frequency"
          animated={playing}
          className="text-4xl font-semibold tracking-tighter text-neon-cyan"
        />
      </div>
    ),
  },
  {
    slug: "timeline",
    name: "Timeline",
    group: "Scroll",
    preview: () => (
      <div className="w-full max-w-[320px] [&>div]:max-h-44">
        <TimelineDemo />
      </div>
    ),
  },
  {
    slug: "motion-control",
    name: "Motion Control",
    group: "Interaction",
    preview: () => <Waveform />,
  },
  { slug: "ripple-button", name: "Ripple Button", group: "Interaction", preview: () => <Ripple /> },
];

function Demo({ example }: { example: Example }) {
  const ref = useRef<HTMLLIElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setReady(true);
      return;
    }
    // Load once so changing focus or scrolling away preserves each interactive example.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setReady(true);
      },
      { rootMargin: "280px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const { name, slug, group, loop } = example;
  return (
    <li
      ref={ref}
      className="min-w-0 overflow-hidden rounded-2xl border border-hairline bg-surface-1 focus-within:border-zinc-500"
    >
      <div
        role="group"
        aria-label={name + " preview"}
        className="relative isolate flex h-48 items-center justify-center overflow-hidden bg-black"
      >
        {group !== "Background" && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-50 [mask-image:radial-gradient(ellipse,black,transparent)]"
          />
        )}
        {ready && (
          <Suspense fallback={null}>
            <div
              className={
                group === "Background"
                  ? "absolute inset-0"
                  : "flex w-full min-w-0 items-center justify-center p-4 [zoom:.85]"
              }
            >
              {example.preview(playing)}
            </div>
            {loop && (
              <MotionControl
                compact
                label={name}
                playing={playing}
                onPlayingChange={setPlaying}
                className="absolute end-3 bottom-3"
              />
            )}
          </Suspense>
        )}
      </div>
      <Link
        to="/components/$slug"
        params={{ slug }}
        className="group flex items-center gap-3 border-t border-hairline px-4 py-3.5 text-sm font-medium hover:bg-surface-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring motion-safe:transition-colors"
      >
        <span className="grow">
          <span
            className="inline-block"
            style={{ viewTransitionName: "var(--vt-component-" + slug + ", none)" }}
          >
            {name}
          </span>
        </span>
        <span aria-hidden className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          {group}
        </span>
        <ArrowUpRight
          aria-hidden
          size={16}
          className="shrink-0 text-zinc-400 group-hover:text-neon-pink motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
        />
      </Link>
    </li>
  );
}

export const InstallMotion = memo(function InstallMotion() {
  return (
    <section aria-labelledby="motion-components" className="mt-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2
          id="motion-components"
          className="flex items-center gap-3 text-xl font-semibold tracking-tight"
        >
          Motion components
          <span className="rounded-full border border-neon-pink/25 bg-neon-pink/10 px-2 py-0.5 font-mono text-xs font-normal text-neon-pink">
            {examples.length}
          </span>
        </h2>
        <Link
          to="/components"
          className="inline-flex items-center gap-1.5 rounded text-sm text-zinc-400 hover:text-foreground"
        >
          All components <ArrowUpRight aria-hidden size={15} />
        </Link>
      </div>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {examples.map((example) => (
          <Demo key={example.slug} example={example} />
        ))}
      </ul>
    </section>
  );
});
