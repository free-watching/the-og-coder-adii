import { useEffect, useState } from 'react';

interface ChampagneToastProps {
  onClink?: () => void;
}

export function ChampagneToast({ onClink }: ChampagneToastProps) {
  const [stage, setStage] = useState<'enter' | 'clink' | 'settled'>('enter');

  useEffect(() => {
    const t1 = window.setTimeout(() => {
      setStage('clink');
      onClink?.();
    }, 680);

    const t2 = window.setTimeout(() => {
      setStage('settled');
    }, 1280);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onClink]);

  const leftTransform =
    stage === 'enter'
      ? 'translate3d(-34px, 12px, 0) rotate(-14deg)'
      : stage === 'clink'
      ? 'translate3d(2px, -4px, 0) rotate(9deg)'
      : 'translate3d(-4px, 0px, 0) rotate(4deg)';

  const rightTransform =
    stage === 'enter'
      ? 'translate3d(42px, 18px, 0) rotate(16deg)'
      : stage === 'clink'
      ? 'translate3d(-2px, -4px, 0) rotate(-9deg)'
      : 'translate3d(4px, 0px, 0) rotate(-4deg)';

  return (
    <div className="relative flex h-[280px] w-[240px] items-center justify-center sm:h-[320px] sm:w-[270px]">
      {/* Clink radiant halo */}
      <div
        className="pointer-events-none absolute top-[18%] left-1/2 h-24 w-24 -translate-x-1/2 rounded-full transition-all duration-700"
        style={{
          background:
            'radial-gradient(circle, rgba(255,244,196,0.75) 0%, rgba(255,214,118,0.2) 48%, transparent 72%)',
          opacity: stage === 'clink' ? 1 : stage === 'settled' ? 0.35 : 0,
          transform: stage === 'clink' ? 'scale(1.45)' : 'scale(0.8)',
        }}
      />

      {/* Left Champagne Flute */}
      <div
        className="relative -mr-5 transition-transform duration-700"
        style={{
          transform: leftTransform,
          transformOrigin: 'center bottom',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <FluteSvg side="left" />
      </div>

      {/* Right Champagne Flute */}
      <div
        className="relative -ml-5 transition-transform duration-700"
        style={{
          transform: rightTransform,
          transformOrigin: 'center bottom',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          opacity: stage === 'enter' ? 0.85 : 1,
        }}
      >
        <FluteSvg side="right" />
      </div>
    </div>
  );
}

function FluteSvg({ side }: { side: 'left' | 'right' }) {
  const gradId = `champagne-liquid-${side}`;
  const glassId = `champagne-glass-${side}`;

  return (
    <svg
      width="108"
      height="268"
      viewBox="0 0 108 268"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#fff3bf" />
          <stop offset="45%" stopColor="#f9d876" />
          <stop offset="100%" stopColor="#e5ad43" />
        </linearGradient>
        <linearGradient id={glassId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.48" />
          <stop offset="28%" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="76%" stopColor="#dce8ff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.36" />
        </linearGradient>
      </defs>

      {/* Flute Bowl Glass */}
      <path
        d="M32 22 H76 L73 108 C72 132 63 148 54 150 C45 148 36 132 35 108 L32 22 Z"
        fill={`url(#${glassId})`}
        stroke="rgba(255,255,255,0.68)"
        strokeWidth="1.6"
      />

      {/* Golden Champagne Liquid */}
      <path
        d="M35.5 64 C44 60 64 60 72.5 64 L71 107 C70 128 62 143 54 146 C46 143 38 128 37 107 L35.5 64 Z"
        fill={`url(#${gradId})`}
        opacity="0.94"
      />

      {/* Liquid meniscus highlight */}
      <ellipse cx="54" cy="64" rx="18.5" ry="3.2" fill="#fff9db" opacity="0.9" />

      {/* Fizzy rising bubbles inside glass */}
      {[
        { cx: 46, cy: 128, r: 1.5, d: '0s', dur: '2.1s', bx: '3px' },
        { cx: 54, cy: 136, r: 1.8, d: '0.5s', dur: '2.4s', bx: '-2px' },
        { cx: 61, cy: 122, r: 1.4, d: '1.1s', dur: '1.9s', bx: '2px' },
        { cx: 50, cy: 118, r: 1.2, d: '1.5s', dur: '2.3s', bx: '-3px' },
      ].map((b, idx) => (
        <circle
          key={idx}
          cx={b.cx}
          cy={b.cy}
          r={b.r}
          fill="#fffef5"
          className="animate-bubble-rise"
          style={
            {
              '--bdelay': b.d,
              '--bdur': b.dur,
              '--bx': b.bx,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Vertical crystal glass sheen */}
      <path
        d="M40 28 L42 108 C42.5 120 46 132 50 138"
        stroke="#ffffff"
        strokeOpacity="0.58"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Top rim ellipse */}
      <ellipse
        cx="54"
        cy="22"
        rx="22"
        ry="4.2"
        stroke="rgba(255,255,255,0.82)"
        strokeWidth="1.4"
        fill="rgba(255,255,255,0.08)"
      />

      {/* Slender crystal stem */}
      <rect x="51.6" y="149" width="4.8" height="86" fill="rgba(255,255,255,0.52)" />
      <rect x="52.4" y="149" width="1.6" height="86" fill="rgba(255,255,255,0.72)" />

      {/* Circular glass base */}
      <ellipse
        cx="54"
        cy="238"
        rx="28"
        ry="7"
        fill="rgba(255,255,255,0.18)"
        stroke="rgba(255,255,255,0.68)"
        strokeWidth="1.4"
      />
      <ellipse cx="54" cy="236" rx="18" ry="3.5" fill="rgba(255,255,255,0.22)" />
    </svg>
  );
}
