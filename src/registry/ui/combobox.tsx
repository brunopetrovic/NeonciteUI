"use client";
import * as React from "react";
import { Check, ChevronsUpDown, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/ui/button";
import { defaultFilter } from "cmdk";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover";

export interface ComboboxOption {
  value: string;
  label: string;
  group?: string;
  disabled?: boolean;
  description?: string;
}
interface CommonProps {
  options: ComboboxOption[];
  label?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled?: boolean;
  invalid?: boolean;
  clearable?: boolean;
  className?: string;
}
export interface ComboboxProps extends CommonProps {
  multiple?: false;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}
export interface MultiComboboxProps extends CommonProps {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}
export function Combobox(props: ComboboxProps | MultiComboboxProps) {
  const {
    options,
    label,
    placeholder = "Select option…",
    searchPlaceholder = "Search…",
    emptyText = "No results found.",
    disabled,
    invalid,
    clearable,
    className,
  } = props;
  const [open, setOpen] = React.useState(false);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const [internal, setInternal] = React.useState<string[]>(() =>
    props.multiple ? (props.defaultValue ?? []) : props.defaultValue ? [props.defaultValue] : [],
  );
  const values =
    props.value === undefined
      ? internal
      : props.multiple
        ? props.value
        : props.value
          ? [props.value]
          : [];
  const selection = options.filter((option) => values.includes(option.value));
  function change(next: string[]) {
    if (props.value === undefined) setInternal(next);
    if (props.multiple) props.onValueChange?.(next);
    else {
      props.onValueChange?.(next[0] ?? "");
      setOpen(false);
    }
  }
  return (
    <div className="inline-flex max-w-full items-center gap-1">
      <Popover open={open && !disabled} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            ref={trigger}
            variant="outline"
            role="combobox"
            aria-label={[
              label,
              selection.length ? selection.map((option) => option.label).join(", ") : placeholder,
            ]
              .filter(Boolean)
              .join(" ")}
            aria-expanded={open && !disabled}
            aria-invalid={invalid}
            disabled={disabled}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setOpen(true);
              }
            }}
            className={cn(
              "h-auto min-h-10 w-[240px] max-w-full justify-between px-3 py-2 text-start normal-case aria-invalid:border-neon-red",
              className,
            )}
          >
            <span className="flex min-w-0 flex-wrap gap-1">
              {selection.length === 0 ? (
                <span className="truncate text-muted-foreground">{placeholder}</span>
              ) : (
                selection.map((o) => (
                  <span
                    key={o.value}
                    className={cn(
                      "truncate",
                      props.multiple &&
                        "rounded-md bg-neon-cyan/10 px-2 py-0.5 text-xs text-neon-cyan",
                    )}
                  >
                    {o.label}
                  </span>
                ))
              )}
            </span>
            <ChevronsUpDown aria-hidden className="size-4 shrink-0 text-muted-foreground" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          aria-label={label ?? placeholder}
          className="w-[var(--radix-popover-trigger-width)] p-0"
          align="start"
        >
          <ComboboxMenu
            options={options}
            label={label ?? placeholder}
            searchPlaceholder={searchPlaceholder}
            emptyText={emptyText}
            multiple={props.multiple}
            values={values}
            onSelect={(value) =>
              change(
                !props.multiple
                  ? [value]
                  : values.includes(value)
                    ? values.filter((v) => v !== value)
                    : [...values, value],
              )
            }
          />
          {props.multiple && (
            <div
              role="status"
              className="border-t border-hairline px-3 py-2 text-xs text-muted-foreground"
            >
              {selection.length} selected
            </div>
          )}
        </PopoverContent>
      </Popover>
      {clearable && values.length > 0 && (
        <Button
          aria-label={label ? "Clear " + label : "Clear selection"}
          type="button"
          size="icon"
          variant="ghost"
          disabled={disabled}
          onClick={() => {
            change([]);
            trigger.current?.focus();
          }}
        >
          <X aria-hidden />
        </Button>
      )}
    </div>
  );
}

// cmdk uses aria-selected for its keyboard cursor. Keep the same fuzzy matching
// but expose cursor movement via aria-activedescendant and committed values via aria-selected.
function ComboboxMenu({
  options,
  label,
  multiple,
  values,
  searchPlaceholder,
  emptyText,
  onSelect,
}: Pick<CommonProps, "options" | "searchPlaceholder" | "emptyText"> & {
  label: string;
  multiple?: boolean;
  values: string[];
  onSelect: (value: string) => void;
}) {
  const id = React.useId();
  const [query, setQuery] = React.useState("");
  const [highlight, setHighlight] = React.useState<string>();
  const groups = React.useMemo(() => {
    const matches = options
      .map((option, index) => ({
        ...option,
        id: id + "-" + index,
        score: query
          ? defaultFilter(option.value, query, [
              option.label,
              option.group ?? "",
              option.description ?? "",
            ])
          : 1,
      }))
      .filter((option) => option.score > 0)
      .sort((a, b) => b.score - a.score);
    const grouped = new Map<string, typeof matches>();
    for (const option of matches) {
      const group = option.group ?? "";
      if (!grouped.has(group)) grouped.set(group, []);
      grouped.get(group)!.push(option);
    }
    return [...grouped];
  }, [options, query, id]);
  const enabled = groups.flatMap(([, items]) => items.filter((option) => !option.disabled));
  const index = Math.max(
    0,
    enabled.findIndex((option) => option.value === highlight),
  );
  const active = enabled[index];

  function navigate(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || !active) return;
    if (event.key === "Enter") {
      event.preventDefault();
      onSelect(active.value);
      return;
    }
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const step = event.key === "ArrowDown" ? 1 : -1;
    const next = enabled[(index + step + enabled.length) % enabled.length];
    setHighlight(next.value);
    document.getElementById(next.id)?.scrollIntoView({ block: "nearest" });
  }

  return (
    <>
      <div className="flex items-center border-b border-hairline px-3">
        <Search aria-hidden className="me-2 size-4 shrink-0 text-muted-foreground" />
        <input
          role="combobox"
          aria-label={searchPlaceholder}
          aria-expanded
          aria-controls={id}
          aria-autocomplete="list"
          aria-activedescendant={active?.id}
          autoComplete="off"
          placeholder={searchPlaceholder}
          className="h-11 w-full min-w-0 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setHighlight(undefined);
          }}
          onKeyDown={navigate}
        />
      </div>
      <div
        id={id}
        role="listbox"
        aria-label={label}
        aria-multiselectable={multiple}
        className="max-h-[300px] overflow-y-auto p-1"
      >
        {groups.map(([group, members]) => (
          <div
            key={group}
            role={group ? "group" : undefined}
            aria-label={group || undefined}
            className="p-1"
          >
            {group && (
              <div
                aria-hidden
                className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
              >
                {group}
              </div>
            )}
            {members.map((option) => {
              const checked = values.includes(option.value);
              return (
                <div
                  key={option.value}
                  id={option.id}
                  role="option"
                  aria-selected={checked}
                  aria-disabled={option.disabled}
                  onPointerMove={(event) => {
                    if (!option.disabled && event.pointerType !== "touch")
                      setHighlight(option.value);
                  }}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    if (!option.disabled) onSelect(option.value);
                  }}
                  className={cn(
                    "flex cursor-default items-center gap-2 rounded-[8px] px-2 py-1.5 text-[13px] aria-disabled:opacity-50",
                    active === option && "bg-neon-pink/10 shadow-[inset_2px_0_0_var(--neon-pink)]",
                  )}
                >
                  <Check
                    aria-hidden
                    className={cn("me-2 size-4 shrink-0 text-primary", !checked && "opacity-0")}
                  />
                  <span>
                    {option.label}
                    {option.description && (
                      <span className="block text-xs text-muted-foreground">
                        {option.description}
                      </span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      {!groups.length && (
        <div
          role="status"
          className="py-6 text-center font-mono text-[11px] uppercase tracking-widest text-muted-foreground"
        >
          {emptyText}
        </div>
      )}
    </>
  );
}
