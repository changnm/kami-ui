import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@nmeowt/kami-ui';
import { Copy, Download, Ellipsis, Share2, Trash2 } from 'lucide-react';

export default function Demo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="icon" aria-label="Video options" />}><Ellipsis /></DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuItem><Download />Download MP4</DropdownMenuItem>
        <DropdownMenuItem><Share2 />Share link</DropdownMenuItem>
        <DropdownMenuItem><Copy />Reuse prompt</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive"><Trash2 />Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
