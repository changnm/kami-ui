import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Collapsible>
      <CollapsibleTrigger render={<Button variant="outline" />}>Advanced</CollapsibleTrigger>
      <CollapsibleContent className="pt-3">Advanced options.</CollapsibleContent>
    </Collapsible>
  );
}
