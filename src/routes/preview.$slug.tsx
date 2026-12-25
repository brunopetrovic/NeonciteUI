import { createFileRoute, notFound } from "@tanstack/react-router";
import { getBlock } from "@/registry/block-loader";
import { BlockPreview } from "@/components/blocks/BlockPreview";

export const Route = createFileRoute("/preview/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `${getBlock(params.slug)?.name ?? "Block"} demo — Neoncite/UI` },
      { name: "robots", content: "noindex" },
    ],
  }),
  loader: ({ params }) => {
    if (!getBlock(params.slug)) throw notFound();
    return params.slug;
  },
  component: PreviewPage,
});
function PreviewPage() {
  const { slug } = Route.useParams();
  return (
    <main className="mx-auto max-w-[1600px]">
      <p className="px-4 py-2 text-center font-mono text-xs text-muted-foreground">
        Interactive demo · Sample data
      </p>
      <BlockPreview slug={slug} />
    </main>
  );
}
