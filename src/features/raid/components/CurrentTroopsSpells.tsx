import { Swords } from 'lucide-react';
import type { TroopQuantityItem } from '@/features/raid/types/raid';

export interface CurrentTroopsSpellsProps {
  items: TroopQuantityItem[];
}

export function CurrentTroopsSpells({ items }: CurrentTroopsSpellsProps) {
  return (
    <section
      aria-label="Current Troops & Spells"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3"
    >
      <div className="flex items-center gap-2">
        <Swords className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
        <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
          Current Troops & Spells
        </h2>
      </div>

      <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-8">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center justify-between gap-1.5 rounded-xl border border-[#B832D4]/35 bg-[#1F0A32]/90 p-2.5 shadow-md"
          >
            <div className="relative flex h-12 w-12 items-center justify-center rounded-lg bg-[#2D0D42]">
              <img
                src={item.iconUrl}
                alt={item.name}
                className="h-10 w-10 object-contain drop-shadow"
              />
            </div>
            <span className="text-xs font-extrabold tabular-nums text-[#FFC247]">
              x{item.count}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
