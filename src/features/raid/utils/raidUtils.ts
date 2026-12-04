export function formatRaidTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export function calculateDestructionProgress(timeElapsed: number, totalDuration: number = 180): number {
  const ratio = Math.max(0, Math.min(1, timeElapsed / totalDuration));
  // Non-linear realistic curve for raid destruction
  const destruction = Math.round(15 + ratio * 85);
  return Math.min(100, destruction);
}

export function validateRaidEndConfirmation(confirmText: string): boolean {
  return confirmText.trim().toLowerCase() === 'end raid';
}
