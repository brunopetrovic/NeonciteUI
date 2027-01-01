import { pageHead } from "@/lib/page-head";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { useRegistrySetup } from "@/hooks/use-registry-setup";
import { CopyButton } from "@/registry/ui/copy-button";
import { neonColors, THEME_PRESETS } from "@/hooks/use-theme-builder";

export const Route = createFileRoute("/docs/theming")({
  head: ({ match }) =>
    pageHead(
      match.pathname,
      "Theming — Neoncite/UI",
      "Customize Neoncite's dark-only token system, install official presets, and export CSS, JSON, or DTCG tokens.",
      "docs",
    ),
  component: ThemingPage,
});

function ThemingPage() {
  const { cli } = useRegistrySetup();
  return (
    <article>
      <p className="font-mono text-[11px] uppercase tracking-widest text-purple-300 mb-3">
        Foundations
      </p>
      <h1 className="text-[40px] font-mono font-bold tracking-tighter neon-white mb-4">Theming</h1>
      <p className="text-[15px] text-muted-foreground leading-relaxed mb-10 max-w-2xl">
        Neoncite is intentionally dark-only. Components read semantic CSS variables, so you can
        change accents, OLED surfaces, text, radius, glow, and other dark-theme tokens without
        forking component behavior.
      </p>

      <section className="mb-12">
        <h2 className="text-[20px] font-mono font-bold neon-cyan mb-4">Official dark presets</h2>
        <p className="mb-4 text-sm leading-6 text-zinc-300">
          After running <code>init</code>, choose a preset below. The command saves its CSS in{" "}
          <code>src/styles</code>. Follow the import step below to apply it.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {THEME_PRESETS.map((preset) => (
            <div
              key={preset.slug}
              className="min-w-0 space-y-3 rounded-[12px] border border-[color:var(--hairline)] bg-[color:var(--surface-1)] p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  {[preset.primary, preset.accent, preset.surface2].map((color) => (
                    <span
                      key={color}
                      className="h-5 w-5 rounded-full border border-white/10"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <strong className="font-mono text-[12px] text-foreground">{preset.name}</strong>
              </div>
              <CodeBlock language="bash" filename="terminal" code={`${cli} add ${preset.slug}`} />
            </div>
          ))}
        </div>
      </section>

      <section id="activate-preset" className="mb-12 scroll-mt-24">
        <h2 className="mb-4 font-mono text-[20px] font-bold neon-cyan">Activate a preset</h2>
        <p className="mb-4 text-sm leading-6 text-zinc-300">
          In the global stylesheet your app loads, put the import printed by the CLI immediately
          after the <code>neoncite.css</code> import. Keep only one preset active. For Ocean in a
          Vite project, the imports look like this.
        </p>
        <CodeBlock
          language="css"
          filename="src/index.css"
          code={
            '@import "tailwindcss";\n@import "./neoncite.css";\n@import "./styles/theme-ocean.css";'
          }
        />
        <p className="mt-4 text-sm leading-6 text-zinc-300">
          Paths are relative to the stylesheet. From <code>src/app/globals.css</code>, use{" "}
          <code className="break-all">{'@import "../styles/theme-ocean.css";'}</code> instead. With
          Ocean active, the primary color changes to <code>#3399ff</code>. Remove the preset import
          to return to the base theme.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-[20px] font-mono font-bold neon-cyan mb-4">Neon palette</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {neonColors.map(({ name, value }) => (
            <CopyButton
              key={value}
              value={value}
              aria-label={`Copy Neon ${name} ${value}`}
              className="group h-auto min-w-0 flex-col items-start justify-start gap-2 rounded-xl p-3 text-left whitespace-normal normal-case tracking-normal sm:flex-row sm:items-center"
            >
              <span
                aria-hidden="true"
                className="h-7 w-full shrink-0 rounded-lg border border-white/10 sm:size-9"
                style={{ backgroundColor: value, boxShadow: `0 0 16px ${value}33` }}
              />
              <span className="min-w-0">
                <span className="block font-sans text-xs font-semibold text-foreground">
                  Neon {name}
                </span>
                <span role="status" aria-atomic="true" className="block text-zinc-300">
                  <span className="group-data-[copy-state=copied]:hidden group-data-[copy-state=failed]:hidden">
                    {value}
                  </span>
                  <span className="hidden text-neon-green group-data-[copy-state=copied]:inline">
                    Copied
                  </span>
                  <span className="hidden text-neon-yellow group-data-[copy-state=failed]:inline">
                    Copy failed · Retry
                  </span>
                </span>
              </span>
            </CopyButton>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-[20px] font-mono font-bold neon-cyan mb-4">Override semantic tokens</h2>
        <CodeBlock
          language="css"
          filename="globals.css"
          code={`:root, .dark {\n  --surface-0: #000000;\n  --surface-1: #09090b;\n  --surface-2: #121214;\n  --surface-3: #1c1c1e;\n  --background: var(--surface-0);\n  --foreground: #f2f2f7;\n  --primary: #ff2a9d;\n  --accent: #00f0ff;\n  --ring: var(--primary);\n}`}
        />
      </section>

      <section className="mb-12">
        <h2 className="text-[20px] font-mono font-bold neon-cyan mb-4">Theme Builder workflow</h2>
        <div className="space-y-2 text-[13px] leading-relaxed text-muted-foreground">
          <p>
            Use the Theme Builder to preview production Neoncite components while editing the same
            tokens shipped to users.
          </p>
          <p>
            It supports named local themes, validated JSON import/export, CSS export,
            DTCG-compatible token JSON, contrast checks, and shareable URL state.
          </p>
          <p>
            Imported surface colors are validated as dark surfaces; the Theme Builder does not
            create a light-mode variant.
          </p>
        </div>
        <Link
          to="/themes"
          className="mt-4 inline-flex rounded-[9px] border border-[color:var(--neon-purple)]/40 bg-[color:var(--neon-purple)]/10 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-purple-300"
        >
          Open Theme Builder
        </Link>
      </section>
    </article>
  );
}
