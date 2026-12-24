import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger, toast } from '@nmeowt/kami-ui';
import { Copy, Pencil, Trash2 } from 'lucide-react';

export default function Demo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-32 w-56 flex-col justify-end rounded-2xl border bg-card p-4 ">
        <span className="font-semibold">3. Revenue by region</span>
        <span className="text-xs text-muted-foreground">Right-click the slide</span>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-44">
        <ContextMenuItem onClick={() => toast('Slide duplicated')}><Copy />Duplicate</ContextMenuItem>
        <ContextMenuItem><Pencil />Rename</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive"><Trash2 />Delete slide</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
