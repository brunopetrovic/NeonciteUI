# @neoncite/ui

Neoncite/UI is a dark-only, source-first React component system for technical products, built with Radix UI foundations and Tailwind CSS v4.

> For a preview, download the starter ZIP on a component or block page to get source and styles from the same revision. This package supports versioned imports.

## Install

For the public npm release, run the following in your app.

```bash
npm install @neoncite/ui
```

For the v0.3.0 preview, [build the matching package from source](https://github.com/brunopetrovic/NeonciteUI#installation) and install the local tarball with `npm install ./neoncite-ui-0.3.0.tgz`.

Requirements:

- React 18+
- React DOM 18+
- Tailwind CSS v4

Framer Motion and Recharts are optional peers. For charts, install `recharts` and use the chart subpath. Chart exports are intentionally separate from the root module so server rendering a Button works without Recharts.

```tsx
import { ChartContainer } from "@neoncite/ui/chart";
```

## Design tokens

Use your application's Tailwind CSS v4 integration. Keep the Tailwind entry first in your global stylesheet so it scans your app. Then import the Neoncite tokens once.

```css
@import "tailwindcss";
@import "@neoncite/ui/tokens.css";
```

The package registers its own component source with Tailwind. If your application uses `source(none)`, explicitly register your app directories using `@source`.

The token layer includes the OLED surface hierarchy, nine neon accents, semantic foregrounds, hairlines, glows, shadows, reduced-motion behavior, contrast adjustments, and Tailwind v4 `@theme` mappings.

## Usage

```tsx
import { Button, Card, CardContent, CardHeader, CardTitle } from "@neoncite/ui";

export function ClusterCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Cluster Status</CardTitle>
      </CardHeader>
      <CardContent>
        <Button variant="neon">Run diagnostics</Button>
      </CardContent>
    </Card>
  );
}
```

Individual component subpaths are also exported:

```tsx
import { Button } from "@neoncite/ui/button";
import { Terminal } from "@neoncite/ui/terminal";
import { TelemetryPanel } from "@neoncite/ui/telemetry-panel";
```

## Package surface

The package is generated from the same canonical component source used by the Neoncite registry. It includes core primitives, forms, navigation, data-display components, overlays, feedback components, and the Neoncite Signature family for terminals, telemetry, diagnostics, infrastructure status, and observability interfaces.

For the complete live inventory and component documentation, use the Neoncite documentation site or the registry index rather than relying on a manually maintained count in this README.

## Source-first installation

For editable component files, follow the [installation guide](https://github.com/brunopetrovic/NeonciteUI#installation) for the corresponding release. The v0.3.0 source CLI verifies registry file digests. The v0.2.0 CLI lacks this check and bundles the older theme.

## License

MIT
