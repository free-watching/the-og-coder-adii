interface PolaroidArtworkProps {
  variant: 'moonlight' | 'lanterns' | 'horizon';
  index: number;
}

/**
 * Refined illustrated placeholder artwork displayed inside the Polaroid frames
 * until the user supplies their own 3 photos.
 */
export function PolaroidArtwork({ variant, index }: PolaroidArtworkProps) {
  if (variant === 'moonlight') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#1e2f73] via-[#34499e] to-[#655a9e]">
        <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="moon-aura" cx="50%" cy="42%" r="48%">
              <stop offset="0%" stopColor="#fff4c4" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#fff4c4" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="120" cy="96" r="78" fill="url(#moon-aura)" />
          <path
            d="M126 56 A38 38 0 1 0 156 116 A30 30 0 1 1 126 56 Z"
            fill="#fff3c7"
          />
          <circle cx="62" cy="54" r="1.8" fill="#fff" opacity="0.8" />
          <circle cx="182" cy="64" r="2.2" fill="#ffe7a0" opacity="0.9" />
          <circle cx="48" cy="112" r="1.4" fill="#fff" opacity="0.65" />
          <circle cx="192" cy="118" r="1.5" fill="#fff" opacity="0.7" />
          <circle cx="88" cy="36" r="1.3" fill="#fff" opacity="0.6" />
          <path
            d="M0 198 Q60 172 120 186 T240 178 L240 240 L0 240 Z"
            fill="#18255c"
            opacity="0.88"
          />
        </svg>
        <span className="absolute bottom-3 rounded-full bg-black/25 px-2.5 py-0.5 text-[10px] tracking-[0.16em] text-amber-100/90 uppercase backdrop-blur-sm">
          Photo {index + 1}
        </span>
      </div>
    );
  }

  if (variant === 'lanterns') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#233275] via-[#4a488f] to-[#a86d78]">
        <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="art-l1" cx="50%" cy="60%" r="50%">
              <stop offset="0%" stopColor="#fff7d1" />
              <stop offset="100%" stopColor="#ffb35c" stopOpacity="0.1" />
            </radialGradient>
          </defs>
          <circle cx="96" cy="108" r="44" fill="url(#art-l1)" opacity="0.65" />
          <circle cx="152" cy="84" r="36" fill="url(#art-l1)" opacity="0.55" />
          <rect x="82" y="88" width="28" height="36" rx="9" fill="#ffe29c" />
          <rect x="140" y="66" width="24" height="30" rx="8" fill="#ffd282" />
          <rect x="116" y="138" width="16" height="20" rx="5" fill="#fff0bd" opacity="0.82" />
          <circle cx="56" cy="52" r="1.8" fill="#fff" opacity="0.7" />
          <circle cx="192" cy="48" r="2" fill="#ffe7a0" opacity="0.85" />
          <circle cx="176" cy="144" r="1.4" fill="#fff" opacity="0.65" />
        </svg>
        <span className="absolute bottom-3 rounded-full bg-black/25 px-2.5 py-0.5 text-[10px] tracking-[0.16em] text-amber-100/90 uppercase backdrop-blur-sm">
          Photo {index + 1}
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#2c3a85] via-[#6e5ca8] to-[#e6a485]">
      <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
        <circle cx="120" cy="158" r="42" fill="#fff0bf" opacity="0.85" />
        <path
          d="M0 176 Q75 152 145 170 T240 162 L240 240 L0 240 Z"
          fill="#26316b"
          opacity="0.75"
        />
        <path
          d="M0 198 Q80 184 160 194 T240 188 L240 240 L0 240 Z"
          fill="#182252"
          opacity="0.92"
        />
        <circle cx="64" cy="60" r="1.8" fill="#fff" opacity="0.78" />
        <circle cx="178" cy="52" r="2.1" fill="#fff4c4" opacity="0.85" />
        <circle cx="128" cy="36" r="1.4" fill="#fff" opacity="0.65" />
      </svg>
      <span className="absolute bottom-3 rounded-full bg-black/25 px-2.5 py-0.5 text-[10px] tracking-[0.16em] text-amber-100/90 uppercase backdrop-blur-sm">
        Photo {index + 1}
      </span>
    </div>
  );
}
