import { Box, Eye, Flame, Navigation, ShieldAlert, Sparkles, Target } from 'lucide-react';
import type { BattleAnnotationLayers } from '@/features/battle/types/battle';
import { cn } from '@/utils/cn';

export interface BattlefieldToolbarProps {
  layers: BattleAnnotationLayers;
  onToggleLayer: (key: keyof BattleAnnotationLayers) => void;
}

const LAYER_CONTROLS: Array<{
  key: keyof BattleAnnotationLayers;
  label: string;
  activeClass: string;
  Icon: typeof ShieldAlert;
}> = [
  {
    key: 'highThreat',
    label: 'Threats',
    activeClass: 'border-[#E45C55]/70 bg-[#E45C55]/25 text-[#FFD5D2]',
    Icon: ShieldAlert,
  },
  {
    key: 'funnelZones',
    label: 'Funnel',
    activeClass: 'border-[#B832D4]/75 bg-[#B832D4]/30 text-[#F4D0FF]',
    Icon: Target,
  },
  {
    key: 'attackPaths',
    label: 'Entry',
    activeClass: 'border-[#49B77A]/75 bg-[#49B77A]/25 text-[#B4F5CE]',
    Icon: Navigation,
  },
  {
    key: 'spellZones',
    label: 'Spells',
    activeClass: 'border-[#43C7D9]/75 bg-[#43C7D9]/25 text-[#BDF5FC]',
    Icon: Sparkles,
  },
  {
    key: 'suspectedTraps',
    label: 'Traps',
    activeClass: 'border-[#FFC247]/75 bg-[#FFC247]/20 text-[#FFE5A3]',
    Icon: Flame,
  },
  {
    key: 'buildingBoxes',
    label: 'Boxes',
    activeClass: 'border-[#A78BFA]/75 bg-[#A78BFA]/25 text-[#E0D6FF]',
    Icon: Box,
  },
];

export function BattlefieldToolbar({
  layers,
  onToggleLayer,
}: BattlefieldToolbarProps) {
  return (
    <div
      role="toolbar"
      aria-label="Battlefield tactical annotation layers"
      className="flex flex-wrap items-center gap-1.5"
    >
      <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-[#B89FD4] mr-0.5">
        <Eye className="h-3.5 w-3.5 text-[#FFC247]" aria-hidden="true" />
        Layers:
      </span>
      {LAYER_CONTROLS.map(({ key, label, activeClass, Icon }) => {
        const active = layers[key];
        return (
          <button
            key={key}
            type="button"
            aria-pressed={active}
            onClick={() => onToggleLayer(key)}
            className={cn(
              'inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap',
              active
                ? activeClass
                : 'border-[#F8F1FF]/12 bg-[#1B092B]/70 text-[#9F86BA] hover:border-[#F8F1FF]/30 hover:text-[#F8F1FF]'
            )}
          >
            <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
