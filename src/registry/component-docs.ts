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

// Compound widgets share a few contracts. Keep the guidance and component-specific
// options alongside the widget that uses them.
function prop(name: string, type: string, description: string, initial?: string): PropDoc {
  return { name, type, description, ...(initial === undefined ? {} : { default: initial }) };
}
function key(key: string, behavior: string): KeyboardDoc {
  return { key, behavior };
}
function guide(guidance: string, props: PropDoc[], states: string[], keyboard: KeyboardDoc[] = []) {
  return { guidance, props, states, keyboard };
}
const openProps = [
  prop(
    "open / defaultOpen",
    "boolean",
    "Set visibility from parent state or choose the initial visibility.",
  ),
  prop(
    "onOpenChange",
    "(open: boolean) => void",
    "Update parent state when the widget requests a visibility change.",
  ),
];
const disabledProp = prop(
  "disabled",
  "boolean",
  "Prevent activation and remove the control from keyboard navigation.",
);
const selectionProps = [
  prop(
    "value / defaultValue",
    "string",
    "Control selection or provide the initial item identifier.",
  ),
  prop("onValueChange", "(value: string) => void", "Receive the selected item identifier."),
];
const textProps = [
  prop(
    "value / defaultValue",
    "string",
    "Bind the current text or set the initial text for an uncontrolled field.",
  ),
  prop("onChange", "ChangeEventHandler", "Read the edited string from event.currentTarget.value."),
];
const buttonKeys = [
  key("Tab", "Move focus to the enabled button."),
  key("Enter / Space", "Activate the focused button."),
];
const linkKeys = [
  key("Tab / Shift+Tab", "Move through links with an href."),
  key("Enter", "Follow the focused link."),
];
const inputKeys = [
  key("Tab / Shift+Tab", "Move between form controls."),
  key("Arrow keys", "Move the insertion point in a text field."),
];
const modalKeys = [
  key("Enter / Space", "Activate the trigger or a focused action."),
  key("Tab / Shift+Tab", "Cycle through focusable controls in the open modal."),
  key("Escape", "Request dismissal and return focus to the trigger."),
];
const menuKeys = [
  key("↑ / ↓", "Move between enabled items."),
  key("Home / End", "Focus the first or last item."),
  key("Enter / Space", "Activate the focused item or open its submenu."),
  key("Escape", "Close the current menu level."),
];
const menuItemProps = [
  prop(
    "Item.onSelect",
    "(event: Event) => void",
    "Run the selected action. Call preventDefault on this event to keep the menu open.",
  ),
  prop(
    "Item.inset",
    "boolean",
    "Align text with neighboring items that include leading indicators.",
  ),
  prop(
    "CheckboxItem.checked",
    'boolean | "indeterminate"',
    "Represent an enabled, disabled or partially selected option.",
  ),
];
const popupStates = ["closed", "open", "focus returned"];
const pressStates = ["rest", "focus visible", "pressed", "disabled"];
const editStates = ["empty", "editing", "read only", "invalid", "disabled"];

const motionProps = [
  prop(
    "variant",
    '"polar" | "sunset" | "mint"',
    "Choose a three-color palette from the Neoncite neon tokens.",
    '"polar"',
  ),
  prop(
    "animated",
    "boolean",
    "Opt into continuous motion. The effect pauses outside the viewport, in a hidden tab or when reduced motion is enabled.",
    "false",
  ),
  prop(
    "speed",
    "number",
    "Playback multiplier from 0.25 to 3. Set animated to false to pause.",
    "1",
  ),
];
const interactiveLayer = prop(
  "interactive",
  "boolean",
  "Follow pointer movement on the immediate parent during animation. Controls above the canvas remain clickable.",
  "true",
);
const lightLevel = prop(
  "intensity",
  "number",
  "Opacity of the complete light effect, bounded between 0.1 and 1.",
  "1",
);
const backdropStates = ["static", "animating", "paused", "offscreen", "reduced motion"];
const motionGuides = {
  "particle-field": guide(
    "Place the field inside a positioned container with an explicit height. The decorative canvas has no focus target. Provide a visible play and pause control next to foreground content. Test readability with bright particles behind the text.",
    [
      ...motionProps,
      prop(
        "count",
        "number",
        "Requested particle count from 1 to 360. Below 600 CSS pixels wide, each four particles beyond 100 add one visible particle to limit rendering cost.",
        "140",
      ),
      interactiveLayer,
    ],
    [...backdropStates, "pointer repulsion"],
  ),
  "distortion-grid": guide(
    "Use a relatively positioned parent and place text or buttons above the decorative grid. Pair animated mode with a pause button. Keep pointer interaction optional because touch gestures and keyboard navigation must still work without it.",
    [
      ...motionProps,
      prop(
        "spacing",
        "number",
        "Base grid spacing in CSS pixels from 12 to 96. Larger surfaces may use wider spacing to limit the mesh size.",
        "28",
      ),
      prop(
        "strength",
        "number",
        "Twist and pull near the focus, from 0 for straight lines to 1.5 for a tight vortex.",
        "0.8",
      ),
      interactiveLayer,
    ],
    [...backdropStates, "pointer tracking"],
  ),
  "fluid-gradient": guide(
    "The decorative layer fills a positioned parent. Start with a subtle intensity behind text and verify contrast as the folds move. Offer a play and pause button when enabling continuous motion.",
    [...motionProps, lightLevel],
    backdropStates,
  ),
  "light-rays": guide(
    "Give the positioned parent a height. Aim the brightest point away from headings or navigation, and place a scrim beneath foreground text as needed. Provide a visible pause button for moving beams.",
    [
      ...motionProps,
      prop(
        "origin",
        '"left" | "center" | "right"',
        "Choose the physical position of the light source above the top edge.",
        '"center"',
      ),
      lightLevel,
    ],
    backdropStates,
  ),
  "magnetic-button": guide(
    "Use a visible verb or supply aria-label for an icon. Only the button face follows the pointer, keeping the hit area stable. Touch and reduced-motion users can activate the button without the magnetic displacement.",
    [
      prop("children", "ReactNode", "Action label and optional decorative icon."),
      prop("variant", '"pink" | "cyan" | "lime"', "Choose the face, rim and glow color.", '"pink"'),
      prop(
        "strength",
        "number",
        "Maximum travel in pixels. Each axis is capped at 24 pixels and 18% of the corresponding button dimension.",
        "12",
      ),
      prop(
        "type",
        '"button" | "submit" | "reset"',
        "Select the native behavior inside a form.",
        '"button"',
      ),
      prop(
        "onClick",
        "MouseEventHandler<HTMLButtonElement>",
        "Handle activation by pointer or keyboard.",
      ),
      disabledProp,
    ],
    [...pressStates, "pointer tracking", "reduced motion"],
    buttonKeys,
  ),
  "sliding-tabs": guide(
    "Name the set with label. Use unique item values and short tab labels. Focus automatically activates a panel, so have its contents ready. The highlight moves instantly under reduced motion.",
    [
      prop("label", "string", "Accessible name for the tab list."),
      prop(
        "items",
        "ReadonlyArray<{ value: string; label: ReactNode; content: ReactNode; disabled?: boolean }>",
        "Pair each tab with its panel. An empty array renders nothing.",
      ),
      prop(
        "value / defaultValue",
        "string",
        "Controlled or initial tab identifier. An unavailable selection falls back to the first enabled tab.",
      ),
      prop("onValueChange", "(value: string) => void", "Receive the selected tab identifier."),
      prop(
        "variant",
        '"pill" | "underline"',
        "Choose a filled selection or an underline.",
        '"pill"',
      ),
      prop("accent", '"cyan" | "pink"', "Set the moving indicator color.", '"cyan"'),
      prop(
        "dir",
        '"ltr" | "rtl"',
        "Set reading direction, arrow navigation and the direction of indicator travel.",
        '"ltr"',
      ),
    ],
    ["active", "inactive", "disabled", "empty", "reduced motion"],
    [
      key("Tab / Shift+Tab", "Move between the tab list, active panel and adjacent controls."),
      key("← / →", "Focus and activate the adjacent enabled tab in the current reading direction."),
      key("Home / End", "Activate the first or last enabled tab."),
      key("Enter / Space", "Select the focused tab."),
    ],
  ),
  "motion-control": guide(
    "Pair this control with the motion it governs. With reduced motion the button is hidden, so keep the content readable without playback. The exported helpers pause work outside the viewport or a visible tab.",
    [
      prop("playing", "boolean", "Whether playback is requested."),
      prop(
        "onPlayingChange",
        "(playing: boolean) => void",
        "Update the state shared by the animation and this control.",
      ),
      prop(
        "label",
        "string",
        "Name the moving content. The button prefixes the label with Play or Pause.",
      ),
      prop("controls", "string", "ID of the region that this control operates."),
      prop(
        "compact",
        "boolean",
        "Show only the icon while keeping a full accessible name.",
        "false",
      ),
    ],
    ["playing", "paused", "offscreen", "reduced motion"],
    buttonKeys,
  ),
  "split-text": guide(
    "Use a short phrase inside a semantic heading. Assistive technology reads the complete string immediately. The entrance runs once when visible. Long strings above 500 UTF-16 code units or 120 animated pieces remain static.",
    [
      prop("text", "string", "Phrase to reveal. Change the React key to replay the same phrase."),
      prop(
        "by",
        '"character" | "word"',
        "Group by grapheme cluster or by word. Browsers without Intl.Segmenter use words.",
        '"character"',
      ),
      prop(
        "effect",
        '"rise" | "drop" | "hinge" | "mask"',
        "Rise, descend, hinge from the baseline or reveal through a clipped word mask.",
        '"rise"',
      ),
      prop(
        "stagger",
        "number",
        "Milliseconds between pieces. The last piece starts within 1800 ms.",
        "42",
      ),
      prop(
        "duration",
        "number",
        "Entrance time for each piece in milliseconds, capped at 2200. Set to zero for static text.",
        "620",
      ),
    ],
    ["waiting", "entering", "complete", "offscreen", "reduced motion"],
  ),
  "rolling-number": guide(
    "Pair the reading with a meaningful metric name. Screen readers receive the formatted destination immediately. Keep number formatting consistent between the server and client and avoid announcing intermediate frames.",
    [
      prop(
        "value",
        "number",
        "Destination number. New updates begin at the currently displayed reading.",
      ),
      prop("from", "number", "Initial value before the first transition.", "0"),
      prop(
        "duration",
        "number",
        "Milliseconds per change, capped at 5000. Use zero for an immediate update.",
        "1100",
      ),
      prop("locale", "string", "Intl locale for separators and digit shapes.", '"en-US"'),
      prop(
        "options",
        "Intl.NumberFormatOptions",
        "Choose precision, compact notation, currency or units.",
      ),
    ],
    ["initial", "interpolating", "paused offscreen", "complete", "reduced motion"],
  ),
  "kinetic-text": guide(
    "Use for short display text with a visible play and pause button. The full phrase stays available to assistive technology. Reduced motion, missing grapheme support, more than 64 animated glyphs or more than 300 UTF-16 code units keep the phrase static.",
    [
      prop("text", "string", "Phrase to animate in grapheme clusters."),
      prop(
        "animated",
        "boolean",
        "Enable repeating animation while the text is visible and motion is permitted.",
        "false",
      ),
      prop(
        "effect",
        '"wave" | "pulse" | "tilt"',
        "Move, scale or rotate successive glyphs.",
        '"wave"',
      ),
      prop(
        "duration",
        "number",
        "Cycle duration in milliseconds, bounded to 500–8000. A nonpositive duration disables motion.",
        "1800",
      ),
      prop(
        "amplitude",
        "number",
        "Peak movement in pixels for wave, percent for pulse or degrees for tilt. Capped at 24. Zero disables motion.",
        "10",
      ),
    ],
    ["static", "looping", "paused offscreen", "reduced motion"],
  ),
};

const fundamentals = {
  button: guide(
    "Set type to button for actions inside forms. When using asChild, the single child must accept the passed props and ref. Give icon buttons a name.",
    [
      prop(
        "variant",
        '"default" | "primary" | "neon" | "ghost" | "outline" | "destructive"',
        "Match emphasis to the action. Reserve destructive for operations that remove data.",
        '"default"',
      ),
      prop(
        "size",
        '"sm" | "md" | "lg" | "icon"',
        "Choose a text button height or a square icon target.",
        '"md"',
      ),
      prop(
        "asChild",
        "boolean",
        "Apply button styling to a child element, such as a navigation link.",
        "false",
      ),
      prop(
        "animated",
        "boolean",
        "Give a press immediate feedback. Primary buttons also sweep a highlight once on hover or keyboard focus.",
        "true for primary, otherwise false",
      ),
      prop("type", '"button" | "submit" | "reset"', "Choose the native form behavior."),
      disabledProp,
    ],
    pressStates,
    buttonKeys,
  ),
  "icon-button": guide(
    "Describe the action in the label. Hide a decorative glyph from screen readers and use a tooltip for extra context.",
    [
      prop("label", "string", "Required action name forwarded to aria-label."),
      prop("size", '"sm" | "md" | "lg"', "Set the square control dimensions.", '"md"'),
      prop("variant", "ButtonProps['variant']", "Use the same surface variants as Button."),
      prop("children", "ReactNode", "Supply the icon to display."),
    ],
    pressStates,
    buttonKeys,
  ),
  "button-group": guide(
    "The wrapper has role group. Keep actions in reading order and label the group by purpose. Each child retains its own focus stop.",
    [
      prop("aria-label", "string", "Describe the shared task, such as Edit history."),
      prop(
        "children",
        "ReactNode",
        "Place adjacent buttons, ButtonGroupText and ButtonGroupSeparator in the desired order.",
      ),
    ],
    ["joined", "with separator", "with text"],
    buttonKeys,
  ),
  "copy-button": guide(
    "Keep the original text selectable in case clipboard access fails. Browsers usually require HTTPS and user activation.",
    [
      prop("value", "string", "Plain text to write to the clipboard."),
      prop(
        "idleLabel / copiedLabel",
        "string",
        "Label before copying and after a successful write.",
      ),
      prop(
        "iconOnly",
        "boolean",
        "Visually hide the label while keeping feedback available to screen readers.",
        "false",
      ),
      prop("resetAfter", "number", "Milliseconds before the success label resets.", "1600"),
      prop("onCopied", "() => void", "Runs after the clipboard accepts the text."),
    ],
    ["idle", "copying", "copied", "failed with retry"],
    buttonKeys,
  ),
  badge: guide(
    "Use a short text label that communicates meaning without color. Wrap the badge in an appropriately named link or button when it needs an action.",
    [
      prop(
        "variant",
        '"default" | "pink" | "cyan" | "green" | "yellow" | "red" | "outline"',
        "Choose the border, background and text palette.",
        '"default"',
      ),
      prop("animated", "boolean", "Enable a small hover lift and press scale.", "false"),
      prop("children", "ReactNode", "Compact text or a count with context."),
    ],
    ["neutral", "colored", "outlined", "animated"],
  ),
  card: guide(
    "CardTitle renders an h3. Check its position in the page outline and keep links or actions as real interactive children.",
    [
      prop("children", "ReactNode", "Compose CardHeader, CardContent and CardFooter."),
      prop("CardTitle.id", "string", "Identify the title for use with aria-labelledby."),
      prop("role", "AriaRole", "Use a named region for a standalone section when appropriate."),
    ],
    ["content only", "with heading", "with actions"],
  ),
  "aspect-ratio": guide(
    "Set a width on the parent. Fill the reserved area with a sized image or video, and choose object-fit to control cropping.",
    [
      prop("ratio", "number", "Width divided by height, such as 16 / 9.", "1"),
      prop("children", "ReactNode", "Media or layout content inside the ratio box."),
    ],
    ["square", "portrait", "landscape"],
  ),
  avatar: guide(
    "Give the image a meaningful alt when it identifies a person. Use empty alt text beside a visible duplicate name.",
    [
      prop(
        "AvatarImage.src",
        "string",
        "Portrait URL. The fallback covers missing or failed images.",
      ),
      prop("AvatarImage.alt", "string", "Text equivalent for the portrait."),
      prop(
        "AvatarFallback.delayMs",
        "number",
        "Delay the fallback to avoid a flash during a fast image load.",
      ),
      prop("AvatarFallback.children", "ReactNode", "Initials or a representative icon."),
    ],
    ["loading", "image loaded", "fallback"],
  ),
  breadcrumb: guide(
    "Place ancestor links in BreadcrumbList and end with BreadcrumbPage. It marks the current location and stays out of the tab sequence.",
    [
      prop("aria-label", "string", "Localize the navigation landmark name.", '"breadcrumb"'),
      prop("BreadcrumbLink.href", "string", "Address of a parent route."),
      prop("BreadcrumbPage.children", "ReactNode", "Name of the current page."),
    ],
    ["ancestor", "current", "collapsed path"],
    linkKeys,
  ),
  pagination: guide(
    "Give every page link a real URL. Render unavailable previous or next destinations as plain text or omit them.",
    [
      prop("PaginationLink.href", "string", "URL containing the destination page or cursor."),
      prop(
        "PaginationLink.isActive",
        "boolean",
        "Mark the current page with aria-current and the active appearance.",
      ),
      prop(
        "PaginationLink.size",
        "ButtonProps['size']",
        "Choose a square numeric link or a labeled control.",
        '"icon"',
      ),
    ],
    ["available", "current", "ellipsis"],
    linkKeys,
  ),
  separator: guide(
    "Keep visual dividers decorative. Use decorative false when a section boundary conveys structure to assistive technology.",
    [
      prop(
        "orientation",
        '"horizontal" | "vertical"',
        "Set the divider axis. Vertical dividers need a parent with height.",
        '"horizontal"',
      ),
      prop(
        "decorative",
        "boolean",
        "Hide purely visual lines from accessibility semantics.",
        "true",
      ),
    ],
    ["horizontal", "vertical", "semantic"],
  ),
  label: guide(
    "Match htmlFor to the control id. Keep interactive help links outside the label so pointer activation targets the intended field.",
    [
      prop("htmlFor", "string", "ID of the associated labelable element."),
      prop("children", "ReactNode", "Persistent field name, including units when needed."),
    ],
    ["default", "associated with disabled control"],
  ),
  code: guide(
    "Use InlineCode for a term in running prose and Code inside a pre element for whitespace-sensitive text. Pass snippets as strings.",
    [
      prop("children", "ReactNode", "Literal code, CLI flag or identifier."),
      prop(
        "dir",
        '"ltr" | "rtl" | "auto"',
        "Keep code punctuation in reading order in localized paragraphs.",
      ),
    ],
    ["inline", "plain", "preformatted"],
  ),
  kbd: guide(
    "Kbd displays keyboard hints. Pair it with a working command and spell out unfamiliar key symbols for screen readers.",
    [
      prop("children", "ReactNode", "Key name or symbol."),
      prop("KbdGroup.children", "ReactNode", "Adjacent keycaps forming a chord or sequence."),
    ],
    ["single key", "chord"],
  ),
  input: guide(
    "Link a visible label to the input id. Associate help and validation messages using aria-describedby. Keep format hints visible after typing starts.",
    [
      prop(
        "type",
        "HTMLInputTypeAttribute",
        "Pick browser behavior for text, email, URL or another supported input type.",
        '"text"',
      ),
      ...textProps,
      prop("name", "string", "Field key used in a native submission."),
      prop("autoComplete", "string", "Give the browser a field purpose for autofill."),
      disabledProp,
    ],
    editStates,
    inputKeys,
  ),
  textarea: guide(
    "Provide a visible label and leave room for multiline content. Explain any length limit before editing starts.",
    [
      ...textProps,
      prop("rows", "number", "Starting number of visible lines, subject to CSS minimum height."),
      prop("maxLength", "number", "Browser limit measured in UTF-16 code units."),
      prop("readOnly", "boolean", "Keep text selectable while preventing changes."),
    ],
    editStates,
    [...inputKeys, key("Enter", "Insert a line break.")],
  ),
  "input-group": guide(
    "Label the nested input or textarea directly. Connect a unit or prefix with aria-describedby and hide purely decorative icons.",
    [
      prop(
        "children",
        "ReactNode",
        "Combine one InputGroupInput or InputGroupTextarea with addons, text and optional actions.",
      ),
      prop("InputGroupInput.id", "string", "Associate the editable control with its label."),
      prop(
        "InputGroupButton.type",
        '"button" | "submit" | "reset"',
        "Choose how the adjoining action behaves inside a form.",
        '"button"',
      ),
    ],
    ["empty", "focus within", "multiline", "with action"],
    [...inputKeys, key("Space / Enter", "Activate a focused addon button.")],
  ),
  "search-input": guide(
    "Use a controlled value when providing a clear action. Clear the query in onClear and restore focus to the input when the action disappears.",
    [
      ...textProps,
      prop(
        "onClear",
        "() => void",
        "Show the clear action for a nonempty value and handle its activation.",
      ),
      prop("aria-controls", "string", "Identify a result list filtered by the query."),
    ],
    ["empty", "query entered", "clear available"],
    [...inputKeys, key("Enter / Space", "Activate the focused Clear search button.")],
  ),
  "password-input": guide(
    "Let the built-in reveal button manage the input type. Preserve paste and password manager support and keep password requirements visible.",
    [
      prop(
        "autoComplete",
        '"current-password" | "new-password"',
        "Tell password managers whether to retrieve or generate credentials.",
      ),
      prop("minLength", "number", "Minimum browser-validated password length."),
      ...textProps,
    ],
    ["masked", "revealed", "invalid"],
    [...inputKeys, key("Space / Enter", "Toggle visibility with the focused reveal button.")],
  ),
  "input-otp": guide(
    "Label the shared input once. Render one slot for each allowed character and keep the code as a string to preserve leading zeros.",
    [
      prop("maxLength", "number", "Number of characters required for completion."),
      prop("InputOTPSlot.index", "number", "Zero-based position in the shared input."),
      prop("value / defaultValue", "string", "Current or initial code."),
      prop(
        "onChange / onComplete",
        "(code: string) => void",
        "Handle edits or run an action when the code is complete.",
      ),
      prop("pattern", "string", "Restrict allowed input using a regular expression string."),
    ],
    ["empty", "active slot", "partially filled", "complete"],
    [
      key("Tab", "Focus the single input behind the slots."),
      key("← / →", "Move the caret."),
      key("Backspace", "Remove the preceding character."),
    ],
  ),
  "time-picker": guide(
    "The browser displays the native time editor using local preferences. Store the resulting wall-clock string and specify a time zone separately for scheduled events.",
    [
      prop("value / defaultValue", "string", "Use 24-hour HH:mm or HH:mm:ss for second precision."),
      prop("min / max", "string", "Earliest and latest valid time strings."),
      prop("step", "number", "Allowed increment in seconds.", "60"),
      prop(
        "onChange",
        "ChangeEventHandler<HTMLInputElement>",
        "Read the normalized value from the input.",
      ),
    ],
    ["empty", "editing", "valid", "out of range"],
    [
      key("Tab", "Move between controls or native segments."),
      key("↑ / ↓", "Adjust the selected time segment where the browser supports it."),
    ],
  ),
  form: guide(
    "Spread useForm methods onto Form and place a native form inside it. Keep FormLabel, FormControl, FormDescription and FormMessage in the same FormItem to share field IDs.",
    [
      prop("FormField.name", "FieldPath<TFieldValues>", "Path registered with React Hook Form."),
      prop(
        "FormField.control",
        "Control<TFieldValues>",
        "Pass the control object returned by useForm.",
      ),
      prop(
        "FormField.render",
        "ControllerProps['render']",
        "Connect field handlers and the ref to one editable control.",
      ),
      prop(
        "FormField.rules",
        "ControllerProps['rules']",
        "Set field-level constraints and validation messages.",
      ),
    ],
    ["pristine", "dirty", "touched", "invalid", "submitting"],
    [
      key("Tab", "Follow the native field order."),
      key("Enter", "Submit from eligible controls in the inner form."),
    ],
  ),
  checkbox: guide(
    "Use a visible label and a unique id. Reserve the indeterminate state for aggregate choices such as selecting several rows.",
    [
      prop(
        "checked / defaultChecked",
        'boolean | "indeterminate"',
        "Control the selection or set its initial state.",
      ),
      prop(
        "onCheckedChange",
        '(state: boolean | "indeterminate") => void',
        "Update the selection, preserving the mixed state when needed.",
      ),
      prop("name / value", "string", "Identify the checked option in a form submission."),
      disabledProp,
    ],
    ["unchecked", "checked", "indeterminate", "disabled"],
    [key("Tab", "Focus the checkbox."), key("Space", "Toggle the checked state.")],
  ),
  switch: guide(
    "Give the switch a stable setting name such as Email alerts. Let the checked state communicate whether the setting is active.",
    [
      prop("checked / defaultChecked", "boolean", "Bind the setting or choose its initial state."),
      prop("onCheckedChange", "(checked: boolean) => void", "Receive the next on or off state."),
      prop("name", "string", "Submit a value when the setting is enabled."),
      disabledProp,
    ],
    ["off", "on", "disabled"],
    buttonKeys,
  ),
  "radio-group": guide(
    "Give the group a shared question with aria-labelledby and pair each item with a visible answer label.",
    [
      ...selectionProps,
      prop("RadioGroupItem.value", "string", "Unique answer identifier."),
      prop("name", "string", "Shared form submission key."),
      prop(
        "orientation",
        '"horizontal" | "vertical"',
        "Restrict arrow navigation to the matching layout axis.",
      ),
    ],
    ["unselected", "selected", "disabled"],
    [
      key("Tab", "Enter at the checked answer or first enabled item."),
      key("Arrow keys", "Move to and select another answer."),
      key("Space", "Check the focused option."),
    ],
  ),
  select: guide(
    "Name SelectTrigger with a visible label. Give each SelectItem a unique nonempty string and use SelectValue for the placeholder.",
    [
      ...selectionProps,
      prop("SelectValue.placeholder", "ReactNode", "Display when the selection is empty."),
      prop(
        "SelectContent.position",
        '"item-aligned" | "popper"',
        "Align with the selected item or position relative to the trigger.",
        '"popper"',
      ),
      prop("name", "string", "Submit the selected string under this field name."),
    ],
    ["placeholder", "open", "selected", "disabled"],
    [
      key("Space / Enter", "Open the list or select the focused option."),
      key("↑ / ↓", "Move through enabled options."),
      key("Type a prefix", "Find a matching option."),
      key("Escape", "Dismiss without changing the selection."),
    ],
  ),
  toggle: guide(
    "Keep the label stable, for example Bold, so aria-pressed conveys the state. Prefer pressed and onPressedChange over the deprecated checked aliases.",
    [
      prop(
        "pressed / defaultPressed",
        "boolean",
        "Control the pressed state or its initial value.",
      ),
      prop(
        "onPressedChange",
        "(pressed: boolean) => void",
        "Apply the next state to the selected tool.",
      ),
      disabledProp,
    ],
    ["off", "on", "disabled"],
    buttonKeys,
  ),
  "toggle-group": guide(
    "Name the group and each icon-only item. A single-selection group can return an empty string when the active item is pressed again.",
    [
      prop(
        "type",
        '"single" | "multiple"',
        "Choose one active option or a set of independent options.",
      ),
      prop(
        "value / defaultValue",
        "string | string[]",
        "Use a string in single mode and an array in multiple mode.",
      ),
      prop(
        "onValueChange",
        "(value: string) => void | (values: string[]) => void",
        "Receive the selection for the chosen mode.",
      ),
      prop("ToggleGroupItem.value", "string", "Stable option identifier."),
      prop("variant", '"default" | "outline"', "Choose the shared item treatment."),
      prop("size", '"sm" | "md" | "lg"', "Set the default item dimensions."),
    ],
    ["single", "multiple", "none selected", "disabled"],
    [
      key("Tab", "Enter the group."),
      key("Arrow keys", "Move focus among items."),
      key("Enter / Space", "Toggle the focused item."),
    ],
  ),

  accordion: guide(
    "Give each AccordionItem a unique value. Keep the trigger a short descriptive heading and place secondary actions outside it.",
    [
      prop("type", '"single" | "multiple"', "Allow one expanded panel or several."),
      prop(
        "value / defaultValue",
        "string | string[]",
        "Use an item identifier in single mode or an array in multiple mode.",
      ),
      prop(
        "collapsible",
        "boolean",
        "Allow a single open panel to close when its trigger is activated again.",
        "false",
      ),
      prop("AccordionItem.value", "string", "Identify the trigger and its corresponding content."),
      prop("AccordionItem.disabled", "boolean", "Skip this section during interaction."),
    ],
    ["collapsed", "expanded", "disabled"],
    [
      key("Tab", "Visit panel triggers and visible controls."),
      key("Enter / Space", "Toggle the focused panel."),
      key("↑ / ↓", "Move between vertical triggers."),
      key("Home / End", "Focus the first or last enabled trigger."),
    ],
  ),
  collapsible: guide(
    "Use CollapsibleTrigger as the only control for a section and keep a meaningful button label visible in either state.",
    [
      ...openProps,
      disabledProp,
      prop(
        "CollapsibleContent.forceMount",
        "true",
        "Keep the panel mounted for custom exit transitions. Ensure closed content is hidden and unfocusable.",
      ),
    ],
    ["closed", "open", "disabled"],
    buttonKeys,
  ),
  tabs: guide(
    "Name TabsList and match each TabsTrigger value to one TabsContent. Use manual activation when panels require a network request.",
    [
      ...selectionProps,
      prop(
        "activationMode",
        '"automatic" | "manual"',
        "Choose whether focus also changes the visible panel.",
        '"automatic"',
      ),
      prop(
        "orientation",
        '"horizontal" | "vertical"',
        "Set the navigation axis and match it in the layout.",
        '"horizontal"',
      ),
      prop("TabsTrigger.disabled", "boolean", "Make an unavailable tab inert."),
    ],
    ["inactive", "active", "disabled"],
    [
      key("Tab", "Enter at the selected tab or move on to the panel."),
      key("← / → or ↑ / ↓", "Move focus along the tab list."),
      key("Space / Enter", "Activate a tab in manual mode."),
      key("Home / End", "Move to the first or last enabled tab."),
    ],
  ),
  dialog: guide(
    "Include DialogTitle and a concise DialogDescription. Keep an accessible close control and choose an initial focus target that fits the task.",
    [
      ...openProps,
      prop("modal", "boolean", "Constrain interaction to the dialog while open.", "true"),
      prop("DialogTrigger.asChild", "boolean", "Use a single child button as the opener."),
      prop(
        "DialogContent.onOpenAutoFocus",
        "(event: Event) => void",
        "Prevent the default when moving focus to a specific element yourself.",
      ),
    ],
    popupStates,
    modalKeys,
  ),
  "alert-dialog": guide(
    "Describe the consequence in AlertDialogDescription and use an explicit action label. Include AlertDialogCancel so users can exit without applying the action.",
    [
      ...openProps,
      prop("AlertDialogTitle.children", "ReactNode", "Short statement of the decision required."),
      prop(
        "AlertDialogAction.onClick",
        "MouseEventHandler",
        "Perform the confirmed action. Manage open state when waiting for an async result.",
      ),
      prop("AlertDialogCancel.children", "ReactNode", "The safe exit that receives initial focus."),
    ],
    popupStates,
    modalKeys,
  ),
  drawer: guide(
    "Use DrawerTitle and DrawerDescription inside DrawerContent. Include a DrawerClose button so users can dismiss the bottom drawer without dragging.",
    [
      ...openProps,
      prop(
        "dismissible",
        "boolean",
        "Allow outside interaction and swipe dismissal when enabled.",
        "true",
      ),
      prop(
        "snapPoints",
        "(number | string)[]",
        "Set ordered resting heights as viewport fractions or pixel strings.",
      ),
      prop("modal", "boolean", "Limit interaction to the drawer while open.", "true"),
      prop(
        "autoFocus",
        "boolean",
        "Move focus inside on open. Enabled by default for modal drawers.",
        "modal",
      ),
    ],
    ["closed", "dragging", "open", "snapped"],
    modalKeys,
  ),
  sheet: guide(
    "Give SheetContent a SheetTitle. Describe the panel purpose with SheetDescription and preserve an obvious way to return to the page.",
    [
      ...openProps,
      prop(
        "SheetContent.side",
        '"top" | "right" | "bottom" | "left"',
        "Choose the physical edge for entry and exit.",
        '"right"',
      ),
      prop("SheetTrigger.asChild", "boolean", "Attach trigger behavior to a child control."),
    ],
    popupStates,
    modalKeys,
  ),
  popover: guide(
    "Keep interactive controls in PopoverContent and give the trigger a meaningful name. Use PopoverAnchor when the panel should align to a different element.",
    [
      ...openProps,
      prop("modal", "boolean", "Restrict outside interaction while the panel is open.", "false"),
      prop(
        "PopoverContent.align",
        '"start" | "center" | "end"',
        "Align the content with the trigger or anchor.",
        '"center"',
      ),
      prop("PopoverContent.sideOffset", "number", "Distance from the anchor in pixels.", "6"),
    ],
    popupStates,
    [
      ...buttonKeys,
      key("Tab", "Move through the open content."),
      key("Escape", "Close the panel and return to the trigger."),
    ],
  ),
  tooltip: guide(
    "Wrap related tooltips in TooltipProvider and use a focusable trigger. Keep the hint brief and put links or actions in a popover instead.",
    [
      ...openProps,
      prop(
        "delayDuration",
        "number",
        "Milliseconds before a pointer hover opens the hint. Inherits from TooltipProvider.",
      ),
      prop(
        "TooltipContent.side",
        '"top" | "right" | "bottom" | "left"',
        "Preferred edge before collision handling.",
      ),
      prop("TooltipContent.sideOffset", "number", "Gap from the trigger in pixels.", "6"),
    ],
    ["closed", "delayed", "visible"],
    [
      key("Tab", "Reveal the hint when the trigger receives focus."),
      key("Escape", "Dismiss the hint without moving focus."),
    ],
  ),
  "hover-card": guide(
    "Use the card for a supplementary preview. Make the trigger a real link to the same information for touch and keyboard users.",
    [
      ...openProps,
      prop(
        "openDelay / closeDelay",
        "number",
        "Set the delays in milliseconds for entering and leaving the preview.",
      ),
      prop(
        "HoverCardContent.align",
        '"start" | "center" | "end"',
        "Align the preview to the link.",
        '"center"',
      ),
      prop(
        "HoverCardContent.sideOffset",
        "number",
        "Pixel gap separating the preview from the link.",
        "8",
      ),
    ],
    ["waiting", "previewing", "closed"],
    linkKeys,
  ),
  "dropdown-menu": guide(
    "Use a named button for DropdownMenuTrigger. Label each action by its outcome and keep disabled items visible when their availability matters.",
    [
      ...openProps,
      prop(
        "DropdownMenuContent.sideOffset",
        "number",
        "Gap in pixels between the menu and trigger.",
        "6",
      ),
      ...menuItemProps,
    ],
    ["closed", "open", "submenu", "disabled item"],
    [key("Enter / Space / ↓", "Open from the trigger."), ...menuKeys],
  ),
  "context-menu": guide(
    "Use a focusable target and provide a visible alternate action menu for touch devices or browsers with reserved context shortcuts.",
    [
      prop("onOpenChange", "(open: boolean) => void", "Observe menu visibility changes."),
      prop(
        "ContextMenuTrigger.disabled",
        "boolean",
        "Restore default context behavior on the target.",
      ),
      ...menuItemProps,
    ],
    ["closed", "open at target", "submenu"],
    [key("Shift+F10 / Menu", "Request the context menu on supported browsers."), ...menuKeys],
  ),
  menubar: guide(
    "Label the complete menubar and give each MenubarTrigger a short category name. Shortcut hints describe commands that your application registers separately.",
    [
      ...selectionProps,
      prop("MenubarMenu.value", "string", "ID of one top-level menu."),
      prop("loop", "boolean", "Wrap focus when moving past the final trigger."),
      ...menuItemProps,
    ],
    ["idle", "open", "submenu", "checked item"],
    [key("← / →", "Move between top-level triggers or into and out of submenus."), ...menuKeys],
  ),
  "navigation-menu": guide(
    "Use NavigationMenuLink for destinations and NavigationMenuTrigger for sections with panels. Give the navigation landmark a distinct name.",
    [
      ...selectionProps,
      prop(
        "delayDuration",
        "number",
        "Wait this many milliseconds before opening a panel on hover.",
      ),
      prop("NavigationMenuLink.active", "boolean", "Mark the link to the current page."),
      prop("NavigationMenuItem.value", "string", "Identify a section in controlled navigation."),
    ],
    ["closed", "expanded", "current link"],
    [
      ...linkKeys,
      key("Space / Enter", "Open a focused section trigger."),
      key("Arrow keys", "Move within the menu or enter an open panel."),
      key("Escape", "Close the panel and return focus to its trigger."),
    ],
  ),
  command: guide(
    "Label the command collection, provide CommandEmpty for no results and give items stable unique values. Wrap in a dialog when using it as a modal palette.",
    [
      prop("label", "string", "Accessible name for the command list.", '"Command menu"'),
      prop(
        "value / onValueChange",
        "string / (value: string) => void",
        "Control the highlighted command.",
      ),
      prop(
        "CommandInput.onValueChange",
        "(query: string) => void",
        "Read changes to the filter text independently from selection.",
      ),
      prop(
        "shouldFilter",
        "boolean",
        "Turn off internal filtering when a server supplies ranked matches.",
        "true",
      ),
      prop("CommandItem.onSelect", "(value: string) => void", "Run the selected command."),
    ],
    ["idle", "filtering", "match highlighted", "no results"],
    [
      key("Type", "Filter available commands."),
      key("↑ / ↓", "Highlight the previous or next match."),
      key("Enter", "Run the highlighted command."),
    ],
  ),
  "command-bar": guide(
    "This trigger opens a command palette through your onClick handler. Register any displayed shortcut in your application and preserve a visible pointer target.",
    [
      prop(
        "children",
        "ReactNode",
        "Search prompt displayed beside the icon.",
        '"Search commands…"',
      ),
      prop(
        "shortcut",
        "ReactNode",
        "Display platform-appropriate keycaps, or pass null to omit them.",
      ),
      prop(
        "onClick",
        "MouseEventHandler<HTMLButtonElement>",
        "Open the command menu and move focus to its search input.",
      ),
    ],
    pressStates,
    buttonKeys,
  ),
  "date-picker": guide(
    "Use local calendar dates for the inclusive bounds. Selection and month navigation follow the same interval.",
    [
      prop("value / defaultValue", "Date", "Control the selected date or supply an initial date."),
      prop(
        "onValueChange",
        "(date: Date | undefined) => void",
        "Receive the selected date or undefined when cleared.",
      ),
      prop(
        "fromDate / toDate",
        "Date",
        "First and last selectable days, inclusive. Either limit may be omitted.",
      ),
      prop("placeholder", "string", "Trigger text before selection.", '"Pick a date"'),
      disabledProp,
    ],
    ["empty", "open", "selected", "unavailable day", "disabled"],
    [
      key("Enter / Space", "Open the picker or select the focused day."),
      key("Arrow keys", "Move through available days and weeks."),
      key("Escape", "Close the picker and return focus to its trigger."),
    ],
  ),
  "file-upload": guide(
    "The named native input handles browsing and drops. An invalid replacement clears the entire selection and announces why. Cancelling the picker keeps the current selection. Validate accepted files again on the server.",
    [
      prop("label", "ReactNode", "Visible name of the file input.", '"Drop files or browse"'),
      prop("description", "ReactNode", "Describe accepted files and restrictions."),
      prop("name", "string", "Submit files under this form field name."),
      prop(
        "onFilesChange",
        "(files: File[]) => void",
        "Receive the submitted selection, or an empty array after clearing or rejection.",
      ),
      prop(
        "accept",
        "string",
        "Comma-separated extensions, MIME types or media wildcards, such as .csv,image/*.",
      ),
      prop("multiple", "boolean", "Allow more than one file per selection.", "false"),
      prop("required", "boolean", "Require at least one accepted file for submission.", "false"),
      disabledProp,
    ],
    ["empty", "selected", "rejected", "disabled"],
    [
      key("Enter / Space", "Open the file picker or activate Clear selection."),
      key("Tab", "Move from the file input to Clear selection when files are present."),
    ],
  ),
  "number-field": guide(
    "Label the numeric input and use readOnly for a focusable value that cannot be changed. Both steppers respect the same limits as the field.",
    [
      prop("value", "number", "Controlled numeric value."),
      prop("defaultValue", "number", "Initial uncontrolled value.", "0"),
      prop("onValueChange", "(value: number) => void", "Receive a bounded value when it changes."),
      prop("min / max", "number | string", "Lower and upper numeric limits."),
      prop(
        "step",
        "number | string",
        "Positive step size. With any, the buttons step by one.",
        "1",
      ),
      prop("readOnly", "boolean", "Prevent editing and disable both steppers.", "false"),
      disabledProp,
    ],
    ["editable", "at limit", "read-only", "disabled"],
    [
      key("↑ / ↓", "Increase or decrease the focused input by one step."),
      key("Enter / Space", "Activate the focused stepper."),
    ],
  ),
  "tree-view": guide(
    "Give the tree a descriptive aria-label or aria-labelledby. Focus moves independently of selection and skips disabled items.",
    [
      prop(
        "nodes",
        "TreeNode[]",
        "Nested items with unique IDs, labels, optional icons, children and disabled states.",
      ),
      prop(
        "selectedId",
        "string",
        "Control selection with a node ID. Omit to manage selection internally.",
      ),
      prop("onSelect", "(node: TreeNode) => void", "Receive the activated node."),
      prop("defaultExpanded", "string[]", "Node IDs expanded on first render.", "[]"),
    ],
    ["expanded", "collapsed", "focused", "selected", "disabled"],
    [
      key("Tab", "Enter or leave the tree through a single tab stop."),
      key("↑ / ↓", "Move to the previous or next visible, enabled item."),
      key("→", "Expand a folder or enter its first enabled child."),
      key("←", "Collapse a folder or move to the parent."),
      key("Home / End", "Focus the first or last enabled item."),
      key("Enter / Space", "Select an item and toggle its folder if present."),
    ],
  ),
  calendar: guide(
    "Choose the selection mode before binding dates. Provide an accessible month name and use date objects with a consistent time zone across server and client.",
    [
      prop(
        "mode",
        '"single" | "multiple" | "range"',
        "Select one date, several dates or an interval.",
      ),
      prop(
        "selected",
        "Date | Date[] | DateRange",
        "Value shape follows the mode. Leave undefined when nothing is selected.",
      ),
      prop("onSelect", "OnSelectHandler<T>", "Receive the updated selection and triggering date."),
      prop("disabled", "Matcher | Matcher[]", "Exclude unavailable dates from selection."),
      prop(
        "showOutsideDays",
        "boolean",
        "Display neighboring dates in the current month grid.",
        "true",
      ),
    ],
    ["today", "selected", "disabled", "range start", "range end"],
    [
      key("← / →", "Move by one day."),
      key("↑ / ↓", "Move by one week."),
      key("Page Up / Page Down", "Move by one month."),
      key("Home / End", "Move to a week boundary."),
      key("Enter / Space", "Select the focused day."),
    ],
  ),
  carousel: guide(
    "Name the carousel region and describe each slide, including its position. Keep the previous and next controls accessible and provide pause controls for autoplay plugins.",
    [
      prop(
        "orientation",
        '"horizontal" | "vertical"',
        "Set the slide axis and position the controls.",
        '"horizontal"',
      ),
      prop("opts", "EmblaOptionsType", "Configure alignment, looping or slide grouping."),
      prop("plugins", "EmblaPluginType[]", "Pass optional Embla extensions."),
      prop(
        "setApi",
        "(api: CarouselApi) => void",
        "Receive the carousel API for slide indicators or custom controls.",
      ),
    ],
    ["first slide", "between slides", "last slide", "looping"],
    [
      key("← / →", "Move to the previous or next slide when focus is inside the carousel."),
      key("Enter / Space", "Use the focused previous or next control."),
    ],
  ),
  resizable: guide(
    "Place ResizableHandle between sibling panels. Give the group a bounded size and ensure each panel remains usable at its minimum size.",
    [
      prop(
        "orientation",
        '"horizontal" | "vertical"',
        "Arrange panels side by side or in a stack.",
      ),
      prop(
        "ResizablePanel.defaultSize",
        "number | string",
        "Initial panel size. Use a percentage string for proportional layouts.",
      ),
      prop(
        "ResizablePanel.minSize",
        "number | string",
        "Lower size bound for the adjacent handle.",
      ),
      prop("ResizableHandle.withHandle", "boolean", "Show a grip in the separator."),
    ],
    ["rest", "focused handle", "resizing", "at size bound"],
    [
      key("Tab", "Focus the separator between panels."),
      key("Arrow keys", "Resize the neighboring panels along their layout axis."),
    ],
  ),
  "scroll-area": guide(
    "Constrain the root height to make content scrollable. Keep important actions reachable and verify that the viewport can receive keyboard focus in supported browsers.",
    [
      prop(
        "type",
        '"auto" | "always" | "scroll" | "hover"',
        "Set when the scrollbar is visible.",
        '"hover"',
      ),
      prop(
        "scrollHideDelay",
        "number",
        "Milliseconds to wait before hiding an inactive scrollbar.",
      ),
      prop("children", "ReactNode", "Content inside the vertically scrolling viewport."),
    ],
    ["content fits", "overflow", "scrolling"],
    [
      key("Page Up / Page Down", "Scroll a focused viewport by roughly one screen."),
      key("Home / End", "Reach a boundary of the active scroll region."),
    ],
  ),

  alert: guide(
    "The root announces urgent updates with role alert. Set role to status for a nonurgent update or use a plain container for static instructions.",
    [
      prop(
        "variant",
        '"default" | "info" | "success" | "warning" | "destructive"',
        "Match the tone to the outcome.",
        '"default"',
      ),
      prop("role", "AriaRole", "Set announcement urgency.", '"alert"'),
      prop(
        "children",
        "ReactNode",
        "Combine AlertTitle, AlertDescription and an optional decorative icon.",
      ),
    ],
    ["informational", "success", "warning", "destructive"],
  ),
  progress: guide(
    "Name the task with aria-label or aria-labelledby. Pass null while the total is unknown. Show a readable percentage or remaining amount alongside the bar.",
    [
      prop(
        "value",
        "number | null",
        "Completed units. Values are bounded between zero and max. An omitted or nonfinite value shows an indeterminate bar.",
      ),
      prop("max", "number", "Positive total used by both the fill and accessible range.", "100"),
      prop(
        "getValueLabel",
        "(value: number, max: number) => string",
        "Provide a localized value such as 3 of 8 files.",
      ),
    ],
    ["indeterminate", "in progress", "complete"],
  ),
  spinner: guide(
    "The SVG has role status and a default loading label. If visible text already announces the task, hide the duplicate icon with aria-hidden.",
    [
      prop("aria-label", "string", "Describe the pending operation.", '"Loading"'),
      prop("strokeWidth", "number | string", "Adjust the width of the circular stroke."),
    ],
    ["spinning", "reduced motion"],
  ),
  skeleton: guide(
    "Match the final layout to prevent shifts. Hide placeholders from assistive technology and mark the surrounding region busy while data loads.",
    [
      prop("aria-hidden", "boolean", "Hide decorative blocks from the accessibility tree."),
      prop(
        "style",
        "CSSProperties",
        "Set dimensions or aspect ratio when the loaded content size is known.",
      ),
    ],
    ["placeholder", "reduced motion"],
  ),
  "loading-overlay": guide(
    "Render inside a positioned region. Disable or make covered controls inert for the duration of a blocking operation, then restore access when the overlay unmounts.",
    [
      prop("label", "ReactNode", "Short task name above the supporting message.", '"Loading"'),
      prop(
        "description",
        "ReactNode",
        "Explain what is happening or how long the task usually takes.",
      ),
    ],
    ["busy", "with description"],
  ),
  "empty-state": guide(
    "Explain why the list is empty. Suggest a specific recovery action when users can create an item, retry or change the current filters.",
    [
      prop("title", "ReactNode", "Name the missing content."),
      prop("description", "ReactNode", "Provide context and a next step."),
      prop("icon", "ReactNode", "Optional supporting symbol."),
      prop("action", "ReactNode", "A working button or link for the suggested next step."),
    ],
    ["empty collection", "no matches", "with action"],
    [key("Tab", "Reach an optional action when supplied.")],
  ),
  sonner: guide(
    "Mount one Toaster near the app root. Keep critical information and time-sensitive actions available after the message disappears.",
    [
      prop(
        "position",
        "ToasterProps['position']",
        "Choose a viewport corner or center edge.",
        '"bottom-right"',
      ),
      prop("theme", '"dark" | "light" | "system"', "Set the notification appearance.", '"dark"'),
      prop("duration", "number", "Default display time in milliseconds."),
      prop("hotkey", "string[]", "Override the key combination for focusing notifications."),
      prop("closeButton", "boolean", "Add a visible dismiss action."),
    ],
    ["queued", "visible", "expanded", "dismissed"],
    [
      key("Alt+T", "Focus the toast region with the default shortcut."),
      key("Tab", "Move to available toast actions."),
      key("Escape", "Return focus from the toast region."),
    ],
  ),
  "status-indicator": guide(
    "The glowing dot is decorative. Include the actual state as child text, especially when users need to distinguish warning, idle and offline.",
    [
      prop(
        "status",
        '"online" | "warning" | "offline" | "info" | "idle"',
        "Set the LED and text tone.",
        '"idle"',
      ),
      prop("pulse", "boolean", "Animate the dot when reduced motion is off.", "false"),
      prop("children", "ReactNode", "Visible status message."),
    ],
    ["online", "warning", "offline", "info", "idle"],
  ),
  chart: guide(
    "Provide a title and a text summary or accessible data table. Keep series identifiers stable and use trusted CSS values in the chart config.",
    [
      prop(
        "ChartContainer.config",
        "ChartConfig",
        "Map each series key to a label and icon plus a color or light and dark theme values.",
      ),
      prop("ChartContainer.id", "string", "Optional unique suffix for the scoped chart styles."),
      prop("ChartContainer.children", "ReactElement", "Supply one responsive Recharts chart."),
      prop(
        "ChartTooltipContent.indicator",
        '"line" | "dot" | "dashed"',
        "Style the series symbol in a tooltip.",
        '"dot"',
      ),
      prop("ChartLegendContent.hideIcon", "boolean", "Suppress custom icons in the chart key."),
    ],
    ["single series", "multiple series", "tooltip", "legend"],
  ),
  "data-list": guide(
    "Use a definition list for key-value pairs. Keep each label and its value together in a DataListItem so the association survives layout changes.",
    [
      prop("children", "ReactNode", "One or more DataListItem rows inside the dl."),
      prop("DataListLabel.children", "ReactNode", "The term displayed in a dt element."),
      prop(
        "DataListValue.children",
        "ReactNode",
        "A dd containing the corresponding description or value.",
      ),
    ],
    ["single pair", "multiple pairs", "rich value"],
  ),
  "activity-stream": guide(
    "Supply events in reading order with stable IDs. Include the outcome in each title or detail, especially when providing a custom icon in place of the status light.",
    [
      prop(
        "items",
        "ActivityItem[]",
        "Events with a required title and optional id, detail and time.",
      ),
      prop(
        "items[].status",
        '"online" | "warning" | "error" | "info" | "idle"',
        "Tone for the default event marker.",
        '"idle"',
      ),
      prop(
        "items[].icon",
        "ReactNode",
        "Replace the default marker with an event-specific symbol.",
      ),
    ],
    ["status marker", "custom icon", "timestamped"],
  ),
  timeline: guide(
    "Order entries chronologically or clearly label a newest-first view. A time element with dateTime preserves the exact timestamp behind a compact date.",
    [
      prop(
        "progressive",
        "boolean",
        "Trace the rail against the nearest scrolling container or the page. Keyboard users need a focusable, named region for a nested viewport. Reduced motion keeps a static rail.",
        "false",
      ),
      prop("items", "TimelineItem[]", "Milestones with a required title and optional stable id."),
      prop(
        "items[].time / description",
        "ReactNode",
        "Provide timing and the outcome of each milestone.",
      ),
      prop("items[].icon", "ReactNode", "Customize the timeline marker."),
    ],
    ["title only", "dated", "annotated", "scroll progress", "reduced motion"],
  ),
  stepper: guide(
    "Use the ordered list to show progress. Include a textual current-step cue and supply separate Back and Continue controls for navigation.",
    [
      prop("items", "StepperItem[]", "Ordered steps with a title and optional description."),
      prop(
        "current",
        "number",
        "Zero-based active index. Earlier steps show check marks. Pass the item count to mark all steps complete.",
      ),
    ],
    ["upcoming", "current", "complete"],
  ),
  "connection-status": guide(
    "Use a short public endpoint name and omit stale latency readings after disconnecting. Avoid announcing every latency sample in a live region.",
    [
      prop(
        "state",
        '"connected" | "connecting" | "disconnected"',
        "Determines the visible state, wireless icon and LED.",
      ),
      prop("endpoint", "ReactNode", "Optional service or region label."),
      prop("latency", "number", "Round-trip time in milliseconds."),
    ],
    ["connected", "connecting", "disconnected"],
  ),
  "deployment-status": guide(
    "Pair the project name with the environment to distinguish simultaneous releases. Use a short commit identifier and a duration with units.",
    [
      prop("name", "ReactNode", "Project or deployment identifier."),
      prop(
        "status",
        '"queued" | "building" | "ready" | "failed"',
        "Select the deployment stage, label and icon.",
      ),
      prop("environment", "ReactNode", "Destination such as staging or production."),
      prop("commit / duration", "ReactNode", "Revision and elapsed time displayed as metadata."),
    ],
    ["queued", "building", "ready", "failed"],
  ),
  "diagnostic-panel": guide(
    "Write the result in each check title and include a repair or investigation step for failures. Order urgent problems before informational findings.",
    [
      prop("title", "ReactNode", "Heading for the group of checks.", '"Diagnostics"'),
      prop(
        "items",
        "DiagnosticItem[]",
        "Checks with a title and severity plus optional id and detail.",
      ),
      prop(
        "items[].severity",
        '"pass" | "info" | "warning" | "error"',
        "Choose the icon and accent for a result.",
      ),
    ],
    ["pass", "info", "warning", "error"],
  ),
  "hud-panel": guide(
    "Use a recognizable section name for the small header. Connect important panel content to a heading with aria-labelledby when needed.",
    [
      prop("label", "ReactNode", "Compact header text above the panel body."),
      prop("corner", "ReactNode", "Secondary readout or control opposite the label."),
      prop("children", "ReactNode", "Primary panel body, such as a chart or telemetry summary."),
    ],
    ["body only", "labeled", "with corner detail"],
  ),
  "kpi-card": guide(
    "Include the unit in the formatted value and the comparison period in the delta. Use an explicit sign so direction stays clear without color.",
    [
      prop("label", "string", "Name the measurement."),
      prop("value", "string | number", "Primary formatted reading."),
      prop("delta", "string", "Change relative to the chosen baseline."),
      prop(
        "trend",
        '"up" | "down" | "flat"',
        "Set the comparison color independently of the delta string.",
        '"flat"',
      ),
      prop(
        "accent",
        '"pink" | "cyan" | "green" | "yellow" | "purple"',
        "Set the reading and rim color.",
        '"cyan"',
      ),
    ],
    ["rising", "falling", "flat", "no comparison"],
  ),
  "latency-indicator": guide(
    "Measure and report latency in milliseconds. Use increasing threshold values and choose them for the application’s response budget.",
    [
      prop("value", "number", "Measured latency in milliseconds."),
      prop(
        "thresholds",
        "{ good: number; warning: number }",
        "Inclusive limits for four and three bars. Longer delays show one bar.",
        "{ good: 80, warning: 180 }",
      ),
    ],
    ["good", "warning", "slow"],
  ),
  "metric-grid": guide(
    "Order cards by importance in the DOM. Keep related metrics together as the grid changes from one to two to four columns.",
    [
      prop("children", "ReactNode", "Metric cards or summaries laid out as direct grid children."),
      prop("aria-labelledby", "string", "Reference an external heading when using a named region."),
    ],
    ["single column", "two columns", "four columns"],
  ),
  "server-card": guide(
    "Include a recognizable host and region. Omit unavailable resource readings so users can distinguish missing measurements from zero utilization.",
    [
      prop("name / region", "ReactNode", "Host identifier and optional deployment location."),
      prop(
        "status",
        '"online" | "warning" | "error" | "idle"',
        "Overall host state. Warnings pulse when motion is enabled.",
        '"online"',
      ),
      prop(
        "cpu / memory / storage",
        "number",
        "Independent utilization readings as percentages from 0 to 100.",
      ),
    ],
    ["online", "warning", "error", "idle", "partial telemetry"],
  ),
  "system-health": guide(
    "Give every check a readable outcome and include remediation context for degraded systems. Keep essential information in the label or value because long details may truncate.",
    [
      prop("title", "ReactNode", "Heading for the health summary.", '"System health"'),
      prop(
        "checks",
        "HealthCheck[]",
        "Supply label and status with optional value and detail for each service.",
      ),
      prop(
        "checks[].status",
        '"online" | "warning" | "error" | "idle"',
        "Set the corresponding status light.",
      ),
    ],
    ["healthy", "degraded", "error", "idle"],
  ),
  "telemetry-panel": guide(
    "Provide the measurement interval or source in TelemetryHeader. Pair each value with a unit so readings remain clear when scanned individually.",
    [
      prop("children", "ReactNode", "Group a TelemetryHeader and TelemetryRow elements."),
      prop(
        "TelemetryRow.label / value",
        "ReactNode",
        "Required measurement name and formatted reading.",
      ),
      prop(
        "TelemetryRow.detail",
        "ReactNode",
        "Secondary context, such as the averaging interval.",
      ),
      prop(
        "TelemetryRow.tone",
        '"default" | "green" | "cyan" | "yellow" | "red" | "purple"',
        "Choose the value accent.",
        '"default"',
      ),
    ],
    ["neutral", "accented", "with detail"],
  ),
};

const reference: Record<
  string,
  { props: PropDoc[]; guidance: string; states?: string[]; keyboard?: KeyboardDoc[] }
> = {
  ...fundamentals,
  ...motionGuides,
  combobox: guide(
    "Set a persistent label for the trigger. Search matches option values, labels, groups and descriptions. Use unique, nonempty values, and explain an invalid selection next to the field.",
    [
      prop(
        "options",
        "ComboboxOption[]",
        "Supply value and label. Add group, description and disabled per choice.",
      ),
      prop(
        "multiple",
        "boolean",
        "Select several items without closing the list. Use arrays for values in this mode.",
        "false",
      ),
      prop(
        "value / defaultValue",
        "string | string[]",
        "Control the selection or set its initial value. An empty string or empty array clears the selection.",
      ),
      prop(
        "onValueChange",
        "(next: string) => void | (next: string[]) => void",
        "Receive the selected value or all selected values, according to multiple.",
      ),
      prop(
        "label",
        "string",
        "Persistent accessible name for the trigger, popup and clear control.",
      ),
      prop(
        "placeholder / searchPlaceholder",
        "string",
        "Prompts shown before selection and while filtering.",
      ),
      prop("emptyText", "string", "Message for a query with no matches.", "No results found."),
      prop("clearable", "boolean", "Show a clear button beside a nonempty selection.", "false"),
      prop(
        "disabled / invalid",
        "boolean",
        "Disable both controls or mark the trigger invalid.",
        "false",
      ),
    ],
    ["closed", "filtering", "no matches", "selected", "disabled option", "invalid"],
    [
      key(
        "Enter / Space / ArrowDown",
        "Open the list from its trigger. Type to filter the results.",
      ),
      key("↑ / ↓", "Move between available options, skipping disabled choices."),
      key(
        "Enter",
        "Commit the highlighted option. In multiple mode, toggle it and continue picking.",
      ),
      key("Escape", "Close the list and return focus to the trigger."),
    ],
  ),
  "data-table": guide(
    "Name the table and search input separately. Provide stable row IDs when enabling selection, especially when rows can move or disappear. The header checkbox selects the current page. Selection persists when the user filters rows.",
    [
      prop(
        "animateRows",
        "boolean",
        "Follow repositioned rows on small pages of up to 24 items. Disable for instant visual comparisons. Reduced motion skips the animation.",
        "true",
      ),
      prop("data", "TData[]", "Records to sort, filter and paginate locally."),
      prop(
        "columns",
        "ColumnDef<TData, TValue>[]",
        "TanStack Table column definitions. Use SortableHeader in headers that should sort.",
      ),
      prop("label", "string", "Accessible table name.", "Data"),
      prop(
        "searchKey / searchPlaceholder",
        "string",
        "Column ID to filter and a descriptive visible search prompt.",
      ),
      prop("pageSize", "number", "Initial number of rows per page.", "8"),
      prop(
        "columnPicker",
        "boolean",
        "Let users hide optional columns. One data column always remains visible.",
        "false",
      ),
      prop(
        "selectable",
        "boolean",
        "Enable checkboxes and a summary of selected records.",
        "false",
      ),
      prop(
        "getRowId",
        "(row, index) => string",
        "Provide a stable identifier from the underlying record instead of an array index.",
      ),
      prop(
        "renderSelection",
        "(rows: TData[]) => ReactNode",
        "Render contextual actions for the current selection, including filtered-out records.",
      ),
      prop(
        "emptyMessage",
        "string",
        "Fallback in the table body when no rows match.",
        "No results.",
      ),
    ],
    ["sorted ascending or descending", "filtered", "partial selection", "empty", "paginated"],
    [
      key(
        "Tab / Shift+Tab",
        "Move between filter, column menu, sort buttons, selection and pagination.",
      ),
      key("Enter", "Toggle the column menu or activate the focused sort or page button."),
      key("Space", "Toggle a row, page selection or column visibility."),
    ],
  ),
  aurora: {
    props: [
      {
        name: "variant",
        type: '"polar" | "sunset" | "mint"',
        description: "Choose colors for the three atmospheric bands.",
      },
      {
        name: "animated",
        type: "boolean",
        description: "Enable motion when the system permits it. Defaults to false.",
      },
    ],
    states: ["polar", "sunset", "mint", "animated", "reduced motion"],
    guidance:
      "Use a positioned parent and a quiet area behind text. Add a pause button for continuous motion.",
    keyboard: [],
  },
  "retro-grid": {
    props: [
      {
        name: "angle",
        type: "number",
        description: "Plane tilt in degrees from 15 to 78.",
      },
      {
        name: "spacing",
        type: "number",
        description: "Cell width in pixels from 12 to 96.",
      },
      {
        name: "sun",
        type: "boolean",
        description: "Show the striped solar disk, on by default.",
      },
      {
        name: "animated",
        type: "boolean",
        description: "Enable motion when the system permits it. Defaults to false.",
      },
    ],
    states: ["static", "moving", "sunless", "reduced motion"],
    guidance:
      "Place inside a positioned container. Use the decorative grid behind short display copy and offer a pause control.",
    keyboard: [],
  },
  "dot-matrix": {
    props: [
      {
        name: "children",
        type: "ReactNode",
        description: "Content above the pattern.",
      },
      {
        name: "spacing",
        type: "number",
        description: "Distance between dots, from 6 to 48 pixels.",
      },
      {
        name: "radius",
        type: "number",
        description: "Light radius in pixels.",
      },
    ],
    states: ["rest", "tracking", "reduced motion"],
    guidance:
      "Wrap foreground controls inside the component so their pointer events reach the field. The light is decorative.",
    keyboard: [],
  },
  constellation: {
    props: [
      {
        name: "seed",
        type: "number",
        description: "Integer for reproducible coordinates.",
      },
      {
        name: "count",
        type: "number",
        description: "Number of stars from 4 to 80.",
      },
      {
        name: "animated",
        type: "boolean",
        description: "Enable motion when the system permits it. Defaults to false.",
      },
    ],
    states: ["static", "twinkling", "reduced motion"],
    guidance:
      "Choose a stable seed for server rendering. Keep the SVG inside a relatively positioned parent.",
    keyboard: [],
  },
  "ripple-button": {
    props: [
      {
        name: "variant",
        type: '"solid" | "outline"',
        description: "Choose the surface treatment.",
      },
      {
        name: "children",
        type: "ReactNode",
        description: "Button label.",
      },
      {
        name: "type",
        type: '"button" | "submit" | "reset"',
        description: "Defaults to button to prevent accidental submission.",
      },
    ],
    states: ["rest", "hover", "pressed", "disabled"],
    guidance:
      "Keep a visible label or supply aria-label. Keyboard activation creates a centered ripple.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Focus the control.",
      },
      {
        key: "Space / Enter",
        behavior: "Activate the control.",
      },
    ],
  },
  "tilt-card": {
    props: [
      {
        name: "children",
        type: "ReactNode",
        description: "Card content.",
      },
      {
        name: "strength",
        type: "number",
        description: "Maximum rotation in degrees from 0 to 18.",
      },
      {
        name: "foil",
        type: "boolean",
        description: "Enable the reflective layer, on by default.",
      },
    ],
    states: ["rest", "tracking", "focus within", "reduced motion"],
    guidance:
      "Use short content and a modest tilt. Keyboard focus returns the surface to its resting angle.",
    keyboard: [],
  },
  "scramble-text": {
    props: [
      {
        name: "text",
        type: "string",
        description: "Phrase to decode.",
      },
      {
        name: "duration",
        type: "number",
        description: "Milliseconds for one pass, capped at 4000.",
      },
      {
        name: "alphabet",
        type: "string",
        description: "Set of replacement glyphs.",
      },
    ],
    states: ["decoding", "resolved", "reduced motion"],
    guidance:
      "Keep the phrase short and monospace. A single stable phrase remains available to screen readers. Change the key to replay.",
    keyboard: [],
  },
  marquee: {
    props: [
      {
        name: "items",
        type: "string[]",
        description: "Labels to display in sequence.",
      },
      {
        name: "duration",
        type: "number",
        description: "Seconds per pass, at least four.",
      },
      {
        name: "reverse",
        type: "boolean",
        description: "Travel in the opposite direction.",
      },
    ],
    states: ["playing", "hover pause", "paused", "reduced motion"],
    guidance:
      "Supply plain text or decorative marks. Repeated tracks are hidden from assistive technology. Reduced motion allows manual scrolling.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Focus the control.",
      },
      {
        key: "Space / Enter",
        behavior: "Activate the control.",
      },
    ],
  },
  "reveal-on-scroll": {
    props: [
      {
        name: "children",
        type: "ReactNode",
        description: "Content to reveal once.",
      },
      {
        name: "variant",
        type: '"rise" | "zoom" | "fade"',
        description: "Choose the entrance.",
      },
      {
        name: "duration",
        type: "number",
        description: "Animation time in milliseconds, capped at 1500.",
      },
    ],
    states: ["waiting", "entering", "visible", "reduced motion"],
    guidance:
      "The content remains visible before hydration and with reduced motion. Keep important focus targets out of long transitions.",
    keyboard: [],
  },
  typewriter: {
    props: [
      {
        name: "text",
        type: "string",
        description: "Final typed message.",
      },
      {
        name: "speed",
        type: "number",
        description: "Milliseconds per character, with four seconds maximum per phrase.",
      },
      {
        name: "cursor",
        type: "boolean",
        description: "Show the terminal caret while typing.",
      },
    ],
    states: ["typing", "complete", "reduced motion"],
    guidance:
      "Use a short phrase. The full message is available to screen readers immediately and does not trigger live updates.",
    keyboard: [],
  },
  "tags-input": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible field name.",
      },
      {
        name: "value",
        type: "string[]",
        description: "Controlled field value.",
      },
      {
        name: "onValueChange",
        type: "(next: string[]) => void",
        description: "Update the field when the user edits it.",
      },
      {
        name: "name",
        type: "string",
        description: "Repeated form field name.",
      },
      {
        name: "limit",
        type: "number",
        description: "Maximum tag count, default 12.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Prevent interaction.",
      },
    ],
    states: ["empty", "editing", "at limit", "disabled"],
    guidance: "Use unique, trimmed tags. Form submission includes each tag as a separate value.",
    keyboard: [
      {
        key: "Enter / comma",
        behavior: "Commit a draft tag.",
      },
      {
        key: "Backspace",
        behavior: "Remove the final tag when the field is empty.",
      },
      {
        key: "Tab",
        behavior: "Move through removal controls and the draft field.",
      },
    ],
  },
  "color-picker": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible field name.",
      },
      {
        name: "value",
        type: "string",
        description: "Controlled field value.",
      },
      {
        name: "onValueChange",
        type: "(next: string) => void",
        description: "Update the field when the user edits it.",
      },
      {
        name: "swatches",
        type: "string[]",
        description: "Optional palette of hexadecimal values.",
      },
      {
        name: "name",
        type: "string",
        description: "Native color field name.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Prevent interaction.",
      },
    ],
    states: ["custom", "preset", "disabled"],
    guidance:
      "Supply unique six-digit hex colors. Each preset exposes its value and checked state.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Focus the control.",
      },
      {
        key: "Space / Enter",
        behavior: "Activate the control.",
      },
    ],
  },
  rating: {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible field name.",
      },
      {
        name: "value",
        type: "number",
        description: "Controlled field value.",
      },
      {
        name: "onValueChange",
        type: "(next: number) => void",
        description: "Update the field when the user edits it.",
      },
      {
        name: "max",
        type: "number",
        description: "Number of choices from one to ten.",
      },
      {
        name: "variant",
        type: '"star" | "heart"',
        description: "Choose a glyph.",
      },
      {
        name: "name",
        type: "string",
        description: "Radio group name.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Prevent interaction.",
      },
    ],
    states: ["unrated", "preview", "selected", "disabled"],
    guidance:
      "Provide an explicit name for form submission. Use a value of zero before the first rating.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Enter the group.",
      },
      {
        key: "Arrow keys",
        behavior: "Move and select.",
      },
      {
        key: "Space",
        behavior: "Select the focused score.",
      },
    ],
  },
  "range-slider": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible field name.",
      },
      {
        name: "value",
        type: "[number, number]",
        description: "Controlled field value.",
      },
      {
        name: "onValueChange",
        type: "(next: [number, number]) => void",
        description: "Update the field when the user edits it.",
      },
      {
        name: "min / max",
        type: "number",
        description: "Track endpoints, default zero and 100.",
      },
      {
        name: "step / minStepsBetweenThumbs",
        type: "number",
        description: "Increment and required gap measured in steps.",
      },
      {
        name: "format",
        type: "(n: number) => string",
        description: "Display units or currency.",
      },
      {
        name: "name",
        type: "string",
        description: "Submit the pair with a shared name.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Prevent interaction.",
      },
    ],
    states: ["lower thumb", "upper thumb", "disabled"],
    guidance:
      "Use ordered bounds aligned with the step and a positive step. The visible bounds are announced for each thumb.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Move between bounds.",
      },
      {
        key: "Arrows",
        behavior: "Move by one step.",
      },
      {
        key: "Home / End",
        behavior: "Move toward a track endpoint.",
      },
    ],
  },
  "currency-input": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible field name.",
      },
      {
        name: "value",
        type: "string",
        description: "Controlled field value.",
      },
      {
        name: "onValueChange",
        type: "(next: string) => void",
        description: "Update the field when the user edits it.",
      },
      {
        name: "currency",
        type: "string",
        description: "ISO code such as USD or EUR.",
      },
      {
        name: "locale",
        type: "string",
        description: "Preview locale, default en-US.",
      },
      {
        name: "name",
        type: "string",
        description: "Submit the unformatted decimal amount.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Prevent interaction.",
      },
    ],
    states: ["empty", "editing", "formatted", "disabled"],
    guidance:
      "Use a decimal string for form submission to preserve trailing zeros. Accept a comma or dot for the decimal point. Grouping belongs only in the preview.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Focus the decimal field.",
      },
      {
        key: "0–9 / comma / period",
        behavior: "Enter a nonnegative amount.",
      },
    ],
  },
  "character-counter": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible field name.",
      },
      {
        name: "value",
        type: "string",
        description: "Controlled field value.",
      },
      {
        name: "onValueChange",
        type: "(next: string) => void",
        description: "Update the field when the user edits it.",
      },
      {
        name: "limit",
        type: "number",
        description: "Recommended character budget.",
      },
      {
        name: "rows",
        type: "number",
        description: "Text area height in lines.",
      },
      {
        name: "name",
        type: "string",
        description: "Native field name.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Prevent interaction.",
      },
    ],
    states: ["empty", "within limit", "exceeded", "disabled"],
    guidance:
      "This is a soft limit. Preserve the draft when the user exceeds it and validate before submission. Older engines fall back to code points.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Focus the text area.",
      },
      {
        key: "Enter",
        behavior: "Insert a line break.",
      },
    ],
  },
  "pin-pad": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible field name.",
      },
      {
        name: "value",
        type: "string",
        description: "Controlled field value.",
      },
      {
        name: "onValueChange",
        type: "(next: string) => void",
        description: "Update the field when the user edits it.",
      },
      {
        name: "length",
        type: "number",
        description: "Maximum digits, default four.",
      },
      {
        name: "name",
        type: "string",
        description: "Native form field name.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Prevent interaction.",
      },
    ],
    states: ["empty", "partially filled", "complete", "disabled"],
    guidance:
      "Keep the input available for typing, paste and password managers. Masking only hides characters visually. Validate the submitted value separately.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Focus the control.",
      },
      {
        key: "Space / Enter",
        behavior: "Activate the control.",
      },
      {
        key: "0–9 / Backspace",
        behavior: "Edit the focused PIN field.",
      },
    ],
  },
  "duration-input": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible field name.",
      },
      {
        name: "value",
        type: "number",
        description: "Controlled field value.",
      },
      {
        name: "onValueChange",
        type: "(next: number) => void",
        description: "Update the field when the user edits it.",
      },
      {
        name: "name",
        type: "string",
        description: "Submit total seconds.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Prevent interaction.",
      },
    ],
    states: ["zero", "editing", "at maximum", "disabled"],
    guidance:
      "Hours can exceed 23. Supply whole seconds between 0 and 359999. Minutes and seconds clamp to 59.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Move through the three units.",
      },
      {
        key: "Arrow up / down",
        behavior: "Step the focused unit.",
      },
    ],
  },
  "checkbox-cards": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible field name.",
      },
      {
        name: "value",
        type: "string[]",
        description: "Controlled field value.",
      },
      {
        name: "onValueChange",
        type: "(next: string[]) => void",
        description: "Update the field when the user edits it.",
      },
      {
        name: "options",
        type: "{label:string; value:string; description?:string; disabled?:boolean}[]",
        description: "Available choices.",
      },
      {
        name: "name",
        type: "string",
        description: "Shared form field name.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Prevent interaction.",
      },
    ],
    states: ["unchecked", "checked", "disabled"],
    guidance:
      "Use distinct option values and a short group label. Selected options share the same submission name.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Move through enabled choices.",
      },
      {
        key: "Space",
        behavior: "Toggle the focused checkbox.",
      },
    ],
  },
  "transfer-list": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible field name.",
      },
      {
        name: "value",
        type: "string[]",
        description: "Controlled field value.",
      },
      {
        name: "onValueChange",
        type: "(next: string[]) => void",
        description: "Update the field when the user edits it.",
      },
      {
        name: "options",
        type: "string[]",
        description: "Set of unique available names.",
      },
      {
        name: "name",
        type: "string",
        description: "Submit included entries as repeated fields.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Prevent interaction.",
      },
    ],
    states: ["available", "marked", "included", "disabled"],
    guidance:
      "Use unique options. Pick one or more items on either side, then activate the corresponding transfer button. Focus moves to the first transferred checkbox.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Move between options and actions.",
      },
      {
        key: "Space",
        behavior: "Mark a checkbox or apply a transfer.",
      },
    ],
  },
  "waterfall-chart": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible chart title.",
      },
      {
        name: "data",
        type: "{label:string; value:number}[]",
        description: "Ordered categories with finite values.",
      },
      {
        name: "unit",
        type: "string",
        description: "A suffix for values.",
      },
    ],
    states: ["positive", "negative", "zero", "empty"],
    guidance:
      "Supply short category names and signed changes. The first bar starts at zero and the final balance appears separately.",
    keyboard: [],
  },
  "radar-chart": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible chart title.",
      },
      {
        name: "data",
        type: "{label:string; value:number}[]",
        description: "Ordered categories with finite values.",
      },
      {
        name: "max",
        type: "number",
        description: "Shared upper bound, default 100.",
      },
      {
        name: "levels",
        type: "number",
        description: "Grid polygon count, from two to eight.",
      },
    ],
    states: ["profile", "insufficient axes", "zero"],
    guidance:
      "Use three to eight short axis names on the same measurement scale. The chart clips values to the visual scale and exposes raw readings.",
    keyboard: [],
  },
  "funnel-chart": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible chart title.",
      },
      {
        name: "data",
        type: "{label:string; value:number}[]",
        description: "Ordered categories with finite values.",
      },
      {
        name: "relativeTo",
        type: '"first" | "previous"',
        description: "Choose the denominator for each conversion.",
      },
    ],
    states: ["first", "previous", "empty", "zero baseline"],
    guidance:
      "Use nonnegative counts in process order. A dash indicates a zero or missing baseline.",
    keyboard: [],
  },
  "bullet-chart": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible chart title.",
      },
      {
        name: "value",
        type: "number",
        description: "Current reading.",
      },
      {
        name: "max",
        type: "number",
        description: "Upper scale limit, default 100.",
      },
      {
        name: "target",
        type: "number",
        description: "Desired reading.",
      },
      {
        name: "unit",
        type: "string",
        description: "Unit appended to readings.",
      },
      {
        name: "lowerIsBetter",
        type: "boolean",
        description: "Reverse the success condition for cost or latency.",
      },
    ],
    states: ["below target", "at target", "above target"],
    guidance:
      "Use positive bounds and a shared unit. The marker shows the target and the fill shows the measurement.",
    keyboard: [],
  },
  "distribution-plot": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible chart title.",
      },
      {
        name: "samples",
        type: "number[]",
        description: "Finite observations. Nonfinite entries are ignored.",
      },
      {
        name: "bins",
        type: "number",
        description: "Number of equal-width bins, from two to 48.",
      },
      {
        name: "unit",
        type: "string",
        description: "Measurement suffix.",
      },
    ],
    states: ["empty", "constant", "distribution"],
    guidance:
      "Supply raw measurements. Equal samples form a single bin. Exact counts remain available in the accessible image description.",
    keyboard: [],
  },
  "contribution-ring": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible chart title.",
      },
      {
        name: "value / max",
        type: "number",
        description: "Current amount and goal. The goal defaults to 100.",
      },
      {
        name: "previous",
        type: "number",
        description: "Optional previous amount on the same scale.",
      },
      {
        name: "thickness",
        type: "number",
        description: "Stroke width from 3 to 14 SVG units.",
      },
    ],
    states: ["empty", "comparing", "achieved", "exceeded"],
    guidance:
      "Use a positive goal. Extra progress stays visible in the text while the graphical ring stops at the goal.",
    keyboard: [],
  },
  "diff-viewer": {
    props: [
      {
        name: "lines",
        type: '{type:"add" | "remove" | "context"; text:string}[]',
        description: "Ordered patch lines.",
      },
      {
        name: "label",
        type: "string",
        description: "Name of the file or patch.",
      },
      {
        name: "oldStart / newStart",
        type: "number",
        description: "First line number on each side.",
      },
      {
        name: "wrap",
        type: "boolean",
        description: "Wrap long lines instead of scrolling.",
      },
    ],
    states: ["context", "insertion", "deletion", "empty"],
    guidance:
      "Provide a precomputed diff with one line per entry. Text labels and signs distinguish changes without color.",
    keyboard: [
      {
        key: "Arrow keys",
        behavior: "Scroll the focused code area.",
      },
    ],
  },
  "json-tree": {
    props: [
      {
        name: "data",
        type: "unknown",
        description: "A JSON-compatible value.",
      },
      {
        name: "label",
        type: "string",
        description: "Root property name.",
      },
      {
        name: "depth",
        type: "number",
        description: "Initially expanded levels, capped at four.",
      },
    ],
    states: ["expanded", "collapsed", "primitive", "empty"],
    guidance:
      "Use parsed JSON. Limit initial depth on large responses. Nested data mounts when its parent is expanded.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Focus the control.",
      },
      {
        key: "Space / Enter",
        behavior: "Activate the control.",
      },
    ],
  },
  "gantt-chart": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible chart title.",
      },
      {
        name: "tasks",
        type: "{label:string; start:number; end:number; progress?:number}[]",
        description: "Intervals with optional percentage complete.",
      },
      {
        name: "format",
        type: "(time:number) => string",
        description: "Format a numeric endpoint.",
      },
    ],
    states: ["scheduled", "in progress", "complete", "empty"],
    guidance:
      "Use one numeric time scale across tasks. Provide end values greater than start. Each row exposes its range and completion.",
    keyboard: [],
  },
  countdown: {
    props: [
      {
        name: "target",
        type: "number",
        description: "Deadline in epoch milliseconds.",
      },
      {
        name: "label",
        type: "string",
        description: "Timer name.",
      },
      {
        name: "onComplete",
        type: "() => void",
        description: "Called once when this deadline expires.",
      },
      {
        name: "compact",
        type: "boolean",
        description: "Remove unit captions.",
      },
    ],
    states: ["pending hydration", "counting", "complete"],
    guidance:
      "Use an absolute epoch timestamp, shared between server and client. The timer stays quiet for screen readers until completion.",
    keyboard: [],
  },
  "relative-time": {
    props: [
      {
        name: "date",
        type: "number",
        description: "Epoch milliseconds.",
      },
      {
        name: "now",
        type: "number",
        description: "Fixed reference, otherwise the clock refreshes every minute.",
      },
      {
        name: "locale",
        type: "string",
        description: "Locale for the relative label, default en-US.",
      },
      {
        name: "style",
        type: '"long" | "short" | "narrow"',
        description: "Unit name length.",
      },
    ],
    states: ["absolute", "past", "future", "fixed"],
    guidance:
      "Supply a fixed now for reproducible historical labels. Live labels mount with the exact UTC date for hydration.",
    keyboard: [],
  },
  "avatar-stack": {
    props: [
      {
        name: "members",
        type: "{name:string; src?:string}[]",
        description: "People in display order.",
      },
      {
        name: "limit",
        type: "number",
        description: "Visible portraits before overflow.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        description: "Portrait diameter.",
      },
    ],
    states: ["image", "initials", "overflow", "empty"],
    guidance:
      "Pass names for every member, including hidden ones. Use the stack as a summary with a separate full member list.",
    keyboard: [],
  },
  "shortcut-recorder": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Accessible field name.",
      },
      {
        name: "value",
        type: "string",
        description: "Controlled field value.",
      },
      {
        name: "onValueChange",
        type: "(next: string) => void",
        description: "Update the field when the user edits it.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Prevent interaction.",
      },
    ],
    states: ["idle", "listening", "saved", "disabled"],
    guidance:
      "Capture only while the control is armed. Browser and operating system shortcuts may be reserved. The component records a string and never installs a global shortcut.",
    keyboard: [
      {
        key: "Enter / Space",
        behavior: "Start recording.",
      },
      {
        key: "Escape / Tab",
        behavior: "Cancel recording.",
      },
      {
        key: "Backspace / Delete",
        behavior: "Clear the binding.",
      },
      {
        key: "Ctrl, Alt, Shift or Meta + key",
        behavior: "Save a chord.",
      },
    ],
  },
  "scroll-progress": {
    props: [
      {
        name: "label",
        type: "string",
        description: "Name of the scroll region.",
      },
      {
        name: "children",
        type: "ReactNode",
        description: "Long content to scroll.",
      },
      {
        name: "position",
        type: '"top" | "bottom"',
        description: "Pinned edge for the progress bar.",
      },
    ],
    states: ["start", "scrolling", "end", "content fits"],
    guidance:
      "Set a height on the component. The scroll area is focusable and the bar exposes a numerical percentage.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Focus the region.",
      },
      {
        key: "Page Up / Page Down",
        behavior: "Scroll by a viewport.",
      },
      {
        key: "Home / End",
        behavior: "Jump to the beginning or end.",
      },
    ],
  },
  "back-to-top": {
    props: [
      {
        name: "targetRef",
        type: "RefObject<HTMLElement | null>",
        description: "Optional element to scroll into view and focus.",
      },
      {
        name: "children",
        type: "ReactNode",
        description: "Visible label, default Back to top.",
      },
      {
        name: "smooth",
        type: "boolean",
        description: "Request smooth scrolling when permitted.",
      },
    ],
    states: ["page", "targeted", "reduced motion"],
    guidance:
      "Point targetRef at a focusable heading or container with tabIndex of minus one. Without a target the control scrolls the page.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Focus the control.",
      },
      {
        key: "Space / Enter",
        behavior: "Activate the control.",
      },
    ],
  },
  "expandable-text": {
    props: [
      {
        name: "text",
        type: "string",
        description: "Full passage.",
      },
      {
        name: "words",
        type: "number",
        description: "Number of whitespace-delimited words to keep.",
      },
      {
        name: "defaultExpanded",
        type: "boolean",
        description: "Start with the complete text.",
      },
      {
        name: "more / less",
        type: "string",
        description: "Localized button labels.",
      },
    ],
    states: ["short", "collapsed", "expanded"],
    guidance:
      "Use plain text and choose a limit suited to the language. Short passages render without an extra button.",
    keyboard: [
      {
        key: "Tab",
        behavior: "Focus the control.",
      },
      {
        key: "Space / Enter",
        behavior: "Activate the control.",
      },
    ],
  },
  highlight: {
    props: [
      {
        name: "text",
        type: "string",
        description: "Source text.",
      },
      {
        name: "query",
        type: "string",
        description: "Literal text to locate.",
      },
      {
        name: "caseSensitive",
        type: "boolean",
        description: "Match casing exactly.",
      },
      {
        name: "variant",
        type: '"marker" | "underline"',
        description: "Highlight treatment.",
      },
    ],
    states: ["no query", "no match", "matched"],
    guidance:
      "Use plain text. The query is escaped before matching and the resulting fragments stay as text nodes.",
    keyboard: [],
  },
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
      prop("SidebarContent.aria-label", "string", "Give the navigation landmark a unique name."),
      prop(
        "SidebarGroupLabel.as",
        '"h2" | "h3" | "h4" | "h5" | "h6"',
        "Match the heading to the surrounding document.",
        '"h3"',
      ),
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
    ...(item.slug === "data-table" ? [] : nativeProps),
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
  if (item.slug === "gauge" || item.slug === "resource-meter")
    accessibility.push(
      "Exposes meter semantics with numeric bounds/current value; pair with a visible label in product UI.",
    );
  if (item.slug === "log-viewer")
    accessibility.push(
      "Uses role=log and polite live updates; avoid replacing the full log array at high frequency for assistive technology users.",
    );
  return {
    props,
    states: reference[item.slug]?.states ?? stateByCategory[item.category],
    keyboard:
      reference[item.slug]?.keyboard ??
      (interactive ? (radixBacked ? radixKeys : interactiveKeys) : []),
    accessibility,
    composition: [
      ...(item.slug === "motion-control"
        ? [
            "For layered art, attach the ref from useMotionLayers(layers, playing) to a wrapper with one child per layer. Define stable layers with frames and period in milliseconds.",
            "For sorted lists, useLayoutMotion(order, 'data-row-id') returns a container ref and capture(). Mark children with stable IDs and call capture() immediately before changing the order.",
            "For custom animation, observeMotion(node, (visible, reduced) => …) tracks the viewport, document visibility and system preference. Call the returned cleanup function on unmount.",
          ]
        : []),
      `After setup, use the CLI command in the installation section to add ${item.slug} and its registry dependencies.`,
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
