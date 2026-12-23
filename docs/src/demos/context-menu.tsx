import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="grid h-28 place-items-center rounded-2xl border border-dashed text-muted-foreground">Right-click here</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Copy</ContextMenuItem>
        <ContextMenuItem>Paste</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
