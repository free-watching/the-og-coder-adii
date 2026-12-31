import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export interface StarfieldHandle {
  burstFirework: (xRatio: number, yRatio: number, colors?: string[], count?: number) => void;
  burstSparkles: (xRatio: number, yRatio: number, count?: number) => void;
}

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  tint: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  gravity: number;
  drag: number;
  twinkle: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
}

interface StarfieldCanvasProps {
  mood?: 'indigo' | 'violet';
}

export const StarfieldCanvas = forwardRef<StarfieldHandle, StarfieldCanvasProps>(
  function StarfieldCanvas({ mood = 'indigo' }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const sizeRef = useRef({ w: 1280, h: 720 });

    useImperativeHandle(ref, () => ({
      burstFirework(
        xRatio: number,
        yRatio: number,
        colors = ['#ffe082', '#fff7d6', '#c5b4ff', '#ff96a8'],
        count = 62
      ) {
        const { w, h } = sizeRef.current;
        const cx = w * xRatio;
        const cy = h * yRatio;

        // Inner bright halo burst
        for (let i = 0; i < count; i += 1) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
          const speed = 1.4 + Math.random() * 4.2;
          const color = colors[Math.floor(Math.random() * colors.length)];
          particlesRef.current.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.4,
            life: 0,
            maxLife: 58 + Math.random() * 46,
            size: 1.4 + Math.random() * 2.4,
            color,
            gravity: 0.042,
            drag: 0.972,
            twinkle: Math.random() > 0.45,
          });
        }

        // Secondary delicate inner ring
        for (let i = 0; i < 18; i += 1) {
          const angle = (Math.PI * 2 * i) / 18;
          const speed = 0.8 + Math.random() * 1.1;
          particlesRef.current.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 0,
            maxLife: 42 + Math.random() * 20,
            size: 1.6,
            color: '#fff9e6',
            gravity: 0.02,
            drag: 0.96,
            twinkle: true,
          });
        }
      },

      burstSparkles(xRatio: number, yRatio: number, count = 24) {
        const { w, h } = sizeRef.current;
        const cx = w * xRatio;
        const cy = h * yRatio;
        const palette = ['#ffe49c', '#ffffff', '#ffd089', '#dbe4ff'];

        for (let i = 0; i < count; i += 1) {
          const angle = -Math.PI * 0.92 + Math.random() * Math.PI * 0.84;
          const speed = 1.1 + Math.random() * 2.8;
          particlesRef.current.push({
            x: cx + (Math.random() - 0.5) * 18,
            y: cy + (Math.random() - 0.5) * 10,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.6,
            life: 0,
            maxLife: 40 + Math.random() * 34,
            size: 1.2 + Math.random() * 2.1,
            color: palette[Math.floor(Math.random() * palette.length)],
            gravity: 0.048,
            drag: 0.98,
            twinkle: true,
          });
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let stars: Star[] = [];
      let shootingStars: ShootingStar[] = [];
      let frameId = 0;
      let tick = 0;

      const tints = ['#ffffff', '#eef2ff', '#fff4d4', '#cfe0ff'];

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = window.innerWidth;
        const h = window.innerHeight;
        sizeRef.current = { w, h };
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const starCount = Math.min(Math.floor((w * h) / 6400), 240);
        stars = Array.from({ length: starCount }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() < 0.14 ? 1.55 + Math.random() * 1.15 : 0.45 + Math.random() * 1.0,
          baseAlpha: 0.25 + Math.random() * 0.72,
          phase: Math.random() * Math.PI * 2,
          speed: 0.014 + Math.random() * 0.028,
          tint: tints[Math.floor(Math.random() * tints.length)],
        }));
      };

      resize();
      window.addEventListener('resize', resize);

      const render = () => {
        const { w, h } = sizeRef.current;
        tick += 1;
        ctx.clearRect(0, 0, w, h);

        // Twinkling starfield
        for (let i = 0; i < stars.length; i += 1) {
          const s = stars[i];
          const twinkle = prefersReduced
            ? s.baseAlpha
            : s.baseAlpha * (0.58 + 0.42 * Math.sin(tick * s.speed + s.phase));

          ctx.globalAlpha = twinkle;
          ctx.fillStyle = s.tint;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();

          if (s.r > 1.75) {
            // Soft 4-point gleam for brighter hero stars
            ctx.globalAlpha = twinkle * 0.35;
            const len = s.r * 3.4;
            ctx.fillRect(s.x - len, s.y - 0.35, len * 2, 0.7);
            ctx.fillRect(s.x - 0.35, s.y - len, 0.7, len * 2);
          }
        }

        // Occasional delicate diagonal shooting star
        if (!prefersReduced && tick % 210 === 90 && shootingStars.length < 2) {
          shootingStars.push({
            x: Math.random() * w * 0.72 + w * 0.08,
            y: Math.random() * h * 0.32,
            vx: 5.8 + Math.random() * 2.5,
            vy: 3.1 + Math.random() * 1.4,
            life: 0,
            maxLife: 48,
            length: 76 + Math.random() * 38,
          });
        }

        for (let i = shootingStars.length - 1; i >= 0; i -= 1) {
          const st = shootingStars[i];
          st.x += st.vx;
          st.y += st.vy;
          st.life += 1;
          const p = st.life / st.maxLife;
          const alpha = p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8;

          const grad = ctx.createLinearGradient(
            st.x,
            st.y,
            st.x - st.vx * (st.length / 6),
            st.y - st.vy * (st.length / 6)
          );
          grad.addColorStop(0, `rgba(255, 250, 232, ${alpha * 0.85})`);
          grad.addColorStop(1, 'rgba(255, 250, 232, 0)');

          ctx.globalAlpha = 1;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(st.x, st.y);
          ctx.lineTo(st.x - st.vx * (st.length / 6), st.y - st.vy * (st.length / 6));
          ctx.stroke();

          if (st.life >= st.maxLife) {
            shootingStars.splice(i, 1);
          }
        }

        // Firework & sparkle burst particles
        const particles = particlesRef.current;
        for (let i = particles.length - 1; i >= 0; i -= 1) {
          const pt = particles[i];
          pt.vx *= pt.drag;
          pt.vy *= pt.drag;
          pt.vy += pt.gravity;
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.life += 1;

          const progress = pt.life / pt.maxLife;
          if (progress >= 1) {
            particles.splice(i, 1);
            continue;
          }

          let alpha = Math.pow(1 - progress, 1.35);
          if (pt.twinkle && progress > 0.35) {
            alpha *= 0.65 + 0.35 * Math.sin(tick * 0.55 + i * 2.1);
          }

          // Outer glow
          ctx.globalAlpha = alpha * 0.32;
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size * 2.6, 0, Math.PI * 2);
          ctx.fill();

          // Bright core
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = 1;
        frameId = window.requestAnimationFrame(render);
      };

      frameId = window.requestAnimationFrame(render);

      return () => {
        window.cancelAnimationFrame(frameId);
        window.removeEventListener('resize', resize);
      };
    }, []);

    return (
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-[1800ms] ease-out"
        style={{
          background:
            mood === 'violet'
              ? 'radial-gradient(ellipse 92% 75% at 50% 96%, #7d62be 0%, #4447a3 36%, #243782 68%, #152256 100%)'
              : 'radial-gradient(ellipse 88% 72% at 50% 62%, #4768c9 0%, #2b459e 42%, #1d3178 74%, #142258 100%)',
        }}
      >
        {/* Subtle luminous horizon mist */}
        <div
          className="absolute inset-0 transition-opacity duration-[1800ms]"
          style={{
            background:
              mood === 'violet'
                ? 'radial-gradient(circle at 22% 84%, rgba(196, 132, 232, 0.24), transparent 46%), radial-gradient(circle at 78% 78%, rgba(255, 200, 148, 0.16), transparent 44%)'
                : 'radial-gradient(circle at 50% 42%, rgba(132, 168, 255, 0.22), transparent 55%)',
          }}
        />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>
    );
  }
);
