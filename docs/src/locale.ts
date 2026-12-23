import type { Locale } from '@nmeowt/kami-ui';
import { useSyncExternalStore } from 'react';

const KEY = 'kami-docs-locale';
const listeners = new Set<() => void>();
let locale: Locale = localStorage.getItem(KEY) === 'vi' ? 'vi' : 'en';
document.documentElement.lang = locale;

export function setLocale(next: Locale) {
  locale = next;
  localStorage.setItem(KEY, next);
  document.documentElement.lang = next;
  listeners.forEach((l) => l());
}

export const useDocsLocale = () =>
  useSyncExternalStore((l) => { listeners.add(l); return () => { listeners.delete(l); }; }, () => locale);

/** Picks the site text for the current language: t('English', 'Tiếng Việt'). */
export function useT() {
  const current = useDocsLocale();
  return (en: string, vi: string) => (current === 'vi' ? vi : en);
}
