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
    meta: loaderData ? [{ title: `${loaderData.name} demo — Neoncite/UI` }] : [],
  }),
  component: PreviewPage,
});
function PreviewPage() {
  const { slug } = Route.useParams();
  const { name } = Route.useLoaderData();
  return (
    <SiteMain className="mx-auto max-w-[1600px]">
      <h1 className="sr-only">{name} interactive demo</h1>
      <p className="px-4 py-2 text-center font-mono text-xs text-muted-foreground">
        Interactive demo · Sample data
      </p>
      <BlockPreview slug={slug} />
    </SiteMain>
  );
}
