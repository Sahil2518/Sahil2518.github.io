// Lightweight synthesized UI audio using native Web Audio API
class SoundManager {
  private ctx: AudioContext | null = null
  private enabled: boolean = false

  constructor() {
    // Audio starts disabled until user opts in
  }

  public isEnabled(): boolean {
    return this.enabled
  }

  public toggle(): boolean {
    this.enabled = !this.enabled
    if (this.enabled && !this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.enabled) {
      this.playClick(600, 0.04)
    }
    return this.enabled
  }

  public playClick(freq = 800, duration = 0.03): void {
    if (!this.enabled || !this.ctx) return
    try {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume()
      }
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(freq * 0.5, this.ctx.currentTime + duration)
      
      gain.gain.setValueAtTime(0.08, this.ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration)
      
      osc.connect(gain)
      gain.connect(this.ctx.destination)
      
      osc.start()
      osc.stop(this.ctx.currentTime + duration)
    } catch {
      // Audio silently ignored if blocked by browser policy
    }
  }

  public playSuccess(): void {
    if (!this.enabled || !this.ctx) return
    try {
      this.playClick(523.25, 0.08) // C5
      setTimeout(() => this.playClick(659.25, 0.12), 70) // E5
      setTimeout(() => this.playClick(783.99, 0.16), 140) // G5
    } catch {
      // Ignore
    }
  }
}

export const sound = new SoundManager()
