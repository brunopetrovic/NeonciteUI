# neoncite

Install editable Neoncite/UI components, blocks and themes into a React project with Tailwind CSS v4. The CLI writes source files into your project and installs their dependencies.

## Get started

Run these commands from your application root with a supported Node.js LTS version.

```bash
npx neoncite init -y
npx neoncite add button card dialog
```

Omit `-y` to choose where to put components and utilities. The project configuration lives in `neoncite.json`.

## Explore and update

```bash
npx neoncite list
npx neoncite list dashboard --type block
npx neoncite diff button
npx neoncite init -y --update-theme
```

Inspect changes before replacing files you have edited. The theme update loads missing defaults before your existing stylesheet so your overrides keep their precedence.

See the [component catalog](https://neoncite-ui.thorus.workers.dev/components) and [CLI reference](https://neoncite-ui.thorus.workers.dev/docs/cli).
