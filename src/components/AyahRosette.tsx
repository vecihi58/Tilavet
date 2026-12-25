interface AyahRosetteProps {
  number: number;
  active?: boolean;
  size?: 'sm' | 'md';
  inline?: boolean;
}

export function AyahRosette({
  number,
  active = false,
  size = 'md',
  inline = false,
}: AyahRosetteProps) {
  const dim = size === 'sm' ? 28 : 34;

  return (
    <span
      className={`${
        inline ? 'inline-flex mx-1.5 align-middle translate-y-[-2px]' : 'inline-flex'
      } relative items-center justify-center shrink-0 select-none`}
      style={{ width: dim, height: dim }}
      aria-label={`${number}. ayet`}
    >
      <svg
        viewBox="0 0 40 40"
        width={dim}
        height={dim}
        aria-hidden="true"
        className={`transition-colors duration-200 ${
          active
            ? 'text-[var(--accent)]'
            : 'text-[var(--gold)] opacity-80'
        }`}
      >
        {/* Classic 8-point Rub el Hizb geometric frame */}
        <rect
          x="8"
          y="8"
          width="24"
          height="24"
          rx="1.5"
          fill={active ? 'currentColor' : 'none'}
          fillOpacity={active ? '0.12' : '0'}
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <rect
          x="8"
          y="8"
          width="24"
          height="24"
          rx="1.5"
          transform="rotate(45 20 20)"
          fill={active ? 'currentColor' : 'none'}
          fillOpacity={active ? '0.08' : '0'}
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
      <span
        className={`absolute inset-0 flex items-center justify-center font-sans font-semibold tabular-nums ${
          size === 'sm' ? 'text-[10px]' : 'text-[11px]'
        } ${active ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'}`}
      >
        {number}
      </span>
    </span>
  );
}
