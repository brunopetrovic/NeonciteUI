"use client";
import * as React from "react";
import { Check, Copy, LoaderCircle, RotateCcw } from "lucide-react";
import { Button, type ButtonProps } from "@/registry/ui/button";

export interface CopyButtonProps extends Omit<ButtonProps, "onClick"> {
  value: string;
  copiedLabel?: string;
  idleLabel?: string;
  iconOnly?: boolean;
  resetAfter?: number;
  onCopied?: () => void;
}

export const CopyButton = React.forwardRef<HTMLButtonElement, CopyButtonProps>(
  (
    {
      value,
      iconOnly = false,
      copiedLabel = "Copied",
      idleLabel = "Copy",
      resetAfter = 1600,
      onCopied,
      children,
      ...props
    },
    ref,
  ) => {
    const [state, setState] = React.useState<"idle" | "copying" | "copied" | "failed">("idle");
    const request = React.useRef(0);
    const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    React.useEffect(() => {
      setState("idle");
      return () => {
        request.current += 1;
        clearTimeout(timer.current);
      };
    }, [value]);

    async function copy() {
      if (state === "copying") return;
      clearTimeout(timer.current);
      const current = ++request.current;
      setState("copying");
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        if (current === request.current) setState("failed");
        return;
      }
      if (current !== request.current) return;
      setState("copied");
      timer.current = setTimeout(() => setState("idle"), resetAfter);
      onCopied?.();
    }
    const label = {
      idle: idleLabel,
      copying: "Copying…",
      copied: copiedLabel,
      failed: "Retry copy",
    }[state];
    const Icon = { idle: Copy, copying: LoaderCircle, copied: Check, failed: RotateCcw }[state];
    return (
      <Button
        title={label}
        ref={ref}
        type="button"
        variant="outline"
        size="sm"
        aria-busy={state === "copying"}
        data-copy-state={state}
        onClick={copy}
        {...props}
      >
        {children ?? (
          <>
            <Icon
              aria-hidden
              className={
                state === "copying"
                  ? "motion-safe:animate-spin"
                  : state === "copied"
                    ? "text-neon-green motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-200"
                    : state === "failed"
                      ? "text-neon-yellow"
                      : undefined
              }
            />
            <span
              aria-live="polite"
              aria-atomic="true"
              className={iconOnly ? "sr-only" : undefined}
            >
              {state === "failed" && <span className="sr-only">Copy failed. </span>}
              {label}
            </span>
          </>
        )}
      </Button>
    );
  },
);
CopyButton.displayName = "CopyButton";
