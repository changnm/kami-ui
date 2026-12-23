import { CodeBlock } from '@nmeowt/kami-ui';

export default function Demo() {
  const code = `import { Button } from '@nmeowt/kami-ui';

// The app's primary button.
export function Save({ onSave }: { onSave: () => Promise<void> }) {
  return <Button onClick={onSave}>Save changes</Button>;
}`;
  return <CodeBlock filename="save.tsx" language="tsx" lineNumbers code={code} className="max-w-xl" />;
}
