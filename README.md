# Neoncite/UI

**Machined React components for technical products.**

Neoncite/UI is an opinionated, dark-mode-only React component system built around OLED-black surfaces, hardware-inspired rim lighting, nine neon accents, Radix UI primitives, and Tailwind CSS v4. It is designed for developer tools, AI interfaces, observability products, dashboards, and other high-density applications.

[Live site](https://neoncite-ui.thorus.workers.dev/) · [Components](https://neoncite-ui.thorus.workers.dev/components) · [Docs](https://neoncite-ui.thorus.workers.dev/docs/installation) · [Catalog audit](docs/catalog-audit.md) · [UI research](docs/ui-landscape.md) · [Motion Lab source](src/routes/docs.motion.tsx) · [Registry](https://neoncite-ui.thorus.workers.dev/r/index.json)

## Status

Neoncite/UI v0.3.0 is the current public release. [Release notes](https://github.com/brunopetrovic/NeonciteUI/releases/tag/v0.3.0) · [CLI on npm](https://www.npmjs.com/package/neoncite) · [UI on npm](https://www.npmjs.com/package/@neoncite/ui)

Source currently targets v0.3.1. Use a starter ZIP for a complete project with the latest source and matching theme.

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

### Editable components

In a React project with Tailwind CSS v4, use the CLI to install component source.

```bash
npx neoncite@0.3.0 init -y
npx neoncite@0.3.0 add button card dialog
```

The CLI creates `neoncite.json`, installs shared dependencies, scaffolds `cn()` when missing and imports the theme from your global stylesheet. By default, component files go into `src/components/neoncite/`. Internal imports use relative paths. Omit `-y` to choose custom destinations.

For automation, run `npx neoncite@0.3.0 add button -y` to install dependencies without prompting. After `npx neoncite@0.3.0 add theme-ocean`, add `@import "./styles/theme-ocean.css";` immediately after the base `./neoncite.css` import in `src/index.css` or `src/globals.css`. Adjust the relative path if your stylesheet lives elsewhere.

The [live registry](https://neoncite-ui.thorus.workers.dev/r/index.json) tracks `main`. To pin a new project to the v0.3.0 snapshot, pass `--registry https://raw.githubusercontent.com/brunopetrovic/NeonciteUI/v0.3.0/public/r` to `init`. To switch an existing project, edit the `registry` field of `neoncite.json`. The current production URL is `https://neoncite-ui.thorus.workers.dev/r`.

If you are upgrading an existing theme, run the following command and review your overrides. It imports versioned defaults before your existing stylesheet so your local values keep their precedence.

```bash
npx neoncite@0.3.0 init -y --update-theme
```

### Versioned imports

```bash
npm install @neoncite/ui@0.3.0
```

Import the tokens after Tailwind in your global stylesheet.

```css
@import "tailwindcss";
@import "@neoncite/ui/tokens.css";
```

You can now import `Button` from `@neoncite/ui` or `@neoncite/ui/button`. See the [package guide](packages/ui/README.md) for subpaths and optional peers.

### Try an example or a development build

Each component and block page offers a standalone Vite starter ZIP. For an unpublished revision, run the following in a matching repository checkout with the Node version from `.nvmrc`.

```bash
npm ci
npm ci --prefix packages/cli
npm ci --prefix packages/ui
npm run build:dist
npm run build --prefix packages/cli
npm run build --prefix packages/ui
npm pack ./packages/cli
npm pack ./packages/ui
```

Install the resulting tarballs in your app and use the registry URL shown in the preview's installation guide.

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

The [CLI reference](https://neoncite-ui.thorus.workers.dev/docs/cli) covers initialization, theme updates, installation, search and source comparisons. For example, search for dashboards and check a local component against its registry entry.

```bash
npx neoncite@0.3.0 list dashboard --type block --json
npx neoncite@0.3.0 diff button
```

The CLI checks each downloaded file against its SHA-256 digest in the registry metadata before writing or comparing it. Always use a trusted registry.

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
