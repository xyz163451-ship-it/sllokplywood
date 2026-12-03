interface TripleBarsProps {
  width: number;
  height: number;
  color: string;
}

function TripleBars({ width, height, color }: TripleBarsProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 40 22"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="0" y="2" width="40" height="2.4" rx="1.2" fill={color} />
      <rect x="0" y="9.8" width="40" height="2.4" rx="1.2" fill={color} />
      <rect x="0" y="17.6" width="40" height="2.4" rx="1.2" fill={color} />
    </svg>
  );
}

interface SllokLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md';
  className?: string;
}

export function SllokLogo({
  variant = 'dark',
  size = 'md',
  className = '',
}: SllokLogoProps) {
  const isLight = variant === 'light';
  const textColor = isLight ? 'text-[#15100C]' : 'text-[#F5EFE6]';
  const barColor = isLight ? '#15100C' : '#CFA65E';

  const config =
    size === 'sm'
      ? {
          barW: 20,
          barH: 13,
          text: 'text-lg tracking-[0.22em]',
          tm: 'text-[9px] -top-1.5 ml-0.5',
          gap: 'gap-2.5',
        }
      : {
          barW: 28,
          barH: 16,
          text: 'text-xl sm:text-2xl tracking-[0.24em]',
          tm: 'text-[10px] -top-2 ml-0.5',
          gap: 'gap-3',
        };

  return (
    <span
      className={`inline-flex items-center ${config.gap} select-none whitespace-nowrap shrink-0 ${className}`}
    >
      <TripleBars width={config.barW} height={config.barH} color={barColor} />
      <span
        className={`font-sans font-bold uppercase leading-none ${config.text} ${textColor}`}
      >
        SLLOK
        <sup className={`font-medium tracking-normal relative ${config.tm}`}>
          TM
        </sup>
      </span>
      <TripleBars width={config.barW} height={config.barH} color={barColor} />
    </span>
  );
}
