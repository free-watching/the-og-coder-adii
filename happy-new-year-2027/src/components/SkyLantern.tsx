import { useId } from 'react';

interface SkyLanternProps {
  size?: number;
  withHeart?: boolean;
  className?: string;
}

export function SkyLantern({ size = 160, withHeart = true, className = '' }: SkyLanternProps) {
  const uid = useId().replace(/:/g, '');
  const glowId = `lantern-glow-${uid}`;
  const bodyId = `lantern-body-${uid}`;
  const rimId = `lantern-rim-${uid}`;

  return (
    <svg
      width={size}
      height={size * 1.24}
      viewBox="0 0 160 198"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={glowId} cx="50%" cy="62%" r="52%">
          <stop offset="0%" stopColor="#ffe18d" stopOpacity="0.82" />
          <stop offset="45%" stopColor="#ffae5c" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#ff9a52" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={bodyId} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#ffb76b" />
          <stop offset="28%" stopColor="#ffd384" />
          <stop offset="68%" stopColor="#fff1bf" />
          <stop offset="100%" stopColor="#fffaf0" />
        </linearGradient>

        <linearGradient id={rimId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c46a32" />
          <stop offset="50%" stopColor="#f5a553" />
          <stop offset="100%" stopColor="#b85d28" />
        </linearGradient>
      </defs>

      {/* Outer atmospheric warm aura */}
      <ellipse cx="80" cy="108" rx="76" ry="82" fill={`url(#${glowId})`} />

      {/* Main glowing paper lantern dome */}
      <path
        d="M52 24 C62 18 98 18 108 24 C126 36 135 66 130 100 C126 126 116 144 106 154 L54 154 C44 144 34 126 30 100 C25 66 34 36 52 24 Z"
        fill={`url(#${bodyId})`}
      />

      {/* Top rim ellipse */}
      <ellipse cx="80" cy="24" rx="28" ry="5.5" fill="#e58f48" opacity="0.72" />

      {/* Delicate vertical paper ribs */}
      <path
        d="M80 20 C80 65 80 112 80 154"
        stroke="#e89a4e"
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
      <path
        d="M64 21 C54 64 52 112 63 154"
        stroke="#e89a4e"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      <path
        d="M96 21 C106 64 108 112 97 154"
        stroke="#e89a4e"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      <path
        d="M49 26 C36 66 38 116 56 153"
        stroke="#d98038"
        strokeOpacity="0.24"
        strokeWidth="1"
      />
      <path
        d="M111 26 C124 66 122 116 104 153"
        stroke="#d98038"
        strokeOpacity="0.24"
        strokeWidth="1"
      />

      {/* Soft painted coral heart on lantern paper */}
      {withHeart && (
        <g transform="translate(80 78) rotate(-5)">
          <path
            d="M0 19 C-2 17 -20 4 -20 -8 C-20 -16 -13 -21 -6.5 -21 C-2.5 -21 0 -18.5 0 -16 C0 -18.5 2.5 -21 6.5 -21 C13 -21 20 -16 20 -8 C20 4 2 17 0 19 Z"
            fill="#f27a68"
            opacity="0.88"
          />
          <path
            d="M-12 -11 C-10 -15 -6 -16 -3.5 -14.5"
            stroke="#ffd5c7"
            strokeOpacity="0.6"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Bright inner heat bloom near the base */}
      <ellipse cx="80" cy="144" rx="22" ry="12" fill="#fffdf2" opacity="0.92" />

      {/* Bottom bamboo frame collar */}
      <rect x="52" y="151" width="56" height="5.5" rx="2.75" fill={`url(#${rimId})`} />

      {/* Subtle warm flame core */}
      <g className="animate-flame">
        <path
          d="M80 142 C85 148 85 153 80 155 C75 153 75 148 80 142 Z"
          fill="#ff9e3d"
          opacity="0.9"
        />
        <path
          d="M80 146 C82.5 149.5 82.5 152.5 80 154 C77.5 152.5 77.5 149.5 80 146 Z"
          fill="#fff6c7"
        />
      </g>
    </svg>
  );
}
