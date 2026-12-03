/**
 * Underground Halloween ambient audio via Web Audio API using a looping
 * Mixkit haunted ambient bed (`/sfx/haunted-ambient-bg.mp3`) with procedural
 * fallback, plus cached Mixkit ghost & repair chimes decoded without <audio> tags.
 * Never autoplays without user interaction or when Sound is off.
 */
import { SOUND_STORAGE_KEY } from './motion';

const AMBIENT_BG_URL = '/sfx/haunted-ambient-bg.mp3';
const BARRIER_FOUND_URL = '/sfx/ghost-barrier-found.mp3';
const BARRIER_FIXED_URL = '/sfx/ghost-barrier-fixed.mp3';
const SFX_COOLDOWN_MS = 650;

const MASTER_GAIN = 0.44;
const BG_LOOP_GAIN = 0.72;
const BED_DUCKED_GAIN = 0.12;
const CHIME_PEAK_GAIN = 0.11;
const CLICK_KNOCK_GAIN = 0.12;
const CLICK_CHIME_GAIN = 0.075;
const BARRIER_FOUND_GAIN = 0.48;
const BARRIER_FIXED_GAIN = 0.45;

class HalloweenAudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private bedGain: GainNode | null = null;
  private bgGain: GainNode | null = null;
  private bgLoopSource: AudioBufferSourceNode | null = null;
  private bgGeneration = 0;
  private bgLoading = false;
  private chimeTimer: number | null = null;
  private running = false;
  private desiredOn = !this.isSoundMuted();
  private bufferCache = new Map<string, AudioBuffer>();
  private loadingClips = new Map<string, Promise<AudioBuffer | null>>();
  private lastPlayedAt = new Map<string, number>();

  private isPageFocused(): boolean {
    if (typeof document === 'undefined') return true;
    if (document.hidden) return false;
    if (typeof document.hasFocus === 'function') {
      return document.hasFocus();
    }
    return true;
  }

  private ensureContext(allowResume = true): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0001;
      this.master.connect(this.ctx.destination);
      this.bedGain = this.ctx.createGain();
      this.bedGain.gain.value = 1;
      this.bedGain.connect(this.master);
      this.bgGain = this.ctx.createGain();
      this.bgGain.gain.value = 0.0001;
      this.bgGain.connect(this.master);
      this.buildBed();
    }

    if (allowResume && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  private isSoundMuted(): boolean {
    try {
      return typeof window !== 'undefined' && window.localStorage.getItem(SOUND_STORAGE_KEY) === 'off';
    } catch {
      return false;
    }
  }

  private silencePlayback(hardStop: boolean): void {
    this.running = false;
    this.bgGeneration += 1;
    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }
    if (hardStop && this.bgLoopSource) {
      try {
        this.bgLoopSource.stop();
        this.bgLoopSource.disconnect();
      } catch {
        // Ignore already-stopped source
      }
      this.bgLoopSource = null;
    }
    if (this.ctx) {
      const now = this.ctx.currentTime;
      if (this.master) {
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setValueAtTime(0, now);
      }
      if (hardStop && this.bgGain) {
        this.bgGain.gain.cancelScheduledValues(now);
        this.bgGain.gain.setValueAtTime(0, now);
      }
      if (this.ctx.state === 'running') {
        void this.ctx.suspend().catch(() => {});
      }
    }
  }

  start(): void {
    if (this.isSoundMuted()) {
      this.stop();
      return;
    }
    this.desiredOn = true;

    if (!this.isPageFocused()) {
      this.pauseForBlur();
      return;
    }

    const ctx = this.ensureContext(true);
    if (!ctx) return;

    if (this.master) {
      const now = ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(MASTER_GAIN, now, 0.35);
      if (this.bedGain && !this.bgLoopSource) {
        this.bedGain.gain.cancelScheduledValues(now);
        this.bedGain.gain.setTargetAtTime(1, now, 0.3);
      }
    }

    if (!this.running) {
      this.running = true;
      this.scheduleChime();
    }
    void this.startBackgroundTrack();
  }

  stop(): void {
    this.desiredOn = false;
    this.silencePlayback(true);
  }

  pauseForBlur(): void {
    this.silencePlayback(false);
  }

  resumeFromFocus(): void {
    if (!this.desiredOn || this.isSoundMuted() || !this.isPageFocused()) return;
    this.start();
  }

  private async startBackgroundTrack(): Promise<void> {
    if (!this.running || !this.desiredOn || this.isSoundMuted() || !this.isPageFocused() || this.bgLoopSource || this.bgLoading) return;
    const ctx = this.ctx;
    if (!ctx || !this.bgGain) return;

    const gen = this.bgGeneration;
    this.bgLoading = true;
    try {
      const buffer = await this.loadClip(ctx, AMBIENT_BG_URL);
      if (!buffer || gen !== this.bgGeneration || !this.running || !this.desiredOn || this.isSoundMuted() || !this.isPageFocused() || this.bgLoopSource) {
        return;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(this.bgGain);
      source.start(0);
      this.bgLoopSource = source;

      const now = ctx.currentTime;
      this.bgGain.gain.cancelScheduledValues(now);
      this.bgGain.gain.setTargetAtTime(BG_LOOP_GAIN, now, 0.45);
      // Duck procedural drone gently once the downloaded haunted ambience loops.
      if (this.bedGain) {
        this.bedGain.gain.cancelScheduledValues(now);
        this.bedGain.gain.setTargetAtTime(BED_DUCKED_GAIN, now, 0.5);
      }
    } catch {
      // Fall back to the procedural cavern bed cleanly if offline or blocked.
    } finally {
      this.bgLoading = false;
    }
  }

  private buildBed(): void {
    if (!this.ctx || !this.bedGain) return;
    const ctx = this.ctx;

    // Deep underground cavern drone (D2 + A2 minor-fifth shimmer)
    const freqs = [73.42, 110.0, 146.83];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      filter.type = 'lowpass';
      filter.frequency.value = idx === 0 ? 240 : 380;
      gain.gain.value = idx === 0 ? 0.52 : 0.18;
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.bedGain!);
      osc.start();
    });

    // Subtle filtered wind noise
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 340;
    windFilter.Q.value = 2.8;

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(windFilter.frequency);
    lfo.start();

    const windGain = ctx.createGain();
    windGain.gain.value = 0.11;
    noise.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(this.bedGain);
    noise.start();
  }

  private scheduleChime(): void {
    if (!this.running) return;
    const delay = 3600 + Math.random() * 4400;
    this.chimeTimer = window.setTimeout(() => {
      this.playGhostChime();
      this.scheduleChime();
    }, delay);
  }

  private playGhostChime(): void {
    if (!this.ctx || !this.master || !this.running || !this.desiredOn || this.isSoundMuted() || !this.isPageFocused() || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    const notes = [440, 523.25, 587.33, 659.25, 783.99];
    const freq = notes[Math.floor(Math.random() * notes.length)];
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.985, now + 2.4);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(CHIME_PEAK_GAIN, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + 2.7);
  }

  /** Play a short spooky tactile chime/knock when a user clicks a button or link. */
  playSpookyClick(): void {
    if (!this.desiredOn || this.isSoundMuted() || !this.isPageFocused()) return;
    try {
      const ctx = this.ensureContext(true);
      if (!ctx) return;

      const now = ctx.currentTime;

      // Low hollow spectral knock
      const knockOsc = ctx.createOscillator();
      const knockGain = ctx.createGain();
      knockOsc.type = 'triangle';
      knockOsc.frequency.setValueAtTime(210, now);
      knockOsc.frequency.exponentialRampToValueAtTime(68, now + 0.09);
      knockGain.gain.setValueAtTime(0.0001, now);
      knockGain.gain.linearRampToValueAtTime(CLICK_KNOCK_GAIN, now + 0.008);
      knockGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
      knockOsc.connect(knockGain);
      knockGain.connect(ctx.destination);
      knockOsc.start(now);
      knockOsc.stop(now + 0.11);

      // Eerie crystalline whisper overtone
      const chimeOsc = ctx.createOscillator();
      const chimeFilter = ctx.createBiquadFilter();
      const chimeGain = ctx.createGain();
      chimeOsc.type = 'sine';
      chimeOsc.frequency.setValueAtTime(659.25, now + 0.01);
      chimeOsc.frequency.exponentialRampToValueAtTime(493.88, now + 0.16);
      chimeFilter.type = 'lowpass';
      chimeFilter.frequency.value = 1200;
      chimeGain.gain.setValueAtTime(0.0001, now);
      chimeGain.gain.linearRampToValueAtTime(CLICK_CHIME_GAIN, now + 0.015);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
      chimeOsc.connect(chimeFilter);
      chimeFilter.connect(chimeGain);
      chimeGain.connect(ctx.destination);
      chimeOsc.start(now);
      chimeOsc.stop(now + 0.18);
    } catch {
      // Ignore Web Audio blocks when autoplay/audio context is unavailable
    }
  }

  private async loadClip(ctx: AudioContext, url: string): Promise<AudioBuffer | null> {
    const cached = this.bufferCache.get(url);
    if (cached) return cached;

    const inflight = this.loadingClips.get(url);
    if (inflight) return inflight;

    const promise = (async () => {
      try {
        if (typeof fetch !== 'function') return null;
        const res = await fetch(url);
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arr);
        this.bufferCache.set(url, decoded);
        return decoded;
      } catch {
        return null;
      } finally {
        this.loadingClips.delete(url);
      }
    })();

    this.loadingClips.set(url, promise);
    return promise;
  }

  private async playAudioClip(url: string, gainValue: number): Promise<void> {
    if (!this.desiredOn || this.isSoundMuted() || !this.isPageFocused()) return;
    const nowMs = Date.now();
    const prev = this.lastPlayedAt.get(url) ?? 0;
    if (nowMs - prev < SFX_COOLDOWN_MS) return;
    this.lastPlayedAt.set(url, nowMs);

    try {
      const ctx = this.ensureContext(true);
      if (!ctx) return;
      const buffer = await this.loadClip(ctx, url);
      if (!buffer || !this.desiredOn || this.isSoundMuted() || !this.isPageFocused()) return;
      if (ctx.state === 'suspended') {
        await ctx.resume().catch(() => {});
      }
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      source.buffer = buffer;
      gain.gain.value = gainValue;
      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(0);
    } catch {
      // Ignore audio failures in headless/restricted environments
    }
  }

  /** Play the downloaded ghost sound when an accessibility barrier is detected. */
  playBarrierFound(): void {
    void this.playAudioClip(BARRIER_FOUND_URL, BARRIER_FOUND_GAIN);
  }

  /** Play the downloaded magic notification chime when a barrier is fixed or verified. */
  playBarrierFixed(): void {
    void this.playAudioClip(BARRIER_FIXED_URL, BARRIER_FIXED_GAIN);
  }
}

export const halloweenAudio = new HalloweenAudioEngine();
