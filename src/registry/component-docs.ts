import type { RegistryItem } from "@/registry";

export interface PropDoc {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export interface KeyboardDoc {
  key: string;
  behavior: string;
}

export interface ComponentDocs {
  props: PropDoc[];
  states: string[];
  keyboard: KeyboardDoc[];
  accessibility: string[];
  composition: string[];
  tokens: string[];
  ssr: string;
  rtl: string;
}

const interactiveKeys: KeyboardDoc[] = [
  {
    key: "Tab / Shift+Tab",
    behavior: "Moves focus through interactive controls in document order.",
  },
  {
    key: "Enter / Space",
    behavior: "Activates the focused control when supported by its native or primitive semantics.",
  },
];

const radixKeys: KeyboardDoc[] = [
  ...interactiveKeys,
  {
    key: "Escape",
    behavior:
      "Closes dismissible overlay content and restores focus when the underlying Radix primitive supports it.",
  },
  {
    key: "Arrow keys",
    behavior:
      "Moves within composite widgets such as menus, radio groups, tabs, navigation, and selectable lists where defined by the primitive.",
  },
];

const nativeProps: PropDoc[] = [
  {
    name: "className",
    type: "string",
    description: "Extends the Neoncite classes without replacing semantic behavior.",
  },
];

const reference: Record<
  string,
  { props: PropDoc[]; guidance: string; states?: string[]; keyboard?: KeyboardDoc[] }
> = {
  "glow-field": {
    props: [
      { name: "density", type: "number", description: "Render 4 to 64 contours. Defaults to 22." },
      {
        name: "variant",
        type: '"spectrum" | "ice" | "ember"',
        description: "Select a palette from the neon tokens.",
      },
    ],
    guidance:
      "Place this decorative SVG inside a relatively positioned container. Check contrast when placing copy on top.",
    states: ["spectrum", "ice", "ember"],
  },
  "border-beam": {
    props: [
      { name: "duration", type: "number", description: "Seconds per rotation. Defaults to three." },
      { name: "reverse", type: "boolean", description: "Reverse the travel direction." },
      { name: "repeat", type: "boolean", description: "Loop until disabled. Off by default." },
    ],
    guidance:
      "Use a rounded, relatively positioned parent. Supply a pause control for ongoing motion and avoid using animation as the only status cue.",
    states: ["stationary", "rotating", "reduced motion"],
  },
  "spotlight-card": {
    props: [
      {
        name: "radius",
        type: "number",
        description: "Radius of the light in pixels. Defaults to 240.",
      },
      {
        name: "children",
        type: "ReactNode",
        description: "Card content, including links or buttons.",
      },
    ],
    guidance:
      "Use real interactive children. The light is decorative and remains centered near the heading on touch devices.",
    states: ["resting", "pointer tracking", "focus within"],
  },
  "gradient-text": {
    props: [
      {
        name: "variant",
        type: '"prism" | "solar" | "polar"',
        description: "Choose a set of three gradient stops.",
      },
      { name: "children", type: "ReactNode", description: "Provide readable text." },
    ],
    guidance:
      "Use on dark surfaces with large, bold type. Keep a semantic heading or paragraph around the span.",
    states: ["default", "hover", "forced colors"],
  },
  "text-reveal": {
    props: [
      { name: "text", type: "string", description: "Complete phrase to reveal." },
      {
        name: "stagger",
        type: "number",
        description: "Milliseconds between words, with the final delay capped at 900 ms.",
      },
    ],
    guidance:
      "Render short phrases inside a heading. Assistive technology reads the complete phrase immediately. Reduced motion shows every word at once.",
    states: ["entering", "visible", "reduced motion"],
  },
  "number-roll": {
    props: [
      { name: "value", type: "number", description: "Number to display." },
      { name: "locale", type: "string", description: "Intl locale, defaulting to en-US." },
      {
        name: "options",
        type: "Intl.NumberFormatOptions",
        description: "Customize rounding, units, currency and separators.",
      },
    ],
    guidance:
      "Use tabular numerals. A single formatted string is exposed to assistive technology. Non-ASCII digits remain static. Set the same locale and options on the server and client.",
    states: ["static", "updating", "reduced motion"],
  },
  "segmented-control": {
    props: [
      { name: "label", type: "string", description: "Accessible group name." },
      {
        name: "options",
        type: "{ value: string; label: string; disabled?: boolean }[]",
        description: "A short list of choices.",
      },
      {
        name: "value / defaultValue",
        type: "string",
        description: "Set a controlled or initial selection.",
      },
      { name: "name", type: "string", description: "Field name for form submission." },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        description: "Called on selection.",
      },
      { name: "disabled", type: "boolean", description: "Disable the entire group." },
    ],
    guidance:
      "Use a concise group label and distinct option values. The native radio group submits its selected value when included in a form.",
    states: ["selected", "unselected", "focus visible", "disabled"],
    keyboard: [
      { key: "Tab", behavior: "Focus the checked option or enter the group." },
      { key: "Arrow keys", behavior: "Select another enabled option." },
      { key: "Space", behavior: "Check the focused option." },
    ],
  },
  "action-dock": {
    props: [
      { name: "label", type: "string", description: "Name the group of related actions." },
      {
        name: "actions",
        type: "{ label: string; icon: ReactNode; onClick: MouseEventHandler; pressed?: boolean; disabled?: boolean }[]",
        description: "Provide the icon, accessible name, handler and state for each action.",
      },
    ],
    guidance:
      "Use unique action labels. Pass pressed only for toggles. Keep essential destinations visible outside the dock on narrow touch displays.",
    states: ["default", "hover", "focus visible", "pressed", "disabled"],
    keyboard: [
      { key: "Tab / Shift+Tab", behavior: "Move through enabled actions." },
      { key: "Space / Enter", behavior: "Activate an action." },
      { key: "Escape", behavior: "Dismiss a tooltip." },
    ],
  },
  "compare-slider": {
    props: [
      { name: "label", type: "string", description: "Name the comparison." },
      {
        name: "before / after",
        type: "ReactNode",
        description: "Non-interactive content on each side.",
      },
      {
        name: "value / defaultValue",
        type: "number",
        description: "Controlled or initial percentage of the before layer, default 50.",
      },
      {
        name: "onValueChange",
        type: "(value: number) => void",
        description: "Called when the position changes.",
      },
      { name: "disabled", type: "boolean", description: "Prevent adjustments." },
    ],
    guidance:
      "Use decorative, non-interactive layers of matching dimensions. Give the range a descriptive label and explain the visual differences nearby. The divider uses physical left and right in all locales.",
    states: ["split", "before", "after", "disabled"],
    keyboard: [
      { key: "Arrow keys", behavior: "Adjust the split by a percentage point." },
      { key: "Home / End", behavior: "Show the complete after or before layer." },
    ],
  },
  "orbit-map": {
    props: [
      { name: "label", type: "string", description: "Short central service name." },
      {
        name: "nodes",
        type: "string[]",
        description: "Peer labels, ordered clockwise from the top.",
      },
    ],
    guidance:
      "Use up to eight short identifiers in the visual. The image name includes all node labels. Supply a separate list for detailed descriptions.",
    states: ["hub only", "connected"],
  },
  "activity-heatmap": {
    props: [
      { name: "label", type: "string", description: "Name of the measured activity." },
      {
        name: "data",
        type: "{ label: string; value: number }[]",
        description: "Chronological, finite nonnegative samples.",
      },
      { name: "rows", type: "number", description: "Entries per column. Defaults to seven." },
      {
        name: "onSelect",
        type: "(index: number) => void",
        description: "Called when a cell is activated.",
      },
    ],
    guidance:
      "Order entries chronologically from the top of the first column. Use descriptive date labels. Columns progress left to right across locales. The readout shows the selected value independently of color.",
    states: ["empty", "quiet", "active", "selected", "focused"],
    keyboard: [
      { key: "Tab", behavior: "Enter the heatmap at the selected reading." },
      { key: "Arrow keys", behavior: "Move focus to another cell." },
      { key: "Home / End", behavior: "Focus the first or last cell." },
      { key: "Enter / Space", behavior: "Select a reading." },
    ],
  },
  "radial-breakdown": {
    props: [
      { name: "label", type: "string", description: "Name of the total." },
      {
        name: "data",
        type: "{ label: string; value: number; color?: string }[]",
        description:
          "Named segments with optional CSS colors. Negative and invalid amounts count as zero.",
      },
    ],
    guidance:
      "Give categories unique labels. Buttons include the exact counts and percentages. Activate a selection again to return to the total.",
    states: ["empty", "total", "selected", "focused"],
    keyboard: [
      { key: "Tab / Shift+Tab", behavior: "Focus a category in the legend." },
      { key: "Enter / Space", behavior: "Show a category or restore the total." },
    ],
  },
  slider: {
    props: [
      {
        name: "value / defaultValue",
        type: "number[]",
        description: "Pass one number for each thumb. Use value for controlled sliders.",
      },
      {
        name: "min / max / step",
        type: "number",
        description: "Set the lower bound, upper bound and keyboard increment.",
      },
      {
        name: "onValueChange",
        type: "(values: number[]) => void",
        description: "Receives the ordered values as a thumb moves.",
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: "horizontal",
        description: "Choose a track direction.",
      },
    ],
    guidance:
      "Name the slider with aria-label. Tab between thumbs, adjust with arrow keys and jump to a bound with Home or End.",
  },
  field: {
    props: [
      {
        name: "orientation",
        type: "vertical | horizontal | responsive",
        description: "Choose the control layout.",
      },
      {
        name: "errors",
        type: "Array<{ message?: string }>",
        description: "FieldError announces unique messages.",
      },
    ],
    guidance:
      "Connect FieldLabel with htmlFor and reference help and error IDs using aria-describedby.",
  },
  "native-select": {
    props: [
      {
        name: "multiple",
        type: "boolean",
        description: "Allow multiple choices.",
      },
      {
        name: "size",
        type: "number",
        description: "Number of visible rows in list mode.",
      },
    ],
    guidance: "Use a visible label. Native option navigation and typeahead depend on the platform.",
  },
  direction: {
    props: [
      {
        name: "dir",
        type: "ltr | rtl",
        description: "Set the direction inherited by descendants.",
      },
    ],
    guidance: "Use logical spacing and set lang separately for localized content.",
  },
  empty: {
    props: [
      {
        name: "children",
        type: "ReactNode",
        description: "Combine EmptyHeader, EmptyMedia and EmptyContent.",
      },
    ],
    guidance: "Use a heading at the appropriate level and explain how to add the first item.",
  },
  item: {
    props: [
      {
        name: "asChild",
        type: "boolean",
        description: "Pass layout to one link or native control.",
      },
      {
        name: "variant",
        type: "outline | muted | plain",
        description: "Choose a surface.",
      },
    ],
    guidance: "Keep secondary actions outside interactive links.",
  },
  table: {
    props: [
      {
        name: "children",
        type: "ReactNode",
        description: "Structure rows with TableHeader, TableBody and TableFooter.",
      },
      {
        name: "scope",
        type: "row | col",
        description: "Link a TableHead to its data cells.",
      },
    ],
    guidance: "Describe the data with TableCaption and give each column a scoped header.",
  },
  typography: {
    props: [
      {
        name: "as",
        type: "h1\u2026h4 | p | blockquote | code | ul | ol | small | span",
        description: "Choose a semantic element and its type treatment.",
      },
    ],
    guidance: "Match heading levels to the document outline.",
  },
  "code-block": {
    props: [
      {
        name: "code",
        type: "string",
        description: "Source copied without line numbers.",
      },
      {
        name: "highlight",
        type: "number[]",
        description: "Highlight lines relative to startLine.",
      },
      {
        name: "wrap",
        type: "boolean",
        description: "Wrap long lines instead of scrolling.",
      },
      {
        name: "filename",
        type: "string",
        description: "Accessible title in the toolbar.",
      },
    ],
    guidance: "Use descriptive filenames. Tab into a long snippet to scroll with the keyboard.",
  },
  attachment: {
    props: [
      {
        name: "name",
        type: "string",
        description: "File name and action label.",
      },
      {
        name: "progress",
        type: "number",
        description: "Upload percentage from 0 to 100.",
      },
      { name: "error", type: "string", description: "Announce a failure." },
      { name: "onRemove", type: "() => void", description: "Enable removal." },
    ],
    guidance: "Provide alternative text for informative thumbnails.",
  },
  bubble: {
    props: [
      {
        name: "align",
        type: "start | end",
        description: "Position on the logical message axis.",
      },
      {
        name: "variant",
        type: "default | accent | quiet",
        description: "Set emphasis.",
      },
    ],
    guidance: "Name the sender in context and give reaction buttons descriptive names.",
  },
  marker: {
    props: [
      {
        name: "variant",
        type: "separator | status | bordered",
        description: "Use status for live announcements only.",
      },
    ],
    guidance: "Keep repeated separators silent. Use status sparingly.",
  },
  message: {
    props: [
      {
        name: "align",
        type: "start | end",
        description: "Place the avatar and content at either edge.",
      },
    ],
    guidance: "Use a visible author and a readable timestamp.",
  },
  "message-scroller": {
    props: [
      {
        name: "initialPosition",
        type: "start | end",
        description: "Choose the initial scroll edge.",
      },
      {
        name: "onLoadEarlier",
        type: "() => Promise<void>",
        description: "Prepend earlier turns before resolving.",
      },
      {
        name: "ref",
        type: "MessageScrollerHandle",
        description: "Jump to an element by ID or to the latest reply.",
      },
    ],
    guidance:
      "Name the log, provide stable message IDs and avoid announcing partial tokens repeatedly.",
  },
  trace: {
    props: [
      {
        name: "label",
        type: "ReactNode",
        description: "Summary of the operation.",
      },
      {
        name: "status",
        type: "pending | running | complete | failed",
        description: "Show a text status.",
      },
      {
        name: "open",
        type: "boolean",
        description: "Control the native disclosure.",
      },
    ],
    guidance: "Tab to a summary and press Space or Enter to inspect a step.",
  },
  questionnaire: {
    props: [
      {
        name: "questions",
        type: "Question[]",
        description: "Supply stable unique IDs and text, single or multiple types.",
      },
      {
        name: "initialAnswers",
        type: "Record<string, string[]>",
        description: "Restore answers on mount.",
      },
      {
        name: "onComplete",
        type: "(answers) => void",
        description: "Receive responses keyed by question ID.",
      },
    ],
    guidance: "Use unique option labels. Focus moves to the new legend when the step changes.",
  },
  sidebar: {
    props: [
      {
        name: "defaultOpen",
        type: "boolean",
        description: "Initial desktop visibility on SidebarProvider.",
      },
      {
        name: "open",
        type: "boolean",
        description: "Control desktop visibility.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Observe desktop changes.",
      },
      {
        name: "side",
        type: "left | right",
        description: "Placement of the rail and sheet.",
      },
    ],
    guidance:
      "Place SidebarTrigger outside Sidebar. On small screens Escape closes the modal sheet and restores focus.",
  },
  toast: {
    props: [
      {
        name: "toast",
        type: "({title, description, variant, action, duration}) => id",
        description: "Show default, success or destructive feedback.",
      },
      {
        name: "dismiss",
        type: "(id?) => void",
        description: "Close a notification by ID or dismiss all.",
      },
    ],
    guidance:
      "Mount Toaster once in the application shell. Keep important information in the page too.",
  },
};
const componentSpecific: Record<string, PropDoc[]> = {
  combobox: [
    {
      name: "options",
      type: "ComboboxOption[]",
      description: "Searchable value/label options.",
    },
    {
      name: "value",
      type: "string",
      description: "Controlled selected value.",
    },
    {
      name: "defaultValue",
      type: "string",
      default: '""',
      description: "Initial uncontrolled value.",
    },
    {
      name: "onValueChange",
      type: "(value: string) => void",
      description: "Called when an option is selected.",
    },
  ],
  "date-picker": [
    {
      name: "value",
      type: "Date | undefined",
      description: "Controlled selected date.",
    },
    {
      name: "defaultValue",
      type: "Date | undefined",
      description: "Initial uncontrolled date.",
    },
    {
      name: "onValueChange",
      type: "(date?: Date) => void",
      description: "Called when the selected date changes.",
    },
  ],
  "file-upload": [
    {
      name: "onFilesChange",
      type: "(files: File[]) => void",
      description: "Receives selected or dropped files.",
    },
    {
      name: "accept",
      type: "string",
      description: "Native file accept filter.",
    },
    {
      name: "multiple",
      type: "boolean",
      default: "false",
      description: "Allows multiple file selection.",
    },
  ],
  gauge: [
    { name: "value", type: "number", description: "Current meter value." },
    {
      name: "min",
      type: "number",
      default: "0",
      description: "Minimum meter value.",
    },
    {
      name: "max",
      type: "number",
      default: "100",
      description: "Maximum meter value.",
    },
    {
      name: "accent",
      type: "string",
      default: "var(--neon-cyan)",
      description: "CSS color used for the active arc.",
    },
  ],
  "log-viewer": [
    {
      name: "entries",
      type: "LogEntry[]",
      description: "Ordered log records with timestamp, severity, source, and message.",
    },
    {
      name: "compact",
      type: "boolean",
      default: "false",
      description: "Uses denser row spacing and typography.",
    },
  ],
  "resource-meter": [
    { name: "value", type: "number", description: "Current resource usage." },
    {
      name: "max",
      type: "number",
      default: "100",
      description: "Maximum value used to calculate utilization.",
    },
  ],
  "sparkline-metric": [
    {
      name: "data",
      type: "number[]",
      description: "Ordered values used to draw the inline trend line.",
    },
    {
      name: "value",
      type: "ReactNode",
      description: "Primary displayed metric.",
    },
  ],
  "tree-view": [
    {
      name: "nodes",
      type: "TreeNode[]",
      description: "Hierarchical tree node model.",
    },
    {
      name: "selectedId",
      type: "string",
      description: "Externally selected node identifier.",
    },
    {
      name: "defaultExpanded",
      type: "string[]",
      default: "[]",
      description: "Node IDs expanded on first render.",
    },
  ],
  "number-field": [
    { name: "value", type: "number", description: "Controlled numeric value." },
    {
      name: "defaultValue",
      type: "number",
      default: "0",
      description: "Initial uncontrolled value.",
    },
    {
      name: "onValueChange",
      type: "(value: number) => void",
      description: "Called after a bounded value change.",
    },
    {
      name: "step",
      type: "number",
      default: "1",
      description: "Increment/decrement amount.",
    },
  ],
  "status-led": [
    {
      name: "status",
      type: '"online" | "warning" | "error" | "info" | "idle"',
      default: '"idle"',
      description: "Semantic status color.",
    },
    {
      name: "pulse",
      type: "boolean",
      default: "false",
      description: "Adds non-essential pulse animation with reduced-motion fallback.",
    },
  ],
  terminal: [
    {
      name: "title",
      type: "ReactNode",
      default: '"terminal"',
      description: "Window label shown in the terminal chrome.",
    },
    {
      name: "status",
      type: "ReactNode",
      description: "Optional right-aligned runtime status.",
    },
  ],
};

const stateByCategory: Record<RegistryItem["category"], string[]> = {
  primitives: ["default", "hover", "focus-visible", "disabled where supported"],
  form: [
    "default",
    "hover",
    "focus-visible",
    "disabled",
    "selected/checked/open where applicable",
    "invalid when composed with validation",
  ],
  data: ["default", "empty", "loading when composed", "selected/active where applicable"],
  overlay: [
    "closed",
    "opening",
    "open",
    "closing",
    "focus-visible",
    "disabled trigger where applicable",
  ],
  feedback: ["default", "semantic status variants", "reduced-motion where animated"],
  neoncite: [
    "default",
    "semantic health/status variants where applicable",
    "loading/live data where composed",
  ],
};

export function getComponentDocs(item: RegistryItem): ComponentDocs {
  const radixBacked = item.dependencies.some((dependency) => dependency.startsWith("@radix-ui/"));
  const interactive =
    item.category === "form" ||
    item.category === "overlay" ||
    radixBacked ||
    ["attachment", "toast", "trace", "message-scroller", "code-block"].includes(item.slug);
  const props: PropDoc[] = [
    ...nativeProps,
    ...(reference[item.slug]?.props ?? componentSpecific[item.slug] ?? []),
    {
      name: "…native / primitive props",
      type: "varies",
      description: radixBacked
        ? "Forwards the underlying Radix primitive props unless the component API documents a narrower contract."
        : "Forwards the underlying React/HTML props where exposed by the component type.",
    },
  ];

  const accessibility = [
    radixBacked
      ? "Behavior is built on the corresponding Radix primitive; preserve its trigger/content relationships and required labels when composing."
      : "Uses native HTML semantics where practical; provide an accessible name for icon-only or content-dependent controls.",
    "Neoncite focus-visible treatment must remain visible against OLED surfaces.",
    "Decorative glow, scan, pulse, and transition effects must not be the only indication of state.",
    "All non-essential animation must respect prefers-reduced-motion.",
  ];
  if (reference[item.slug]) accessibility.unshift(reference[item.slug].guidance);
  if (item.slug === "file-upload")
    accessibility.push(
      "The drop zone is keyboard activatable and the hidden file input remains the native file-selection mechanism.",
    );
  if (item.slug === "gauge" || item.slug === "resource-meter")
    accessibility.push(
      "Exposes meter semantics with numeric bounds/current value; pair with a visible label in product UI.",
    );
  if (item.slug === "log-viewer")
    accessibility.push(
      "Uses role=log and polite live updates; avoid replacing the full log array at high frequency for assistive technology users.",
    );
  if (item.slug === "tree-view")
    accessibility.push(
      "For production file explorers, add full treeitem/group ARIA semantics if nested keyboard navigation beyond the provided disclosure behavior is required.",
    );

  return {
    props,
    states: reference[item.slug]?.states ?? stateByCategory[item.category],
    keyboard:
      reference[item.slug]?.keyboard ??
      (interactive ? (radixBacked ? radixKeys : interactiveKeys) : []),
    accessibility,
    composition: [
      `Install with \`npx neoncite add ${item.slug}\`; registry dependencies are resolved recursively.`,
      item.registryDeps.length
        ? `Composes Neoncite primitives: ${item.registryDeps.join(", ")}. Customize those primitives rather than duplicating their behavior.`
        : "Can be composed with other Neoncite primitives without a private styling runtime.",
    ],
    tokens: [
      "--surface-0…3",
      "--hairline",
      "--foreground",
      "--muted-foreground",
      "--primary / --ring",
      "semantic neon/glow tokens where used",
    ],
    ssr:
      item.slug === "file-upload" || item.slug === "copy-button"
        ? "Browser APIs are used only during interaction. Render the component normally during SSR and avoid invoking browser-only callbacks on the server."
        : "No special SSR requirement beyond the underlying React/Radix dependency. Interactive client components are marked where required.",
    rtl: radixBacked
      ? "Follow the underlying primitive's direction support. Verify placement-specific styling when using RTL."
      : "Layout uses logical flow where practical; verify icon direction for directional controls in RTL products.",
  };
}
