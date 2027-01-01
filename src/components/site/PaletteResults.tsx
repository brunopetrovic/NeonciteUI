import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { defaultFilter } from "cmdk";
import { BookOpen, Layers, Palette, Sparkles, Terminal, Home } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/registry/ui/command";
import { REGISTRY, type RegistryItem } from "@/registry";
import blocks from "@/registry/blocks.json";
import { docSections, pages, primaryLinks } from "./navigation";

type Result = {
  path: string;
  label: string;
  icon: RegistryItem["icon"];
  accent?: string;
  hint?: string;
  aliases?: string[];
  description?: string;
};

const links = [...primaryLinks, ...docSections.flatMap((section) => section.items)];
const pageIcons: Record<string, Result["icon"]> = {
  "/": Home,
  "/components": Layers,
  "/blocks": Sparkles,
  "/docs/motion": Sparkles,
  "/docs/cli": Terminal,
  "/themes": Palette,
  "/docs/theming": Palette,
};

const groups: { heading: string; items: Result[] }[] = [
  {
    heading: "Pages",
    items: Object.values(pages).map(({ to, label }) => {
      const aliases = links
        .filter((link) => link.to === to && link.label !== label)
        .map((link) => link.label);
      return {
        path: to,
        label,
        aliases,
        hint: aliases.join(" · "),
        icon: pageIcons[to] ?? BookOpen,
      };
    }),
  },
  {
    heading: "Components",
    items: REGISTRY.map((item) => ({
      path: `/components/${item.slug}`,
      label: item.name,
      hint: item.category,
      icon: item.icon,
      accent: item.accent,
      description: item.description,
    })),
  },
  {
    heading: "Blocks",
    items: blocks.map((block) => ({
      path: `/blocks/${block.slug}`,
      label: block.name,
      hint: block.category,
      icon: Layers,
    })),
  },
];

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[-_/\s]+/g, " ")
    .trim();
}

const index = groups.flatMap(({ heading, items }) =>
  items.map((item) => ({
    item,
    names: [item.label, ...(item.aliases ?? []), item.path.split("/").pop()!, item.path].map(
      normalize,
    ),
    description: normalize([heading, item.hint, item.description].join(" ")),
  })),
);

function rank({ item, names, description }: (typeof index)[number], query: string) {
  if (names.includes(query)) return 1;
  if (names.some((name) => name.startsWith(query))) return 0.9;
  if (names.some((name) => name.includes(query))) return 0.8;
  if (description.includes(query)) return 0.5;
  return defaultFilter(item.label, query) * 0.4;
}

// Sort the whole index before rendering. cmdk's DOM sort can miss newly mounted
// matches when a query is replaced in one keystroke (paste, clear, autocomplete).
function search(query: string) {
  if (!query) return groups;
  const items = index
    .map((entry) => ({ item: entry.item, score: rank(entry, query) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
  return items.length ? [{ heading: "Results", items }] : [];
}

export default function PaletteResults({ onNavigate }: { onNavigate: () => void }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  return (
    <Command loop shouldFilter={false} className="h-auto border-0 bg-transparent">
      <CommandInput
        autoFocus
        className="placeholder:text-muted-foreground"
        onValueChange={setQuery}
        placeholder="Search components, blocks, docs…"
      />
      <div role="status">
        <CommandEmpty>No results.</CommandEmpty>
      </div>
      <CommandList>
        {search(normalize(query)).map(({ heading, items }, i) => (
          <CommandGroup
            key={heading}
            heading={heading}
            className={i > 0 ? "border-t border-hairline" : undefined}
          >
            {items.map((item) => (
              <CommandItem
                key={item.path}
                value={item.path}
                onSelect={() => {
                  onNavigate();
                  void navigate({ to: item.path });
                }}
              >
                <item.icon
                  size={14}
                  className={item.accent ?? "text-muted-foreground"}
                  strokeWidth={2.5}
                />
                {item.label}
                {item.hint && <CommandShortcut>{item.hint}</CommandShortcut>}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
      <div
        style={{ display: "var(--palette-footer, flex)" }}
        className="items-center justify-between border-t border-[color:var(--hairline)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
      >
        <span>Neoncite/UI</span>
        <span className="flex items-center gap-1">
          <kbd className="rounded border border-[color:var(--hairline)] bg-[color:var(--surface-3)] px-1.5 py-0.5">
            ↵
          </kbd>
          to open
        </span>
      </div>
    </Command>
  );
}
