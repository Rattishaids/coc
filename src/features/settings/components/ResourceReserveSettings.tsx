import { Coins } from 'lucide-react';
import type { ResourceReserveConfig } from '@/features/settings/types/settings';
import { validateSpendingLimit } from '@/features/settings/utils/settingsUtils';

export interface ResourceReserveSettingsProps {
  reserves: ResourceReserveConfig;
  onChange: (patch: Partial<ResourceReserveConfig>) => void;
}

export function ResourceReserveSettings({ reserves, onChange }: ResourceReserveSettingsProps) {
  return (
    <section
      aria-label="Resource Reserve Settings"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3"
    >
      <div className="flex items-center gap-2 pb-1">
        <Coins className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
        <div>
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            Resource Reserve Settings
          </h2>
          <p className="text-xs text-[#D3C0E6]">Keep minimum resources in reserve</p>
        </div>
      </div>

      <div className="space-y-3">
        {/* Gold Reserve */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <img src="/images/resources/gold.png" alt="" className="h-6 w-6 shrink-0 object-contain" />
            <span className="text-xs font-bold text-[#F8F1FF] truncate">Gold Reserve</span>
          </div>
          <input
            type="number"
            min={0}
            step={50000}
            value={reserves.goldReserve}
            onChange={(e) => onChange({ goldReserve: validateSpendingLimit(Number(e.target.value)) })}
            className="w-32 rounded-lg border border-[#B832D4]/55 bg-[#1B092B] px-3 py-1.5 text-xs font-extrabold tabular-nums text-[#FFC247] text-right"
          />
        </div>

        {/* Elixir Reserve */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <img src="/images/resources/elixir.png" alt="" className="h-6 w-6 shrink-0 object-contain" />
            <span className="text-xs font-bold text-[#F8F1FF] truncate">Elixir Reserve</span>
          </div>
          <input
            type="number"
            min={0}
            step={50000}
            value={reserves.elixirReserve}
            onChange={(e) => onChange({ elixirReserve: validateSpendingLimit(Number(e.target.value)) })}
            className="w-32 rounded-lg border border-[#B832D4]/55 bg-[#1B092B] px-3 py-1.5 text-xs font-extrabold tabular-nums text-[#F06ACB] text-right"
          />
        </div>

        {/* Dark Elixir Reserve */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <img src="/images/resources/dark-elixir.png" alt="" className="h-6 w-6 shrink-0 object-contain" />
            <span className="text-xs font-bold text-[#F8F1FF] truncate">Dark Elixir Reserve</span>
          </div>
          <input
            type="number"
            min={0}
            step={5000}
            value={reserves.darkElixirReserve}
            onChange={(e) => onChange({ darkElixirReserve: validateSpendingLimit(Number(e.target.value)) })}
            className="w-32 rounded-lg border border-[#B832D4]/55 bg-[#1B092B] px-3 py-1.5 text-xs font-extrabold tabular-nums text-[#A78BFA] text-right"
          />
        </div>
      </div>
    </section>
  );
}
