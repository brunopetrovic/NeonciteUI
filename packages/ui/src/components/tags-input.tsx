"use client";
import { cn } from "../lib/utils";
import { useState, useRef } from "react";
import { X } from "lucide-react";
export function TagsInput({
  label,
  value,
  onValueChange,
  name,
  disabled,
  limit = 12,
  className,
}: {
  label: string;
  value: string[];
  onValueChange: (tags: string[]) => void;
  name?: string;
  disabled?: boolean;
  limit?: number;
  className?: string;
}) {
  const [draft, setDraft] = useState("");
  const input = useRef<HTMLInputElement>(null);
  function add(raw: string) {
    const tags = raw
      .split(/[,\n]/)
      .map((s) => s.trim())
      .filter(Boolean);
    const next = [...new Set([...value, ...tags])].slice(0, Math.max(limit, value.length));
    if (next.length > value.length) onValueChange(next);
    setDraft(tags.filter((t) => !next.includes(t)).join(", "));
  }
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-1.5 rounded-xl border border-hairline bg-surface-1 p-2 text-sm focus-within:border-neon-cyan",
        disabled && "opacity-50",
        className,
      )}
    >
      {value.map((tag) => (
        <span
          key={tag}
          className="flex max-w-full items-center gap-1 rounded-lg bg-neon-cyan/10 ps-2 text-neon-cyan"
        >
          <span className="truncate">{tag}</span>
          {name && <input type="hidden" name={name} value={tag} disabled={disabled} />}
          <button
            type="button"
            aria-label={"Remove " + tag}
            disabled={disabled}
            onClick={() => {
              onValueChange(value.filter((t) => t !== tag));
              input.current?.focus();
            }}
            className="rounded-md p-1.5 hover:bg-neon-cyan/10"
          >
            <X size={14} />
          </button>
        </span>
      ))}
      <input
        aria-label={label}
        ref={input}
        value={draft}
        disabled={disabled}
        readOnly={value.length >= limit && !draft}
        placeholder={value.length >= limit ? "Limit reached" : "Add tag"}
        className="min-w-20 flex-1 bg-transparent px-1 py-1 outline-none"
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return;
          if ((e.key === "Enter" && draft.trim()) || e.key === ",") {
            e.preventDefault();
            add(draft);
          }
          if (e.key === "Backspace" && !draft && value.length) onValueChange(value.slice(0, -1));
        }}
        onPaste={(e) => {
          const paste = e.clipboardData.getData("text");
          if (/[,\n]/.test(paste) && !e.currentTarget.readOnly) {
            e.preventDefault();
            add(draft + paste);
          }
        }}
      />
    </div>
  );
}
