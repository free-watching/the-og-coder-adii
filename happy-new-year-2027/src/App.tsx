import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Images, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { StarfieldCanvas, type StarfieldHandle } from './components/StarfieldCanvas';
import { SkyLantern } from './components/SkyLantern';
import { FireworkRocket, GoldenBow } from './components/FireworkRocket';
import { ChampagneToast } from './components/ChampagneToast';
import { PolaroidArtwork } from './components/PolaroidArtwork';
import { PhotoManagerModal } from './components/PhotoManagerModal';
import { wishConfig } from './data/wishConfig';
import { soundEngine } from './utils/sound';

type Scene =
  | 'intro'
  | 'lantern'
  | 'note'
  | 'rockets'
  | 'promises'
  | 'toast'
  | 'memories'
  | 'finale';

const STORAGE_KEY = 'ny2027_custom_photos_v1';

interface AmbientLanternSpec {
  id: number;
  left: string;
  size: number;
  scale: number;
  duration: string;
  delay: string;
  driftStart: string;
  driftEnd: string;
  opacity: number;
}

const AMBIENT_LANTERNS: AmbientLanternSpec[] = [
  { id: 1, left: '6%', size: 54, scale: 0.72, duration: '11s', delay: '0.2s', driftStart: '0px', driftEnd: '28px', opacity: 0.82 },
  { id: 2, left: '16%', size: 68, scale: 0.92, duration: '13s', delay: '1.1s', driftStart: '-10px', driftEnd: '38px', opacity: 0.95 },
  { id: 3, left: '25%', size: 42, scale: 0.6, duration: '14.5s', delay: '0.6s', driftStart: '12px', driftEnd: '-20px', opacity: 0.7 },
  { id: 4, left: '34%', size: 52, scale: 0.68, duration: '12s', delay: '2.2s', driftStart: '0px', driftEnd: '18px', opacity: 0.78 },
  { id: 5, left: '44%', size: 38, scale: 0.56, duration: '15s', delay: '1.8s', driftStart: '-14px', driftEnd: '12px', opacity: 0.64 },
  { id: 6, left: '56%', size: 48, scale: 0.66, duration: '13.4s', delay: '0.8s', driftStart: '10px', driftEnd: '-18px', opacity: 0.74 },
  { id: 7, left: '66%', size: 62, scale: 0.84, duration: '11.8s', delay: '1.4s', driftStart: '-8px', driftEnd: '-32px', opacity: 0.9 },
  { id: 8, left: '76%', size: 74, scale: 0.98, duration: '12.6s', delay: '0.1s', driftStart: '10px', driftEnd: '-26px', opacity: 0.94 },
  { id: 9, left: '84%', size: 46, scale: 0.64, duration: '14s', delay: '2.5s', driftStart: '-6px', driftEnd: '-18px', opacity: 0.76 },
  { id: 10, left: '91%', size: 58, scale: 0.8, duration: '12.2s', delay: '0.9s', driftStart: '0px', driftEnd: '-30px', opacity: 0.85 },
];

export default function App() {
  const starfieldRef = useRef<StarfieldHandle | null>(null);
  const [scene, setScene] = useState<Scene>('intro');
  const [muted, setMuted] = useState(false);

  // Scene 1: progressive reveal
  const [introStep, setIntroStep] = useState(0);

  // Scene 2: single lantern release
  const [lanternReleased, setLanternReleased] = useState(false);

  // Scene 4: 3 firework rockets
  const [launchedRockets, setLaunchedRockets] = useState<Record<string, boolean>>({});
  const [activeWish, setActiveWish] = useState<{ id: number; text: string; color: string } | null>(null);
  const wishCounterRef = useRef(0);

  // Scene 5: promise card & candle rocket
  const [promiseIndex, setPromiseIndex] = useState(0);
  const [promisesVisited, setPromisesVisited] = useState(1);

  // Scene 7: 3 Polaroid memory lanterns
  const [memoryIndex, setMemoryIndex] = useState(0);
  const [memoryCycleKey, setMemoryCycleKey] = useState(0);
  const [customPhotos, setCustomPhotos] = useState<(string | null)[]>([null, null, null]);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);

  // Scene 8: finale beats
  const [finaleBeat, setFinaleBeat] = useState(0);

  // Load saved custom photos from localStorage (if any)
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 3) {
          setCustomPhotos(parsed);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Intro progressive line reveal (matches 00:00 -> 00:02)
  useEffect(() => {
    if (scene !== 'intro') return;
    setIntroStep(0);
    const t1 = window.setTimeout(() => setIntroStep(1), 520);
    const t2 = window.setTimeout(() => setIntroStep(2), 1450);
    const t3 = window.setTimeout(() => setIntroStep(3), 2150);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [scene]);

  // Memories sequence: each lantern rises, zooms large, holds, then drifts away (6.4s each)
  useEffect(() => {
    if (scene !== 'memories' || photoModalOpen) return;

    const timer = window.setTimeout(() => {
      if (memoryIndex < wishConfig.memories.length - 1) {
        setMemoryIndex((prev) => prev + 1);
        setMemoryCycleKey((k) => k + 1);
      } else {
        setScene('finale');
      }
    }, 6400);

    return () => window.clearTimeout(timer);
  }, [scene, memoryIndex, memoryCycleKey, photoModalOpen]);

  // Finale poetic beat sequence + soft celebratory fireworks
  useEffect(() => {
    if (scene !== 'finale') return;
    setFinaleBeat(0);

    const timers: number[] = [
      window.setTimeout(() => setFinaleBeat(1), 400),
      window.setTimeout(() => setFinaleBeat(2), 1150),
      window.setTimeout(() => setFinaleBeat(3), 1900),
      window.setTimeout(() => setFinaleBeat(4), 2650),
      window.setTimeout(() => setFinaleBeat(5), 3550),
      window.setTimeout(() => {
        setFinaleBeat(6);
        starfieldRef.current?.burstFirework(0.5, 0.28, ['#ffe082', '#fff7d6', '#d8c2ff'], 58);
        soundEngine.playFireworkBurst();
      }, 5200),
      window.setTimeout(() => {
        setFinaleBeat(7);
        starfieldRef.current?.burstFirework(0.26, 0.34, ['#ff96a8', '#ffe082', '#ffffff'], 46);
        starfieldRef.current?.burstFirework(0.74, 0.3, ['#b7a6ff', '#ffe082', '#ffffff'], 46);
      }, 6100),
      window.setTimeout(() => setFinaleBeat(8), 7200),
    ];

    const repeatBurst = window.setInterval(() => {
      const rx = 0.2 + Math.random() * 0.6;
      const ry = 0.16 + Math.random() * 0.26;
      starfieldRef.current?.burstFirework(
        rx,
        ry,
        ['#ffe082', '#fff6d6', '#c5b4ff', '#ffb3c1'],
        38
      );
    }, 3400);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.clearInterval(repeatBurst);
    };
  }, [scene]);

  const handleToggleMute = () => {
    const nextMuted = soundEngine.toggleMute();
    setMuted(nextMuted);
  };

  const handleStartJourney = () => {
    soundEngine.startAmbient();
    soundEngine.playChime(523.25, 0.06, 0.85);
    setScene('lantern');
  };

  const handleReleaseLantern = () => {
    if (lanternReleased) return;
    setLanternReleased(true);
    soundEngine.startAmbient();
    soundEngine.playLanternRelease();
    starfieldRef.current?.burstSparkles(0.5, 0.56, 26);

    window.setTimeout(() => {
      setScene('note');
      setLanternReleased(false);
    }, 1250);
  };

  const handleLaunchRocket = (rocketId: 'purple' | 'coral' | 'gold', xRatio: number) => {
    if (launchedRockets[rocketId]) return;
    soundEngine.startAmbient();
    const spec = wishConfig.rocketWishes.find((r) => r.id === rocketId);
    if (!spec) return;

    setLaunchedRockets((prev) => ({ ...prev, [rocketId]: true }));

    // Trigger burst & glowing wish text near apex of rocket flight
    window.setTimeout(() => {
      starfieldRef.current?.burstFirework(xRatio, 0.24, spec.burstColors, 66);
      soundEngine.playFireworkBurst();
      wishCounterRef.current += 1;
      setActiveWish({
        id: wishCounterRef.current,
        text: spec.label,
        color: spec.color,
      });
    }, 640);
  };

  const allRocketsLaunched = useMemo(
    () => wishConfig.rocketWishes.every((r) => launchedRockets[r.id]),
    [launchedRockets]
  );

  const handleNextPromise = () => {
    soundEngine.startAmbient();
    soundEngine.playChime(659.25, 0.05, 0.7);
    starfieldRef.current?.burstSparkles(0.5, 0.58, 22);
    setPromiseIndex((prev) => (prev + 1) % wishConfig.promises.length);
    setPromisesVisited((prev) => Math.min(wishConfig.promises.length, prev + 1));
  };

  const handleToastClink = useCallback(() => {
    soundEngine.playGlassClink();
    starfieldRef.current?.burstSparkles(0.68, 0.42, 22);
  }, []);

  const handleUploadPhoto = (index: number, dataUrl: string) => {
    setCustomPhotos((prev) => {
      const next = [...prev];
      next[index] = dataUrl;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota exceeded
      }
      return next;
    });
  };

  const handleResetPhotos = () => {
    setCustomPhotos([null, null, null]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const handleRestart = () => {
    soundEngine.playChime(440, 0.05, 0.7);
    setLaunchedRockets({});
    setActiveWish(null);
    setPromiseIndex(0);
    setPromisesVisited(1);
    setMemoryIndex(0);
    setMemoryCycleKey((k) => k + 1);
    setLanternReleased(false);
    setFinaleBeat(0);
    setScene('intro');
  };

  const handleJumpToMemories = () => {
    setMemoryIndex(0);
    setMemoryCycleKey((k) => k + 1);
    setScene('memories');
  };

  const activeMemory = wishConfig.memories[memoryIndex];
  const activePhotoSrc = customPhotos[memoryIndex] || activeMemory.src || '';

  return (
    <div className="relative h-screen w-screen overflow-hidden text-white select-none">
      {/* Persistent Night Sky & Firework Canvas */}
      <StarfieldCanvas ref={starfieldRef} mood={scene === 'finale' ? 'violet' : 'indigo'} />

      {/* Top-left quiet signature label (exact match to video) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-6 pt-5 sm:px-9 sm:pt-7">
        <span className="text-[11px] font-medium tracking-[0.22em] text-indigo-100/72 uppercase whitespace-nowrap">
          {wishConfig.senderTag}
        </span>

        {/* Minimal sound toggle */}
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={muted ? 'Unmute music' : 'Mute music'}
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full text-indigo-100/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </header>

      {/* Scene Stage */}
      <main className="relative z-10 flex h-full w-full items-center justify-center px-6">
        {/* ================= SCENE 1: OPENING HERO & RISING LANTERNS ================= */}
        {scene === 'intro' && (
          <section className="relative flex h-full w-full flex-col items-center justify-center text-center">
            {/* Background floating golden lanterns */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
              {introStep >= 1 &&
                AMBIENT_LANTERNS.map((l) => (
                  <div
                    key={l.id}
                    className="animate-rise-across absolute bottom-[-16vh]"
                    style={
                      {
                        left: l.left,
                        '--lantern-scale': l.scale,
                        '--lantern-dur': l.duration,
                        '--lantern-delay': l.delay,
                        '--drift-start': l.driftStart,
                        '--drift-end': l.driftEnd,
                        '--lantern-opacity': l.opacity,
                      } as React.CSSProperties
                    }
                  >
                    <SkyLantern size={l.size} withHeart={l.id % 3 === 0} />
                  </div>
                ))}
            </div>

            <div className="relative z-10 flex max-w-2xl flex-col items-center">
              <h1 className="animate-fade-up font-serif text-[clamp(2.8rem,7vw,5.25rem)] leading-[1.06] font-semibold tracking-tight text-white text-glow">
                <span className="block">Happy New Year,</span>
                <span className="mt-1 block font-medium italic text-[#fff8e6]">
                  {wishConfig.recipientName}
                </span>
              </h1>

              <div className="mt-7 min-h-[54px] max-w-lg text-base leading-relaxed text-indigo-50/88 sm:text-[17px]">
                {introStep >= 1 && (
                  <p className="animate-fade-up">{wishConfig.introLine1}</p>
                )}
                {introStep >= 2 && (
                  <p className="animate-fade-up mt-0.5 text-amber-100/95">
                    {wishConfig.introLine2}
                  </p>
                )}
              </div>

              <div className="mt-8 h-12">
                {introStep >= 3 && (
                  <button
                    type="button"
                    onClick={handleStartJourney}
                    className="wish-cta-soft animate-fade-up inline-flex items-center gap-2.5 rounded-full px-7 py-3 text-sm font-medium whitespace-nowrap cursor-pointer"
                  >
                    <span>See what I&apos;m wishing for</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ================= SCENE 2: SINGLE HEART SKY LANTERN ================= */}
        {scene === 'lantern' && (
          <section className="flex h-full w-full flex-col items-center justify-center text-center">
            <h2 className="animate-fade-up mb-8 font-serif text-3xl font-medium tracking-tight text-white text-glow sm:text-4xl">
              I wrote you something
            </h2>

            <button
              type="button"
              onClick={handleReleaseLantern}
              aria-label="Tap lantern to make a wish and read the note"
              className={`group relative cursor-pointer focus-visible:outline-none ${
                lanternReleased ? 'animate-lantern-ascend pointer-events-none' : 'animate-soft-float'
              }`}
            >
              <div className="transition-transform duration-300 group-hover:scale-105">
                <SkyLantern size={184} withHeart />
              </div>
            </button>

            <p
              className={`mt-6 text-sm tracking-wide text-indigo-100/80 transition-opacity duration-500 ${
                lanternReleased ? 'opacity-0' : 'animate-hint-pulse opacity-100'
              }`}
            >
              Make a wish &amp; tap it
            </p>
          </section>
        )}

        {/* ================= SCENE 3: THE LOVE NOTE ================= */}
        {scene === 'note' && (
          <section className="flex w-full max-w-[540px] flex-col items-start text-left">
            <h2 className="animate-fade-up font-serif text-3xl font-semibold tracking-tight text-white text-glow sm:text-[42px]">
              {wishConfig.noteTitle}
            </h2>

            <p
              className="animate-fade-up mt-7 text-[18px] leading-[1.7] text-indigo-50/92 sm:text-[20px]"
              style={{ animationDelay: '180ms' }}
            >
              {wishConfig.noteParagraph1}
            </p>

            <p
              className="animate-fade-up mt-5 text-[18px] leading-[1.7] text-indigo-50/92 sm:text-[20px]"
              style={{ animationDelay: '380ms' }}
            >
              {wishConfig.noteParagraph2}
            </p>

            <p
              className="animate-fade-up mt-6 w-full text-right font-serif text-xl italic text-[#ffebb8]"
              style={{ animationDelay: '580ms' }}
            >
              {wishConfig.senderSignature}
            </p>

            <p
              className="animate-fade-up mt-8 w-full text-center text-sm text-amber-100/80"
              style={{ animationDelay: '780ms' }}
            >
              {wishConfig.notePostscript}
            </p>

            <div
              className="animate-fade-up mt-8 flex w-full justify-center"
              style={{ animationDelay: '960ms' }}
            >
              <button
                type="button"
                onClick={() => {
                  soundEngine.playChime(587.33, 0.06, 0.8);
                  setScene('rockets');
                }}
                className="wish-cta inline-flex items-center gap-2.5 rounded-full px-8 py-3 text-sm font-medium whitespace-nowrap cursor-pointer"
              >
                <span>Read my wishes</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        )}

        {/* ================= SCENE 4: THREE FIREWORK ROCKETS ================= */}
        {scene === 'rockets' && (
          <section className="relative flex h-full w-full flex-col items-center justify-center text-center">
            {/* Upper sky wish bloom */}
            <div className="pointer-events-none fixed inset-x-0 top-[18%] z-20 flex h-16 items-center justify-center px-6">
              {activeWish && (
                <p
                  key={activeWish.id}
                  className="animate-wish-bloom font-serif text-3xl font-medium italic tracking-wide text-glow-gold sm:text-5xl"
                  style={{ color: activeWish.color }}
                >
                  {activeWish.text}
                </p>
              )}
            </div>

            {/* Three fanned vintage rockets anchored to the golden bow */}
            <div className="relative mt-12 flex h-[230px] w-[260px] items-end justify-center sm:w-[300px]">
              {wishConfig.rocketWishes.map((rocket, idx) => {
                const isLaunched = Boolean(launchedRockets[rocket.id]);
                const xRatio = idx === 0 ? 0.34 : idx === 1 ? 0.5 : 0.66;
                const offsetX = idx === 0 ? '-64px' : idx === 1 ? '0px' : '64px';
                const launchX = idx === 0 ? '-130px' : idx === 1 ? '0px' : '130px';

                return (
                  <button
                    key={rocket.id}
                    type="button"
                    disabled={isLaunched}
                    onClick={() => handleLaunchRocket(rocket.id, xRatio)}
                    aria-label={`Launch ${rocket.id} wish rocket`}
                    className={`absolute bottom-4 cursor-pointer transition-transform duration-200 focus-visible:outline-none ${
                      isLaunched
                        ? 'animate-rocket-launch pointer-events-none'
                        : 'hover:scale-105 hover:-translate-y-2'
                    }`}
                    style={
                      {
                        left: '50%',
                        marginLeft: '-30px',
                        transformOrigin: 'center 85%',
                        transform: isLaunched
                          ? undefined
                          : `translate3d(${offsetX}, 0, 0) rotate(${rocket.tiltDeg}deg)`,
                        '--rocket-tilt': `${rocket.tiltDeg}deg`,
                        '--launch-x': launchX,
                        zIndex: idx === 1 ? 3 : 2,
                      } as React.CSSProperties
                    }
                  >
                    <FireworkRocket variant={rocket.id} height={184} />
                  </button>
                );
              })}

              {/* Cute golden bow knot that stays behind as each rocket launches */}
              <div className="pointer-events-none relative z-10 mb-1">
                <GoldenBow />
              </div>
            </div>

            {/* Quiet prompt or next-scene CTA */}
            <div className="mt-10 flex h-12 items-center justify-center">
              {allRocketsLaunched ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playChime(659.25, 0.06, 0.8);
                    setScene('promises');
                  }}
                  className="wish-cta animate-fade-up inline-flex items-center gap-2.5 rounded-full px-8 py-3 text-sm font-medium whitespace-nowrap cursor-pointer"
                >
                  <span>My promises to you</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <p className="animate-hint-pulse text-sm text-indigo-100/80">
                  Tap each rocket to send a wish up
                </p>
              )}
            </div>
          </section>
        )}

        {/* ================= SCENE 5: PROMISE CARD & UPRIGHT ROCKET ================= */}
        {scene === 'promises' && (
          <section className="flex w-full max-w-md flex-col items-center text-center">
            <h2 className="animate-fade-up font-serif text-3xl leading-[1.18] font-medium text-white text-glow sm:text-[42px]">
              <span className="block">{wishConfig.promisesTitleTop}</span>
              <span className="mt-1 block italic text-[#fff4d4]">
                {wishConfig.promisesTitleBottom}
              </span>
            </h2>

            {/* Cream folded promise note card */}
            <button
              type="button"
              onClick={handleNextPromise}
              aria-label="Tap to reveal next promise"
              className="group relative mt-9 flex min-h-[126px] w-full max-w-[330px] cursor-pointer flex-col items-center justify-center rounded-xl bg-[#fffdf7] px-8 py-7 text-[#232f63] shadow-[0_24px_60px_-14px_rgba(12,20,56,0.58)] transition-transform duration-200 hover:-translate-y-1 active:scale-[0.985]"
            >
              {/* Tiny golden heart emblem on card top */}
              <svg
                width="16"
                height="15"
                viewBox="0 0 18 16"
                fill="none"
                className="mb-3"
                aria-hidden="true"
              >
                <path
                  d="M9 15C8.2 14.3 1 8.8 1 4.4C1 2 2.9 0.5 5.1 0.5C6.8 0.5 8.2 1.4 9 2.7C9.8 1.4 11.2 0.5 12.9 0.5C15.1 0.5 17 2 17 4.4C17 8.8 9.8 14.3 9 15Z"
                  fill="#f4b95e"
                />
              </svg>

              <p
                key={promiseIndex}
                className="animate-promise-swap font-serif text-[21px] leading-snug font-medium italic text-[#1f2b5e]"
              >
                {wishConfig.promises[promiseIndex]}
              </p>
            </button>

            {/* Quiet unboxed step indicator */}
            <p className="mt-3 text-xs tracking-[0.14em] text-indigo-100/65 tabular-nums">
              {promiseIndex + 1} / {wishConfig.promises.length} · tap card for next
            </p>

            {/* Upright festive golden-striped promise rocket */}
            <button
              type="button"
              onClick={handleNextPromise}
              aria-label="Tap rocket to spark next promise"
              className="mt-3 cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              <FireworkRocket variant="promise" height={122} />
            </button>

            <div className="mt-5 flex h-12 items-center justify-center">
              {promisesVisited >= 2 && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playChime(523.25, 0.06, 0.85);
                    setScene('toast');
                  }}
                  className="wish-cta animate-fade-up inline-flex items-center gap-2.5 rounded-full px-8 py-3 text-sm font-medium whitespace-nowrap cursor-pointer"
                >
                  <span>My first toast to you</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </section>
        )}

        {/* ================= SCENE 6: CHAMPAGNE TOAST ================= */}
        {scene === 'toast' && (
          <section className="flex w-full max-w-4xl flex-col-reverse items-center justify-center gap-8 md:flex-row md:justify-between md:gap-12">
            <div className="flex max-w-md flex-col items-center text-center md:items-start md:text-left">
              <h2 className="animate-fade-up font-serif text-3xl leading-[1.18] font-medium text-white text-glow sm:text-[44px]">
                <span className="block">{wishConfig.toastLine1}</span>
                <span className="mt-1 block italic text-[#fff2cc]">
                  {wishConfig.toastLine2Prefix}
                  {wishConfig.recipientName.replace(/\s*❤️\s*$/, '')}
                </span>
              </h2>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playLanternRelease();
                  starfieldRef.current?.burstSparkles(0.35, 0.52, 26);
                  handleJumpToMemories();
                }}
                aria-label="Click on heart to open the three photos"
                className="animate-fade-up group mt-4 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/8 px-5 py-2.5 text-left backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-amber-200/45 hover:bg-white/14 active:scale-95 focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer"
                style={{ animationDelay: '750ms' }}
              >
                <span
                  aria-hidden="true"
                  className="inline-block text-2xl leading-none drop-shadow-[0_0_12px_rgba(255,95,126,0.75)] transition-transform duration-200 group-hover:scale-115 animate-hint-pulse"
                >
                  ❤️
                </span>
                <span className="text-sm font-medium tracking-wide text-[#fff4d6]">
                  Click on heart
                </span>
              </button>

              <p
                className="animate-fade-up mt-6 text-base leading-relaxed text-indigo-100/82 sm:text-[18px]"
                style={{ animationDelay: '350ms' }}
              >
                {wishConfig.toastSubtext1}
                <br />
                {wishConfig.toastSubtext2}
              </p>
            </div>

            <div className="flex shrink-0 items-center justify-center">
              <ChampagneToast onClink={handleToastClink} />
            </div>
          </section>
        )}

        {/* ================= SCENE 7: 3 POLAROID PHOTO LANTERNS ================= */}
        {scene === 'memories' && (
          <section className="relative flex h-full w-full flex-col items-center justify-between py-16 text-center sm:py-20">
            {/* Heading */}
            <div className="relative z-20">
              <p className="text-[11px] font-medium tracking-[0.22em] text-indigo-100/72 uppercase">
                {wishConfig.memoriesKicker}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-white text-glow sm:text-[42px]">
                {wishConfig.memoriesHeading}{' '}
                <span className="italic text-[#fff2cc]">
                  {wishConfig.memoriesHeadingItalic}
                </span>
              </h2>
            </div>

            {/* Rising glowing lantern carrying the Polaroid frame */}
            <div className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center">
              <div
                key={`${activeMemory.id}-${memoryCycleKey}`}
                className="animate-polaroid-journey flex flex-col items-center"
                style={
                  {
                    '--card-tilt': `${activeMemory.tiltDeg}deg`,
                    animationPlayState: photoModalOpen ? 'paused' : 'running',
                  } as React.CSSProperties
                }
              >
                {/* Heart sky lantern suspending the photo */}
                <div className="-mb-3">
                  <SkyLantern size={78} withHeart />
                </div>

                {/* Delicate glowing string & white heart clasp */}
                <div className="relative flex flex-col items-center">
                  <div className="h-5 w-[1.5px] bg-gradient-to-b from-amber-200/80 to-white/95" />
                  <svg
                    width="18"
                    height="17"
                    viewBox="0 0 18 16"
                    fill="none"
                    className="-mt-1.5 z-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.85)]"
                    aria-hidden="true"
                  >
                    <path
                      d="M9 15C8.2 14.3 1 8.8 1 4.4C1 2 2.9 0.5 5.1 0.5C6.8 0.5 8.2 1.4 9 2.7C9.8 1.4 11.2 0.5 12.9 0.5C15.1 0.5 17 2 17 4.4C17 8.8 9.8 14.3 9 15Z"
                      fill="#ffffff"
                    />
                  </svg>
                </div>

                {/* Crisp white Polaroid frame */}
                <div className="-mt-1 w-[248px] rounded-[4px] bg-[#fffef9] p-2.5 pb-9 shadow-[0_28px_72px_-12px_rgba(12,18,52,0.72)] sm:w-[274px] sm:p-3 sm:pb-10">
                  <div className="aspect-square w-full overflow-hidden rounded-[2px] bg-[#fffef9]">
                    {activePhotoSrc ? (
                      <img
                        src={activePhotoSrc}
                        alt={activeMemory.caption}
                        loading="eager"
                        decoding="sync"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <PolaroidArtwork variant={activeMemory.variant} index={memoryIndex} />
                    )}
                  </div>
                  <p className="mt-2.5 text-center font-serif text-sm italic text-[#2c386e]">
                    {activeMemory.caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Quiet bottom memory step controls */}
            <div className="relative z-20 flex items-center gap-4">
              <div className="flex items-center gap-2">
                {wishConfig.memories.map((m, i) => (
                  <button
                    key={m.id}
                    type="button"
                    aria-label={`View memory ${i + 1}`}
                    onClick={() => {
                      setMemoryIndex(i);
                      setMemoryCycleKey((k) => k + 1);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      i === memoryIndex
                        ? 'w-7 bg-amber-200'
                        : 'w-2 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  if (memoryIndex < wishConfig.memories.length - 1) {
                    setMemoryIndex((prev) => prev + 1);
                    setMemoryCycleKey((k) => k + 1);
                  } else {
                    setScene('finale');
                  }
                }}
                className="text-xs text-indigo-100/75 underline-offset-4 transition-colors hover:text-white hover:underline cursor-pointer"
              >
                {memoryIndex < wishConfig.memories.length - 1 ? 'Next' : 'Finale →'}
              </button>
            </div>
          </section>
        )}

        {/* ================= SCENE 8: GRAND FINALE ================= */}
        {scene === 'finale' && (
          <section className="flex w-full max-w-2xl flex-col items-center justify-center text-center">
            {finaleBeat < 6 ? (
              <div className="space-y-2.5 sm:space-y-3">
                {wishConfig.finalePreludeLines.map((line, i) => (
                  <p
                    key={line}
                    className={`font-serif text-2xl font-medium text-white text-glow transition-all duration-700 sm:text-4xl ${
                      finaleBeat >= i + 1
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-3 opacity-0'
                    }`}
                  >
                    {line}
                  </p>
                ))}
                <p
                  className={`pt-4 font-serif text-xl italic text-amber-100/95 transition-all duration-700 sm:text-2xl ${
                    finaleBeat >= 5
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-3 opacity-0'
                  }`}
                >
                  {wishConfig.finaleLeadBack}
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <p className="animate-fade-in mb-5 text-sm italic text-indigo-100/72 sm:text-base">
                  {wishConfig.finaleLeadBack}
                </p>

                <h1 className="animate-fade-up font-serif text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.1] font-semibold tracking-tight text-white text-glow-gold">
                  <span className="block">{wishConfig.finaleLine1}</span>
                  <span
                    className="mt-1 block italic text-[#fff4d1]"
                    style={{
                      opacity: finaleBeat >= 7 ? 1 : 0,
                      transition: 'opacity 900ms ease',
                    }}
                  >
                    {wishConfig.finaleLine2}
                  </span>
                </h1>

                <p
                  className={`mt-7 max-w-md text-base leading-relaxed text-indigo-50/90 transition-all duration-900 sm:text-lg ${
                    finaleBeat >= 8
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-3 opacity-0'
                  }`}
                >
                  {wishConfig.finaleSubtitle1}
                  <br />
                  {wishConfig.finaleSubtitle2}
                </p>

                <p
                  className={`mt-5 font-serif text-xl italic text-[#ffe8ad] transition-opacity duration-900 ${
                    finaleBeat >= 8 ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {wishConfig.senderSignature}
                </p>

                {finaleBeat >= 8 && (
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="animate-fade-up mt-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-2.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Watch again</span>
                  </button>
                )}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Discreet bottom-right utility affordances (photos + restart) */}
      <div className="fixed right-5 bottom-5 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setPhotoModalOpen(true)}
          title="Add or change the 3 Polaroid photos"
          aria-label="Add or change the 3 Polaroid photos"
          className="flex h-9 items-center gap-1.5 rounded-full bg-white/8 px-3 text-xs text-indigo-100/72 backdrop-blur-sm transition-colors hover:bg-white/18 hover:text-white cursor-pointer"
        >
          <Images className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Photos</span>
        </button>

        {scene !== 'intro' && (
          <button
            type="button"
            onClick={handleRestart}
            title="Start over"
            aria-label="Start over"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/8 text-indigo-100/72 backdrop-blur-sm transition-colors hover:bg-white/18 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Photo Manager Modal */}
      <PhotoManagerModal
        open={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        photos={customPhotos}
        memories={wishConfig.memories}
        onUploadPhoto={handleUploadPhoto}
        onResetPhotos={handleResetPhotos}
        onJumpToMemories={handleJumpToMemories}
      />
    </div>
  );
}
