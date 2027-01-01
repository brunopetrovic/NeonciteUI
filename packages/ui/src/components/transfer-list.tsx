"use client";
import { cn } from "../lib/utils";
import { useRef, useState } from "react";
export function TransferList({
  label,
  value,
  onValueChange,
  options,
  name,
  disabled,
  className,
}: {
  label: string;
  value: string[];
  onValueChange: (next: string[]) => void;
  options: string[];
  name?: string;
  disabled?: boolean;
  className?: string;
}) {
  const focusTarget = useRef<{ item: string; included: boolean } | null>(null);
  const [marked, setMarked] = useState<string[]>([]);
  return (
    <fieldset
      disabled={disabled}
      className={cn("grid grid-cols-2 gap-2 disabled:opacity-50", className)}
    >
      <legend className="sr-only">{label}</legend>
      {name && value.map((item) => <input key={item} type="hidden" name={name} value={item} />)}
      {[false, true].map((included) => {
        const entries = options.filter((item) => value.includes(item) === included);
        const selected = entries.filter((item) => marked.includes(item));
        const title = included ? "Included" : "Available";
        return (
          <div
            key={title}
            className="flex min-w-0 flex-col gap-2 rounded-xl border border-hairline bg-surface-1 p-3 text-xs"
          >
            <p className="font-medium" aria-live="polite">
              {title} · {entries.length}
            </p>
            <div role="group" aria-label={title} className="max-h-40 min-h-16 grow overflow-auto">
              {entries.map((item) => (
                <label
                  key={item}
                  className="flex items-center gap-2 rounded-md p-1.5 hover:bg-surface-3"
                >
                  <input
                    type="checkbox"
                    ref={(node) => {
                      const target = focusTarget.current;
                      if (node && target?.item === item && target.included === included) {
                        focusTarget.current = null;
                        node.focus();
                      }
                    }}
                    checked={marked.includes(item)}
                    onChange={(e) =>
                      setMarked(
                        e.target.checked ? [...marked, item] : marked.filter((x) => x !== item),
                      )
                    }
                    className="accent-neon-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  />
                  <span className="truncate">{item}</span>
                </label>
              ))}
            </div>
            <button
              type="button"
              className="rounded-lg bg-neon-cyan/10 py-2 text-neon-cyan disabled:opacity-50"
              disabled={!selected.length}
              onClick={() => {
                focusTarget.current = { item: selected[0], included: !included };
                onValueChange(
                  included
                    ? value.filter((item) => !selected.includes(item))
                    : [...value, ...selected],
                );
                setMarked(marked.filter((item) => !selected.includes(item)));
              }}
            >
              {included ? "Remove" : "Add"}
            </button>
          </div>
        );
      })}
    </fieldset>
  );
}
