export function ArrowUpRight({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 9l6-6M4 3h5v5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowDown({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M6 2v8M3 7l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Check() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
      <path d="M2.5 6.7l2.4 2.4 5.1-5.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Sparkle({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true">
      <path d="M7 0c.4 3.8 2.2 5.6 7 7-4.8 1.4-6.6 3.2-7 7-.4-3.800-2.200-5.600-7-7 4.800-1.400 6.600-3.200 7-7z" fill="currentColor" />
    </svg>
  );
}

export function Logo() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="20.5" fill="#fbf1de" stroke="#c9a46a" strokeWidth="1.2" />
      <circle cx="22" cy="22" r="16.5" fill="none" stroke="#c9a46a" strokeWidth=".8" strokeDasharray="1.5 2.2" />
      <path d="M13.500 26.500h17M15 26.500c0-5.500 3-9 7-9s7 3.500 7 9M22 14.500v3" stroke="#5a1626" strokeWidth="1.600" fill="none" strokeLinecap="round" />
    </svg>
  );
}
