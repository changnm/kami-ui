import { Button } from '@nmeowt/kami-ui';
import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { useT } from './locale.ts';

/** A short request a guide offers, ready to paste into an AI coding tool. */
export function Prompt({ text }: { text: string }) {
  const t = useT();
  const [copied, setCopied] = useState(false);
  const copy = () =>
    navigator.clipboard.writeText(text).then(
      () => { setCopied(true); setTimeout(() => setCopied(false), 1500); },
      () => setCopied(false),
    );
  return (
    <div className="flex items-center gap-4 rounded-2xl border bg-muted/50 py-3 pr-3 pl-5 max-sm:flex-col max-sm:items-start">
      <p className="flex-1 leading-relaxed">{text}</p>
      <Button size="sm" className="shrink-0" onClick={copy}>{copied ? <Check /> : <Copy />}{copied ? t('Copied', 'Đã chép') : t('Copy prompt', 'Chép prompt')}</Button>
    </div>
  );
}
