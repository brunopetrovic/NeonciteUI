# Neoncite/UI catalog and delivery audit

This comparison covers the component names documented by [shadcn/ui at b37b8de](https://github.com/shadcn-ui/ui/tree/b37b8de86abf8da35698ac8a0249118959330ed6/apps/v4/content/docs/components). The union across Radix, Base UI and React Aria has 67 distinct names. The starting Neoncite catalog at 5cd1288 contained 84 items, 50 with matching names. The first expansion at `3cf5c3a` brought the inventory to 101 items. The [Studio collection and design research](ui-landscape.md) followed that expansion. The comparison measures documented component families, not identical props, styling, variants or interchangeable imports. The source registry and npm package are separate from the public release.

## Design decisions

| Reference                                                                                                                                                               | Observed pattern                                         | Neoncite application                                                                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [shadcn/ui](https://github.com/shadcn-ui/ui/tree/b37b8de86abf8da35698ac8a0249118959330ed6/apps/v4/content/docs/components/radix)                                        | Composable parts, usage examples and source installation | Give every new component a registry path, live example and API guidance. Keep EmptyState as a convenience alongside Empty.                               |
| [Material UI](https://github.com/mui/material-ui/blob/d92adf49bb685d0936fa3a76455be62639afa763/docs/data/material/components/table/table.md)                            | Simple table parts and optional interactive features     | Install Table independently of TanStack Table. Preserve Data Table exports for existing callers.                                                         |
| [Radix Primitives](https://github.com/radix-ui/primitives/tree/374bdd06c64aa1bfbf97987a93747c15c8c2fde2/packages/react)                                                 | Direction context and composable dialogs                 | Match the direction dependency already used by the controls. Compose the mobile Sidebar from Sheet and restore focus to its trigger.                     |
| [Headless UI](https://github.com/tailwindlabs/headlessui/blob/eea57cf46fd6767ed1059012f7073b88eb159fba/packages/%40headlessui-react/src/components/listbox/listbox.tsx) | Managed focus, active options and label relationships    | Keep the custom Select and offer a native picker when platform behavior is enough. Use label associations and native form controls in the questionnaire. |

## Coverage

| Area               | Added source installs                                        | Scope                                                                                                                  |
| ------------------ | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Layout and content | direction, empty, item, sidebar, table, typography           | Directional layout, composable placeholders, content rows, desktop rail, mobile sheet, native tables and semantic text |
| Forms and feedback | field, native-select, questionnaire, toast                   | Error announcements, choice controls, optional steps, back navigation and Sonner notifications                         |
| Conversation       | attachment, bubble, marker, message, message-scroller, trace | File states, alignment, boundaries, author and action slots, scroll following, older messages and disclosure           |
| Developer tools    | code-block                                                   | Copy, wrapping, highlighted lines and line numbers. The original code module re-exports CodeBlock.                     |

Large transcripts still need application-level virtualization. Questionnaire supports linear steps and initial answers. Conditional branching and persistence belong to the host app. These components do not provide a chat transport, file upload service or syntax parser.

## Measurements

These figures compare the checkout at `5cd1288` with the expanded catalog at `3cf5c3a` on the same cloud machine. Vite 7.3.6 reports gzip sizes in decimal kB. The core budget uses esbuild and binary KiB, with external libraries excluded.

| Build output                      |    Before |     After |
| --------------------------------- | --------: | --------: |
| Main browser JavaScript entry     | 162.31 kB | 149.83 kB |
| Site stylesheet                   |  18.90 kB |  21.23 kB |
| Button, Input and class utilities |  1.20 KiB |  1.12 KiB |

The first Studio gallery at `b6d4e11` had a 151.39 kB entry, 23.64 kB of CSS and four interactive demos on first load. The expanded catalog at `8617280` contained 150 components, 100 blocks (including five templates) and five themes. That build measured 140.18 kB for the largest browser entry, 27.68 kB for CSS and 1.12 KiB for the same core utilities. The entry is 13.6% smaller than the initial checkout. The stylesheet grew by 8.78 kB.

With Neoncite Motion, the catalog contains 159 components. Compared with `8617280`, the Motion Lab route script decreased from 45.19 to 15.80 kB gzip. This comparison excludes shared dependencies and separately loaded showcase chunks. The main entry increased from 140.18 to 140.50 kB, the stylesheet from 27.68 to 29.55 kB and the core utilities from 1.12 to 1.13 KiB. The build checks a 22 kB budget for the Motion Lab route script.

The homepage reads a small generated inventory. Full block and component catalogs load on the routes that use them. The block gallery starts with lazy images of actual builds. Live mode loads demo modules on demand. Each interactive editor loads its own example on request, and only the custom download button imports the ZIP library. Ordinary downloads are static files.

`npm run build` checks the deployed asset directory for missing archives, stale registry files and missing previews. It also checks gzip budgets of 155 kB for the largest index script and 32 kB for the main stylesheet. These limits leave room for routine updates while catching large accidental imports.

Local font files, the illustration, route modules and optional charting code are separate requests. These numbers measure artifact sizes. They cannot establish a page-load speedup.

The old shared preview module weighed 57.40 kB gzipped. The gallery now renders the first row with the route and requests other demos close to the viewport. In a Chromium development session with an empty browser cache, the initial gallery requested 12 showcase modules at 1280 × 1000 and three at 390 × 920. The questionnaire detail view requested one. Production chunk boundaries may differ.

Run `npm run build` and `npm run check:bundle` to repeat the size checks. Inspect the network panel with a cold cache on the same viewport to compare preview requests.

## What to check on upgrades

- Compare the documented slugs to the reference fixture in tests/docs-coverage.test.mjs. Review each new reference page before expanding the fixture.
- Run `npm run validate:examples` to compile each usage example and its editable version with the same TypeScript options as the docs. The compiler maps the CLI install paths to the canonical components. The clean-room test separately verifies the CLI path rewriting and dependency installation.
- Use npm run build:dist and npm run build:sitemap to refresh all generated paths. Check the registry and package against the canonical source.
- Run the fresh Vite consumer check from outside an ancestor with a node_modules directory. The old Button imported Framer Motion dynamically and caused a consumer compilation failure even when animation was disabled. Button and Badge now use CSS motion-safe variants.
- Inspect network requests on /components. Opening the grid should load previews near the viewport. List mode should avoid mounting demos. Check the charting and table libraries on other routes separately.
- Check keyboard navigation, the reduced-motion preference, mobile widths, and visual baselines with the local fonts. Record production bundle sizes separately from dev-server timings.
