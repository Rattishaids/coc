import { AlertTriangle, FlaskConical, ShieldCheck, Swords } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { EmptyState } from '@/components/ui/EmptyState';
import { BuilderAllocationPanel } from '@/features/village/components/BuilderAllocationPanel';
import { LaboratoryResearchCard } from '@/features/village/components/LaboratoryResearchCard';
import { ResourcePlanningPanel } from '@/features/village/components/ResourcePlanningPanel';
import { UpgradeCard } from '@/features/village/components/UpgradeCard';
import { UpgradeTimeline } from '@/features/village/components/UpgradeTimeline';
import { WarAwarenessCard } from '@/features/village/components/WarAwarenessCard';
import type {
  VillageIntelligenceData,
  VillagePriorityLevel,
  VillageUpgradeItem,
} from '@/features/village/types/village';
import {
  computeResourceShortfalls,
  formatPlanningResourceAmount,
} from '@/features/village/utils/villageMetrics';
import { cn } from '@/utils/cn';

const PRIORITY_FILTERS: ReadonlyArray<'All' | VillagePriorityLevel> = [
  'All',
  'High',
  'Medium',
  'Low',
];

export interface UpgradePlanTabProps {
  upgrades: VillageUpgradeItem[];
  allUpgradesCount: number;
  priorityFilter: 'All' | VillagePriorityLevel;
  onChangePriorityFilter: (filter: 'All' | VillagePriorityLevel) => void;
  expandedUpgradeIds: string[];
  onToggleUpgradeExpand: (id: string) => void;
  warAwareness: VillageIntelligenceData['warAwareness'];
  onGoToBuilders: () => void;
}

export function UpgradePlanTab({
  upgrades,
  allUpgradesCount,
  priorityFilter,
  onChangePriorityFilter,
  expandedUpgradeIds,
  onToggleUpgradeExpand,
  warAwareness,
  onGoToBuilders,
}: UpgradePlanTabProps) {
  return (
    <div
      id="village-panel-upgrade-plan"
      role="tabpanel"
      aria-labelledby="village-tab-upgrade-plan"
      className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]"
    >
      <section className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#F8F1FF]">
              Full Prioritized Upgrade Plan ({allUpgradesCount} Items)
            </h2>
            <p className="text-xs text-[#D3C0E6]">
              Costs, estimated durations, conflict warnings, and builder assignments (Mock Demo)
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-xl border border-[#B832D4]/40 bg-[#1B092B]/85 p-1">
            {PRIORITY_FILTERS.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => onChangePriorityFilter(level)}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer',
                  priorityFilter === level
                    ? 'bg-[#B832D4] text-[#F8F1FF]'
                    : 'text-[#D3C0E6] hover:text-[#F8F1FF]'
                )}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {upgrades.length === 0 ? (
          <EmptyState
            title="No Upgrades Match Filter"
            description="Adjust the priority filter above to inspect all queued TH14 upgrades."
            actionLabel="Show All Priorities"
            onAction={() => onChangePriorityFilter('All')}
          />
        ) : (
          <div className="space-y-2">
            {upgrades.map((item) => (
              <div key={item.id} className="space-y-1">
                <UpgradeCard
                  upgrade={item}
                  expanded={expandedUpgradeIds.includes(item.id)}
                  onToggleExpand={() => onToggleUpgradeExpand(item.id)}
                />
                {item.conflictNote ? (
                  <p className="flex items-center gap-1.5 px-3 text-[11px] font-medium text-[#FFE28A]">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#FFC247]" aria-hidden="true" />
                    <span>War Schedule Note: {item.conflictNote}</span>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="space-y-3">
        <WarAwarenessCard warAwareness={warAwareness} />

        <section className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 space-y-2.5">
          <div className="flex items-center gap-2">
            <Swords className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
            <h3 className="text-base font-bold text-[#F8F1FF]">
              War-Aware Scheduling Rules
            </h3>
          </div>
          <ul className="space-y-1.5 text-xs text-[#D3C0E6] list-disc pl-4">
            <li>Hero upgrades finish or pause before Clan War League critical rounds.</li>
            <li>Stagger multi-day core defenses (Inferno Towers & Scattershots) to avoid double downtime.</li>
            <li>Keep 1 builder free during high loot windows for instant wall upgrades.</li>
          </ul>
          <button
            type="button"
            onClick={onGoToBuilders}
            className="mt-2 inline-flex items-center rounded-xl border border-[#FFC247]/55 bg-[#481B59] px-3 py-1.5 text-xs font-bold text-[#FFC247] hover:bg-[#5E2475] cursor-pointer"
          >
            Open Builder Plan & Assignments →
          </button>
        </section>
      </div>
    </div>
  );
}

export interface BuilderPlanTabProps {
  village: VillageIntelligenceData;
  onAssignBuilder: (payload: {
    builderId: string;
    upgradeId: string | null;
  }) => Promise<unknown>;
  isUpdatingBuilder: boolean;
}

export function BuilderPlanTab({
  village,
  onAssignBuilder,
  isUpdatingBuilder,
}: BuilderPlanTabProps) {
  return (
    <div
      id="village-panel-builder-plan"
      role="tabpanel"
      aria-labelledby="village-tab-builder-plan"
      className="space-y-3"
    >
      <BuilderAllocationPanel
        builders={village.builders}
        upgrades={village.upgrades}
        onAssignBuilder={onAssignBuilder}
        isUpdating={isUpdatingBuilder}
      />
      <UpgradeTimeline builders={village.builders} warAwareness={village.warAwareness} />
    </div>
  );
}

export interface ResearchTabProps {
  laboratory: VillageIntelligenceData['laboratory'];
  detailsOpen: boolean;
  onToggleDetails: () => void;
}

export function ResearchTab({
  laboratory,
  detailsOpen,
  onToggleDetails,
}: ResearchTabProps) {
  return (
    <div
      id="village-panel-research"
      role="tabpanel"
      aria-labelledby="village-tab-research"
      className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]"
    >
      <div className="space-y-3">
        <LaboratoryResearchCard
          laboratory={laboratory}
          detailsOpen={detailsOpen}
          onToggleDetails={onToggleDetails}
        />

        <div className="rounded-2xl border border-[#A78BFA]/40 bg-[#260E3C]/90 p-3.5 text-xs text-[#D3C0E6] flex items-start gap-2.5">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#43C7D9] mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-[#F8F1FF]">Planning Scope Notice:</strong>{' '}
            CLANVYRE displays recommended Laboratory upgrades for your review and does not modify your live in-game Laboratory queue.
          </p>
        </div>
      </div>

      <section className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-[#F06ACB]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#F8F1FF]">
              Suggested Next Laboratory Queue
            </h2>
          </div>
          <span className="rounded-md border border-[#A78BFA]/35 bg-[#321344]/85 px-2 py-0.5 text-[10px] font-semibold text-[#C7B5FD]">
            Mock Demo
          </span>
        </div>

        <div className="space-y-2.5">
          {laboratory.suggestedNext.map((item, idx) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-2 rounded-xl border border-[#B832D4]/30 bg-[#1F0A32]/85 p-3 sm:flex-row sm:items-center"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#481B59] text-[11px] font-extrabold text-[#FFC247]">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-bold text-[#F8F1FF]">
                    {item.troopName} (Lv. {item.currentLevel} → {item.targetLevel})
                  </span>
                </div>
                <p className="text-xs text-[#D3C0E6] pl-7">{item.reason}</p>
              </div>

              <div className="flex items-center gap-2 pl-7 sm:pl-0 shrink-0">
                <span className="text-xs font-bold tabular-nums text-[#E2D2F2]">
                  {formatPlanningResourceAmount(item.costAmount)}{' '}
                  {item.costResource === 'elixir' ? 'Elixir' : 'Dark Elixir'} ·{' '}
                  {item.durationLabel}
                </span>
                <span
                  className={cn(
                    'rounded-md px-2 py-0.5 text-[10.5px] font-extrabold',
                    item.priority === 'High'
                      ? 'bg-[#E45C55] text-[#F8F1FF]'
                      : 'bg-[#F09A3E] text-[#190D29]'
                  )}
                >
                  {item.priority}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export interface ResourcesTabProps {
  village: VillageIntelligenceData;
}

export function ResourcesTab({ village }: ResourcesTabProps) {
  const shortfalls = computeResourceShortfalls(village.resources, village.upgrades);

  const chartData = shortfalls.map((item) => ({
    name: item.label,
    Available:
      item.resource === 'darkElixir'
        ? Number((item.available / 1_000).toFixed(1))
        : Number((item.available / 1_000_000).toFixed(2)),
    Capacity:
      item.resource === 'darkElixir'
        ? Number((item.capacity / 1_000).toFixed(1))
        : Number((item.capacity / 1_000_000).toFixed(2)),
    PlannedCost:
      item.resource === 'darkElixir'
        ? Number((item.required / 1_000).toFixed(1))
        : Number((item.required / 1_000_000).toFixed(2)),
    unit: item.resource === 'darkElixir' ? 'K' : 'M',
  }));

  return (
    <div
      id="village-panel-resources"
      role="tabpanel"
      aria-labelledby="village-tab-resources"
      className="space-y-3"
    >
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <ResourcePlanningPanel resources={village.resources} />

        <section className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
                Storage Capacity vs Planned Upgrade Demand
              </h2>
              <p className="text-xs text-[#D3C0E6]">
                Gold & Elixir shown in Millions (M); Dark Elixir shown in Thousands (K)
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFC247]/40 bg-[#1B092B]/80 px-2.5 py-1 text-xs font-extrabold text-[#FFC247] tabular-nums">
              <img src="/images/resources/gems.png" alt="" className="h-4 w-4 object-contain" />
              Gems: {village.resources.gems.toLocaleString('en-US')}
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(248, 241, 255, 0.12)" />
                <XAxis dataKey="name" stroke="#D3C0E6" fontSize={12} />
                <YAxis stroke="#D3C0E6" fontSize={12} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#190D29',
                    borderColor: '#B832D4',
                    borderRadius: '12px',
                    color: '#F8F1FF',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', color: '#E2D2F2' }} />
                <Bar dataKey="Available" name="Available" fill="#49B77A" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Capacity" name="Max Capacity" fill="#B832D4" radius={[6, 6, 0, 0]} />
                <Bar dataKey="PlannedCost" name="Queued Cost" fill="#FFC247" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Resource Shortfall Breakdown */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {shortfalls.map((item) => (
          <div
            key={item.resource}
            className="rounded-2xl border border-[#B832D4]/40 bg-[#230B36]/90 p-3.5 space-y-1"
          >
            <p className="text-xs font-bold text-[#D3C0E6]">{item.label} Upgrade Balance</p>
            <p className="text-sm font-extrabold text-[#F8F1FF] tabular-nums">
              Queued Cost: {formatPlanningResourceAmount(item.required)}
            </p>
            <p
              className={cn(
                'text-xs font-bold tabular-nums',
                item.shortfall > 0 ? 'text-[#FFC247]' : 'text-[#7AE0A6]'
              )}
            >
              {item.shortfall > 0
                ? `Shortfall: ${formatPlanningResourceAmount(item.shortfall)} needed`
                : 'Covered by current storage'}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
