import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@nmeowt/kami-ui/command';

export default function Demo() {
  return (
    <Command className="max-w-xs border">
      <CommandInput placeholder="Type a command" />
      <CommandList>
        <CommandEmpty>No commands found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>New presentation</CommandItem>
          <CommandItem>Open settings</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
