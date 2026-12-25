import { useEffect, useState } from "react";
import { CodeBlock } from "./CodeBlock";
import { Link } from "@tanstack/react-router";
import { getRegistryItem } from "@/registry";

type Source = {
  files: { path: string; content: string }[];
  registryDependencies: string[];
  dependencies: string[];
};

export function RegistrySource({ slug }: { slug: string }) {
  const [result, setResult] = useState<Source | null>();
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setResult(undefined);
    fetch(`/r/${slug}.json`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then((data) => {
        if (!data.files?.length) throw new Error();
        if (!controller.signal.aborted) setResult(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult(null);
      });
    return () => controller.abort();
  }, [slug, retry]);
  if (result === undefined) return <p role="status">Loading source…</p>;
  if (!result)
    return (
      <p role="alert">
        Unable to load source.{" "}
        <button className="underline" onClick={() => setRetry((r) => r + 1)}>
          Try again
        </button>
      </p>
    );
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        The CLI installs dependencies and rewrites these imports for your project.{" "}
        <a
          href={`/r/${slug}.json`}
          target="_blank"
          rel="noreferrer"
          className="text-neon-cyan hover:underline"
        >
          Registry JSON ↗
        </a>
      </p>
      <div className="flex flex-wrap gap-2 text-xs">
        {result.registryDependencies.filter(getRegistryItem).map((dep) => (
          <Link
            className="rounded-md border border-hairline bg-surface-1 px-2 py-1 text-neon-cyan hover:underline"
            key={dep}
            to="/components/$slug"
            params={{ slug: dep }}
          >
            {getRegistryItem(dep)?.name}
          </Link>
        ))}
        {result.dependencies.map((dep) => (
          <code className="rounded-md border border-hairline px-2 py-1" key={dep}>
            {dep}
          </code>
        ))}
      </div>
      {result.files.map((file) => (
        <CodeBlock
          key={file.path}
          filename={file.path.split("/").pop()}
          code={file.content}
          className="[&_pre]:max-h-[65vh]"
        />
      ))}
    </div>
  );
}
