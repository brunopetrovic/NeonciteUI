import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const items = ["items", "items-extra"].flatMap((name) =>
  JSON.parse(fs.readFileSync(`src/registry/${name}.json`, "utf8")),
);

// Union of the Radix, Base UI and React Aria component pages at shadcn-ui/ui@b37b8de
const reference = [
  "accordion",
  "alert",
  "alert-dialog",
  "aspect-ratio",
  "attachment",
  "avatar",
  "badge",
  "breadcrumb",
  "bubble",
  "button",
  "button-group",
  "calendar",
  "card",
  "carousel",
  "chart",
  "checkbox",
  "code-block",
  "collapsible",
  "combobox",
  "command",
  "context-menu",
  "data-table",
  "date-picker",
  "dialog",
  "direction",
  "drawer",
  "dropdown-menu",
  "empty",
  "field",
  "hover-card",
  "input",
  "input-group",
  "input-otp",
  "item",
  "kbd",
  "label",
  "marker",
  "menubar",
  "message",
  "message-scroller",
  "native-select",
  "navigation-menu",
  "pagination",
  "popover",
  "progress",
  "questionnaire",
  "radio-group",
  "resizable",
  "scroll-area",
  "select",
  "separator",
  "sheet",
  "sidebar",
  "skeleton",
  "slider",
  "sonner",
  "spinner",
  "switch",
  "table",
  "tabs",
  "textarea",
  "toast",
  "toggle",
  "toggle-group",
  "tooltip",
  "trace",
  "typography",
];

test("all reference component names are installable", () => {
  const slugs = new Set(items.map((item) => item.slug));
  assert.deepEqual(
    reference.filter((slug) => !slugs.has(slug)),
    [],
  );
});

test("each registered item has a dedicated preview and usage example", () => {
  for (const item of items) {
    const source = fs.readFileSync(`src/registry/showcases/${item.slug}.tsx`, "utf8");
    assert.match(source, /export function Preview\(/, item.slug + " needs a live preview");
    assert.match(source, /export const usage =/, item.slug + " needs a usage example");
  }
});
