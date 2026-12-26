// The first occurrence of each tag in a recipe is editable. Arrays are
// finite choices. Ranges are bounded to values valid for that example.
const range = (initial, min = 0, max = 100, step = 1) => ({ initial, min, max, step });
const field = (placeholder) => ({ placeholder, disabled: false });
const side = ["bottom", "top", "left", "right"];
const size = ["md", "sm", "lg"];
const variant = ["primary", "neon", "default", "outline", "ghost", "destructive"];
const trigger = { variant, disabled: false };
const switchProps = { defaultChecked: true, disabled: false };
export const controls = {
  "fluid-gradient": {
    FluidGradient: {
      variant: ["sunset", "polar", "mint"],
      speed: {
        initial: 1,
        min: 0.25,
        max: 3,
        step: 0.25,
      },
      intensity: {
        initial: 1,
        min: 0.1,
        max: 1,
        step: 0.05,
      },
    },
  },
  "light-rays": {
    LightRays: {
      variant: ["polar", "sunset", "mint"],
      speed: {
        initial: 1,
        min: 0.25,
        max: 3,
        step: 0.25,
      },
      intensity: {
        initial: 1,
        min: 0.1,
        max: 1,
        step: 0.05,
      },
      origin: ["center", "left", "right"],
    },
  },
  "particle-field": {
    ParticleField: {
      variant: ["polar", "sunset", "mint"],
      speed: {
        initial: 1,
        min: 0.25,
        max: 3,
        step: 0.25,
      },
      count: {
        initial: 140,
        min: 12,
        max: 360,
        step: 4,
      },
      interactive: true,
    },
  },
  "distortion-grid": {
    DistortionGrid: {
      variant: ["mint", "polar", "sunset"],
      speed: {
        initial: 1,
        min: 0.25,
        max: 3,
        step: 0.25,
      },
      spacing: {
        initial: 28,
        min: 12,
        max: 64,
        step: 2,
      },
      strength: {
        initial: 0.8,
        min: 0,
        max: 1.5,
        step: 0.1,
      },
      interactive: true,
    },
  },
  "magnetic-button": {
    MagneticButton: {
      variant: ["pink", "cyan", "lime"],
      strength: {
        initial: 12,
        min: 0,
        max: 24,
        step: 1,
      },
      disabled: false,
    },
  },
  "sliding-tabs": {
    SlidingTabs: {
      variant: ["pill", "underline"],
      accent: ["cyan", "pink"],
      dir: ["ltr", "rtl"],
      defaultValue: ["build", "ship", "watch"],
    },
  },
  "motion-control": { MotionControl: { label: "waveform", compact: false } },
  "split-text": {
    SplitText: {
      text: "Take the leap.",
      by: ["character", "word"],
      effect: ["hinge", "mask", "rise", "drop"],
      stagger: {
        initial: 42,
        min: 0,
        max: 120,
        step: 2,
      },
      duration: {
        initial: 620,
        min: 100,
        max: 1600,
        step: 20,
      },
    },
  },
  "rolling-number": {
    RollingNumber: {
      from: {
        initial: 0,
        min: 0,
        max: 10000,
        step: 250,
      },
      duration: {
        initial: 1100,
        min: 0,
        max: 3000,
        step: 50,
      },
      locale: ["en-US", "fr-FR", "de-DE", "ja-JP"],
    },
  },
  "kinetic-text": {
    KineticText: {
      text: "Frequency",
      effect: ["wave", "pulse", "tilt"],
      duration: {
        initial: 1800,
        min: 600,
        max: 4500,
        step: 100,
      },
      amplitude: {
        initial: 10,
        min: 0,
        max: 18,
        step: 1,
      },
    },
  },
  accordion: {
    Accordion: { collapsible: true, disabled: false },
    AccordionTrigger: { $text: "Is it accessible?" },
  },
  "action-dock": { ActionDock: { label: "Editing tools", className: ["", "flex-col", "gap-3"] } },
  "activity-heatmap": { ActivityHeatmap: { label: "Demo builds" }, $literal: { Days: 105 } },
  "activity-stream": { $literal: { Title: "Deployment ready", Detail: "api-edge · production" } },
  "alert-dialog": {
    AlertDialogTitle: { $text: "Delete deployment?" },
    Button: { ...trigger, variant: ["destructive", "outline", "ghost"] },
  },
  alert: {
    Alert: { variant: ["warning", "info", "success", "destructive", "default"] },
    AlertTitle: { $text: "Disk pressure" },
    AlertDescription: { $text: "Node-02 at 91% utilization." },
  },
  "aspect-ratio": { AspectRatio: { ratio: range(1.78, 0.8, 3, 0.01) } },
  attachment: { Attachment: { name: "metrics.csv", description: "24 KB · CSV" } },
  avatar: {
    AvatarFallback: { $text: "NX" },
    Avatar: { className: ["size-10", "size-14", "size-20"] },
  },
  badge: {
    Badge: {
      variant: ["green", "yellow", "cyan", "pink", "red", "outline", "default"],
      $text: "Online",
    },
  },
  "border-beam": { BorderBeam: { duration: range(3, 0.5, 5, 0.5), reverse: false, repeat: false } },
  breadcrumb: { BreadcrumbLink: { $text: "Home" }, BreadcrumbPage: { $text: "Deployments" } },
  bubble: {
    Bubble: { align: ["start", "end"], variant: ["default", "accent", "quiet"] },
    BubbleContent: { $text: "Build ready?" },
  },
  "button-group": { Button: { ...trigger, $text: "Logs" } },
  button: { Button: { variant, size, $text: "Deploy", animated: true, disabled: false } },
  calendar: { Calendar: { showOutsideDays: true, showWeekNumber: false, fixedWeeks: false } },
  card: {
    CardTitle: { $text: "Cluster status" },
    CardDescription: { $text: "3 nodes online" },
    Button: trigger,
  },
  carousel: { $literal: { First: "CPU", Second: "Memory", Third: "Storage" } },
  chart: {
    Area: {
      fillOpacity: range(0.15, 0, 1, 0.05),
      strokeWidth: range(2, 1, 6),
      type: ["monotone", "linear", "step"],
    },
  },
  checkbox: { Checkbox: switchProps },
  "code-block": {
    CodeBlock: {
      filename: "worker.ts",
      lineNumbers: true,
      code: "export function ping() {\n  return true\n}",
    },
  },
  code: { InlineCode: { $text: "neoncite add button" } },
  collapsible: {
    Collapsible: { defaultOpen: false, disabled: false },
    Button: { $text: "Runtime details" },
  },
  combobox: {
    Combobox: { ...field("Select region…"), multiple: true, clearable: true, invalid: false },
  },
  "command-bar": { CommandBar: { $text: "Search deployments, logs, and commands…" } },
  command: {
    Command: { loop: true },
    CommandInput: { placeholder: "Type a command…" },
    CommandEmpty: { $text: "No results." },
  },
  "compare-slider": {
    CompareSlider: { defaultValue: range(50), disabled: false },
    GlowField: { density: range(12, 4, 32) },
  },
  "connection-status": {
    ConnectionStatus: {
      state: ["connected", "connecting", "disconnected"],
      endpoint: "fra-1",
      latency: range(42, 0, 500),
    },
  },
  "context-menu": { ContextMenuTrigger: { $text: "Right-click this surface", disabled: false } },
  "copy-button": {
    CopyButton: {
      value: "npx neoncite add button",
      idleLabel: "Copy",
      copiedLabel: "Copied",
      iconOnly: false,
    },
  },
  "data-list": { DataListLabel: { $text: "Region" }, DataListValue: { $text: "fra-1" } },
  "data-table": {
    DataTable: {
      animateRows: true,
      pageSize: range(3, 1, 4),
      searchKey: ["name", "status", "cpu"],
      selectable: true,
      columnPicker: true,
      emptyMessage: "No results.",
    },
  },
  "date-picker": { DatePicker: field("Pick a date") },
  "deployment-status": {
    DeploymentStatus: {
      name: "api-edge",
      environment: "production",
      status: ["ready", "building", "failed", "queued"],
      duration: "52s",
    },
  },
  "diagnostic-panel": { $literal: { Check: "Registry reachable" } },
  dialog: {
    Button: { $text: "Open dialog", variant },
    DialogTitle: { $text: "Inspect deployment" },
  },
  direction: { DirectionProvider: { dir: ["rtl", "ltr"] }, span: { $text: "مرحبًا بالعالم" } },
  drawer: { Button: trigger, DrawerTitle: { $text: "Settings" } },
  "dropdown-menu": {
    Button: { $text: "Actions" },
    DropdownMenuContent: { side, align: ["center", "start", "end"] },
  },
  "empty-state": {
    EmptyState: {
      title: "No telemetry yet",
      description: "Connect a runtime to begin streaming metrics.",
    },
  },
  empty: {
    EmptyTitle: { $text: "No deployments" },
    EmptyDescription: { $text: "Push a commit to get started." },
  },
  field: {
    FieldLabel: { $text: "Project alias" },
    input: { defaultValue: "atlas", disabled: false },
  },
  "file-upload": {
    FileUpload: { label: "Upload files", description: "JSON, CSV, or log bundles", multiple: true },
  },
  form: { FormLabel: { $text: "Hostname" }, Input: { placeholder: "cluster-01" }, Button: trigger },
  gauge: { Gauge: { value: range(72), label: "CPU", unit: "%" } },
  "glow-field": { GlowField: { density: range(22, 4, 56) } },
  "gradient-text": {
    GradientText: { variant: ["prism", "solar", "polar"], $text: "Light travels." },
  },
  "hover-card": {
    HoverCard: { openDelay: range(200, 0, 1000, 50) },
    HoverCardContent: { side, $text: "Machined UI components." },
  },
  "hud-panel": { HudPanel: { label: "NODE/07", corner: "LIVE" } },
  "icon-button": { IconButton: { size, variant, disabled: false, label: "Settings" } },
  "input-group": {
    InputGroupAddon: { $text: "https://" },
    InputGroupInput: field("api.example.com"),
  },
  "input-otp": { InputOTP: { disabled: false, pattern: ["^[0-9]+$", "^[a-zA-Z0-9]+$"] } },
  input: {
    Input: {
      ...field("hostname.local"),
      type: ["text", "email", "password", "search"],
      required: false,
    },
  },
  item: { ItemTitle: { $text: "Edge network" }, ItemDescription: { $text: "Frankfurt · 12 ms" } },
  kbd: { Kbd: { $text: "⌘" } },
  "kpi-card": {
    KpiCard: { label: "Requests", value: "14.2K", delta: "+12.3%", trend: ["up", "down"] },
  },
  label: { Label: { $text: "Hostname" }, Input: field("cluster-01") },
  "latency-indicator": { LatencyIndicator: { value: range(84, 0, 600) } },
  "loading-overlay": { LoadingOverlay: { label: "Deploying", description: "Syncing edge nodes" } },
  "log-viewer": { $literal: { Message: "worker connected", Source: "edge" } },
  marker: { MarkerContent: { $text: "New messages" } },
  menubar: {
    MenubarTrigger: { $text: "File", disabled: false },
    MenubarItem: { $text: "New session" },
  },
  "message-scroller": {
    MessageScroller: { initialPosition: ["end", "start"] },
    $literal: { Entries: 10 },
  },
  message: {
    MessageAvatar: { $text: "RK" },
    MessageHeader: { $text: "Rei Kim" },
    p: { $text: "The preview is online." },
  },
  "metric-grid": { SparklineMetric: { label: "RPS", value: "14k" } },
  "native-select": {
    NativeSelect: { disabled: false },
    NativeSelectOptGroup: { label: "Europe" },
    NativeSelectOption: { $text: "Frankfurt" },
  },
  "navigation-menu": {
    NavigationMenuTrigger: { $text: "Systems", disabled: false },
    NavigationMenuLink: { $text: "Overview" },
  },
  "number-field": {
    NumberField: { defaultValue: range(3, 1, 10), step: range(1, 1, 5), disabled: false },
  },
  "number-roll": {
    NumberRoll: { locale: ["en-US", "fr-FR", "de-DE", "ar-EG"] },
    $literal: { Initial: 3286 },
  },
  "orbit-map": { OrbitMap: { label: "Origin" }, $literal: { Node: "AMS" } },
  pagination: { PaginationLink: { isActive: true, $text: "1" } },
  "password-input": { PasswordInput: field("Password") },
  popover: { Button: trigger, PopoverContent: { $text: "Anchored panel", side } },
  progress: { Progress: { value: range(68) } },
  questionnaire: {
    $literal: { Question: "Choose an environment", Option: "Production", Followup: "Add a note" },
  },
  "radial-breakdown": {
    RadialBreakdown: { label: "Demo GB" },
    $literal: { Assets: 260, Backups: 175 },
  },
  "radio-group": { RadioGroup: { defaultValue: ["prod", "dev"], disabled: false } },
  resizable: { ResizablePanelGroup: { orientation: ["horizontal", "vertical"] } },
  "resource-meter": {
    ResourceMeter: { label: "Memory", value: range(68), detail: "10.8 / 16 GB" },
  },
  "scroll-area": {
    ScrollArea: { type: ["hover", "always", "auto", "scroll"] },
    $literal: { Rows: 12 },
  },
  "search-input": { SearchInput: field("Search services…") },
  "segmented-control": {
    SegmentedControl: { defaultValue: ["week", "day", "month"], label: "Time range" },
  },
  select: {
    Select: { disabled: false },
    SelectValue: { placeholder: "Region" },
    SelectContent: { position: ["item-aligned", "popper"] },
  },
  separator: { p: { $text: "Section A" }, Separator: { decorative: true } },
  "server-card": {
    ServerCard: {
      name: "edge-07",
      region: "fra-1",
      cpu: range(34),
      memory: range(61),
      storage: range(48),
    },
  },
  sheet: { SheetContent: { side }, SheetTitle: { $text: "Settings" }, Button: trigger },
  sidebar: { SidebarHeader: { $text: "Workspace" }, SidebarGroupLabel: { $text: "Library" } },
  skeleton: { Skeleton: { className: ["h-4 w-3/4", "h-12 w-full", "size-12 rounded-full"] } },
  slider: { Slider: { disabled: false, step: range(1, 1, 10), inverted: false } },
  sonner: { $literal: { Title: "Deployed", Description: "v0.2.0 is live" } },
  "sparkline-metric": { SparklineMetric: { label: "Requests/s", value: "14.2k", delta: "+8.4%" } },
  spinner: {
    Spinner: {
      strokeWidth: range(2, 1, 4, 0.5),
      className: ["size-6 text-neon-cyan", "size-8 text-neon-pink", "size-10 text-neon-green"],
    },
  },
  "spotlight-card": { SpotlightCard: { radius: range(240, 60, 480, 10) } },
  "status-indicator": {
    StatusIndicator: {
      status: ["online", "warning", "offline", "info", "idle"],
      pulse: false,
      $text: "Healthy",
    },
  },
  "status-led": {
    StatusLed: {
      status: ["online", "warning", "error", "info", "idle"],
      pulse: true,
      label: "online",
    },
  },
  stepper: { Stepper: { current: range(1, 0, 2) }, $literal: { First: "Configure" } },
  switch: { Switch: switchProps },
  "system-health": { $literal: { Service: "API", Latency: "42ms" } },
  table: { TableCaption: { $text: "Demo traffic" }, TableHead: { $text: "Region" } },
  tabs: { Tabs: { defaultValue: ["overview", "logs"], activationMode: ["automatic", "manual"] } },
  "telemetry-panel": { TelemetryRow: { label: "CPU", value: "34%" } },
  terminal: {
    Terminal: { status: "connected", title: "terminal" },
    TerminalLine: { $text: "neoncite add terminal" },
  },
  "text-reveal": { TextReveal: { text: "Good things happen at the edge." } },
  textarea: { Textarea: { ...field("// systemd unit description"), rows: range(3, 2, 8) } },
  "time-picker": { TimePicker: { defaultValue: ["14:30", "09:00", "18:15"], disabled: false } },
  timeline: {
    Timeline: { progressive: true },
    $literal: { Title: "Build started", Time: "14:22" },
  },
  toast: { $literal: { Title: "Settings saved" } },
  "toggle-group": { ToggleGroup: { disabled: false, loop: true } },
  toggle: { Toggle: { defaultPressed: true, disabled: false } },
  tooltip: {
    TooltipContent: { side, $text: "System uptime" },
    Tooltip: { delayDuration: range(300, 0, 1500, 50) },
  },
  trace: { Trace: { label: "Read config", open: true } },
  "tree-view": { $literal: { Folder: "components", File: "App.tsx" } },
  typography: { Typography: { as: ["span", "h3", "p"], $text: "Release notes" } },
  aurora: { Aurora: { variant: ["polar", "sunset", "mint"] }, span: { $text: "Northern lights" } },
  "retro-grid": {
    RetroGrid: { angle: range(62, 15, 78), spacing: range(32, 12, 96), sun: true },
    span: { $text: "After hours" },
  },
  "dot-matrix": { DotMatrix: { spacing: range(15, 8, 40), radius: range(130, 50, 250) } },
  constellation: {
    Constellation: { count: range(35, 10, 75), seed: range(5, 1, 25) },
    span: { $text: "Lyra" },
  },
  "ripple-button": {
    RippleButton: { variant: ["outline", "solid"], disabled: false, $text: "Send pulse" },
  },
  "tilt-card": { TiltCard: { strength: range(9, 0, 18), foil: true }, p: { $text: "Studio pass" } },
  "scramble-text": {
    ScrambleText: {
      text: "NODE ONLINE",
      duration: range(1100, 300, 3000, 100),
      alphabet: ["0123456789ABCDEF", "*/+<>", "abcdefgh"],
    },
  },
  marquee: { Marquee: { duration: range(18, 6, 40), reverse: false } },
  "reveal-on-scroll": {
    RevealOnScroll: { variant: ["zoom", "rise", "fade"], duration: range(520, 100, 1500, 20) },
  },
  typewriter: { Typewriter: { text: "Hello, orbit.", speed: range(65, 20, 180, 5), cursor: true } },
  "tags-input": { TagsInput: { label: "Topics", limit: range(5, 2, 10), disabled: false } },
  "color-picker": { ColorPicker: { label: "Accent", disabled: false } },
  rating: {
    Rating: {
      label: "Rate your experience",
      variant: ["star", "heart"],
      max: range(5, 4, 10),
      disabled: false,
    },
  },
  "range-slider": {
    RangeSlider: { label: "Budget", step: range(5, 1, 10), minStepsBetweenThumbs: range(1, 0, 4) },
  },
  "currency-input": {
    CurrencyInput: {
      label: "Monthly limit",
      currency: ["EUR", "GBP", "USD", "CAD"],
      locale: ["en-US", "fr-FR", "de-DE", "en-GB"],
      disabled: false,
    },
  },
  "character-counter": {
    CharacterCounter: {
      label: "Bio",
      limit: range(48, 35, 180),
      rows: range(3, 2, 6),
      disabled: false,
    },
  },
  "pin-pad": { PinPad: { label: "Demo PIN", length: range(4, 4, 8), disabled: false } },
  "duration-input": {
    DurationInput: { label: "Session duration", disabled: false },
    $literal: { Seconds: 5465 },
  },
  "checkbox-cards": { CheckboxCards: { label: "Notifications", disabled: false } },
  "transfer-list": { TransferList: { label: "Locations", disabled: false } },
  "waterfall-chart": {
    WaterfallChart: { label: "Team changes", unit: "" },
    $literal: { January: 12 },
  },
  "radar-chart": {
    RadarChart: { label: "Build scores", levels: range(4, 2, 6), max: range(100, 100, 170) },
  },
  "funnel-chart": { FunnelChart: { label: "Checkout", relativeTo: ["first", "previous"] } },
  "bullet-chart": {
    BulletChart: { label: "Coverage", value: range(88), target: range(80), lowerIsBetter: false },
  },
  "distribution-plot": {
    DistributionPlot: { label: "Load times", bins: range(10, 4, 18), unit: " ms" },
  },
  "contribution-ring": {
    ContributionRing: {
      label: "Commits",
      value: range(87),
      previous: range(64),
      thickness: range(9, 3, 14),
    },
  },
  "diff-viewer": {
    DiffViewer: {
      label: "theme.css",
      oldStart: range(1, 1, 150),
      newStart: range(1, 1, 150),
      wrap: true,
    },
  },
  "json-tree": {
    JsonTree: { label: "response", depth: range(2, 0, 3) },
    $literal: { Region: "eu-west" },
  },
  "gantt-chart": {
    GanttChart: { label: "Release plan" },
    $literal: { Task: "Design", Progress: 100 },
  },
  countdown: { Countdown: { label: "Launch in", compact: false } },
  "relative-time": {
    RelativeTime: { locale: ["en", "de", "fr", "es", "ja"], style: ["long", "short", "narrow"] },
  },
  "avatar-stack": { AvatarStack: { limit: range(4, 1, 6), size: ["lg", "md", "sm"] } },
  "shortcut-recorder": { ShortcutRecorder: { label: "Search", disabled: false } },
  "scroll-progress": { ScrollProgress: { label: "Reading list", position: ["top", "bottom"] } },
  "back-to-top": { BackToTop: { children: "Back to top", smooth: true } },
  "expandable-text": {
    ExpandableText: {
      words: range(11, 3, 26),
      defaultExpanded: false,
      more: "Read more",
      less: "Show less",
    },
  },
  highlight: {
    Highlight: { variant: ["marker", "underline"], caseSensitive: false },
    $literal: { Query: "light" },
  },
};
