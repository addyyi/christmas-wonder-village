import { AudioSettings } from './types';

/**
 * Original procedural Web Audio API sound engine.
 * Synthesizes winter wind ambience, gentle holiday celesta/music-box melody,
 * crunching snow footsteps, door creaks, present chimes, and celebration fanfare.
 * Zero external copyrighted audio files required.
 */
class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private windNode: AudioBufferSourceNode | null = null;
  private musicTimer: number | null = null;
  private melodyStep = 0;
  private initialized = false;
  private isHidden = false;
  private settings: AudioSettings = {
    masterVolume: 0.8,
    musicVolume: 0.65,
    sfxVolume: 0.78,
    musicEnabled: true,
    sfxEnabled: true,
  };

  // Gentle original winter lullaby in F major / D minor (pentatonic bell notes)
  private readonly melody = [
    523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46,
    523.25, 587.33, 659.25, 783.99, 659.25, 523.25, 440.0, 523.25,
    392.0, 523.25, 659.25, 783.99, 987.77, 880.0, 783.99, 659.25,
    587.33, 523.25, 440.0, 523.25, 587.33, 0, 523.25, 0,
  ];

  public unlock() {
    if (!this.initialized) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.initialized = true;
      this.applySettings(this.settings);
      this.startWinterWind();
      this.startMusicBox();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  public applySettings(settings: AudioSettings) {
    this.settings = settings;
    if (!this.ctx || !this.masterGain || !this.musicGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(settings.masterVolume, now, 0.08);
    this.musicGain.gain.setTargetAtTime(settings.musicEnabled ? settings.musicVolume : 0, now, 0.12);
    this.sfxGain.gain.setTargetAtTime(settings.sfxEnabled ? settings.sfxVolume : 0, now, 0.08);
  }

  private startWinterWind() {
    if (!this.ctx || !this.musicGain) return;
    const bufferSize = this.ctx.sampleRate * 4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 1.8;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 340;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.085;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    src.start();
    this.windNode = src;
  }

  public setHidden(hidden: boolean) {
    this.isHidden = hidden;
    if (!this.ctx || !this.masterGain) return;
    if (hidden) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
    } else {
      this.masterGain.gain.setTargetAtTime(this.settings.masterVolume, this.ctx.currentTime, 0.12);
    }
  }

  private startMusicBox() {
    if (this.musicTimer !== null) return;
    this.musicTimer = window.setInterval(() => {
      if (
        this.isHidden ||
        !this.ctx ||
        !this.musicGain ||
        this.ctx.state !== 'running' ||
        !this.settings.musicEnabled
      ) {
        return;
      }
      const freq = this.melody[this.melodyStep % this.melody.length];
      this.melodyStep++;
      if (freq <= 0) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const env = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, now);

      const overtoneGain = this.ctx.createGain();
      overtoneGain.gain.value = 0.12;

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(0.065, now + 0.03);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

      osc.connect(env);
      overtone.connect(overtoneGain);
      overtoneGain.connect(env);
      env.connect(this.musicGain);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 1.9);
      overtone.stop(now + 1.9);
    }, 980);
  }

  public playFootstep() {
    if (!this.ctx || !this.sfxGain || !this.settings.sfxEnabled || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const dur = 0.11;
    const buffer = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * dur), this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / data.length) * Math.PI);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1100 + Math.random() * 500;
    filter.Q.value = 1.6;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.16;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(now);
  }

  public playPresentCollect() {
    if (!this.ctx || !this.sfxGain || !this.settings.sfxEnabled || this.ctx.state !== 'running') return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const t = this.ctx.currentTime + idx * 0.085;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      env.gain.setValueAtTime(0.001, t);
      env.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.95);
    });
  }

  public playInteract() {
    if (!this.ctx || !this.sfxGain || !this.settings.sfxEnabled || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, t);
    osc.frequency.exponentialRampToValueAtTime(660, t + 0.09);
    env.gain.setValueAtTime(0.001, t);
    env.gain.exponentialRampToValueAtTime(0.1, t + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.26);
  }

  public playCelebration() {
    if (!this.ctx || !this.sfxGain || !this.settings.sfxEnabled || this.ctx.state !== 'running') return;
    const chord = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5, 1318.5];
    chord.forEach((f, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const t = this.ctx.currentTime + i * 0.14;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = i < 3 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, t);
      env.gain.setValueAtTime(0.001, t);
      env.gain.exponentialRampToValueAtTime(0.14, t + 0.08);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 2.9);
    });
  }

  public dispose() {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    this.windNode?.stop();
    void this.ctx?.close();
    this.initialized = false;
  }
}

export const audioEngine = new AudioEngine();
