import { pageHead } from "@/lib/page-head";
import { useRegistrySetup } from "@/hooks/use-registry-setup";
import { StarterLink } from "@/components/docs/StarterLink";
import { createFileRoute } from "@tanstack/react-router";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { PUBLIC_VERSION, SOURCE_VERSION } from "@/lib/release-status";

export const Route = createFileRoute("/docs/installation")({
  head: ({ match }) =>
    pageHead(
      match.pathname,
      "Installation — Neoncite/UI",
      "Install Neoncite/UI source components in a React + Tailwind CSS v4 project with the Neoncite CLI.",
      "docs",
    ),
  component: InstallationPage,
});

function InstallationPage() {
  const { cli, command, recommendStarter, registry } = useRegistrySetup();
  return (
    <article className="prose-invert max-w-none">
      <p className="font-mono text-[11px] uppercase tracking-widest neon-pink mb-3">Get started</p>
      <h1 className="text-[40px] font-mono font-bold tracking-tighter neon-white mb-4">
        Installation
      </h1>
      <p className="text-[15px] text-muted-foreground leading-relaxed mb-10 max-w-2xl">
        Download a starter to try an example, or use the CLI to copy components into an existing
        React project with Tailwind CSS v4.
      </p>

      <section className="mb-10 rounded-xl border border-hairline bg-surface-1 p-5">
        <h2 className="mb-2 text-lg font-medium">Start with the matching ZIP</h2>
        <p className="mb-4 text-sm leading-6 text-zinc-300">
          Every component and block has a standalone Vite project with the source and theme shown
          here. Try Sprint Studio below, or download a starter from any detail page. Unzip it, open
          the folder containing <code>package.json</code> and run <code>npm install</code> followed
          by <code>npm run dev</code> with Node 22.13 or later. Edit <code>src/Demo.tsx</code> and
          the included source. The remaining steps are for adding Neoncite to an existing app.
        </p>
        <StarterLink slug="sprint-studio" />
      </section>
      {recommendStarter && (
        <section className="mb-10 space-y-4 text-sm leading-6 text-zinc-300">
          <h2 className="text-xl font-mono font-bold text-foreground">
            Use the current source in an existing app
          </h2>
          <p>
            This catalog uses v{SOURCE_VERSION} source. The published v{PUBLIC_VERSION} CLI bundles
            its own theme. Build the matching CLI from the same{" "}
            <a className="underline" href="https://github.com/brunopetrovic/NeonciteUI">
              NeonciteUI revision
            </a>{" "}
            as this site. Run these commands in the repository root.
          </p>
          <CodeBlock
            code={
              "npm ci --prefix packages/cli\nnpm run build --prefix packages/cli\nnpm pack ./packages/cli"
            }
            language="bash"
            filename="NeonciteUI"
          />
          <p>
            Copy <code>neoncite-{SOURCE_VERSION}.tgz</code> into your app root. Install it there and
            check the version before continuing.
          </p>
          <CodeBlock
            code={`npm install --save-dev ./neoncite-${SOURCE_VERSION}.tgz\n${cli} --version`}
            language="bash"
            filename="Your app"
          />
        </section>
      )}
      <section className="mb-10">
        <h2 className="text-[20px] font-mono font-bold neon-cyan mb-3">1. Initialize</h2>
        <p className="text-[14px] text-muted-foreground mb-4">
          Creates <code className="text-foreground">neoncite.json</code>, installs the shared
          utility dependencies, scaffolds <code className="text-foreground">cn()</code> when
          missing, and wires the Neoncite Tailwind v4 theme into the detected global stylesheet. Use{" "}
          <code className="text-foreground">-y</code> for non-interactive defaults.
        </p>
        <CodeBlock code={command} language="bash" filename="terminal" />
        <details className="mt-4 rounded-lg border border-hairline bg-surface-1 p-4 text-sm leading-6 text-zinc-300">
          <summary className="cursor-pointer text-foreground">
            Already have a neoncite.json or custom theme?
          </summary>
          <p className="my-3">
            To switch to this registry, edit the <code>registry</code> field in{" "}
            <code>neoncite.json</code> to <code className="break-all">{registry}</code>. The CLI
            stops on a conflicting URL or invalid config. You can point an old <code>$schema</code>{" "}
            at the{" "}
            <a className="underline" href="/neoncite.schema.json">
              project schema
            </a>
            .
          </p>
          <CodeBlock code={`${cli} init -y --update-theme`} language="bash" />
          <p className="mt-3">
            This loads missing defaults from <code>neoncite-{SOURCE_VERSION}.css</code> before your
            existing <code>neoncite.css</code>. Your file stays intact and its values take
            precedence. Review older overrides and remove any you want to inherit from the new
            theme.
          </p>
        </details>
      </section>

      <section className="mb-10">
        <h2 className="text-[20px] font-mono font-bold neon-cyan mb-3">2. Add a component</h2>
        <p className="text-[14px] text-muted-foreground mb-4">
          Resolves registry dependencies, installs required npm packages, rewrites internal imports
          to relative paths, and writes component source under{" "}
          <code className="text-foreground">src/components/neoncite</code> with the default
          configuration. In scripts and CI, use{" "}
          <code className="text-foreground">add button -y</code> to approve dependency installation
          without a prompt.
        </p>
        <CodeBlock code={`${cli} add button`} language="bash" />
      </section>

      <section className="mb-10">
        <h2 className="text-[20px] font-mono font-bold neon-cyan mb-3">3. Use it</h2>
        <CodeBlock
          language="tsx"
          filename="src/App.tsx"
          code={`import { Button } from "./components/neoncite/button"\n\nexport default function App() {\n  return <Button variant="primary">Ship it</Button>\n}`}
        />
      </section>
      <section className="mb-10">
        <h2 className="text-xl font-mono font-bold mb-3">Using the UI package</h2>
        {recommendStarter ? (
          <div className="mb-4 space-y-3 text-sm leading-6 text-zinc-300">
            <p>
              To use imports from <code>@neoncite/ui</code>, build the package in the matching
              NeonciteUI checkout.
            </p>
            <CodeBlock
              code={
                "npm ci --prefix packages/ui\nnpm run build:package\nnpm run build --prefix packages/ui\nnpm pack ./packages/ui"
              }
              language="bash"
              filename="NeonciteUI"
            />
            <p>
              Copy <code>neoncite-ui-{SOURCE_VERSION}.tgz</code> to your app root and install it
              there.
            </p>
            <CodeBlock
              code={`npm install ./neoncite-ui-${SOURCE_VERSION}.tgz`}
              language="bash"
              filename="Your app"
            />
          </div>
        ) : (
          <CodeBlock
            code={`npm install @neoncite/ui@${PUBLIC_VERSION}`}
            language="bash"
            filename="Your app"
          />
        )}
        <p className="mb-4 text-sm leading-6 text-zinc-300">
          For the v{SOURCE_VERSION} package{recommendStarter ? " built from source" : ""}, import
          Tailwind first in your app stylesheet. The token layer registers the package components,
          while Tailwind scans your own app for utilities.
        </p>
        <CodeBlock
          code={'@import "tailwindcss";\n@import "@neoncite/ui/tokens.css";'}
          language="css"
          filename="src/index.css"
        />
        <p className="mt-4 text-sm leading-6 text-zinc-300">
          Import Button from <code>@neoncite/ui</code>. For charts, install <code>recharts</code>
          and import chart components from <code>@neoncite/ui/chart</code>.
        </p>
      </section>

      <section className="rounded-[14px] border border-[color:var(--neon-cyan)]/30 bg-[color:var(--neon-cyan)]/[0.04] p-5 mt-12">
        <p className="font-mono text-[11px] uppercase tracking-widest neon-cyan mb-2">
          Requirements
        </p>
        <ul className="text-[13px] text-muted-foreground space-y-1.5">
          <li>• React 18 or 19</li>
          <li>• Tailwind CSS v4</li>
          <li>• A global CSS entry imported by your app</li>
        </ul>
      </section>
    </article>
  );
}
