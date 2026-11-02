// Audio completely disabled per user preference
class SilentManager {
  public isEnabled(): boolean {
    return false
  }

  public toggle(): boolean {
    return false
  }

  public playClick(..._args: any[]): void {}
  public playSuccess(..._args: any[]): void {}
  public playPortalEnter(..._args: any[]): void {}
  public playEerieChime(..._args: any[]): void {}
}

export const sound = new SilentManager()
