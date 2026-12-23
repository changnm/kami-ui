import { DeckCard, toast } from '@nmeowt/kami-ui';
import { Slide } from '../blocks/sample-slides.tsx';

export default function Demo() {
  return <DeckCard title="Launch plan" meta="12 slides · today" status="ready" cover={<Slide content={'Launch plan\nQ1'} />} onOpen={() => toast('Open presentation')} onRename={() => toast('Rename')} onDelete={() => toast('Delete')} className="w-full max-w-xs" />;
}
