// Pure Web Audio API romantic soundscape & UI sound effects (no external audio assets needed)

class WishSoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private ambientTimer: number | null = null;
  private noteStep = 0;

  // Warm music-box arpeggio in D major (gentle, nostalgic, starry)
  private readonly melody = [293.66, 369.99, 440.0, 587.33, 493.88, 440.0, 369.99, 329.63];

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopAmbient();
    } else {
      this.ensureContext();
      this.startAmbient();
      this.playChime(587.33, 0.08, 0.6);
    }
    return this.muted;
  }

  public startAmbient(): void {
    if (this.muted || this.ambientTimer !== null) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.ambientTimer = window.setInterval(() => {
      if (this.muted) return;
      const freq = this.melody[this.noteStep % this.melody.length];
      this.noteStep += 1;
      this.playMusicBoxNote(freq, 0.022, 2.2);
      if (this.noteStep % 4 === 0) {
        this.playMusicBoxNote(freq * 0.5, 0.018, 3.0);
      }
    }, 1150);
  }

  public stopAmbient(): void {
    if (this.ambientTimer !== null) {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
  }

  private playMusicBoxNote(freq: number, volume: number, duration: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  public playChime(freq = 523.25, volume = 0.08, duration = 0.9): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [freq, freq * 1.5];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.045);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.045);
      gain.gain.exponentialRampToValueAtTime(volume / (idx + 1), now + idx * 0.045 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.045);
      osc.stop(now + duration + 0.05);
    });
  }

  public playLanternRelease(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [392.0, 493.88, 587.33, 783.99].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + i * 0.09);
      gain.gain.setValueAtTime(0.0001, now + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.045, now + i * 0.09 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 1.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 1.15);
    });
  }

  public playFireworkBurst(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Soft distant pop
    const osc = ctx.createOscillator();
    const popGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.22);
    popGain.gain.setValueAtTime(0.11, now);
    popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    osc.connect(popGain);
    popGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);

    // Filtered sparkle hiss
    const bufferSize = Math.floor(ctx.sampleRate * 0.65);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.8);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2400, now);
    filter.Q.setValueAtTime(0.7, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.055, now);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);

    // Shimmer bell
    this.playMusicBoxNote(880, 0.03, 0.9);
  }

  public playGlassClink(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [2240, 3360, 4480].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.055 / (i + 1), now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.25 / (i + 0.6));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.3);
    });
  }
}

export const soundEngine = new WishSoundEngine();
