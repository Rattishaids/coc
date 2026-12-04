import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { clampCanvasZoom, ZOOM_STEP } from '@/features/battle/utils/coordinateMapper';
import { VillageCanvas } from '@/features/village/components/VillageCanvas';
import type {
  VillageBuildingMarker,
  VillageIntelligenceData,
  VillageViewMode,
} from '@/features/village/types/village';

const VIEW_MODES: ReadonlyArray<{ value: VillageViewMode; label: string }> = [
  { value: 'standard', label: 'Change View' },
  { value: 'defense', label: 'Defense Focus' },
  { value: 'resource', label: 'Resource Focus' },
  { value: 'upgrades', label: 'Upgrade Targets' },
];

export interface VillageLayoutPanelProps {
  village: VillageIntelligenceData;
  viewMode: VillageViewMode;
  onChangeViewMode: (mode: VillageViewMode) => void;
  selectedBuildingId: string | null;
  hoveredBuildingId: string | null;
  activeBuilding: VillageBuildingMarker | null;
  onSelectBuilding: (id: string | null) => void;
  onHoverBuilding: (id: string | null) => void;
}

export function VillageLayoutPanel({
  village,
  viewMode,
  onChangeViewMode,
  selectedBuildingId,
  hoveredBuildingId,
  activeBuilding,
  onSelectBuilding,
  onHoverBuilding,
}: VillageLayoutPanelProps) {
  const [zoom, setZoom] = React.useState(1);
  const [pan, setPan] = React.useState({ x: 0, y: 0 });

  const handleZoomIn = () => setZoom((z) => clampCanvasZoom(z + ZOOM_STEP));
  const handleZoomOut = () => setZoom((z) => clampCanvasZoom(z - ZOOM_STEP));
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <section
      aria-label="Your Village Current Layout"
      className="flex h-full flex-col rounded-2xl border-[1.5px] border-[#B832D4]/55 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_0_28px_-6px_rgba(184,50,212,0.45)] sm:p-3.5"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src="/images/village/village-castle-icon.png"
            alt=""
            className="h-6 w-6 shrink-0 object-contain"
          />
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg truncate">
            Your Village (Current Layout)
          </h2>
        </div>

        <div className="relative shrink-0">
          <select
            id="village-view-mode"
            aria-label="Change View"
            value={viewMode}
            onChange={(e) => onChangeViewMode(e.target.value as VillageViewMode)}
            className="appearance-none rounded-lg border border-[#B832D4]/55 bg-[#2A0E42]/95 py-1.5 pl-3 pr-7 text-xs font-semibold text-[#F8F1FF] transition-colors hover:border-[#F06ACB] focus:border-[#FFC247] focus:outline-none cursor-pointer"
          >
            {VIEW_MODES.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-[#190D29] text-[#F8F1FF]">
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D3C0E6]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Interactive Konva Village Layout */}
      <VillageCanvas
        villageImageUrl={village.villageImageUrl}
        referenceWidth={village.referenceWidth}
        referenceHeight={village.referenceHeight}
        markers={village.buildingMarkers}
        viewMode={viewMode}
        zoom={zoom}
        pan={pan}
        selectedBuildingId={selectedBuildingId}
        hoveredBuildingId={hoveredBuildingId}
        activeBuilding={activeBuilding}
        onPanChange={setPan}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onResetView={handleReset}
        onSelectBuilding={onSelectBuilding}
        onHoverBuilding={onHoverBuilding}
      />
    </section>
  );
}
