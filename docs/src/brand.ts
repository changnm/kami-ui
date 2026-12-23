import { useSyncExternalStore } from 'react';

export const BRANDS = [
  { value: '#ff5d22', label: 'KamiMind' },
  { value: '#3d5afe', label: 'Kami Video' },
  { value: '#7048e8', label: 'Kami Music' },
  { value: '#22a04b', label: 'Kami Translate' },
];

const listeners = new Set<() => void>();
let brand = BRANDS[0].value;

/** Sets --brand on the whole site for previewing. */
export function setBrand(hex: string) {
  brand = hex;
  document.documentElement.style.setProperty('--brand', hex);
  listeners.forEach((l) => l());
}

export const useBrand = () =>
  useSyncExternalStore((l) => { listeners.add(l); return () => { listeners.delete(l); }; }, () => brand);
