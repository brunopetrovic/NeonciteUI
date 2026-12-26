# Neoncite/UI

**Machined React components for technical products.**

Neoncite/UI is an opinionated, dark-mode-only React component system built around OLED-black surfaces, hardware-inspired rim lighting, nine neon accents, Radix UI primitives, and Tailwind CSS v4. It is designed for developer tools, AI interfaces, observability products, dashboards, and other high-density applications.

[Live site](https://neoncite-ui.thorus.workers.dev/) · [Components](https://neoncite-ui.thorus.workers.dev/components) · [Docs](https://neoncite-ui.thorus.workers.dev/docs/installation) · [Catalog audit](docs/catalog-audit.md) · [UI research](docs/ui-landscape.md) · [Motion Lab source](src/routes/docs.motion.tsx) · [Registry](https://neoncite-ui.thorus.workers.dev/r/index.json)

## Status

Neoncite/UI v0.2.0 is the current public release. Source currently targets v0.3.0, which has not yet been published to npm or tagged as a GitHub release. Browse the [generated registry](public/r/index.json) for the current inventory of UI components, blocks, and themes. APIs and installation behavior remain under active development.

> Neoncite/UI is intentionally dark-mode only. The current source responds to `prefers-contrast: more` by strengthening hairlines and muted text and reducing decorative glows. Check the [accessibility guide](https://neoncite-ui.thorus.workers.dev/docs/accessibility) if your project requires light mode or a dedicated high-contrast theme.

## Design principles

- **Dark-only by design.** Neoncite does not ship a light theme.
- **OLED surface hierarchy.** Pure black and near-black semantic surfaces keep dense interfaces legible.
- **Machined lighting.** Hairlines, recessed surfaces, rim-light shadows, and restrained glow create the hardware-inspired identity.
- **Nine neon accents.** Pink, cyan, blue, yellow, orange, green, purple, red, and lime are exposed through design tokens.
- **Source ownership.** The CLI installs component source into your project from a shadcn-style registry.
- **Accessible foundations.** Interactive primitives use Radix where appropriate and are expected to preserve keyboard/focus semantics; accessibility is validated continuously rather than treated as a blanket claim.

## Requirements

- React 18 or 19
- Tailwind CSS v4
- TypeScript recommended

Installed Neoncite components use relative imports for their internal component dependencies and for the generated `cn()` utility, so the source itself does not require a project-specific `@/` alias to compile.

## Peer Dependencies

The direct-consumption package and registry use peers to keep framework and heavyweight optional features out of the core dependency graph:

- `react >=18.0.0`
- `react-dom >=18.0.0`
- `tailwindcss >=4.0.0`
- Button and Badge use CSS for optional press feedback and respect reduced motion without a JavaScript animation dependency.
- `recharts >=2.0.0` — required only when installing chart components that actually import Recharts. Registry metadata installs it automatically for those items.

Starting with v0.3.0, Framer Motion and Recharts are optional peers of `@neoncite/ui`. Import chart components from `@neoncite/ui/chart` with Recharts installed. The root entry supports Button and other core imports without either package. The v0.2.0 package installs both dependencies.

## Browser Support

Neoncite/UI targets current evergreen browsers:

- Chrome / Edge 110+
- Firefox 115+
- Safari 16.4+
- Internet Explorer 11 is not supported; the system relies extensively on CSS custom properties and modern CSS.

Several components use `backdrop-filter`. Firefox support landed well before the documented Firefox 115 minimum (the feature was unavailable without a flag before Firefox 103), so Firefox 115+ is the supported baseline.

## Try a project

Open a component and choose **Customize** to change its example, copy the resulting TSX, or download a starter with your settings. To try a complete workflow, open **Blocks → Template**, choose a design and select **Download starter**. Each archive contains a Vite app, local React source, styles and a package manifest. Extract it and run `npm install` and `npm run dev` from its root using Node 22.13 or later. Run `npm run build` for a type check and production build. Templates use sample data and local interactions. Connect your own persistence, authentication and service integrations.

## Neoncite Motion

Open **Motion** in the top navigation or visit `/docs/motion`. Select a recipe, tune stiffness, damping, mass and duration, then press Play. Scrub the timeline with the arrow keys. Use **Copy link** to share the selected recipe and spring settings. Speed and loop affect playback only.

- **React** exports a self-contained TSX example with inline CSS. The spring is sampled when you edit it. The exported example needs no runtime motion library.
- **CSS** exports the keyframes, timing curve and class. For staggered children, set the zero-based `--index` custom property on each child.
- **AI prompt** describes the motion with the current physics settings.

Hold **Pressed surface** with the pointer or Space to feel the compression. In **State morph**, choose **Simulate next failure**, activate the demo and retry. The site validates a read-only registry response. The copied example accepts an async action and an abort signal. No deployment occurs in the demo.

**Motion Control** pairs a labeled play/pause button with a controlled animation. The [example](src/registry/showcases/motion-control.tsx) shows how to share playback state with a set of animated layers. Use `observeMotion` for custom visibility handling. The [data table](src/registry/ui/data-table.tsx) and [sprint board](src/components/blocks/SprintStudio.tsx) demonstrate `useLayoutMotion` for stable, keyed rows and cards.

For a timeline that follows native scrolling, pass `progressive` to [Timeline](src/registry/showcases/timeline.tsx). Only the rail animates. To keep table reordering instant, set `animateRows={false}`. To disable the default light sweep on primary buttons, set `animated={false}`.

The timeline follows the system motion preference immediately. With reduced motion enabled, you can still edit and export a recipe. The output follows the recipient's system setting. Browsers without CSS `linear()` use an ease-out fallback. Supported browsers animate page changes and carry catalog titles into detail views using native view transitions. Filtering and in-page links stay instant.

Use the gallery below the editor to test and install individual components. Continuous background effects start paused. Particle Field and Distortion Grid listen to the pointer on their parent while playing. Place decorative layers inside a positioned container and keep text and controls on top.

## Installation

### Current source (v0.3.0)

**Use the starter ZIP on any component or block page** for a complete project with matching source and theme. The [live registry](https://neoncite-ui.thorus.workers.dev/r/index.json) tracks deployments of `main`. npm releases have their own schedule. The published v0.2.0 CLI bundles an older theme even when you point it at the live registry.

For an existing app, build the CLI from the same NeonciteUI revision as the site you are using. Run these commands in the repository root.

```bash
npm ci --prefix packages/cli
npm run build --prefix packages/cli
npm pack ./packages/cli
```

Copy `neoncite-0.3.0.tgz` to your app root. Run the following in your app. For a pull request preview, use the registry URL shown on that preview’s **Docs → Installation** page.

```bash
npm install --save-dev ./neoncite-0.3.0.tgz
npx --no-install neoncite@0.3.0 init -y --registry https://neoncite-ui.thorus.workers.dev/r
npx --no-install neoncite@0.3.0 add button card dialog
```

For a project with an existing `neoncite.json`, set its `registry` field to the same URL. The source CLI stops on a conflicting URL or invalid config. New configs point to the [project schema](public/neoncite.schema.json). To upgrade an older theme after installing the matching CLI, run the following in place of the init step above.

```bash
npx --no-install neoncite@0.3.0 init -y --update-theme
```

This imports `neoncite-0.3.0.css` before your existing `neoncite.css` in the global stylesheet. It fills in missing tokens while leaving your file intact. Check any old values you want to replace because local overrides still win.

If your older stylesheet imports Google Fonts, move that external import to the top of your app stylesheet, before Tailwind, to avoid a CSS import-order warning.

For a versioned UI dependency, build the local package in the NeonciteUI checkout.

```bash
npm ci --prefix packages/ui
npm run build:package
npm run build --prefix packages/ui
npm pack ./packages/ui
```

Copy `neoncite-ui-0.3.0.tgz` into your app root, run `npm install ./neoncite-ui-0.3.0.tgz` and follow the [Tailwind setup](packages/ui/README.md#design-tokens).

### Published release (v0.2.0)

For the [v0.2.0 release](https://github.com/brunopetrovic/NeonciteUI/releases/tag/v0.2.0), pair the published CLI with the registry from that Git tag. Its built-in default points to an old Worker address. If `neoncite.json` already exists, change its `registry` field directly.

```bash
npx neoncite@0.2.0 init -y --registry https://raw.githubusercontent.com/brunopetrovic/NeonciteUI/v0.2.0/public/r
npx neoncite@0.2.0 add button card dialog
```

Initialization creates `neoncite.json`, scaffolds the shared `cn()` utility when missing, installs utility dependencies and imports the Neoncite theme from a detected global Tailwind v4 stylesheet. With the default configuration, installed components live in `src/components/neoncite/`. The CLI uses relative paths for internal imports.

For a versioned dependency, run `npm install @neoncite/ui@0.2.0` and follow the [v0.2.0 package instructions](https://github.com/brunopetrovic/NeonciteUI/blob/v0.2.0/packages/ui/README.md).

## Usage

If your app already has the common `@/` alias, you can import components like this:

```tsx
import { Button } from "@/components/neoncite/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/neoncite/card";

export function DashboardWidget() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>System Telemetry</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Real-time node cluster monitoring initialized.
        </p>
        <Button variant="neon" size="sm">
          Run diagnostics
        </Button>
      </CardContent>
    </Card>
  );
}
```

Otherwise, import from the component path relative to your application source as you would any local module.

## CLI

The published v0.2.0 CLI supports `init`, `add`, `list`, `diff` and `--version`. To inspect that release, use `npx neoncite@0.2.0 list --registry https://raw.githubusercontent.com/brunopetrovic/NeonciteUI/v0.2.0/public/r`.

The v0.3.0 source CLI adds project-aware search (`list [query] --type ui|block|theme --json`), `init --update-theme` and SHA-256 integrity checks. It verifies each downloaded file against its registry metadata before writing or comparing the file. The published v0.2.0 CLI does not perform that integrity check. Always use a trusted registry.

## Registry and generated artifacts

Canonical component source lives in `src/registry/ui`. Registry JSON and the direct-consumption `@neoncite/ui` package are generated/validated against that source.

Useful repository checks:

```bash
npm run validate:registry
npm run validate:generated
npm run validate
```

`validate:registry` verifies that component imports are represented by `dependencies` or `registryDependencies` and enforces registry motion/token rules. `validate:generated` detects drift between canonical source and generated registry/package/SEO output.

The core Button + Input + `cn()` bundle has a CI budget of **<20 KiB gzipped**. Use `npm run check:bundle` for the enforceable core budget and `npm run build:analyze` for a full production visualization.

### Editing the examples

Edit component examples in `src/registry/showcases` alongside the controls in `scripts/playground-controls.mjs`. Run `npm run validate:examples` to check the example and generated code. Run `npm run build:dist` to regenerate the registry, package sources and ZIP downloads. Each build checks that every archive includes its local imports and declares its external dependencies.

To refresh a block thumbnail, start the dev server on port 4173 and run `node scripts/capture-blocks.mjs sprint-studio` with the relevant slug. Set `PREVIEW_ORIGIN` for another local port. Omitting slugs refreshes the whole gallery. Review and commit changed images under `public/previews`. Archives under `public/starters` are generated during the build.

## Project structure

```text
packages/
  cli/                 Neoncite CLI
  ui/                  Direct-consumption package and canonical token stylesheet
src/
  components/          Documentation/showcase components and Blocks
  registry/ui/         Canonical component implementations
  registry/items.json  Registry metadata
  routes/              TanStack Start routes and documentation
scripts/
  build-registry.mjs
  build-package.mjs
  build-cli-theme.mjs
  build-sitemap.mjs
  validate-registry-deps.mjs
public/r/               Generated public registry JSON
```

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidance and [SECURITY.md](SECURITY.md) for vulnerability reporting. [RELEASING.md](RELEASING.md) covers Cloudflare deployment, package verification and publication. General support guidance is in [SUPPORT.md](SUPPORT.md).

## License

MIT © 2026 Bruno Petrovic. See [LICENSE](LICENSE).
