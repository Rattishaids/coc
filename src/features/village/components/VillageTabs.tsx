import { ArrowUp, Home } from 'lucide-react';
import type { VillageTabId } from '@/features/village/types/village';
import { cn } from '@/utils/cn';

const VILLAGE_TABS: ReadonlyArray<{
  id: VillageTabId;
  label: string;
  kind: 'home' | 'arrow' | 'img';
  imgSrc?: string;
}> = [
  { id: 'overview', label: 'Overview', kind: 'home' },
  { id: 'upgrade-plan', label: 'Upgrade Plan', kind: 'arrow' },
  { id: 'builder-plan', label: 'Builder Plan', kind: 'img', imgSrc: '/images/village/builder-portrait.png' },
  { id: 'research', label: 'Research', kind: 'img', imgSrc: '/images/resources/laboratory.png' },
  { id: 'resources', label: 'Resources', kind: 'img', imgSrc: '/images/resources/gold.png' },
];

export interface VillageTabsProps {
  activeTab: VillageTabId;
  onSelectTab: (tab: VillageTabId) => void;
}

export function VillageTabs({ activeTab, onSelectTab }: VillageTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Village Intelligence sections"
      className="flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-[#B832D4]/45 bg-[#2A0E42]/85 p-1 shadow-[0_8px_22px_rgba(10,4,20,0.55)] backdrop-blur-md no-scrollbar"
    >
      {VILLAGE_TABS.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`village-tab-${tab.id}`}
            aria-selected={isActive}
            aria-controls={`village-panel-${tab.id}`}
            onClick={() => onSelectTab(tab.id)}
            className={cn(
              'inline-flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11.5px] font-bold transition-all duration-150 whitespace-nowrap cursor-pointer',
              isActive
                ? 'border border-[#F06ACB]/85 bg-gradient-to-r from-[#D93DF2] via-[#B832D4] to-[#6E1A9E] text-[#F8F1FF] shadow-[0_0_16px_rgba(216,61,242,0.55)]'
                : 'border border-transparent text-[#DDD0EC] hover:border-[#B832D4]/40 hover:bg-[#3B1554]/70 hover:text-[#F8F1FF]'
            )}
          >
            {tab.kind === 'home' ? (
              <Home
                className={cn(
                  'h-3.5 w-3.5 shrink-0',
                  isActive ? 'text-[#FFC247]' : 'text-[#D3C0E6]'
                )}
                aria-hidden="true"
              />
            ) : tab.kind === 'arrow' ? (
              <ArrowUp
                className={cn(
                  'h-3.5 w-3.5 shrink-0',
                  isActive ? 'text-[#FFC247]' : 'text-[#D3C0E6]'
                )}
                aria-hidden="true"
              />
            ) : (
              <img
                src={tab.imgSrc}
                alt=""
                className="h-4 w-4 shrink-0 rounded-sm object-contain"
              />
            )}
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
