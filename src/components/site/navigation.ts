export const pages = {
  home: { to: "/", label: "Home" },
  docs: { to: "/docs", label: "Documentation" },
  components: { to: "/components", label: "Components" },
  blocks: { to: "/blocks", label: "Blocks" },
  motion: { to: "/docs/motion", label: "Motion Lab" },
  themes: { to: "/themes", label: "Themes" },
  changelog: { to: "/changelog", label: "Changelog" },
  installation: { to: "/docs/installation", label: "Installation" },
  accessibility: { to: "/docs/accessibility", label: "Accessibility" },
  cli: { to: "/docs/cli", label: "CLI Reference" },
  theming: { to: "/docs/theming", label: "Theming" },
} as const;

type MenuLink = { to: (typeof pages)[keyof typeof pages]["to"]; label: string };

export const primaryLinks: MenuLink[] = [
  { ...pages.docs, label: "Docs" },
  pages.components,
  pages.blocks,
  { ...pages.motion, label: "Motion" },
  pages.themes,
  pages.changelog,
];

export const docSections: { label: string; items: MenuLink[] }[] = [
  {
    label: "Getting started",
    items: [
      { ...pages.docs, label: "Overview" },
      pages.installation,
      { ...pages.cli, label: "CLI" },
    ],
  },
  {
    label: "Foundations",
    items: [
      pages.theming,
      pages.motion,
      { ...pages.themes, label: "Theme Builder" },
      pages.accessibility,
    ],
  },
  {
    label: "Project",
    items: [pages.blocks, pages.changelog],
  },
];
