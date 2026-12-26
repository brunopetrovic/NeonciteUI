import { useState } from "react";
import { Download } from "lucide-react";

// Keep archive code off the initial render. Only the demo changes, so the
// same source files, dependency versions and styles can be reused.
export function CustomDownload({ slug, code }: { slug: string; code: string }) {
  const [state, setState] = useState<"idle" | "pending" | "failed">("idle");
  async function download() {
    setState("pending");
    try {
      const [response, { unzipSync, strToU8, zipSync }] = await Promise.all([
        fetch("/starters/" + slug + ".zip"),
        import("fflate"),
      ]);
      if (!response.ok) throw Error();
      const files = unzipSync(new Uint8Array(await response.arrayBuffer()));
      const file = "neoncite-" + slug + "/src/Demo.tsx";
      if (!files[file]) throw Error();
      files[file] = strToU8(code);
      const url = URL.createObjectURL(
        new Blob([new Uint8Array(zipSync(files))], { type: "application/zip" }),
      );
      const link = document.createElement("a");
      link.href = url;
      link.download = "neoncite-" + slug + "-custom.zip";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      setState("idle");
    } catch {
      setState("failed");
    }
  }
  return (
    <div>
      <button
        type="button"
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-neon-cyan/30 bg-neon-cyan/5 p-2 text-[13px] font-medium text-neon-cyan hover:bg-neon-cyan/10 disabled:opacity-70"
        disabled={state === "pending"}
        onClick={download}
      >
        <Download aria-hidden size={14} />
        {state === "pending" ? "Preparing…" : "Download custom ZIP"}
      </button>
      {state === "failed" && (
        <p role="alert" className="mt-1 text-xs text-zinc-300">
          Couldn’t load the starter. Retry or copy the generated code.
        </p>
      )}
    </div>
  );
}
