// Lightweight synthesized UI audio using native Web Audio API
class SoundManager {
  private ctx: AudioContext | null = null
  private enabled: boolean = true // Enabled for rich interactive experience

  constructor() {
    // Starts ready for user interaction
  }

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume()
    }
  }

  public isEnabled(): boolean {
    return this.enabled
  }

  public toggle(): boolean {
    this.enabled = !this.enabled
    if (this.enabled) {
      this.initCtx()
      this.playClick(600, 0.04)
    }
    return this.enabled
  }

  public playClick(freq = 750, duration = 0.03): void {
    if (!this.enabled) return
    try {
      this.initCtx()
      if (!this.ctx) return

      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(freq * 0.4, this.ctx.currentTime + duration)
      
      gain.gain.setValueAtTime(0.06, this.ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration)
      
      osc.connect(gain)
      gain.connect(this.ctx.destination)
      
      osc.start()
      osc.stop(this.ctx.currentTime + duration)
    } catch {
      // Ignored
    }
  }

  public playSuccess(): void {
    if (!this.enabled) return
    try {
      this.initCtx()
      if (!this.ctx) return

      this.playClick(587.33, 0.08) // D5
      setTimeout(() => this.playClick(739.99, 0.12), 70) // F#5
      setTimeout(() => this.playClick(880.00, 0.16), 140) // A5
    } catch {
      // Ignored
    }
  }

  // Spooky / Cinematic Portal Entrance Sound
  public playPortalEnter(): void {
    if (!this.enabled) return
    try {
      this.initCtx()
      if (!this.ctx) return

      const now = this.ctx.currentTime
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()

      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(110, now) // A2
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.4) // A3
      osc.frequency.exponentialRampToValueAtTime(55, now + 1.2) // Deep sub-bass drop

      gain.gain.setValueAtTime(0.01, now)
      gain.gain.linearRampToValueAtTime(0.12, now + 0.3)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.4)

      osc.connect(gain)
      gain.connect(this.ctx.destination)

      osc.start()
      osc.stop(now + 1.4)

      // Spooky harmonic overtone
      const chime = this.ctx.createOscillator()
      const chimeGain = this.ctx.createGain()
      chime.type = 'sine'
      chime.frequency.setValueAtTime(659.25, now + 0.2) // E5
      chime.frequency.exponentialRampToValueAtTime(880, now + 0.7) // A5
      chimeGain.gain.setValueAtTime(0.04, now + 0.2)
      chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 1.1)
      chime.connect(chimeGain)
      chimeGain.connect(this.ctx.destination)
      chime.start(now + 0.2)
      chime.stop(now + 1.1)
    } catch {
      // Ignored
    }
  }

  // Eerie Chime when unlocking clues/inspecting architecture
  public playEerieChime(): void {
    if (!this.enabled) return
    try {
      this.initCtx()
      if (!this.ctx) return
      const now = this.ctx.currentTime
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(880, now)
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.6)
      gain.gain.setValueAtTime(0.05, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6)
      osc.connect(gain)
      gain.connect(this.ctx.destination)
      osc.start()
      osc.stop(now + 0.6)
    } catch {
      // Ignored
    }
  }
}

export const sound = new SoundManager()
