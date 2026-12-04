import { Bot } from 'lucide-react';
import type { AiSpendingLimitsConfig } from '@/features/settings/types/settings';
import { validateSpendingLimit } from '@/features/settings/utils/settingsUtils';

export interface AiSpendingLimitsProps {
  limits: AiSpendingLimitsConfig;
  onChange: (patch: Partial<AiSpendingLimitsConfig>) => void;
}

export function AiSpendingLimits({ limits, onChange }: AiSpendingLimitsProps) {
  return (
    <section
      aria-label="AI Spending Limits"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3"
    >
      <div className="flex items-center gap-2 pb-1">
        <Bot className="h-5 w-5 text-[#43C7D9]" aria-hidden="true" />
        <div>
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            AI Spending Limits
          </h2>
          <p className="text-xs text-[#D3C0E6]">Control AI resource usage</p>
        </div>
      </div>

      <div className="space-y-3">
        {/* Max Gold Spend */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <img src="/images/resources/gold.png" alt="" className="h-6 w-6 shrink-0 object-contain" />
            <span className="text-xs font-bold text-[#F8F1FF] truncate">Max Gold Spend</span>
          </div>
          <input
            type="number"
            min={0}
            step={100000}
            value={limits.maxGoldSpend}
            onChange={(e) => onChange({ maxGoldSpend: validateSpendingLimit(Number(e.target.value)) })}
            className="w-32 rounded-lg border border-[#B832D4]/55 bg-[#1B092B] px-3 py-1.5 text-xs font-extrabold tabular-nums text-[#FFC247] text-right"
          />
        </div>

        {/* Max Elixir Spend */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <img src="/images/resources/elixir.png" alt="" className="h-6 w-6 shrink-0 object-contain" />
            <span className="text-xs font-bold text-[#F8F1FF] truncate">Max Elixir Spend</span>
          </div>
          <input
            type="number"
            min={0}
            step={100000}
            value={limits.maxElixirSpend}
            onChange={(e) => onChange({ maxElixirSpend: validateSpendingLimit(Number(e.target.value)) })}
            className="w-32 rounded-lg border border-[#B832D4]/55 bg-[#1B092B] px-3 py-1.5 text-xs font-extrabold tabular-nums text-[#F06ACB] text-right"
          />
        </div>

        {/* Max Dark Elixir Spend */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <img src="/images/resources/dark-elixir.png" alt="" className="h-6 w-6 shrink-0 object-contain" />
            <span className="text-xs font-bold text-[#F8F1FF] truncate">Max Dark Elixir Spend</span>
          </div>
          <input
            type="number"
            min={0}
            step={10000}
            value={limits.maxDarkElixirSpend}
            onChange={(e) => onChange({ maxDarkElixirSpend: validateSpendingLimit(Number(e.target.value)) })}
            className="w-32 rounded-lg border border-[#B832D4]/55 bg-[#1B092B] px-3 py-1.5 text-xs font-extrabold tabular-nums text-[#A78BFA] text-right"
          />
        </div>
      </div>
    </section>
  );
}
