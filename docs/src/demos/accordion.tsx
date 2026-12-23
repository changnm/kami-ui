import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@kami/ui';

export default function Demo() {
  return (
    <Accordion>
      <AccordionItem value="a">
        <AccordionTrigger>What is Kami UI?</AccordionTrigger>
        <AccordionContent>A shared UI component library.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
