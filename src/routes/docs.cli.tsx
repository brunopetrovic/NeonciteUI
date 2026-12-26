import { createFileRoute } from "@tanstack/react-router";
import { PreviewRegistry } from "@/components/docs/PreviewRegistry";
import { PUBLIC_CLI, useRegistrySetup } from "@/hooks/use-registry-setup";
import { PUBLIC_VERSION, SOURCE_VERSION } from "@/lib/release-status";
import { CodeBlock } from "@/components/docs/CodeBlock";

export const Route = createFileRoute("/docs/cli")({
  head: () => ({
    meta: [
      { title: "CLI Reference — Neoncite/UI" },
      {
        name: "description",
        content:
          "The neoncite CLI: initialize projects and install UI components, Blocks, and dark themes from the Neoncite registry.",
      },
    ],
  }),
  component: CliPage,
});

function CliPage() {
  const { cli, command, recommendStarter } = useRegistrySetup();
  const releaseRegistry = `https://raw.githubusercontent.com/brunopetrovic/NeonciteUI/v${PUBLIC_VERSION}/public/r`;
  const commands = [
    {
      cmd: "init",
      desc: "Create neoncite.json, install shared utility dependencies, scaffold cn() and import the bundled theme from the detected global stylesheet, including src/app/globals.css. Omit -y to choose custom destinations. To switch registries, edit neoncite.json first. A conflicting --registry or invalid config stops setup.",
      example: command,
    },
    {
      cmd: "init --update-theme",
      desc: "Load versioned defaults before your existing neoncite.css to fill missing tokens. Local styles keep their precedence. Review older overrides after upgrading.",
      example: `${cli} init -y --update-theme`,
    },
    {
      cmd: "add <item...>",
      desc: "Install components, blocks or dark themes. The CLI resolves registry dependencies recursively, installs npm dependencies, preserves nested block paths and rewrites internal imports to relative paths.",
      example: `${cli} add button combobox terminal\n${cli} add telemetry-dashboard\n${cli} add theme-ocean`,
    },
    {
      cmd: "add --all",
      desc: "Install every UI component. Blocks and themes are separate installs.",
      example: `${cli} add --all -y`,
    },
    {
      cmd: "list [query]",
      desc: "Search the project registry by name and description. Filter with --type ui, block or theme. Use --json for scripts.",
      example: `${cli} list\n${cli} list workspace --type block --json`,
    },
    {
      cmd: "diff <item>",
      desc: "Compare local source with the registry after applying the same import and path changes as add.",
      example: `${cli} diff server-card`,
    },
    {
      cmd: "--version",
      desc: "Print the CLI version.",
      example: `${cli} --version`,
    },
  ];

  return (
    <article>
      <p className="font-mono text-[11px] uppercase tracking-widest neon-green mb-3">Reference</p>
      <h1 className="text-[40px] font-mono font-bold tracking-tighter neon-white mb-4">CLI</h1>
      <p className="text-[15px] text-muted-foreground leading-relaxed mb-3 max-w-2xl">
        The CLI copies components, blocks and themes into your application as inspectable source.
        These commands use v{SOURCE_VERSION}
        {recommendStarter ? " built from source" : ""}.
      </p>
      <PreviewRegistry />
      {recommendStarter && (
        <details className="mb-8 rounded-xl border border-hairline bg-surface-1 p-4 text-sm leading-6 text-zinc-300">
          <summary className="cursor-pointer text-foreground">
            Using the published v{PUBLIC_VERSION} CLI
          </summary>
          <p className="my-3">
            The published CLI defaults to an old Worker address. Use the registry from its Git tag
            for <code>init</code> and <code>list</code>. In an existing project, change the{" "}
            <code>registry</code> field in <code>neoncite.json</code> directly. The v
            {SOURCE_VERSION} source CLI adds SHA-256 integrity checks, search filters, JSON output
            and <code>--update-theme</code>.
          </p>
          <CodeBlock
            code={`${PUBLIC_CLI} init -y --registry ${releaseRegistry}\n${PUBLIC_CLI} list --registry ${releaseRegistry}\n${PUBLIC_CLI} add button\n${PUBLIC_CLI} diff button`}
            language="bash"
          />
        </details>
      )}

      <div className="space-y-8">
        {commands.map((command) => (
          <section key={command.cmd} className="border-b border-[color:var(--hairline)] pb-8">
            <h2 className="text-[18px] font-mono font-bold mb-2 neon-white">{command.cmd}</h2>
            <p className="text-[13px] text-muted-foreground mb-3 leading-relaxed">{command.desc}</p>
            <CodeBlock code={command.example} language="bash" />
          </section>
        ))}
      </div>

      <section className="mt-10 rounded-[14px] border border-[color:var(--hairline)] bg-[color:var(--surface-1)] p-5">
        <h2 className="font-mono text-[11px] uppercase tracking-widest neon-cyan">
          Inspect before you trust
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
          The v{SOURCE_VERSION} CLI checks the SHA-256 digest of each source file against its
          registry metadata before writing or comparing it. Use a trusted registry and inspect items
          at
          <code className="mx-1 text-foreground">/r/&lt;item&gt;.json</code> before installing it,
          and use <code className="text-foreground">diff</code> later to see local drift.
        </p>
      </section>
    </article>
  );
}
