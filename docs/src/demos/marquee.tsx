import { Badge, Marquee } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Marquee className="w-full max-w-md" duration={16}>
      {['Video', 'Music', 'Translation', 'Slide', 'Assistant'].map((t) => <Badge key={t} variant="outline">{t}</Badge>)}
    </Marquee>
  );
}
