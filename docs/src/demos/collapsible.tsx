import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger, Label, Switch } from '@nmeowt/kami-ui';
import { ChevronDown } from 'lucide-react';

export default function Demo() {
  return (
    // Giữ sẵn chiều cao để khung xem trước (canh giữa) không đẩy nút đi khi đóng mở.
    <Collapsible className="mx-auto flex h-32 w-full max-w-xs flex-col items-center">
      <CollapsibleTrigger render={<Button variant="outline" className="[&_svg]:transition-transform data-panel-open:[&_svg]:rotate-180" />}>Advanced settings<ChevronDown /></CollapsibleTrigger>
      <CollapsibleContent className="flex flex-col gap-3 pt-3">
        <Label><Switch defaultChecked />Add subtitles</Label>
        <Label><Switch />Remove watermark</Label>
      </CollapsibleContent>
    </Collapsible>
  );
}
