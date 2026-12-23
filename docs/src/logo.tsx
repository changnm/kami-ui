/** Kami UI mark. Fixed colors, unaffected by the previewed brand. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="8 8 84 84" aria-hidden="true" className={className}>
      <rect x="10" y="10" width="36" height="80" rx="12" fill="#ff5d22" />
      <path d="M54 46V10H90A36 36 0 0 1 54 46Z" fill="#e8467c" />
      <path d="M54 54A36 36 0 0 1 90 90H54Z" fill="#ffb02e" />
    </svg>
  );
}
