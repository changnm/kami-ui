import { Label, RadioGroup, RadioGroupItem } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <RadioGroup defaultValue="pdf">
      <Label><RadioGroupItem value="pdf" />PDF</Label>
      <Label><RadioGroupItem value="pptx" />PowerPoint</Label>
    </RadioGroup>
  );
}
