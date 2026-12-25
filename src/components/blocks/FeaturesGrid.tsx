"use client";
import { Zap, Shield, Layers, Cpu, Workflow, Sparkles, ChevronDown } from "lucide-react";
const features = [
  {
    icon: Zap,
    color: "text-neon-pink",
    title: "Source install",
    body: "Bring typed files into your project.",
    tip: "Run npx neoncite add button in an initialized project. Inspect the new source file before changing its variants.",
  },
  {
    icon: Shield,
    color: "text-neon-cyan",
    title: "Keyboard controls",
    body: "Start with Radix interaction patterns.",
    tip: "Open a dialog with Enter, tab through its controls and press Escape. Check that focus returns to the trigger.",
  },
  {
    icon: Layers,
    color: "text-neon-yellow",
    title: "Theme tokens",
    body: "Share surface and accent colors.",
    tip: "Change the primary token and check the matching foreground and focus ring against each surface.",
  },
  {
    icon: Cpu,
    color: "text-neon-green",
    title: "Tailwind v4",
    body: "Compose layouts with utility classes.",
    tip: "Include installed TSX files in Tailwind source detection so component variants are available in production.",
  },
  {
    icon: Workflow,
    color: "text-neon-cyan",
    title: "Registry entries",
    body: "Inspect dependencies before installing.",
    tip: "Review dependencies for npm packages and registryDependencies for sibling components in each item.",
  },
  {
    icon: Sparkles,
    color: "text-neon-pink",
    title: "Motion preferences",
    body: "Keep content available at rest.",
    tip: "Use motion-safe variants for decoration and test every interaction with reduced motion enabled.",
  },
];
export function FeaturesGrid() {
  return (
    <section className="@container text-foreground">
      <h2 className="text-2xl font-semibold tracking-tight mb-5">Inside the toolkit</h2>
      <div className="grid items-start gap-3 @lg:grid-cols-2 @3xl:grid-cols-3">
        {features.map((feature) => (
          <details
            key={feature.title}
            className="group overflow-hidden rounded-xl border border-hairline bg-surface-1 hover:border-muted-foreground open:border-neon-cyan/50"
          >
            <summary className="cursor-pointer list-none p-5 focus-visible:outline-ring focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden">
              <span className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <feature.icon className={feature.color} size={22} />
                <ChevronDown
                  size={16}
                  className="text-muted-foreground group-open:rotate-180 motion-safe:transition-transform"
                />
              </span>
              <strong className="text-sm">{feature.title}</strong>
              <span className="text-sm text-muted-foreground mt-2 block">{feature.body}</span>
            </summary>
            <p className="border-t border-hairline bg-surface-0 p-5 text-sm leading-6">
              {feature.tip}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
