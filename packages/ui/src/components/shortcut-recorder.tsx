"use client";
import { cn } from "../lib/utils";
import { useState } from "react";
export function ShortcutRecorder({
  label,
  value,
  onValueChange,
  disabled,
  className,
}: {
  label: string;
  value: string;
  onValueChange: (binding: string) => void;
  disabled?: boolean;
  className?: string;
}) {
  const [listening, setListening] = useState(false);
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={listening}
      onClick={() => setListening(!listening)}
      onBlur={() => setListening(false)}
      onKeyDown={(e) => {
        if (!listening || e.nativeEvent.isComposing) return;
        if (e.key === "Tab") {
          setListening(false);
          return;
        }
        e.stopPropagation();
        e.preventDefault();
        if (e.repeat || ["Control", "Shift", "Alt", "Meta", "Dead", "Process"].includes(e.key))
          return;
        if (e.key === "Escape") {
          setListening(false);
          return;
        }
        if (e.key === "Backspace" || e.key === "Delete") {
          onValueChange("");
          setListening(false);
          return;
        }
        const mods = [
          e.ctrlKey && "Ctrl",
          e.altKey && "Alt",
          e.shiftKey && "Shift",
          e.metaKey && "Meta",
        ].filter(Boolean);
        if (!mods.length) return;
        onValueChange(
          [
            ...mods,
            e.key === " " ? "Space" : e.key.length === 1 ? e.key.toUpperCase() : e.key,
          ].join(" + "),
        );
        setListening(false);
      }}
      className={cn(
        "flex items-center justify-between gap-5 rounded-xl border border-hairline bg-surface-1 p-4 text-sm aria-pressed:border-neon-yellow disabled:opacity-50",
        className,
      )}
    >
      {label}
      <kbd
        className="rounded-md border border-hairline bg-surface-2 px-2 py-1 font-mono text-xs text-neon-yellow"
        aria-live="polite"
      >
        {listening ? "Press chord…" : value || "Unbound"}
      </kbd>
    </button>
  );
}
