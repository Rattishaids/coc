import { AlertTriangle, Navigation } from 'lucide-react';
import type { BattleAnnotationLayers } from '@/features/battle/types/battle';
import { cn } from '@/utils/cn';

export interface BattlefieldLegendProps {
  layers: BattleAnnotationLayers;
  onToggleLayer: (key: keyof BattleAnnotationLayers) => void;
}

export function BattlefieldLegend({
  layers,
  onToggleLayer,
}: BattlefieldLegendProps) {
  return (
    <div
      aria-label="Battlefield overlay legend"
      className="flex flex-wrap items-center justify-between gap-2 pt-2.5 text-xs"
    >
      <button
        type="button"
        onClick={() => onToggleLayer('highThreat')}
        aria-pressed={layers.highThreat}
        className={cn(
          'inline-flex items-center gap-1.5 font-semibold transition-opacity cursor-pointer',
          layers.highThreat ? 'text-[#F8F1FF]' : 'text-[#9F86BA] opacity-55'
        )}
      >
        <AlertTriangle className="h-3.5 w-3.5 text-[#E45C55] fill-[#E45C55]/25 shrink-0" aria-hidden="true" />
        <span>High Threat Defense</span>
      </button>

      <button
        type="button"
        onClick={() => onToggleLayer('funnelZones')}
        aria-pressed={layers.funnelZones}
        className={cn(
          'inline-flex items-center gap-1.5 font-semibold transition-opacity cursor-pointer',
          layers.funnelZones ? 'text-[#F8F1FF]' : 'text-[#9F86BA] opacity-55'
        )}
      >
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 rounded-[4px] border border-dashed border-[#D93DF2] bg-[#B832D4]/30 shrink-0"
        />
        <span>Funnel Zone</span>
      </button>

      <button
        type="button"
        onClick={() => onToggleLayer('attackPaths')}
        aria-pressed={layers.attackPaths}
        className={cn(
          'inline-flex items-center gap-1.5 font-semibold transition-opacity cursor-pointer',
          layers.attackPaths ? 'text-[#F8F1FF]' : 'text-[#9F86BA] opacity-55'
        )}
      >
        <Navigation className="h-3.5 w-3.5 text-[#65E84D] fill-[#65E84D] shrink-0 rotate-45" aria-hidden="true" />
        <span>Attack Path</span>
      </button>

      <button
        type="button"
        onClick={() => onToggleLayer('spellZones')}
        aria-pressed={layers.spellZones}
        className={cn(
          'inline-flex items-center gap-1.5 font-semibold transition-opacity cursor-pointer',
          layers.spellZones ? 'text-[#F8F1FF]' : 'text-[#9F86BA] opacity-55'
        )}
      >
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 rounded-full border-2 border-dotted border-[#43C7D9] bg-[#43C7D9]/25 shrink-0"
        />
        <span>Spell Zone</span>
      </button>

      <button
        type="button"
        onClick={() => onToggleLayer('suspectedTraps')}
        aria-pressed={layers.suspectedTraps}
        className={cn(
          'inline-flex items-center gap-1.5 font-semibold transition-opacity cursor-pointer',
          layers.suspectedTraps ? 'text-[#F8F1FF]' : 'text-[#9F86BA] opacity-55'
        )}
      >
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 rounded-[4px] border border-dashed border-[#FFC247] bg-[#FFC247]/20 shrink-0"
        />
        <span>Suspected Trap</span>
      </button>
    </div>
  );
}
