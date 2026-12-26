import { Download } from "lucide-react";

export function StarterLink({ slug }: { slug: string }) {
  return (
    <a
      href={"/starters/" + slug + ".zip"}
      download={"neoncite-" + slug + ".zip"}
      title="Starter project with source, styles and a README. Unzip, run npm install, then npm run dev."
      className="inline-flex min-h-9 shrink-0 items-center gap-2 rounded-lg bg-white px-3 py-2 text-[13px] font-semibold text-black hover:bg-neon-cyan"
    >
      <Download size={15} aria-hidden /> Download starter{" "}
      <span className="font-mono text-[10px] text-zinc-600">ZIP</span>
    </a>
  );
}
