import type {
  ResourceKind,
  VillageBuilderSlot,
  VillageResourceBalances,
  VillageUpgradeItem,
} from '@/features/village/types/village';

export function formatPlanningResourceAmount(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '0';
  if (value >= 1_000_000) {
    const millions = value / 1_000_000;
    const twoDecimals = millions.toFixed(2);
    if (twoDecimals.endsWith('0')) {
      return `${millions.toFixed(1)}M`;
    }
    return `${twoDecimals}M`;
  }
  if (value >= 1_000) {
    const thousands = Math.round(value / 1_000);
    return `${thousands}K`;
  }
  return value.toLocaleString('en-US');
}

export interface ResourcePlanningMetric {
  id: ResourceKind;
  label: string;
  iconUrl: string;
  current: number;
  capacity: number;
  formattedSummary: string;
  percentage: number;
  barGradient: string;
}

export function buildResourcePlanningMetrics(
  resources: VillageResourceBalances
): ResourcePlanningMetric[] {
  const rows: Array<{
    id: ResourceKind;
    label: string;
    iconUrl: string;
    current: number;
    capacity: number;
    barGradient: string;
  }> = [
    {
      id: 'gold',
      label: 'Gold',
      iconUrl: '/images/resources/gold.png',
      current: resources.gold,
      capacity: resources.goldCapacity,
      barGradient: 'from-[#FF9E42] via-[#FFC247] to-[#FFE28A]',
    },
    {
      id: 'elixir',
      label: 'Elixir',
      iconUrl: '/images/resources/elixir.png',
      current: resources.elixir,
      capacity: resources.elixirCapacity,
      barGradient: 'from-[#B832D4] via-[#E14BE8] to-[#F06ACB]',
    },
    {
      id: 'darkElixir',
      label: 'Dark Elixir',
      iconUrl: '/images/resources/dark-elixir.png',
      current: resources.darkElixir,
      capacity: resources.darkElixirCapacity,
      barGradient: 'from-[#6D44B8] via-[#8E6AE6] to-[#A78BFA]',
    },
  ];

  return rows.map((row) => {
    const pct =
      row.capacity > 0
        ? Math.max(0, Math.min(100, Math.round((row.current / row.capacity) * 100)))
        : 0;
    return {
      id: row.id,
      label: row.label,
      iconUrl: row.iconUrl,
      current: row.current,
      capacity: row.capacity,
      formattedSummary: `${formatPlanningResourceAmount(row.current)} / ${formatPlanningResourceAmount(row.capacity)}`,
      percentage: pct,
      barGradient: row.barGradient,
    };
  });
}

export function formatDurationHours(hours: number, padDays = false): string {
  const safeHours = Math.max(0, Math.floor(hours));
  const days = Math.floor(safeHours / 24);
  const remHours = safeHours % 24;
  const dayStr = padDays ? String(days).padStart(2, '0') : String(days);
  const hourStr = padDays ? String(remHours).padStart(2, '0') : String(remHours);
  return `${dayStr}d ${hourStr}h`;
}

export function computeWarCountdown(
  startsAtIso: string,
  nowMs: number = Date.now()
): { formatted: string; remainingHours: number; isImminent: boolean } {
  const targetMs = Date.parse(startsAtIso);
  if (Number.isNaN(targetMs)) {
    return { formatted: '00d 00h', remainingHours: 0, isImminent: false };
  }
  const diffHours = Math.max(0, Math.floor((targetMs - nowMs) / (1000 * 60 * 60)));
  return {
    formatted: formatDurationHours(diffHours, true),
    remainingHours: diffHours,
    isImminent: diffHours <= 24,
  };
}

export interface BuilderAssignmentValidation {
  valid: boolean;
  reason?: string;
}

/**
 * Prevents conflicting assignments where an upgrade is already actively
 * assigned to a different builder slot.
 */
export function validateBuilderAssignment(
  builders: VillageBuilderSlot[],
  upgrades: VillageUpgradeItem[],
  builderId: string,
  upgradeId: string | null
): BuilderAssignmentValidation {
  const targetBuilder = builders.find((b) => b.id === builderId);
  if (!targetBuilder) {
    return { valid: false, reason: 'Selected builder slot was not found.' };
  }

  if (upgradeId === null) {
    return { valid: true };
  }

  const targetUpgrade = upgrades.find((u) => u.id === upgradeId);
  if (!targetUpgrade) {
    return { valid: false, reason: 'Selected upgrade item was not found.' };
  }

  const conflictingBuilder = builders.find(
    (b) => b.id !== builderId && b.status === 'Busy' && b.assignedUpgradeId === upgradeId
  );
  if (conflictingBuilder) {
    return {
      valid: false,
      reason: `${targetUpgrade.name} is already assigned to ${conflictingBuilder.name}. Release it there first to avoid conflicts.`,
    };
  }

  return { valid: true };
}

export interface ResourceShortfallSummary {
  resource: ResourceKind;
  label: string;
  available: number;
  required: number;
  capacity: number;
  shortfall: number;
}

export function computeResourceShortfalls(
  resources: VillageResourceBalances,
  upgrades: VillageUpgradeItem[]
): ResourceShortfallSummary[] {
  const planned = upgrades.filter((u) => !u.assignedBuilderId);
  const totals: Record<ResourceKind, number> = {
    gold: 0,
    elixir: 0,
    darkElixir: 0,
  };

  for (const item of planned) {
    totals[item.costResource] += item.costAmount;
  }

  const defs: Array<{
    resource: ResourceKind;
    label: string;
    available: number;
    capacity: number;
  }> = [
    {
      resource: 'gold',
      label: 'Gold',
      available: resources.gold,
      capacity: resources.goldCapacity,
    },
    {
      resource: 'elixir',
      label: 'Elixir',
      available: resources.elixir,
      capacity: resources.elixirCapacity,
    },
    {
      resource: 'darkElixir',
      label: 'Dark Elixir',
      available: resources.darkElixir,
      capacity: resources.darkElixirCapacity,
    },
  ];

  return defs.map((def) => ({
    ...def,
    required: totals[def.resource],
    shortfall: Math.max(0, totals[def.resource] - def.available),
  }));
}
