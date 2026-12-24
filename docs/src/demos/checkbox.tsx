import { Checkbox, Label } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="flex flex-col gap-3">
      <Label><Checkbox defaultChecked />Email me when a video is ready</Label>
      <Label><Checkbox defaultChecked />Warn me when points run low</Label>
      <Label><Checkbox />Send product news</Label>
    </div>
  );
}
