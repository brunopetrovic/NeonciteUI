import { Link } from "@tanstack/react-router";
import { useRegistrySetup } from "@/hooks/use-registry-setup";
import { PUBLIC_VERSION, SOURCE_VERSION } from "@/lib/release-status";

export function PreviewRegistry({ slug }: { slug?: string }) {
  const { recommendStarter, preview, registry } = useRegistrySetup();
  if (!recommendStarter && !preview) return null;
  return (
    <aside className="mb-5 rounded-xl border border-neon-cyan/20 bg-neon-cyan/5 px-4 py-3 text-sm leading-6 text-zinc-300">
      {recommendStarter ? (
        <>
          <strong className="text-neon-cyan">
            {slug ? (
              <>
                <a
                  className="underline underline-offset-2"
                  href={`/starters/${slug}.zip`}
                  download={`neoncite-${slug}.zip`}
                >
                  Get the starter ZIP
                </a>
                .
              </>
            ) : (
              "Use a starter ZIP for the current catalog."
            )}
          </strong>{" "}
          It includes the matching source and theme. The published v{PUBLIC_VERSION} CLI bundles an
          earlier theme. For an existing app,{" "}
          <Link className="underline underline-offset-2" to="/docs/installation">
            build the v{SOURCE_VERSION} CLI or UI package from source
          </Link>{" "}
          before running the install command.
        </>
      ) : (
        <>
          For this preview, set <code>registry</code> in <code>neoncite.json</code> to{" "}
          <code className="break-all">{registry}</code>.
        </>
      )}
    </aside>
  );
}
