export function formatCompactNumber(value: number): string {
  if (!Number.isFinite(value)) return '0';
  const abs = Math.abs(value);
  if (abs >= 1_000_000) {
    const formatted = (value / 1_000_000).toFixed(2).replace(/\.00$/, '');
    return `${formatted}M`;
  }
  if (abs >= 1_000) {
    const formatted = (value / 1_000).toFixed(1).replace(/\.0$/, '');
    return `${formatted}K`;
  }
  return value.toLocaleString('en-US');
}

export function formatStorageCapacity(current: number, capacity: number): {
  label: string;
  percentage: number;
} {
  if (capacity <= 0) {
    return { label: `${formatCompactNumber(current)} / 0`, percentage: 0 };
  }
  const clamped = Math.max(0, Math.min(100, Math.round((current / capacity) * 100)));
  return {
    label: `${formatCompactNumber(current)} / ${formatCompactNumber(capacity)}`,
    percentage: clamped,
  };
}

export function formatRelativeTime(isoDate: string, nowMs: number = Date.now()): string {
  const targetMs = Date.parse(isoDate);
  if (Number.isNaN(targetMs)) return 'Unknown';
  const diffSec = Math.max(0, Math.floor((nowMs - targetMs) / 1000));
  if (diffSec < 60) return 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  return `${diffDays}d ago`;
}
