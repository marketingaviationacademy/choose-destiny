/**
 * Procedural Web Audio API Cockpit Sound Engine
 * ---------------------------------------------
 * Generates clean, realistic, low-volume electronic avionics tones and
 * optional pressurized cabin airflow ambience with zero external audio
 * dependencies. Audio remains strictly silent until enabled by user action.
 */

class CockpitAudioEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private ambienceActive = false;
  private lastTickTime = 0;

  // Cabin ambience node graph references
  private ambienceSource: AudioBufferSourceNode | null = null;
  private ambienceGain: GainNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public isAmbienceEnabled(): boolean {
    return this.ambienceActive;
  }

  public setEnabled(next: boolean, withFeedback = true): void {
    this.enabled = next;

    if (!next) {
      this.stopAmbienceNode();
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx) return;

    if (withFeedback) {
      this.playSwitchTick(true);
    }

    if (this.ambienceActive) {
      this.startAmbienceNode();
    }
  }

  public setAmbience(next: boolean): void {
    this.ambienceActive = next;

    if (!next || !this.enabled) {
      this.stopAmbienceNode();
      return;
    }

    this.ensureContext();
    this.startAmbienceNode();
  }

  public muteAll(): void {
    this.enabled = false;
    this.ambienceActive = false;
    this.stopAmbienceNode();
  }

  /**
   * Subtle turbine spool-up + soft avionics ready chime for the intro sequence.
   * Only plays when the visitor has explicitly turned sound ON.
   */
  public playEngineStartup(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Soft filtered airflow/turbine spool-up
    const duration = 1.45;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Smooth brown-ish noise for warm turbine character
      lastOut = (lastOut + 0.04 * white) / 1.04;
      data[i] = lastOut * 2.2;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(2.6, now);
    filter.frequency.setValueAtTime(140, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 1.1);
    filter.frequency.exponentialRampToValueAtTime(280, now + duration);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.linearRampToValueAtTime(0.055, now + 0.55);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration);

    // 2. Clean avionics two-note power-up tone
    this.scheduleTone(ctx, 587.33, now + 0.35, 0.14, 0.032, 'sine');
    this.scheduleTone(ctx, 880.0, now + 0.52, 0.24, 0.038, 'sine');
  }

  /**
   * Subtle aviation switch click for control hover / toggle interactions.
   * Throttled so rapid pointer movement never causes repetitive chatter.
   */
  public playSwitchTick(force = false): void {
    if (!this.enabled) return;
    const nowMs = performance.now();
    if (!force && nowMs - this.lastTickTime < 110) return;
    this.lastTickTime = nowMs;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Short tactile micro-click
    const clickLen = Math.floor(ctx.sampleRate * 0.018);
    const clickBuf = ctx.createBuffer(1, clickLen, ctx.sampleRate);
    const ch = clickBuf.getChannelData(0);
    for (let i = 0; i < clickLen; i++) {
      const env = Math.pow(1 - i / clickLen, 3);
      ch[i] = (Math.random() * 2 - 1) * env;
    }

    const src = ctx.createBufferSource();
    src.buffer = clickBuf;

    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(2100, now);
    hp.Q.setValueAtTime(1.8, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.035, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

    src.connect(hp);
    hp.connect(g);
    g.connect(ctx.destination);
    src.start(now);

    // Whisper-soft electronic detent pip
    this.scheduleTone(ctx, 1180, now, 0.026, 0.016, 'sine');
  }

  /**
   * Clean cockpit electronic confirmation beep + gentle navigation tone
   * triggered when a visitor selects one of the four destinations.
   */
  public playDestinationConfirm(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Initial crisp cockpit confirmation pip
    this.scheduleTone(ctx, 987.77, now, 0.055, 0.048, 'sine');
    // Gentle ascending navigation confirmation chime
    this.scheduleTone(ctx, 1318.51, now + 0.068, 0.16, 0.044, 'sine');
  }

  private scheduleTone(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    type: OscillatorType
  ): void {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  private startAmbienceNode(): void {
    if (this.ambienceSource) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const loopSeconds = 4;
    const length = ctx.sampleRate * loopSeconds;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Seamless pink/brown cabin airflow noise
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2) * 0.65;
    }

    // Crossfade loop ends for click-free seamless looping
    const fadeSamples = Math.floor(ctx.sampleRate * 0.15);
    for (let i = 0; i < fadeSamples; i++) {
      const t = i / fadeSamples;
      const tailIdx = length - fadeSamples + i;
      data[tailIdx] = data[tailIdx] * (1 - t) + data[i] * t;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(340, ctx.currentTime);

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(75, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.026, ctx.currentTime + 0.65);

    source.connect(hp);
    hp.connect(lp);
    lp.connect(gain);
    gain.connect(ctx.destination);

    source.start();
    this.ambienceSource = source;
    this.ambienceGain = gain;
  }

  private stopAmbienceNode(): void {
    const source = this.ambienceSource;
    const gain = this.ambienceGain;
    this.ambienceSource = null;
    this.ambienceGain = null;

    if (!source || !gain || !this.ctx) return;

    const now = this.ctx.currentTime;
    try {
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      source.stop(now + 0.38);
    } catch {
      // Source already stopped
    }
  }
}

export const cockpitAudio = new CockpitAudioEngine();
