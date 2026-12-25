"use client";
import * as React from "react";
import { Check, ChevronsUpDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/ui/command";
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
  const groups = new Map<string, ComboboxOption[]>();
  for (const option of options) {
    const group = option.group ?? "";
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group)!.push(option);
  }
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
          <Command label={label ?? placeholder} loop>
            <CommandInput aria-label={searchPlaceholder} placeholder={searchPlaceholder} />
            <CommandList>
              <CommandEmpty>{emptyText}</CommandEmpty>
              {[...groups].map(([group, members]) => (
                <CommandGroup key={group} heading={group || undefined}>
                  {members.map((option) => {
                    const checked = values.includes(option.value);
                    return (
                      <CommandItem
                        key={option.value}
                        value={option.value}
                        keywords={[option.label, group, option.description ?? ""]}
                        disabled={option.disabled}
                        onSelect={() =>
                          change(
                            !props.multiple
                              ? [option.value]
                              : checked
                                ? values.filter((v) => v !== option.value)
                                : [...values, option.value],
                          )
                        }
                      >
                        <Check
                          aria-hidden
                          className={cn(
                            "me-2 size-4 shrink-0 text-primary",
                            !checked && "opacity-0",
                          )}
                        />
                        <span>
                          {option.label}
                          {option.description && (
                            <span className="block text-xs text-muted-foreground">
                              {option.description}
                            </span>
                          )}
                          {checked && <span className="sr-only"> (selected)</span>}
                        </span>
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              ))}
            </CommandList>
            {props.multiple && (
              <div
                role="status"
                className="border-t border-hairline px-3 py-2 text-xs text-muted-foreground"
              >
                {selection.length} selected
              </div>
            )}
          </Command>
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
