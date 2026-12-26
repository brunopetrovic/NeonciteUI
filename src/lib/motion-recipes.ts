import { reactSource } from "./motion-source";
import { springs, springSamples, type Settings } from "./motion";

export type MotionView = "css" | "react" | "prompt";
type Scene =
  | "button"
  | "deploy"
  | "tabs"
  | "notice"
  | "check"
  | "bell"
  | "switch"
  | "heart"
  | "tile"
  | "panel"
  | "menu"
  | "tooltip"
  | "drawer"
  | "word"
  | "letters"
  | "digits"
  | "line"
  | "badge"
  | "loader"
  | "chart"
  | "stack"
  | "cursor"
  | "page"
  | "orb";
export type MotionRecipe = {
  id: string;
  title: string;
  group: string;
  description: string;
  scene: Scene;
  frames: string[];
  settings: Settings;
};

// Each item describes the key poses. The last leg uses the tunable spring.
// Earlier legs use a short anticipation curve to create a responsive impulse.
function group(name: string, preset: keyof typeof springs, duration: number) {
  return (
    id: string,
    title: string,
    scene: Scene,
    description: string,
    frames: string[],
    overrides?: Partial<Settings>,
  ): MotionRecipe => ({
    id,
    title,
    scene,
    group: name,
    description,
    frames,
    settings: { ...springs[preset], duration, ...overrides },
  });
}
const press = group("Interactions", "Crisp", 520);
const enter = group("Surfaces", "Soft", 680);
const type = group("Typography", "Soft", 820);
const signal = group("Feedback", "Bounce", 740);
const route = group("Navigation", "Crisp", 560);
const effect = group("Accents", "Bounce", 960);
const rest = "transform: none; opacity: 1";
const from = (transform: string) => ["transform: " + transform + "; opacity: 0", rest];
const hit = (transform: string) => [rest, "transform: " + transform, rest];

export const MOTION_RECIPES: readonly MotionRecipe[] = [
  press(
    "pressed-surface",
    "Pressed surface",
    "button",
    "Hold the button with a pointer, Space or Enter. Release to play the spring.",
    ["transform: translateY(4px) scale(.96)", rest],
    { stiffness: 320, damping: 24 },
  ),
  press(
    "state-morph",
    "State morph",
    "deploy",
    "Show progress, success and retry as a task settles. No deployment leaves this demo.",
    from("translateY(12px) scale(.94)"),
    { stiffness: 280, damping: 22 },
  ),
  press(
    "focus-relay",
    "Focus relay",
    "tabs",
    "Slide the selection indicator between tabs while keeping focus visible.",
    ["transform: translateX(var(--travel, 100%))", "transform: translateX(0)"],
    { stiffness: 360, damping: 28 },
  ),
  press(
    "toggle-snap",
    "Toggle snap",
    "switch",
    "Stretch a switch thumb in the direction of travel.",
    [
      "transform: translateX(var(--travel,-48px))",
      "transform: translateX(calc(var(--travel,-48px) * .5)) scaleX(1.45)",
      "transform: none",
    ],
  ),
  press(
    "save-beat",
    "Save beat",
    "heart",
    "Give a saved favorite a quick double beat.",
    [rest, "transform: scale(.72) rotate(-8deg)", "transform: scale(1.36) rotate(6deg)", rest],
    { damping: 15, duration: 740 },
  ),
  press(
    "bell-swing",
    "Bell swing",
    "bell",
    "Rock a notification bell about its top edge.",
    [
      rest,
      "transform: rotate(-32deg); transform-origin: top",
      "transform: rotate(26deg); transform-origin: top",
      "transform: none; transform-origin: top",
    ],
    { damping: 11, duration: 940 },
  ),

  enter(
    "dialog-rise",
    "Dialog rise",
    "panel",
    "Lift a floating surface a short distance into focus.",
    from("translateY(32px) scale(.92)"),
  ),
  enter("menu-unfold", "Menu unfold", "menu", "Unfold a command menu down from its trigger.", [
    "transform-origin: top; transform: perspective(350px) rotateX(-54deg) scaleY(.65); opacity: 0",
    "transform-origin: top; transform: none; opacity: 1",
  ]),
  enter(
    "hint-pop",
    "Hint pop",
    "tooltip",
    "Anchor a tooltip to a point below its lower edge.",
    [
      "transform-origin: 50% 110%; transform: scale(.58); opacity: 0",
      "transform-origin: 50% 110%; transform: scale(1); opacity: 1",
    ],
    { damping: 17 },
  ),
  enter(
    "drawer-in",
    "Drawer in",
    "drawer",
    "Bring a utility panel in from the right edge.",
    from("translateX(110%)"),
    { duration: 480 },
  ),
  enter(
    "toast-drop",
    "Toast drop",
    "notice",
    "Drop an alert into place with a soft landing.",
    from("translateY(-76px) rotate(-4deg)"),
    { damping: 19 },
  ),
  enter(
    "stack-deal",
    "Stack deal",
    "stack",
    "Deal a set of cards from one origin, one at a time.",
    from("translate(-42px,65px) rotate(-20deg) scale(.8)"),
    { duration: 920 },
  ),

  type(
    "glyph-rise",
    "Glyph rise",
    "letters",
    "Raise each letter on a small stagger for short headlines.",
    from("translateY(.88em) rotate(10deg)"),
  ),
  type(
    "split-focus",
    "Split focus",
    "letters",
    "Turn individual letters toward the reader in sequence.",
    from("perspective(220px) rotateY(-100deg) scale(.7)"),
    { duration: 1140 },
  ),
  type("word-mask", "Word mask", "word", "Reveal a word through a horizontal aperture.", [
    "clip-path: inset(0 50%); transform: scale(.82)",
    "clip-path: inset(0); transform: scale(1)",
  ]),
  type(
    "type-elastic",
    "Elastic type",
    "word",
    "Condense a word vertically before stretching it back.",
    [rest, "transform: scale(1.13,.45) skewX(-12deg)", rest],
    { damping: 13 },
  ),
  type(
    "counter-roll",
    "Counter roll",
    "digits",
    "Roll digits into alignment with a delayed finish.",
    from("translateY(-1.2em) scaleY(1.6)"),
    { damping: 20, duration: 1040 },
  ),
  type(
    "line-reveal",
    "Line reveal",
    "line",
    "Draw a highlight under an important phrase.",
    [
      "transform-origin: left; transform: scaleX(0)",
      "transform-origin: left; transform: scaleX(1)",
    ],
    { duration: 620 },
  ),

  signal(
    "check-in",
    "Success stamp",
    "check",
    "Stamp a completion mark into its final position.",
    from("scale(1.7) rotate(-22deg)"),
  ),
  signal(
    "input-error",
    "Error shake",
    "notice",
    "Flag a failed action with one short lateral shake.",
    [
      rest,
      "transform: translateX(-8px)",
      "transform: translateX(7px)",
      "transform: translateX(-5px)",
      rest,
    ],
    { duration: 500, damping: 21 },
  ),
  signal(
    "status-ping",
    "Status ping",
    "orb",
    "Expand and fade a halo around a stable status light.",
    ["transform: scale(.7); opacity: .9", "transform: scale(2.8); opacity: 0"],
    { damping: 35 },
  ),
  signal(
    "signal-bars",
    "Signal bars",
    "chart",
    "Grow a series of readings from the same baseline.",
    [
      "transform-origin: bottom; transform: scaleY(.06)",
      "transform-origin: bottom; transform: scaleY(1)",
    ],
    { duration: 1100, damping: 20 },
  ),
  signal(
    "queue-step",
    "Queue step",
    "loader",
    "Pass a single wave of activity across a waiting indicator.",
    hit("translateY(-18px) scale(1.35)"),
    { duration: 980 },
  ),
  signal(
    "badge-flip",
    "Badge flip",
    "badge",
    "Turn a status chip into view about its horizontal axis.",
    from("perspective(360px) rotateX(120deg)"),
  ),

  route(
    "page-arrive",
    "Page arrival",
    "page",
    "Fade and lift a new page beneath persistent navigation.",
    from("translateY(16px)"),
    { duration: 300 },
  ),
  route(
    "drill-in",
    "Drill in",
    "tile",
    "Grow a selected tile from its previous position.",
    from("translate(-60px,44px) scale(.42)"),
  ),
  route(
    "backtrack",
    "Backtrack",
    "page",
    "Return to a previous pane with directional context.",
    from("translateX(-70px) scale(.95)"),
  ),
  route(
    "panel-turn",
    "Panel turn",
    "page",
    "Pivot a detail surface around its opening edge.",
    [
      "transform-origin: left; transform: perspective(500px) rotateY(-65deg); opacity: 0",
      "transform-origin: left; transform: none; opacity: 1",
    ],
    { duration: 780 },
  ),
  route(
    "pointer-path",
    "Pointer path",
    "cursor",
    "Trace a pointer between two targets with a small arc.",
    [
      "transform: translate(-75px,32px)",
      "transform: translate(-30px,-26px) rotate(-10deg)",
      "transform: translate(0,0)",
    ],
    { duration: 860, damping: 18 },
  ),

  effect(
    "prism-turn",
    "Prism turn",
    "tile",
    "Rotate a product mark in three dimensions.",
    [
      rest,
      "transform: perspective(380px) rotateY(-68deg) rotateZ(-12deg)",
      "transform: perspective(380px) rotateY(360deg) rotateZ(0deg)",
    ],
    { damping: 24, duration: 1300 },
  ),
  effect("orbit-in", "Orbit in", "orb", "Sweep a point of light around a central axis.", [
    "transform: rotate(-180deg) translateX(64px) scale(.4); opacity: 0",
    "transform: rotate(0) translateX(0) scale(1); opacity: 1",
  ]),
  effect(
    "shutter",
    "Shutter",
    "tile",
    "Open a diagonal shutter over the brand mark.",
    ["clip-path: polygon(0 0,0 0,0 0,0 0)", "clip-path: polygon(0 0,100% 0,100% 100%,0 100%)"],
    { damping: 27 },
  ),
  effect(
    "float-return",
    "Float return",
    "stack",
    "Lift a group of layers in sequence and let each settle.",
    hit("translateY(-24px) rotate(9deg)"),
    { duration: 1380, damping: 20 },
  ),
  effect(
    "spotlight",
    "Spotlight",
    "word",
    "Open a circular mask from the center of a title.",
    ["clip-path: circle(0%); opacity: .25", "clip-path: circle(78%); opacity: 1"],
    { duration: 1080, damping: 29 },
  ),
];
export function getMotionRecipe(id: string) {
  return MOTION_RECIPES.find((item) => item.id === id) ?? MOTION_RECIPES[0];
}

export function motionParts({ scene }: MotionRecipe) {
  switch (scene) {
    case "letters":
      return [..."Motion"];
    case "digits":
      return [..."24,680"];
    case "loader":
    case "stack":
      return ["", "", ""];
    case "chart":
      return Array(9).fill("") as string[];
    default:
      return [""];
  }
}

export function compileMotion(recipe: MotionRecipe, settings: Settings) {
  const { stiffness, damping, mass, duration } = settings;
  const points = springSamples(settings);
  const curve = "linear(" + points.join(", ") + ")";
  const parts = motionParts(recipe);
  const stagger = parts.length === 1 ? 0 : Math.round((duration * 0.38) / (parts.length - 1));
  const length = duration - stagger * (parts.length - 1);
  const name = "nc-" + recipe.id;
  const physics = `stiffness: ${stiffness}, damping: ${damping}, mass: ${mass}`;
  const poses = recipe.frames
    .map((frame, i) => {
      const last = i === recipe.frames.length - 1;
      const percentage = last
        ? 100
        : i === 0
          ? 0
          : Math.round((36 * i) / (recipe.frames.length - 2));
      const timing = i < recipe.frames.length - 2 ? " animation-timing-function: ease-in-out;" : "";
      return `  ${percentage}% { ${frame};${timing} }`;
    })
    .join("\n");
  const hold =
    recipe.scene === "button"
      ? `
  /* The hit area stays fixed. Hold the first pose until release or cancellation. */
  button[data-held="true"] > .${name} {
    ${recipe.frames[0]} !important;
  }`
      : "";
  const css = `/* ${recipe.title} · ${physics} */
@keyframes ${name} {
${poses}
}
@media (prefers-reduced-motion: no-preference) {
  .${name} {
    display: inline-block;
    animation: ${name} ${length}ms ease-out both;
    animation-timing-function: ${curve};${stagger ? "\n    animation-delay: calc(var(--index, 0) * " + stagger + "ms);" : ""}
  }${hold}
}`;
  const prompt =
    (recipe.scene === "tabs" ? "Create an accessible tab strip. " : "") +
    recipe.description +
    " Use a " +
    duration +
    "ms spring with " +
    physics +
    ". " +
    (stagger ? "Stagger each part by " + stagger + "ms. " : "") +
    "Keep keyboard focus visible, announce status changes and show the final state immediately when reduced motion is requested.";
  const react = reactSource(recipe, css, name, stagger, parts, physics);
  return { name, css, react, prompt, points, stagger, parts };
}
