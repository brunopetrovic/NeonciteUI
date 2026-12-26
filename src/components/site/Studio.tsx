import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GlowField } from "@/registry/ui/glow-field";
import { CompareSlider } from "@/registry/ui/compare-slider";
import { OrbitMap } from "@/registry/ui/orbit-map";
import { RadialBreakdown } from "@/registry/ui/radial-breakdown";
import { SpotlightCard } from "@/registry/ui/spotlight-card";

export function Studio() {
  return (
    <section className="mt-14">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-[-.04em] sm:text-[28px]">Studio</h2>
          <p className="mt-1 text-sm text-zinc-400">Interactive effects and data displays</p>
        </div>
        <Link
          to="/components"
          search={{ collection: "studio" }}
          className="flex shrink-0 items-center gap-2 text-sm text-zinc-400 hover:text-white"
        >
          View all <ArrowRight size={15} />
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <SpotlightCard className="p-5">
          <Link
            to="/components/$slug"
            params={{ slug: "compare-slider" }}
            className="flex items-center justify-between text-sm font-medium hover:text-neon-cyan"
          >
            Compare slider <ArrowUpRight size={16} />
          </Link>
          <CompareSlider
            className="mt-5 h-48"
            label="Compare ice and ember waveforms"
            before={<GlowField variant="ice" />}
            after={<GlowField variant="ember" />}
          />
        </SpotlightCard>
        <SpotlightCard className="p-5">
          <Link
            to="/components/$slug"
            params={{ slug: "orbit-map" }}
            className="flex items-center justify-between text-sm font-medium hover:text-neon-cyan"
          >
            Orbit map <ArrowUpRight size={16} />
          </Link>
          <OrbitMap
            label="Gateway"
            nodes={["AMS", "SFO", "SIN", "LHR", "JFK", "FRA"]}
            className="mt-5 h-48"
          />
        </SpotlightCard>
        <SpotlightCard className="p-5 md:col-span-2 lg:col-span-1">
          <Link
            to="/components/$slug"
            params={{ slug: "radial-breakdown" }}
            className="flex items-center justify-between text-sm font-medium hover:text-neon-cyan"
          >
            Radial breakdown <ArrowUpRight size={16} />
          </Link>
          <RadialBreakdown
            className="mt-5 min-h-48 border-0 bg-transparent p-0"
            label="Builds"
            data={[
              { label: "Edge", value: 148 },
              { label: "API", value: 85 },
              { label: "Web", value: 37 },
            ]}
          />
        </SpotlightCard>
      </div>
    </section>
  );
}
