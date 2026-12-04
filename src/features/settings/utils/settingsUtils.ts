export function validateSpendingLimit(val: number): number {
  if (isNaN(val) || val < 0) return 0;
  return Math.round(val);
}

export function validateApprovalThreshold(val: number): number {
  return Math.max(0, Math.min(100, Math.round(val)));
}

export function reorderUpgradePriorities<T>(list: T[], startIndex: number, endIndex: number): T[] {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
}
