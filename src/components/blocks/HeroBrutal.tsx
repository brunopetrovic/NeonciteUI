"use client";
import { useId, useState } from "react";
import { Terminal, Layers, ArrowRight } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Badge } from "@/registry/ui/badge";
export function HeroBrutal() {
  const [panel, setPanel] = useState<"install" | "components" | null>(null);
  const details = useId();
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere] relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-radial-[at_100%_50%] from-neon-pink/15 to-transparent"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 380 440"
        className="absolute inset-y-0 end-0 -z-10 h-full w-[55%] text-neon-pink opacity-25 @3xl:opacity-70"
      >
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            d={`M${170 + i * 9} ${30 + i * 11}l150 80 -155 82 -150 -80Z`}
            fill="none"
            stroke="currentColor"
            opacity={1 - i * 0.04}
          />
        ))}
      </svg>
      <div className="p-6 @xl:p-12 @3xl:p-16">
        <Badge variant="cyan">Neoncite / React</Badge>
        <h2 className="my-6 font-mono text-[clamp(1.75rem,6.6cqw,5rem)] font-bold leading-none tracking-tighter">
          Ship faster.
          <br />
          <span className="text-neon-pink">Look sharper.</span>
        </h2>
        <p className="text-sm text-muted-foreground mb-7 max-w-md">
          Build a console from dark surfaces, precise controls and source you can edit.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="primary"
            aria-expanded={panel === "install"}
            aria-controls={details}
            onClick={() => setPanel(panel === "install" ? null : "install")}
          >
            <Terminal />
            Get started
          </Button>
          <Button
            type="button"
            variant="outline"
            aria-expanded={panel === "components"}
            aria-controls={details}
            onClick={() => setPanel(panel === "components" ? null : "components")}
          >
            <Layers />
            View components
          </Button>
        </div>
        <div
          id={details}
          hidden={!panel}
          className="rounded-xl border border-hairline bg-surface-0 p-4 mt-6 max-w-xl"
        >
          {panel === "install" ? (
            <>
              <h3 className="font-medium">Add components to React and Tailwind v4</h3>
              <p className="text-xs text-muted-foreground my-2">
                Follow the{" "}
                <a
                  className="text-foreground underline underline-offset-2 focus-visible:outline-ring"
                  href="https://neoncite-ui.thorus.workers.dev/docs/installation"
                >
                  installation guide
                </a>{" "}
                to install the matching CLI and initialize your app. Then run this in your project.
              </p>
              <code className="block text-neon-cyan">npx neoncite add button card dialog</code>
            </>
          ) : panel === "components" ? (
            <ul className="divide-y divide-hairline">
              {["button", "card", "dialog"].map((slug) => (
                <li key={slug}>
                  <a
                    className="flex flex-wrap items-center justify-between gap-3 rounded py-3 capitalize hover:text-neon-cyan focus-visible:outline-ring"
                    href={`https://neoncite-ui.thorus.workers.dev/components/${slug}`}
                  >
                    {slug}
                    <ArrowRight size={16} />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
