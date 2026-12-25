"use client";
import { useState } from "react";
import { GitCommitHorizontal, GitBranch } from "lucide-react";
import { Input } from "@/registry/ui/input";
import { CopyButton } from "@/registry/ui/copy-button";

const commits = [
  {
    hash: "f8c56d2",
    title: "Ship compact navigation",
    author: "Zen",
    files: ["nav.tsx", "layout.tsx"],
    add: 24,
    remove: 62,
  },
  {
    hash: "704b3a5",
    title: "Cover focus order",
    author: "Kira",
    files: ["nav.test.tsx"],
    add: 73,
    remove: 3,
  },
  {
    hash: "9a2cbe1",
    title: "Replace old icons",
    author: "Zen",
    files: ["icons.tsx", "nav.tsx"],
    add: 10,
    remove: 34,
  },
  {
    hash: "d3016ea",
    title: "Extract menu state",
    author: "Jo",
    files: ["menu.ts", "nav.tsx"],
    add: 99,
    remove: 55,
  },
];
export function GitHistory() {
  const [hash, setHash] = useState(commits[0].hash);
  const [query, setQuery] = useState("");
  const list = commits.filter((c) =>
    [c.title, c.author, c.hash, ...c.files]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const item = list.find((c) => c.hash === hash) ?? list[0];
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <GitBranch aria-hidden className="text-neon-pink" />
            Commit history
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            main · sample
          </span>
        </div>
        <Input
          aria-label="Filter commits"
          placeholder="Search message, files, author or hash"
          value={query}
          type="search"
          onChange={(e) => setQuery(e.target.value)}
        />
        {item ? (
          <div className="grid gap-5 @2xl:grid-cols-2">
            <div>
              {list.map((c) => (
                <button
                  type="button"
                  key={c.hash}
                  className="flex w-full items-center gap-3 rounded-lg px-2 py-3 text-start hover:bg-surface-1 aria-pressed:bg-neon-cyan/10 aria-pressed:text-neon-cyan"
                  aria-pressed={c === item}
                  onClick={() => setHash(c.hash)}
                >
                  <GitCommitHorizontal className="shrink-0 rotate-90" aria-hidden />
                  <span>
                    {c.title}
                    <span className="mt-1 block font-mono text-xs text-muted-foreground">
                      {c.hash} · {c.author}
                    </span>
                  </span>
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-hairline bg-surface-1 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <code>{item.hash}</code>
                <CopyButton value={item.hash} />
              </div>
              <div className="my-5 flex h-2 overflow-hidden rounded-full bg-neon-pink" aria-hidden>
                <span
                  className="bg-neon-green"
                  style={{ width: (100 * item.add) / (item.add + item.remove) + "%" }}
                />
              </div>
              <p className="mb-3 font-mono">
                <span className="text-neon-green">+{item.add}</span>{" "}
                <span className="text-neon-pink">−{item.remove}</span> · {item.files.length} files
              </p>
              {item.files.map((file) => (
                <p key={file} className="border-t border-hairline py-2 font-mono text-xs">
                  {file}
                </p>
              ))}
            </div>
          </div>
        ) : (
          <p role="status">No matching commits</p>
        )}
      </div>
    </section>
  );
}
