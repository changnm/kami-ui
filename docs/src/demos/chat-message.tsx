import { ChatMessage, ChatTyping, CopyButton } from '@nmeowt/kami-ui';

const ANSWER = 'Sure, here are three short title ideas for your video.';

export default function Demo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-6">
      <ChatMessage from="user">Help me title my product intro video.</ChatMessage>
      <ChatMessage from="assistant" actions={<CopyButton text={ANSWER} />}>{ANSWER}</ChatMessage>
      <ChatMessage from="assistant"><ChatTyping /></ChatMessage>
    </div>
  );
}
