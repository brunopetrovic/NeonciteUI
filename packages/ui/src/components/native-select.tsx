import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";

export const NativeSelect = React.forwardRef<
  HTMLSelectElement,
  React.ComponentPropsWithoutRef<"select">
>(({ className, multiple, size, ...props }, ref) => {
  const list = multiple || (size ?? 0) > 1;
  return (
    <div className="relative min-w-0">
      <select
        ref={ref}
        multiple={multiple}
        size={size}
        className={cn(
          "w-full rounded-[10px] border border-hairline bg-surface-1 px-3 text-sm text-foreground shadow-[var(--recessed-shadow)] focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50 aria-invalid:border-neon-red [color-scheme:dark]",
          list ? "py-2" : "h-10 appearance-none pe-10",
          className,
        )}
        {...props}
      />
      {!list && (
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        />
      )}
    </div>
  );
});
NativeSelect.displayName = "NativeSelect";
export function NativeSelectOption(props: React.ComponentPropsWithoutRef<"option">) {
  return <option {...props} />;
}
export function NativeSelectOptGroup(props: React.ComponentPropsWithoutRef<"optgroup">) {
  return <optgroup {...props} />;
}
