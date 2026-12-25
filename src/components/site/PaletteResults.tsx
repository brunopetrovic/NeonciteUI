import blocks from "@/registry/blocks.json";
import { useNavigate } from "@tanstack/react-router";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/registry/ui/command";
import { REGISTRY } from "@/registry";
import { BookOpen, Layers, Palette, Sparkles, Terminal, Home } from "lucide-react";
const PAGES = [
  { to: "/", label: "Home", icon: Home },
  { to: "/components", label: "Components", icon: Layers },
  { to: "/blocks", label: "Blocks", icon: Sparkles },
  { to: "/themes", label: "Themes", icon: Palette },
  { to: "/docs/installation", label: "Installation", icon: BookOpen },
  { to: "/docs/accessibility", label: "Accessibility", icon: BookOpen },
  { to: "/docs/cli", label: "CLI", icon: Terminal },
  { to: "/docs/theming", label: "Theming", icon: Palette },
  { to: "/docs/motion", label: "Motion Lab", icon: Sparkles },
] as const;

export default function PaletteResults({ setOpen }: { setOpen: (open: boolean) => void }) {
  const navigate = useNavigate();
  function go(
    destination:
      | { to: (typeof PAGES)[number]["to"] }
      | { to: "/components/$slug" | "/blocks/$slug"; params: { slug: string } },
  ) {
    setOpen(false);
    void navigate(destination);
  }

  return (
    <Command loop className="border-0 bg-transparent">
      <CommandInput autoFocus placeholder="Search components, blocks, docs…" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Pages">
          {PAGES.map((p) => (
            <CommandItem key={p.to} value={`page ${p.label}`} onSelect={() => go({ to: p.to })}>
              <p.icon size={14} className="text-muted-foreground" />
              {p.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Components">
          {REGISTRY.map((item) => (
            <CommandItem
              key={item.slug}
              value={`component ${item.name} ${item.description}`}
              onSelect={() => go({ to: "/components/$slug", params: { slug: item.slug } })}
            >
              <item.icon size={14} className={item.accent} strokeWidth={2.5} />
              {item.name}
              <CommandShortcut>{item.category}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Blocks">
          {blocks.map((block) => (
            <CommandItem
              key={block.slug}
              value={`block ${block.name} ${block.category}`}
              onSelect={() => go({ to: "/blocks/$slug", params: { slug: block.slug } })}
            >
              <Layers size={14} className="text-muted-foreground" />
              {block.name}
              <CommandShortcut>{block.category}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
      <div className="flex items-center justify-between border-t border-[color:var(--hairline)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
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
