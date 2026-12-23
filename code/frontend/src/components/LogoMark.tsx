/**
 * The mark: a glass jar with its lid on and one drop inside — the thing An Trà
 * makes, drawn in currentColor so it follows the ink it sits in.
 * public/favicon.svg is the same drawing.
 */
export default function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="4" width="14" height="5" rx="1.5" />
      <path d="M10 9v1.5c-3 1-4.5 3-4.5 6V24a4 4 0 0 0 4 4h13a4 4 0 0 0 4-4v-7.5c0-3-1.5-5-4.5-6V9" />
      <path d="M16 15.5c-1.8 2.2-2.8 3.6-2.8 5a2.8 2.8 0 0 0 5.6 0c0-1.4-1-2.8-2.8-5z" fill="currentColor" stroke="none" />
    </svg>
  );
}
