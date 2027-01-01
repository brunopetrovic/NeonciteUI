import { pageHead } from "@/lib/page-head";
import { SiteMain } from "@/components/site/SiteMain";
import { GitCommitHorizontal } from "lucide-react";
import { Timeline } from "@/registry/ui/timeline";
import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SOURCE_IS_PUBLIC, SOURCE_VERSION } from "@/lib/release-status";

export const Route = createFileRoute("/changelog")({
  head: ({ match }) =>
    pageHead(
      match.pathname,
      "Changelog — Neoncite/UI",
      "Release notes and notable changes for Neoncite/UI and the Neoncite CLI.",
      "docs",
    ),
  component: ChangelogPage,
});

const previousVersion = "0.2.0";
const releases = [
  {
    version: `Neoncite/UI ${SOURCE_VERSION}`,
    status: SOURCE_IS_PUBLIC ? "current release" : "next release",
    textAccent: "neon-cyan",
    dotAccent: "bg-[color:var(--neon-cyan)]",
    summary: "Keyboard access, clearer controls and more reliable installation.",
    changes: [
      "Improved focus in drawers, dialogs and transfer lists. Combobox now distinguishes selection from keyboard focus.",
      "Made form hints and native dropdowns easier to read, including in WebKit.",
      "Improved the search palette, mobile catalog, theme commands and block previews.",
      "Added theme import instructions and explicit CLI feedback for unanswered prompts. Use -y for unattended installs.",
      "Updated starter animation styles and added page-specific sharing metadata.",
    ],
  },
  {
    version: "Neoncite/UI 0.3.0",
    status: SOURCE_IS_PUBLIC ? "previous release" : "current public release",
    textAccent: "neon-pink",
    dotAccent: "bg-[color:var(--neon-pink)]",
    summary: "Neoncite Motion, shared design tokens and verified source installs.",
    changes: [
      "Added Motion Lab with editable spring curves, a timeline scrubber and copyable React and CSS examples.",
      "Added motion to sortable tables, sprint cards and release timelines with support for reduced motion.",
      "Added downloadable starter projects for components and blocks, with source and styles from the same revision.",
      "Labeled the Theme Builder radius control and improved the contrast of the Visual heading.",
      "Centralized the neon palette and glow effects in shared design tokens.",
      "Registry generation embeds SHA-256 integrity digests, and the CLI verifies each digest before writing files.",
      "Added Vitest + React Testing Library coverage for Button, Input, Dialog, Select, Command, Sonner, Data Table, and Form foundations.",
      "Enabled stricter TypeScript flags (noUnusedLocals, noUnusedParameters, verbatimModuleSyntax) across source and tests.",
      "Enforced a core bundle size budget in CI and kept framer-motion and chart peers optional for tree-shaking.",
      "Added Renovate weekly updates, CODEOWNERS, structured issue templates, a pull request checklist, accessibility guidance docs, and Theme Builder compatibility documentation.",
      "Patched CVE-2026-102989 in the site’s TanStack Start dependencies. Cloudflare deployments now check the site, CLI and UI lockfiles before installation.",
    ],
  },
  {
    version: `Neoncite/UI ${previousVersion}`,
    status: "previous release",
    textAccent: "neon-pink",
    dotAccent: "bg-[color:var(--neon-pink)]",
    summary: "Complete Neoncite/UI component, Block, theme, CLI, and package system.",
    changes: [
      "Expanded the registry with the Neoncite Signature family for technical products.",
      "Published 18 application-grade Blocks and five installable dark themes.",
      `Published neoncite@${previousVersion} and @neoncite/ui@${previousVersion} to npm with root and component subpath exports.`,
      "CLI init, add, list, and diff workflows now resolve registry dependencies and rewrite internal imports for consuming projects.",
      "Documentation now covers live previews, installation, APIs, states, accessibility, keyboard behavior, tokens, SSR, RTL, and canonical source.",
      "Added CI checks for registry integrity, generated files, TypeScript, package builds, accessibility and visual regressions.",
    ],
  },
  {
    version: "0.1.0",
    status: "public preview",
    textAccent: "neon-cyan",
    dotAccent: "bg-[color:var(--neon-cyan)]",
    summary: "Initial Neoncite/UI component and registry preview.",
    changes: [
      "Introduced the dark-only OLED surface system and nine-color neon token palette.",
      "Published the initial source-first component registry and Neoncite CLI workflow.",
      "Added the component showcase, Blocks gallery, Theme Builder, and core documentation routes.",
    ],
  },
];

function ChangelogPage() {
  return (
    <div className="min-h-screen bg-[color:var(--surface-0)]">
      <SiteHeader />
      <SiteMain className="mx-auto w-full max-w-[900px] px-4 py-16 md:px-8 md:py-24">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-widest neon-pink">Project</p>
        <h1 className="font-mono text-[40px] font-bold tracking-tighter neon-white md:text-[52px]">
          Changelog
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Release notes for the CLI, UI package, registry and documentation.
        </p>

        <Timeline
          progressive
          aria-label="Release history, newest first"
          className="mt-12 gap-12"
          items={releases.map((release) => ({
            id: release.version,
            icon: <GitCommitHorizontal aria-hidden size={18} className={release.textAccent} />,
            title: (
              <h2 className="font-mono text-lg font-bold tracking-tight text-foreground sm:text-xl">
                {release.version}
              </h2>
            ),
            time: (
              <span className={`uppercase tracking-widest ${release.textAccent}`}>
                {release.status}
              </span>
            ),
            description: (
              <div className="mt-4 rounded-2xl border border-hairline bg-linear-to-b from-surface-2 to-surface-1 p-4 shadow-[var(--rim-light-shadow)] sm:p-6">
                <p className="font-medium text-foreground">{release.summary}</p>
                <ul className="mt-5 space-y-3">
                  {release.changes.map((change) => (
                    <li
                      key={change}
                      className="flex gap-3 text-[13px] leading-relaxed text-zinc-300"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-2 size-1.5 shrink-0 rounded-full ${release.dotAccent}`}
                      />
                      <span className="min-w-0 [overflow-wrap:anywhere]">{change}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ),
          }))}
        />
      </SiteMain>
      <SiteFooter />
    </div>
  );
}
