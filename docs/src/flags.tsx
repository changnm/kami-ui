/** Cờ vẽ bằng SVG: emoji cờ không hiện trên Windows. */
export function Flag({ locale }: { locale: 'vi' | 'en' }) {
  return (
    <svg viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="size-5 rounded-full">
      {locale === 'vi' ? (
        <>
          <path fill="#da251d" d="M0 0h30v20H0z" />
          <path fill="#ff0" d="M15 4l1.35 4.15h4.36l-3.53 2.56 1.35 4.15L15 12.3l-3.53 2.56 1.35-4.15-3.53-2.56h4.36z" />
        </>
      ) : (
        <>
          <path fill="#012169" d="M0 0h30v20H0z" />
          <path stroke="#fff" strokeWidth="4" d="M0 0l30 20M30 0L0 20" />
          <path stroke="#c8102e" strokeWidth="1.6" d="M0 0l30 20M30 0L0 20" />
          <path stroke="#fff" strokeWidth="6.6" d="M15 0v20M0 10h30" />
          <path stroke="#c8102e" strokeWidth="4" d="M15 0v20M0 10h30" />
        </>
      )}
    </svg>
  );
}
