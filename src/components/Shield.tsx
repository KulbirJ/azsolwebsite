/** Line version of the AZSOL shield, for small sizes. */
export default function Shield({ className = 'h-7 w-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 22 26" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M11 1.5 20.5 5v9c0 5-4 8.5-9.5 10.5C5.5 22.5 1.5 19 1.5 14V5z" />
      <path d="M6.5 17 11 7l4.5 10M8.3 13.5h5.4" />
    </svg>
  );
}
