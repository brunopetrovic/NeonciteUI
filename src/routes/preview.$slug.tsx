import { SiteMain } from "@/components/site/SiteMain";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlockPreview } from "@/components/blocks/BlockPreview";

export const Route = createFileRoute("/preview/$slug")({
  loader: async ({ params }) => {
    const { getBlock } = await import("@/registry/block-index");
    const block = getBlock(params.slug);
    if (!block) throw notFound();
    return block;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Block"} demo — Neoncite/UI` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: PreviewPage,
});
function PreviewPage() {
  const { slug } = Route.useParams();
  return (
    <SiteMain className="mx-auto max-w-[1600px]">
      <p className="px-4 py-2 text-center font-mono text-xs text-muted-foreground">
        Interactive demo · Sample data
      </p>
      <BlockPreview slug={slug} />
    </SiteMain>
  );
}
