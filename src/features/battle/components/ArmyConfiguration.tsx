import * as React from 'react';
import { ChevronDown, ChevronRight, Minus, Plus } from 'lucide-react';
import type { TroopSlot } from '@/features/battle/types/battle';
import { cn } from '@/utils/cn';

export interface ArmyConfigurationProps {
  troops: TroopSlot[];
  armyError: string | null;
  onAdjustQuantity: (troopId: string, delta: number) => void;
}

export function ArmyConfiguration({
  troops,
  armyError,
  onAdjustQuantity,
}: ArmyConfigurationProps) {
  const [expanded, setExpanded] = React.useState(false);

  const primaryTroops = troops.filter((t) => t.category === 'troop');
  const heroAndSpellSlots = troops.filter((t) => t.category !== 'troop');
  const totalHousing = primaryTroops.reduce(
    (sum, t) => sum + t.quantity * t.housingSpace,
    0
  );

  return (
    <section aria-label="Army Configuration" className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#D93DF2] to-[#9822B8] text-xs font-extrabold text-[#F8F1FF] shadow-[0_0_10px_rgba(216,61,242,0.5)]">
            2
          </span>
          <h2 className="text-sm font-bold text-[#F8F1FF] tracking-tight">
            Army Configuration
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label={
            expanded
              ? 'Collapse army, hero, and spell controls'
              : 'Expand army, hero, and spell controls'
          }
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-transparent text-[#D3C0E6] transition-colors hover:border-[#B832D4]/40 hover:bg-[#321344] hover:text-[#F8F1FF] cursor-pointer"
        >
          {expanded ? (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Compact 4-Troop Row Matching Reference */}
      <div className="grid grid-cols-4 gap-1.5">
        {primaryTroops.map((troop) => (
          <div
            key={troop.id}
            className="flex flex-col items-center rounded-xl border border-[#B832D4]/35 bg-[#1D092E]/85 px-0.5 py-1 text-center"
          >
            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-label={`${troop.name} x${troop.quantity} — edit quantity`}
              className="group relative overflow-hidden rounded-lg border border-[#F8F1FF]/20 cursor-pointer"
            >
              <img
                src={troop.iconUrl}
                alt={troop.name}
                className="h-9 w-9 object-cover transition-transform duration-150 group-hover:scale-105"
              />
            </button>

            <div className="mt-1 flex items-center justify-center gap-0.5">
              <button
                type="button"
                onClick={() => onAdjustQuantity(troop.id, -1)}
                disabled={troop.quantity <= 0}
                aria-label={`Decrease ${troop.name}`}
                className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded bg-[#321344] text-[#D3C0E6] hover:bg-[#481B59] hover:text-[#F8F1FF] disabled:opacity-40 cursor-pointer"
              >
                <Minus className="h-2 w-2" aria-hidden="true" />
              </button>
              <span className="min-w-[19px] text-center text-[10.5px] font-extrabold tabular-nums leading-none text-[#F8F1FF]">
                x{troop.quantity}
              </span>
              <button
                type="button"
                onClick={() => onAdjustQuantity(troop.id, 1)}
                disabled={troop.quantity >= troop.maxQuantity}
                aria-label={`Increase ${troop.name}`}
                className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded bg-[#321344] text-[#D3C0E6] hover:bg-[#481B59] hover:text-[#F8F1FF] disabled:opacity-40 cursor-pointer"
              >
                <Plus className="h-2 w-2" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Expandable Full Army, Heroes & Spells Editor */}
      {expanded ? (
        <div className="space-y-2 rounded-xl border border-[#B832D4]/40 bg-[#1B092B]/90 p-2.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#D3C0E6]">
            <span>Heroes & Spells</span>
            <span className="tabular-nums text-[#FFC247]">
              Troop Space: {totalHousing}
            </span>
          </div>

          <div className="space-y-1.5">
            {heroAndSpellSlots.map((slot) => (
              <div
                key={slot.id}
                className={cn(
                  'flex items-center justify-between gap-2 rounded-lg border border-[#F8F1FF]/10 bg-[#2A0F3F]/80 px-2 py-1.5'
                )}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src={slot.iconUrl}
                    alt=""
                    className="h-6 w-6 shrink-0 rounded-md object-cover border border-[#FFC247]/40"
                  />
                  <span className="text-xs font-semibold text-[#F8F1FF] truncate">
                    {slot.name}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onAdjustQuantity(slot.id, -1)}
                    disabled={slot.quantity <= 0}
                    aria-label={`Decrease ${slot.name}`}
                    className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#3B1554] text-[#F8F1FF] hover:bg-[#B832D4] disabled:opacity-40 cursor-pointer"
                  >
                    <Minus className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <span className="min-w-[20px] text-center text-xs font-extrabold tabular-nums text-[#FFC247]">
                    {slot.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAdjustQuantity(slot.id, 1)}
                    disabled={slot.quantity >= slot.maxQuantity}
                    aria-label={`Increase ${slot.name}`}
                    className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#3B1554] text-[#F8F1FF] hover:bg-[#B832D4] disabled:opacity-40 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {armyError ? (
        <p
          role="alert"
          className="rounded-lg border border-[#E45C55]/50 bg-[#E45C55]/15 px-2.5 py-1.5 text-[11px] font-medium text-[#F69893]"
        >
          {armyError}
        </p>
      ) : null}
    </section>
  );
}
