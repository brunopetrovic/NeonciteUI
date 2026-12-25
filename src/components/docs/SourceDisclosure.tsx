import { lazy, Suspense, useState } from "react";
import { CodeXml, ChevronDown } from "lucide-react";

const Source = lazy(() =>
  import("./RegistrySource").then(({ RegistrySource }) => ({ default: RegistrySource })),
);
export function SourceDisclosure({ slug }: { slug: string }) {
  const [open, setOpen] = useState(false);
  return (
    <details onToggle={(e) => setOpen(e.currentTarget.open)} className="group mt-5 min-w-0">
      <summary className="flex w-fit items-center gap-2 rounded-md text-sm font-medium text-zinc-300 hover:text-white">
        <CodeXml size={16} /> Canonical source{" "}
        <ChevronDown size={14} className="group-open:rotate-180" />
      </summary>
      {open && (
        <div className="mt-4">
          <Suspense fallback={<p role="status">Loading code viewer…</p>}>
            <Source slug={slug} />
          </Suspense>
        </div>
      )}
    </details>
  );
}
