# neoncite

Install editable Neoncite/UI components, blocks and themes into a React project with Tailwind CSS v4. The CLI writes source files into your project and installs their dependencies.

## Get started

Run these commands from your application root with a supported Node.js LTS version.

```bash
npx neoncite@0.3.0 init -y
npx neoncite@0.3.0 add button card dialog
```

Omit `-y` to choose where to put components and utilities. The project configuration lives in `neoncite.json`. By default, the CLI downloads source from the [live registry](https://neoncite-ui.thorus.workers.dev/r/index.json). To pin a new project to the same snapshot as the CLI, run `npx neoncite@0.3.0 init -y --registry https://raw.githubusercontent.com/brunopetrovic/NeonciteUI/v0.3.0/public/r`. For an existing project, change the `registry` field in `neoncite.json`.

## Explore and update

```bash
npx neoncite@0.3.0 list
npx neoncite@0.3.0 list dashboard --type block
npx neoncite@0.3.0 diff button
npx neoncite@0.3.0 init -y --update-theme
```

Inspect changes before replacing files you have edited. The theme update loads missing defaults before your existing stylesheet so your overrides keep their precedence.

See the [component catalog](https://neoncite-ui.thorus.workers.dev/components) and [CLI reference](https://neoncite-ui.thorus.workers.dev/docs/cli).
