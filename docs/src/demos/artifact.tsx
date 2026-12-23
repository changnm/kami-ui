import { ArtifactCard, ArtifactPanel, ArtifactSplit, ChatMessage, type Artifact } from '@nmeowt/kami-ui';
import { useState } from 'react';
import { LANDING_HTML } from '../blocks/sample-artifact.ts';

const ARTIFACT: Artifact = { id: '1', title: 'Landing page', type: 'html', content: LANDING_HTML };

export default function Demo() {
  const [open, setOpen] = useState(true);
  return (
    <ArtifactSplit
      className="h-[30rem] w-full flex-none overflow-hidden rounded-2xl border bg-background"
      panel={open && <ArtifactPanel artifact={ARTIFACT} onClose={() => setOpen(false)} />}
    >
      <div className="flex flex-col gap-4 p-4">
        <ChatMessage from="user">Can you make me a landing page?</ChatMessage>
        <ChatMessage from="assistant">
          <div className="flex flex-col gap-2">
            Done. Click the card to view it.
            <ArtifactCard artifact={ARTIFACT} active={open} onOpen={() => setOpen(true)} />
          </div>
        </ChatMessage>
      </div>
    </ArtifactSplit>
  );
}
