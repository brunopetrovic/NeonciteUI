import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/registry/ui/command";

export const usage = `import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/neoncite/command"

export function Demo() {
  return (
    <Command>
      <CommandInput placeholder="Type a command…" />
      <div role="status">
        <CommandEmpty>No results.</CommandEmpty>
      </div>
      <CommandList>
        <CommandGroup heading="Actions">
          <CommandItem>Deploy</CommandItem>\n          <CommandItem>Restart</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}`;

export function Preview() {
  return (
    <div className="w-[320px]">
      <Command>
        <CommandInput placeholder="Type a command…" autoFocus={false} />
        <div role="status">
          <CommandEmpty>No results.</CommandEmpty>
        </div>
        <CommandList>
          <CommandGroup heading="Actions">
            <CommandItem>
              Deploy<CommandShortcut>⌘D</CommandShortcut>
            </CommandItem>
            <CommandItem>
              Restart<CommandShortcut>⌘R</CommandShortcut>
            </CommandItem>
            <CommandItem>Drain node</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}
