import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@nmeowt/kami-ui';

const FAQ = [
  ['How many points does a video cost?', 'It depends on length and resolution. A 10-second 720p clip is about 40 points.'],
  ['Do unused points roll over?', 'Points from your plan reset each month. Points you buy on top do not expire.'],
  ['Can I use the output commercially?', 'Yes, on any paid plan.'],
];

export default function Demo() {
  return (
    <Accordion className="w-full max-w-md">
      {FAQ.map(([question, answer]) => (
        <AccordionItem key={question} value={question}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent>{answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
