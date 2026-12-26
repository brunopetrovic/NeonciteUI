import type * as React from "react";
import { File, X } from "lucide-react";
import { cn } from "../lib/utils";

export function Attachment({
  name,
  media,
  description,
  progress,
  error,
  onRemove,
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div"> & {
  name: string;
  media?: React.ReactNode;
  description?: React.ReactNode;
  progress?: number;
  error?: string;
  onRemove?: () => void;
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-3 rounded-xl border border-hairline bg-surface-2 p-3",
        error && "border-neon-red/60",
        className,
      )}
      {...props}
    >
      <div className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-surface-3 text-neon-cyan">
        {media ?? <File aria-hidden size={18} />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium" title={name}>
          {name}
        </p>
        {error ? (
          <p role="alert" className="text-xs text-neon-red">
            {error}
          </p>
        ) : progress != null ? (
          <progress
            aria-label={`Upload ${name}`}
            className="block h-1.5 w-full accent-primary mt-2"
            max={100}
            value={progress}
          />
        ) : (
          <div className="text-xs text-muted-foreground">{description}</div>
        )}
      </div>
      {children}
      {onRemove && (
        <button
          type="button"
          className="grid size-8 place-items-center rounded-lg hover:bg-surface-3 focus-visible:outline-ring"
          aria-label={`Remove ${name}`}
          onClick={onRemove}
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}

export function AttachmentGroup({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("flex flex-wrap gap-2", className)} {...props} />;
}
