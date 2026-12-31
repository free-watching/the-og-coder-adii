interface FireworkRocketProps {
  variant: 'purple' | 'coral' | 'gold' | 'promise';
  height?: number;
  className?: string;
}

export function FireworkRocket({
  variant,
  height = 176,
  className = '',
}: FireworkRocketProps) {
  const width = Math.round(height * 0.34);

  if (variant === 'purple') {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 60 176"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        {/* Wooden stick */}
        <rect x="27" y="96" width="6" height="74" rx="3" fill="#e8cfa0" />
        <rect x="29" y="96" width="4" height="74" rx="2" fill="#cfa96f" opacity="0.5" />
        {/* Fuse tip */}
        <path
          d="M30 166 C26 172 34 172 31 176"
          stroke="#ffd479"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Body */}
        <rect x="14" y="42" width="32" height="58" rx="4" fill="#6f5cd9" />
        <rect x="14" y="42" width="12" height="58" rx="3" fill="#9a88ff" opacity="0.55" />
        {/* Diagonal gold stripes */}
        <path d="M14 60 L46 47 L46 56 L14 69 Z" fill="#ffd97d" />
        <path d="M14 82 L46 69 L46 78 L14 91 Z" fill="#ffd97d" />
        {/* Bottom gold collar */}
        <rect x="13" y="94" width="34" height="6" rx="2" fill="#d9a441" />
        {/* Conical nose */}
        <path d="M30 4 L52 44 H8 L30 4 Z" fill="#ffd97d" />
        <path d="M30 4 L30 44 H8 L30 4 Z" fill="#fff0b8" opacity="0.55" />
        {/* Fin flare */}
        <path d="M14 86 L6 102 L14 98 Z" fill="#8b76f5" />
        <path d="M46 86 L54 102 L46 98 Z" fill="#5946c2" />
      </svg>
    );
  }

  if (variant === 'coral') {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 60 176"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        {/* Wooden stick */}
        <rect x="27" y="96" width="6" height="74" rx="3" fill="#e8cfa0" />
        <rect x="29" y="96" width="4" height="74" rx="2" fill="#cfa96f" opacity="0.5" />
        {/* Body */}
        <rect x="14" y="42" width="32" height="58" rx="4" fill="#d94e6f" />
        <rect x="14" y="42" width="12" height="58" rx="3" fill="#ff7a98" opacity="0.5" />
        {/* Stars pattern */}
        <circle cx="24" cy="59" r="3" fill="#ffe082" />
        <circle cx="38" cy="69" r="2.6" fill="#fff0c4" />
        <circle cx="25" cy="83" r="2.4" fill="#ffe082" />
        {/* Gold band */}
        <rect x="14" y="72" width="32" height="5" fill="#ffd97d" opacity="0.85" />
        {/* Collar */}
        <rect x="13" y="94" width="34" height="6" rx="2" fill="#ffd26e" />
        {/* Nose */}
        <path d="M30 4 L52 44 H8 L30 4 Z" fill="#ff6f8d" />
        <path d="M30 4 L30 44 H8 L30 4 Z" fill="#ffa3b8" opacity="0.5" />
        <circle cx="30" cy="4" r="3.2" fill="#ffe082" />
        {/* Side fins */}
        <path d="M14 86 L6 102 L14 98 Z" fill="#f06888" />
        <path d="M46 86 L54 102 L46 98 Z" fill="#b83b5b" />
      </svg>
    );
  }

  if (variant === 'gold') {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 60 176"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        {/* Wooden stick */}
        <rect x="27" y="96" width="6" height="74" rx="3" fill="#e8cfa0" />
        <rect x="29" y="96" width="4" height="74" rx="2" fill="#cfa96f" opacity="0.5" />
        {/* Body */}
        <rect x="14" y="42" width="32" height="58" rx="4" fill="#4658b5" />
        <rect x="14" y="42" width="12" height="58" rx="3" fill="#6b7ee0" opacity="0.5" />
        {/* Crisscross festive gold plaid */}
        <path d="M14 54 H46 M14 66 H46 M14 78 H46 M14 90 H46" stroke="#ffe082" strokeWidth="2.4" />
        <path d="M22 42 V100 M32 42 V100 M41 42 V100" stroke="#ffe082" strokeWidth="1.8" opacity="0.72" />
        {/* Collar */}
        <rect x="13" y="94" width="34" height="6" rx="2" fill="#f5c65c" />
        {/* Nose */}
        <path d="M30 4 L52 44 H8 L30 4 Z" fill="#ffe082" />
        <path d="M30 4 L30 44 H8 L30 4 Z" fill="#fff5cc" opacity="0.6" />
        {/* Side fins */}
        <path d="M14 86 L6 102 L14 98 Z" fill="#6073d6" />
        <path d="M46 86 L54 102 L46 98 Z" fill="#32408c" />
      </svg>
    );
  }

  // Upright striped amber promise rocket (Scene 5)
  return (
    <svg
      width={Math.round(height * 0.42)}
      height={height}
      viewBox="0 0 64 152"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Top wick flame glow */}
      <ellipse cx="32" cy="14" rx="16" ry="12" fill="#ffd97d" opacity="0.45" />
      <g className="animate-flame">
        <path
          d="M32 2 C37 10 38 18 32 22 C26 18 27 10 32 2 Z"
          fill="#ffae42"
        />
        <path
          d="M32 8 C35 13 35 17 32 20 C29 17 29 13 32 8 Z"
          fill="#fff9d6"
        />
      </g>
      {/* Top cap */}
      <rect x="16" y="24" width="32" height="8" rx="4" fill="#d99738" />
      {/* Cylinder body */}
      <rect x="16" y="28" width="32" height="90" rx="5" fill="#fff2c9" />
      <rect x="16" y="28" width="11" height="90" rx="4" fill="#ffffff" opacity="0.45" />
      {/* Diagonal warm-gold candy stripes */}
      <clipPath id="promise-rocket-clip">
        <rect x="16" y="28" width="32" height="90" rx="5" />
      </clipPath>
      <g clipPath="url(#promise-rocket-clip)">
        <path d="M10 46 L54 24 L54 36 L10 58 Z" fill="#e58c4e" />
        <path d="M10 70 L54 48 L54 60 L10 82 Z" fill="#f0b44c" />
        <path d="M10 94 L54 72 L54 84 L10 106 Z" fill="#e58c4e" />
        <path d="M10 118 L54 96 L54 108 L10 130 Z" fill="#f0b44c" />
      </g>
      {/* Bottom collar & wooden stick */}
      <rect x="14" y="114" width="36" height="7" rx="3" fill="#c77e2a" />
      <rect x="28" y="121" width="8" height="26" rx="4" fill="#e5c898" />
    </svg>
  );
}

export function GoldenBow({ className = '' }: { className?: string }) {
  return (
    <svg
      width="56"
      height="28"
      viewBox="0 0 56 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M26 14 C16 4 4 4 6 14 C8 22 18 22 26 14 Z"
        fill="#ffe082"
        stroke="#e0a943"
        strokeWidth="1.2"
      />
      <path
        d="M30 14 C40 4 52 4 50 14 C48 22 38 22 30 14 Z"
        fill="#ffd269"
        stroke="#e0a943"
        strokeWidth="1.2"
      />
      <circle cx="28" cy="14" r="4.5" fill="#fff2c2" stroke="#d99b32" strokeWidth="1.2" />
    </svg>
  );
}
