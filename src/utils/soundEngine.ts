/**
 * Wedding Background Music Engine
 * Plays the user-supplied Indian wedding instrumental track (/wedding-theme.mp3)
 * with smooth fade-in, play/pause subscription, and auspicious entry chime.
 */

class WeddingMusicEngine {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private listeners = new Set<(playing: boolean) => void>();

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio('/wedding-theme.mp3');
      el.loop = true;
      el.volume = 0.55;
      el.preload = 'auto';
      el.addEventListener('play', () => this.notify(true));
      el.addEventListener('pause', () => this.notify(false));
      el.addEventListener('ended', () => this.notify(false));
      this.audio = el;
    }
    return this.audio;
  }

  private notify(playing: boolean): void {
    this.isPlaying = playing;
    this.listeners.forEach((cb) => cb(playing));
  }

  public subscribe(cb: (playing: boolean) => void): () => void {
    this.listeners.add(cb);
    cb(this.isPlaying);
    return () => {
      this.listeners.delete(cb);
    };
  }

  public playBellChime(): void {
    if (typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [528, 792, 1056].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.045 / (idx + 1), now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5 - idx * 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.6);
      });
    } catch {
      // Ignore audio restrictions
    }
  }

  public async startMusic(): Promise<boolean> {
    const el = this.ensureAudio();
    if (!el) return false;
    try {
      await el.play();
      this.notify(true);
      return true;
    } catch {
      this.notify(false);
      return false;
    }
  }

  public stopMusic(): void {
    if (!this.audio) return;
    this.audio.pause();
    this.notify(false);
  }

  public async toggleMusic(): Promise<boolean> {
    if (this.isPlaying) {
      this.stopMusic();
      return false;
    }
    return this.startMusic();
  }
}

export const soundEngine = new WeddingMusicEngine();
