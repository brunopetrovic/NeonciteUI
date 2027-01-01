import { pageHead } from "@/lib/page-head";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Blocks, Braces, Palette, Terminal, Zap } from "lucide-react";
import { PUBLIC_VERSION, SOURCE_IS_PUBLIC, SOURCE_VERSION } from "@/lib/release-status";

export const Route = createFileRoute("/docs/")({
  head: ({ match }) =>
    pageHead(
      match.pathname,
      "Documentation — Neoncite/UI",
      "Learn how to install, customize, and use Neoncite/UI components and its source-first registry.",
      "docs",
    ),
  component: DocsOverview,
});

const cards = [
  {
    to: "/docs/installation" as const,
    icon: Terminal,
    accent: "neon-pink",
    title: "Installation",
    description:
      "Bootstrap the Neoncite tokens, aliases, utilities, and your first source component.",
  },
  {
    to: "/docs/cli" as const,
    icon: Braces,
    accent: "neon-cyan",
    title: "CLI reference",
    description:
      "Use init, add, list, diff, and version inspection without hidden registry behavior.",
  },
  {
    to: "/docs/theming" as const,
    icon: Palette,
    accent: "neon-purple",
    title: "Theming",
    description:
      "Understand Neoncite's dark-only semantic tokens, accents, surfaces, glow, and presets.",
  },
  {
    to: "/docs/motion" as const,
    icon: Zap,
    accent: "neon-yellow",
    title: "Motion Lab",
    description:
      "Tune spring recipes, inspect CSS/React/prompt output, and preserve reduced-motion behavior.",
  },
  {
    to: "/components" as const,
    icon: Blocks,
    accent: "neon-green",
    title: "Components",
    description:
      "Browse every registered component, live preview, install command, and usage example.",
  },
];

function DocsOverview() {
  return (
    <article>
      <p className="font-mono text-[11px] uppercase tracking-widest neon-pink mb-3">
        Documentation
      </p>
      <h1 className="text-[40px] font-mono font-bold tracking-tighter neon-white mb-4">
        Build with Neoncite.
      </h1>
      <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground mb-10">
        Neoncite/UI is a dark-only, source-first React component system for technical products.
        Start with the CLI, inspect the registry source, then compose the primitives directly in
        your app.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.title}
            to={card.to}
            className="group rounded-[16px] border border-[color:var(--hairline)] bg-gradient-to-b from-[color:var(--surface-2)] to-[color:var(--surface-1)] p-5 transition-all hover:border-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--surface-0)]"
          >
            <card.icon size={18} className={`${card.accent} mb-4`} strokeWidth={2} />
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-mono text-[15px] font-bold neon-white">{card.title}</h2>
              <ArrowRight
                size={14}
                className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
              />
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
              {card.description}
            </p>
          </Link>
        ))}
      </div>

      <section className="mt-10 rounded-[14px] border border-[color:var(--hairline)] bg-[color:var(--surface-1)] p-5">
        <p className="font-mono text-[10px] uppercase tracking-widest neon-yellow mb-2">
          Project status
        </p>
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          Neoncite/UI v{PUBLIC_VERSION} is the current public release.
          {!SOURCE_IS_PUBLIC && (
            <> Source currently targets v{SOURCE_VERSION}, which has not been published yet.</>
          )}
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-neon-cyan underline underline-offset-4">
          <li>
            <a href={`https://github.com/brunopetrovic/NeonciteUI/releases/tag/v${PUBLIC_VERSION}`}>
              Release notes
            </a>
          </li>
          <li>
            <a href={`https://www.npmjs.com/package/neoncite/v/${PUBLIC_VERSION}`}>CLI on npm</a>
          </li>
          <li>
            <a href={`https://www.npmjs.com/package/@neoncite/ui/v/${PUBLIC_VERSION}`}>
              UI package on npm
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
}
