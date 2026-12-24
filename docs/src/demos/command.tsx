import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from '@nmeowt/kami-ui/command';
import { Clapperboard, Music, Presentation, Settings } from 'lucide-react';

export default function Demo() {
  return (
    <Command className="max-w-sm border">
      <CommandInput placeholder="What do you want to do?" />
      <CommandList>
        <CommandEmpty>Nothing matches.</CommandEmpty>
        <CommandGroup heading="Create">
          <CommandItem><Presentation />New presentation<CommandShortcut>⌘N</CommandShortcut></CommandItem>
          <CommandItem><Clapperboard />New video</CommandItem>
          <CommandItem><Music />New song</CommandItem>
        </CommandGroup>
        <CommandGroup heading="Account">
          <CommandItem><Settings />Settings<CommandShortcut>⌘,</CommandShortcut></CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
