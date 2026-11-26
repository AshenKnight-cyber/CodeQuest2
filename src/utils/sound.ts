class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(next: boolean): void {
    this.enabled = next;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    durationSec: number,
    type: OscillatorType = 'triangle',
    gainPeak = 0.12,
    delaySec = 0
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  public click(): void {
    this.playTone(520, 0.07, 'triangle', 0.07);
  }

  public step(): void {
    this.playTone(620, 0.09, 'sine', 0.08);
  }

  public correct(): void {
    this.playTone(523.25, 0.14, 'triangle', 0.11, 0);
    this.playTone(659.25, 0.18, 'triangle', 0.11, 0.08);
    this.playTone(783.99, 0.24, 'triangle', 0.12, 0.16);
  }

  public wrong(): void {
    this.playTone(240, 0.16, 'sawtooth', 0.07, 0);
    this.playTone(195, 0.22, 'sawtooth', 0.07, 0.11);
  }

  public bossHit(): void {
    this.playTone(180, 0.12, 'square', 0.09, 0);
    this.playTone(440, 0.16, 'triangle', 0.11, 0.06);
    this.playTone(660, 0.24, 'triangle', 0.11, 0.14);
  }

  public victory(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.28, 'triangle', 0.12, idx * 0.11);
    });
  }
}

export const soundFx = new SoundEngine();
