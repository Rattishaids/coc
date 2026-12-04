import * as React from 'react';
import {
  Group,
  Image as KonvaImage,
  Label,
  Layer,
  Rect,
  Stage,
  Tag,
  Text,
} from 'react-konva';
import { Maximize2, Minus, Plus, X } from 'lucide-react';
import { computeFitTransform } from '@/features/battle/utils/coordinateMapper';
import type {
  VillageBuildingMarker,
  VillageViewMode,
} from '@/features/village/types/village';

function useVillageImage(src: string): HTMLImageElement | null {
  const [image, setImage] = React.useState<HTMLImageElement | null>(null);

  React.useEffect(() => {
    if (!src) {
      setImage(null);
      return;
    }
    let cancelled = false;
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!cancelled) setImage(img);
    };
    img.onerror = () => {
      if (!cancelled) setImage(null);
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  return image;
}

function isMarkerEmphasized(
  marker: VillageBuildingMarker,
  viewMode: VillageViewMode
): boolean {
  if (viewMode === 'standard') return false;
  if (viewMode === 'defense') {
    return marker.category === 'defense' || marker.category === 'town_hall';
  }
  if (viewMode === 'resource') {
    return marker.category === 'resource' || marker.category === 'laboratory';
  }
  return Boolean(marker.upgradePriority);
}

function getShortBuildingLabel(marker: VillageBuildingMarker): string {
  if (marker.category === 'town_hall') return `TH ${marker.currentLevel}`;
  if (marker.name.includes('Inferno')) return `Inferno Lv.${marker.currentLevel}`;
  if (marker.name.includes('X-Bow')) return `X-Bow Lv.${marker.currentLevel}`;
  if (marker.name.includes('Archer Queen')) return `Queen Lv.${marker.currentLevel}`;
  if (marker.name.includes('Elixir')) return `Elixir Lv.${marker.currentLevel}`;
  if (marker.name.includes('Gold')) return `Gold Lv.${marker.currentLevel}`;
  if (marker.category === 'laboratory') return `Lab Lv.${marker.currentLevel}`;
  return `${marker.name.split(' ')[0]} Lv.${marker.currentLevel}`;
}

function getMarkerColors(
  marker: VillageBuildingMarker,
  viewMode: VillageViewMode,
  active: boolean
): { stroke: string; fill: string } {
  if (active) {
    return { stroke: '#FFC247', fill: 'rgba(255, 194, 71, 0.24)' };
  }
  if (viewMode === 'defense') {
    return { stroke: '#E45C55', fill: 'rgba(228, 92, 85, 0.18)' };
  }
  if (viewMode === 'resource') {
    return { stroke: '#43C7D9', fill: 'rgba(67, 199, 217, 0.18)' };
  }
  if (viewMode === 'upgrades') {
    return marker.upgradePriority === 'High'
      ? { stroke: '#F06ACB', fill: 'rgba(240, 106, 203, 0.22)' }
      : { stroke: '#FFC247', fill: 'rgba(255, 194, 71, 0.2)' };
  }
  return { stroke: 'rgba(255, 255, 255, 0)', fill: 'rgba(255, 255, 255, 0)' };
}

export interface VillageCanvasProps {
  villageImageUrl: string;
  referenceWidth: number;
  referenceHeight: number;
  markers: VillageBuildingMarker[];
  viewMode: VillageViewMode;
  zoom: number;
  pan: { x: number; y: number };
  selectedBuildingId: string | null;
  hoveredBuildingId: string | null;
  activeBuilding: VillageBuildingMarker | null;
  onPanChange: (nextPan: { x: number; y: number }) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  onSelectBuilding: (id: string | null) => void;
  onHoverBuilding: (id: string | null) => void;
}

export function VillageCanvas({
  villageImageUrl,
  referenceWidth,
  referenceHeight,
  markers,
  viewMode,
  zoom,
  pan,
  selectedBuildingId,
  hoveredBuildingId,
  activeBuilding,
  onPanChange,
  onZoomIn,
  onZoomOut,
  onResetView,
  onSelectBuilding,
  onHoverBuilding,
}: VillageCanvasProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [stageSize, setStageSize] = React.useState({ width: 580, height: 310 });

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nextW = Math.round(rect.width);
        const nextH = Math.round(rect.height);
        setStageSize((prev) =>
          prev.width === nextW && prev.height === nextH
            ? prev
            : { width: nextW, height: nextH }
        );
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const baseImage = useVillageImage(villageImageUrl);

  const transform = React.useMemo(
    () =>
      computeFitTransform(
        stageSize.width,
        stageSize.height,
        referenceWidth,
        referenceHeight,
        'cover'
      ),
    [referenceHeight, referenceWidth, stageSize.height, stageSize.width]
  );

  return (
    <div
      ref={containerRef}
      data-testid="village-canvas-container"
      data-zoom={zoom}
      className="relative w-full flex-1 min-h-[260px] sm:min-h-[305px] lg:min-h-[310px] overflow-hidden rounded-xl border border-[#B832D4]/45 bg-[#150824]"
    >
      <div className="absolute inset-0">
        <Stage
          width={stageSize.width}
          height={stageSize.height}
          onWheel={(e) => {
            e.evt.preventDefault();
            if (e.evt.deltaY < 0) onZoomIn();
            else onZoomOut();
          }}
        >
          <Layer>
            <Group
              x={pan.x + stageSize.width / 2}
              y={pan.y + stageSize.height / 2}
              offsetX={stageSize.width / 2}
              offsetY={stageSize.height / 2}
              scaleX={zoom}
              scaleY={zoom}
              draggable
              onDragStart={(e) => {
                const container = e.target.getStage()?.container();
                if (container) container.style.cursor = 'grabbing';
              }}
              onDragEnd={(e) => {
                const container = e.target.getStage()?.container();
                if (container) container.style.cursor = 'grab';
                onPanChange({
                  x: e.target.x() - stageSize.width / 2,
                  y: e.target.y() - stageSize.height / 2,
                });
              }}
            >
              <Group
                x={transform.offsetX}
                y={transform.offsetY}
                scaleX={transform.scale}
                scaleY={transform.scale}
              >
                {baseImage ? (
                  <KonvaImage
                    image={baseImage}
                    width={referenceWidth}
                    height={referenceHeight}
                    onClick={() => onSelectBuilding(null)}
                    onTap={() => onSelectBuilding(null)}
                  />
                ) : null}

                {/* Subtle Interactive Building Hit Areas & View-Mode Highlights */}
                {markers.map((marker) => {
                  const isActive =
                    selectedBuildingId === marker.id || hoveredBuildingId === marker.id;
                  const emphasized = isMarkerEmphasized(marker, viewMode);
                  const visibleHighlight = isActive || emphasized;
                  const colors = getMarkerColors(marker, viewMode, isActive);

                  return (
                    <Group
                      key={marker.id}
                      onMouseEnter={(e) => {
                        const container = e.target.getStage()?.container();
                        if (container) container.style.cursor = 'pointer';
                        onHoverBuilding(marker.id);
                      }}
                      onMouseLeave={(e) => {
                        const container = e.target.getStage()?.container();
                        if (container) container.style.cursor = 'grab';
                        onHoverBuilding(null);
                      }}
                      onClick={(e) => {
                        e.cancelBubble = true;
                        onSelectBuilding(
                          selectedBuildingId === marker.id ? null : marker.id
                        );
                      }}
                      onTap={(e) => {
                        e.cancelBubble = true;
                        onSelectBuilding(
                          selectedBuildingId === marker.id ? null : marker.id
                        );
                      }}
                    >
                      <Rect
                        x={marker.x}
                        y={marker.y}
                        width={marker.width}
                        height={marker.height}
                        cornerRadius={10}
                        fill={visibleHighlight ? colors.fill : 'rgba(255,255,255,0.001)'}
                        stroke={visibleHighlight ? colors.stroke : 'transparent'}
                        strokeWidth={isActive ? 2.5 : 1.75}
                        dash={emphasized && !isActive ? [5, 4] : undefined}
                      />

                      {visibleHighlight ? (
                        <Label x={marker.x + marker.width / 2} y={Math.max(12, marker.y - 6)}>
                          <Tag
                            fill="#210935"
                            stroke={colors.stroke}
                            strokeWidth={1.2}
                            cornerRadius={6}
                            pointerDirection="down"
                            pointerWidth={8}
                            pointerHeight={5}
                          />
                          <Text
                            text={getShortBuildingLabel(marker)}
                            fontFamily="Plus Jakarta Sans, sans-serif"
                            fontSize={11}
                            fontStyle="bold"
                            fill="#F8F1FF"
                            padding={4}
                          />
                        </Label>
                      ) : null}
                    </Group>
                  );
                })}
              </Group>
            </Group>
          </Layer>
        </Stage>
      </div>

      {/* Building Hover / Selection Info Pill */}
      {activeBuilding ? (
        <div
          role="status"
          className="absolute left-3 top-3 z-20 max-w-[270px] rounded-xl border border-[#FFC247]/55 bg-[#190D29]/92 p-2.5 text-xs shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-bold text-[#F8F1FF]">
                {activeBuilding.name} (Lv.{activeBuilding.currentLevel}/{activeBuilding.maxLevel})
              </p>
              <p className="mt-0.5 text-[11px] text-[#D3C0E6]">
                {activeBuilding.statusSummary}
              </p>
              <p className="mt-1 text-[10px] font-semibold text-[#FFC247]">
                Demo layout marker · Click outside to clear
              </p>
            </div>
            {selectedBuildingId ? (
              <button
                type="button"
                onClick={() => onSelectBuilding(null)}
                aria-label="Close building details"
                className="inline-flex h-5 w-5 items-center justify-center rounded text-[#D3C0E6] hover:text-[#F8F1FF] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Floating Bottom-Right Zoom & Reset Controls */}
      <div
        aria-label="Village map zoom controls"
        className="absolute bottom-3 right-3 z-20 flex flex-col gap-1.5"
      >
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Zoom in village map"
          title="Zoom in"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#F8F1FF]/25 bg-[#1B092B]/85 text-[#F8F1FF] shadow-lg backdrop-blur-md transition-colors hover:border-[#FFC247]/70 hover:bg-[#3B1554] cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Zoom out village map"
          title="Zoom out"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#F8F1FF]/25 bg-[#1B092B]/85 text-[#F8F1FF] shadow-lg backdrop-blur-md transition-colors hover:border-[#FFC247]/70 hover:bg-[#3B1554] cursor-pointer"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onResetView}
          aria-label="Reset village map view"
          title="Reset zoom and pan"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#F8F1FF]/25 bg-[#1B092B]/85 text-[#F8F1FF] shadow-lg backdrop-blur-md transition-colors hover:border-[#FFC247]/70 hover:bg-[#3B1554] cursor-pointer"
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
