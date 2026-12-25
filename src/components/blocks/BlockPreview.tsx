import { Suspense } from "react";
import { getBlockPreview } from "@/registry/block-loader";

export function BlockPreview({ slug }: { slug: string }) {
  const Preview = getBlockPreview(slug);
  return (
    <Suspense
      fallback={
        <div
          role="status"
          className="grid min-h-80 place-items-center rounded-2xl bg-surface-1 text-sm text-muted-foreground"
        >
          Loading preview…
        </div>
      }
    >
      {Preview ? <Preview /> : <p role="alert">Preview unavailable.</p>}
    </Suspense>
  );
}
