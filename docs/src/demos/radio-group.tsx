import { Label, RadioGroup, RadioGroupItem } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <RadioGroup defaultValue="pptx" aria-label="Export format">
      {[['pptx', 'PowerPoint', 'Editable slides'], ['pdf', 'PDF', 'For printing and sending'], ['png', 'Images', 'One PNG per slide']].map(([value, name, note]) => (
        <Label key={value} className="items-start">
          <RadioGroupItem value={value!} />
          <span>{name}<span className="block font-normal text-muted-foreground">{note}</span></span>
        </Label>
      ))}
    </RadioGroup>
  );
}
