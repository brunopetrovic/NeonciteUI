"use client";
import * as React from "react";
import { Check, Copy } from "lucide-react";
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
    const [copied, setCopied] = React.useState(false);
    const [failed, setFailed] = React.useState(false);
    const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    React.useEffect(() => () => clearTimeout(timer.current), []);
    async function copy() {
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        setFailed(true);
        setCopied(false);
        return;
      }
      setFailed(false);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), resetAfter);
      onCopied?.();
    }
    const label = failed ? "Copy failed" : copied ? copiedLabel : idleLabel;
    return (
      <Button
        title={label}
        ref={ref}
        type="button"
        variant="outline"
        size="sm"
        onClick={copy}
        {...props}
      >
        {children ?? (
          <>
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[color:var(--neon-green)]" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span aria-live="polite" className={iconOnly && !failed ? "sr-only" : undefined}>
              {label}
            </span>
          </>
        )}
      </Button>
    );
  },
);
CopyButton.displayName = "CopyButton";
