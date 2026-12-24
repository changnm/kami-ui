import { Kbd, KbdGroup } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <dl className="grid grid-cols-[1fr_auto] items-center gap-x-10 gap-y-3">
      <dt>Search</dt><dd><KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup></dd>
      <dt>Present from this slide</dt><dd><KbdGroup><Kbd>⌘</Kbd><Kbd>Enter</Kbd></KbdGroup></dd>
      <dt>New line in a message</dt><dd><KbdGroup><Kbd>Shift</Kbd><Kbd>Enter</Kbd></KbdGroup></dd>
    </dl>
  );
}
