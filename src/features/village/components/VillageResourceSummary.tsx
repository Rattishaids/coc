import type { VillageIntelligenceData } from '@/features/village/types/village';

export interface VillageResourceSummaryProps {
  village: VillageIntelligenceData;
}

export function VillageResourceSummary({ village }: VillageResourceSummaryProps) {
  const thPct = Math.max(0, Math.min(100, village.townHallProgressPct));
  const busyBuilders = village.builders.filter((b) => b.status === 'Busy').length;
  const totalBuilders = village.builders.length;
  const labPct = Math.max(0, Math.min(100, village.laboratory.progressPct));

  const resourceItems = [
    {
      id: 'gold',
      label: 'Gold',
      amount: village.resources.gold,
      iconUrl: '/images/resources/gold.png',
    },
    {
      id: 'elixir',
      label: 'Elixir',
      amount: village.resources.elixir,
      iconUrl: '/images/resources/elixir.png',
    },
    {
      id: 'darkElixir',
      label: 'Dark Elixir',
      amount: village.resources.darkElixir,
      iconUrl: '/images/resources/dark-elixir.png',
    },
    {
      id: 'gems',
      label: 'Gems',
      amount: village.resources.gems,
      iconUrl: '/images/resources/gems.png',
    },
  ] as const;

  return (
    <div
      aria-label="Village resource and progression summary"
      className="grid grid-cols-1 gap-2.5 lg:grid-cols-[235px_minmax(0,1fr)_355px] lg:items-stretch"
    >
      {/* Left: Your Village TH14 Card */}
      <section
        aria-label="Your Village Summary"
        className="flex items-center gap-3 rounded-2xl border border-[#B832D4]/45 bg-gradient-to-br from-[#34124C]/94 to-[#210A33]/96 px-3.5 py-2.5 shadow-[0_10px_24px_-8px_rgba(10,4,20,0.8)]"
      >
        <img
          src="/images/buildings/town-hall.png"
          alt={`Town Hall Level ${village.townHallLevel}`}
          className="h-14 w-14 shrink-0 object-contain drop-shadow-[0_6px_12px_rgba(10,4,20,0.7)]"
        />
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-[11px] font-medium text-[#D3C0E6]">Your Village</p>
          <p className="text-xl font-extrabold tracking-tight text-[#F8F1FF] tabular-nums leading-none">
            TH {village.townHallLevel}
          </p>
          <div
            role="progressbar"
            aria-label="Town Hall upgrade completion"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={thPct}
            className="mt-1.5 h-2 w-full overflow-hidden rounded-full border border-[#F8F1FF]/10 bg-[#190D29]/90"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#B832D4] via-[#F06ACB] to-[#FFC247] transition-all duration-300"
              style={{ width: `${thPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Center: Four Resource Balances */}
      <section
        aria-label="Village Resources"
        className="grid grid-cols-2 gap-3 rounded-2xl border border-[#B832D4]/45 bg-gradient-to-br from-[#34124C]/94 to-[#210A33]/96 px-4 py-2.5 shadow-[0_10px_24px_-8px_rgba(10,4,20,0.8)] sm:grid-cols-4 sm:items-center"
      >
        {resourceItems.map((item) => (
          <div key={item.id} className="flex items-center gap-2.5 min-w-0">
            <img
              src={item.iconUrl}
              alt={item.label}
              className="h-8 w-8 shrink-0 object-contain drop-shadow-[0_4px_10px_rgba(10,4,20,0.65)]"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#D3C0E6] truncate">
                {item.label}
              </p>
              <p className="text-sm font-extrabold tabular-nums text-[#F8F1FF] sm:text-base leading-tight">
                {item.amount.toLocaleString('en-US')}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Right: Builders + Laboratory Summary */}
      <section
        aria-label="Builders and Laboratory Summary"
        className="grid grid-cols-1 gap-3 rounded-2xl border border-[#B832D4]/45 bg-gradient-to-br from-[#34124C]/94 to-[#210A33]/96 px-3.5 py-2.5 shadow-[0_10px_24px_-8px_rgba(10,4,20,0.8)] sm:grid-cols-[auto_1fr] sm:items-center"
      >
        <div className="flex items-center gap-2.5 sm:border-r sm:border-[#F8F1FF]/10 sm:pr-3">
          <img
            src="/images/resources/builder.png"
            alt="Village Builder"
            className="h-10 w-10 shrink-0 object-contain drop-shadow-[0_4px_10px_rgba(10,4,20,0.65)]"
          />
          <div>
            <p className="text-[11px] font-medium text-[#D3C0E6]">Builders</p>
            <p className="text-lg font-extrabold tabular-nums text-[#F8F1FF] leading-tight whitespace-nowrap">
              {busyBuilders} / {totalBuilders}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/images/resources/laboratory.png"
            alt="Laboratory Potion"
            className="h-10 w-9 shrink-0 object-contain drop-shadow-[0_4px_10px_rgba(10,4,20,0.65)]"
          />
          <div className="min-w-0 flex-1 space-y-0.5">
            <p className="text-[11px] font-medium text-[#D3C0E6] leading-none">
              Laboratory
            </p>
            <p className="text-xs font-bold text-[#F8F1FF] leading-tight whitespace-nowrap">
              {village.laboratory.statusLabel}
            </p>
            <div
              role="progressbar"
              aria-label="Laboratory research progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={labPct}
              className="h-1.5 w-full overflow-hidden rounded-full border border-[#F8F1FF]/10 bg-[#190D29]/90"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#B832D4] to-[#F06ACB] transition-all duration-300"
                style={{ width: `${labPct}%` }}
              />
            </div>
            <p className="text-[10.5px] font-semibold tabular-nums text-[#D3C0E6]">
              Lv. {village.laboratory.currentLevel} ({village.laboratory.remainingLabel})
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
