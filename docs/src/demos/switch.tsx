import { Label, Switch } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Label className="justify-between">Auto-save<Switch defaultChecked /></Label>
      <Label className="justify-between">Add subtitles<Switch defaultChecked /></Label>
      <Label className="justify-between">Public share link<Switch /></Label>
    </div>
  );
}
