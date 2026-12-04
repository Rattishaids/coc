import { ArrowRight, Target } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { UpgradeCard } from '@/features/village/components/UpgradeCard';
import type { VillageUpgradeItem } from '@/features/village/types/village';

export interface UpgradePriorityPanelProps {
  upgrades: VillageUpgradeItem[];
  expandedIds: string[];
  onToggleExpand: (id: string) => void;
  onViewFullPlan: () => void;
}

export function UpgradePriorityPanel({
  upgrades,
  expandedIds,
  onToggleExpand,
  onViewFullPlan,
}: UpgradePriorityPanelProps) {
  return (
    <section
      aria-label="Next Upgrades Priority"
      className="flex h-full flex-col justify-between gap-2.5 rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] sm:p-3.5"
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E45C55]/60 bg-[#4A1432] text-[#FF7D78]">
              <Target className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg truncate">
              Next Upgrades (Priority)
            </h2>
          </div>
        </div>

        <div className="space-y-2">
          {upgrades.map((item) => (
            <UpgradeCard
              key={item.id}
              upgrade={item}
              expanded={expandedIds.includes(item.id)}
              onToggleExpand={() => onToggleExpand(item.id)}
            />
          ))}
        </div>
      </div>

      <Button
        variant="gold"
        size="lg"
        onClick={onViewFullPlan}
        className="w-full rounded-xl text-xs font-extrabold sm:text-sm shadow-[0_6px_22px_-4px_rgba(255,194,71,0.45)]"
      >
        <span>View Full Upgrade Plan</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </section>
  );
}
