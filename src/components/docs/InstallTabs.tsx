import { PreviewRegistry } from "./PreviewRegistry";
import * as React from "react";
import { CodeBlock } from "./CodeBlock";
import { cn } from "@/lib/utils";
import { useRegistrySetup } from "@/hooks/use-registry-setup";
import { PUBLIC_VERSION, SOURCE_VERSION } from "@/lib/release-status";

const tabs = [
  { id: "cli", label: "CLI" },
  { id: "npm", label: "npm", cmd: "npm install" },
  { id: "pnpm", label: "pnpm", cmd: "pnpm add" },
  { id: "bun", label: "bun", cmd: "bun add" },
] as const;

export function InstallTabs({ slug, className }: { slug: string; className?: string }) {
  const { cli, recommendStarter } = useRegistrySetup();
  const [active, setActive] = React.useState<(typeof tabs)[number]["id"]>("cli");
  const current = tabs.find((t) => t.id === active)!;
  const uiPackage = recommendStarter
    ? `./neoncite-ui-${SOURCE_VERSION}.tgz`
    : `@neoncite/ui@${PUBLIC_VERSION}`;
  return (
    <div className={cn("space-y-3", className)}>
      <PreviewRegistry slug={slug} />
      <div className="flex items-center gap-1 p-1 rounded-[10px] border border-[color:var(--hairline)] bg-[color:var(--surface-2)] w-fit">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={t.id === active}
            onClick={() => setActive(t.id)}
            className={cn(
              "h-7 px-3 rounded-[7px] text-[11px] font-mono uppercase tracking-wider transition-colors",
              active === t.id
                ? "bg-[#d11a7d] text-white shadow-[0_0_12px_rgba(255,42,157,0.4)]"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <CodeBlock
        code={
          current.id === "cli"
            ? `${cli} add ${slug}`
            : `${current.cmd} ${uiPackage}${slug === "chart" ? " recharts" : ""}`
        }
        language="bash"
        filename={
          recommendStarter ? (current.id === "cli" ? "Local CLI" : "Local package") : undefined
        }
      />
    </div>
  );
}
