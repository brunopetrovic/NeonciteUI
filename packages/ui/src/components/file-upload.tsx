"use client";
import * as React from "react";
import { UploadCloud } from "lucide-react";
import { cn } from "../lib/utils";

export interface FileUploadProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "onChange"
> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  onFilesChange?: (files: File[]) => void;
}

function acceptsFile(file: File, accept: string) {
  const filters = accept
    .toLowerCase()
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  return (
    !filters.length ||
    filters.some((filter) => {
      if (filter.startsWith(".")) return file.name.toLowerCase().endsWith(filter);
      if (filter.endsWith("/*")) return file.type.startsWith(filter.slice(0, -1));
      return file.type === filter;
    })
  );
}

export const FileUpload = React.forwardRef<HTMLInputElement, FileUploadProps>(
  (
    {
      label = "Drop files or browse",
      description,
      onFilesChange,
      className,
      disabled,
      id,
      "aria-describedby": describedBy,
      ...props
    },
    ref,
  ) => {
    const uid = React.useId();
    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current!, []);
    const [names, setNames] = React.useState<string[]>([]);
    const [error, setError] = React.useState("");

    function sync(input: HTMLInputElement) {
      const files = Array.from(input.files ?? []);
      let message = "";
      if (!input.multiple && files.length > 1) message = "Choose only one file.";
      else if (files.some((file) => !acceptsFile(file, input.accept))) {
        message = `Choose files matching ${input.accept}.`;
      }
      if (message) input.value = "";
      const selected = message ? [] : files;
      setError(message);
      setNames(selected.map((file) => file.name));
      onFilesChange?.(selected);
    }

    React.useEffect(() => {
      const input = inputRef.current;
      const form = input?.form;
      if (!input || !form) return;
      function reset(event: Event) {
        // A reset button's default action can run after microtasks from the reset handler.
        const hadFiles = Boolean(inputRef.current?.files?.length);
        setTimeout(() => {
          if (event.defaultPrevented || !inputRef.current || inputRef.current.files?.length) return;
          setError("");
          setNames([]);
          if (hadFiles) onFilesChange?.([]);
        });
      }
      form.addEventListener("reset", reset);
      return () => form.removeEventListener("reset", reset);
    }, [onFilesChange, props.form]);

    return (
      <div
        className={cn(
          "relative flex min-h-[150px] max-w-full flex-col items-center justify-center rounded-[14px] border border-dashed border-[color:var(--hairline)] bg-[color:var(--surface-1)] p-6 text-center motion-safe:transition-colors hover:border-[color:var(--primary)]/50 hover:bg-[color:var(--primary)]/[.03] focus-within:ring-2 focus-within:ring-[color:var(--ring)]",
          disabled && "opacity-50",
          className,
        )}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          if (event.defaultPrevented) return;
          event.preventDefault();
          const input = inputRef.current;
          if (!input || input.matches(":disabled") || !event.dataTransfer.files.length) return;
          input.files = event.dataTransfer.files;
          input.dispatchEvent(new Event("change", { bubbles: true }));
        }}
      >
        <input
          {...props}
          id={id ?? uid}
          ref={inputRef}
          type="file"
          disabled={disabled}
          aria-describedby={
            [describedBy, description && `${uid}-description`, error && `${uid}-error`]
              .filter(Boolean)
              .join(" ") || undefined
          }
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          onChange={(event) => sync(event.currentTarget)}
        />
        <UploadCloud aria-hidden="true" className="h-7 w-7 text-[color:var(--neon-cyan)]" />
        <label
          htmlFor={id ?? uid}
          className="mt-3 font-mono text-[11px] uppercase tracking-[.15em] text-foreground"
        >
          {label}
        </label>
        {description && (
          <div id={`${uid}-description`} className="mt-1.5 text-xs text-muted-foreground">
            {description}
          </div>
        )}
        <div role="status" className="max-w-full text-xs [overflow-wrap:anywhere]">
          {error ? (
            <div id={`${uid}-error`} className="mt-2 text-foreground">
              No files selected. {error}
            </div>
          ) : names.length ? (
            <div className="mt-2 text-foreground">{names.join(", ")}</div>
          ) : null}
        </div>
        {names.length > 0 && (
          <button
            type="button"
            disabled={disabled}
            className="relative mt-1 min-h-7 rounded px-2 text-xs text-[color:var(--neon-cyan)] hover:underline focus-visible:outline-2"
            onClick={() => {
              const input = inputRef.current;
              if (!input) return;
              input.value = "";
              input.dispatchEvent(new Event("change", { bubbles: true }));
              input.focus();
            }}
          >
            Clear selection
          </button>
        )}
      </div>
    );
  },
);
FileUpload.displayName = "FileUpload";
