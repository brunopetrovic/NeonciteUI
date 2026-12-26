import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { BlockMetadata } from "@/registry/block-index";

export function BlockTile({
  block,
  priority = false,
}: {
  block: BlockMetadata;
  priority?: boolean;
}) {
  return (
    <Link
      to="/blocks/$slug"
      params={{ slug: block.slug }}
      preload={false}
      className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-hairline bg-surface-1 hover:border-zinc-500 motion-safe:transition-colors"
    >
      <div className="aspect-[16/10] overflow-hidden border-b border-hairline bg-grid">
        <img
          className="size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]"
          alt=""
          src={"/previews/" + block.slug + ".jpg"}
          width={640}
          height={400}
          loading={priority ? "eager" : "lazy"}
        />
      </div>
      <div className="flex flex-1 items-center justify-between gap-2 p-4 sm:px-5">
        <div>
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[.14em] text-neon-cyan">
            {block.category}
          </p>
          <h3 className="text-[17px] font-medium tracking-tight">
            <span
              className="inline-block"
              style={{ viewTransitionName: "var(--vt-block-" + block.slug + ", none)" }}
            >
              {block.name}
            </span>
          </h3>
        </div>
        <ArrowUpRight size={18} className="text-zinc-400 group-hover:text-white" />
      </div>
    </Link>
  );
}
