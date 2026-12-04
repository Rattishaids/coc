import * as React from 'react';
import {
  Arrow,
  Circle,
  Group,
  Image as KonvaImage,
  Label,
  Layer,
  Line,
  Stage,
  Tag,
  Text,
} from 'react-konva';
import { Castle, Loader2, Maximize2, Minus, Plus, X } from 'lucide-react';
import { BattlefieldLegend } from '@/features/battle/components/BattlefieldLegend';
import { BattlefieldToolbar } from '@/features/battle/components/BattlefieldToolbar';
import { DetectionMarker } from '@/features/battle/components/DetectionMarker';
import type {
  BattleAnalysisResult,
  BattleAnnotationLayers,
  DetectedBuilding,
} from '@/features/battle/types/battle';
import {
  clampCalloutPosition,
  computeFitTransform,
} from '@/features/battle/utils/coordinateMapper';
import { cn } from '@/utils/cn';

function useLoadedImage(src: string): HTMLImageElement | null {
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

export interface BattlefieldCanvasProps {
  analysis: BattleAnalysisResult;
  isAnalyzing: boolean;
  zoom: number;
  pan: { x: number; y: number };
  layers: BattleAnnotationLayers;
  selectedBuildingId: string | null;
  hoveredBuildingId: string | null;
  activeBuilding: DetectedBuilding | null;
  onPanChange: (nextPan: { x: number; y: number }) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  onToggleLayer: (key: keyof BattleAnnotationLayers) => void;
  onSelectBuilding: (buildingId: string | null) => void;
  onHoverBuilding: (buildingId: string | null) => void;
}

export function BattlefieldCanvas({
  analysis,
  isAnalyzing,
  zoom,
  pan,
  layers,
  selectedBuildingId,
  hoveredBuildingId,
  activeBuilding,
  onPanChange,
  onZoomIn,
  onZoomOut,
  onResetView,
  onToggleLayer,
  onSelectBuilding,
  onHoverBuilding,
}: BattlefieldCanvasProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [stageSize, setStageSize] = React.useState({ width: 680, height: 430 });

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nextWidth = Math.round(rect.width);
        const nextHeight = Math.round(rect.height);
        setStageSize((prev) =>
          prev.width === nextWidth && prev.height === nextHeight
            ? prev
            : { width: nextWidth, height: nextHeight }
        );
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const baseImage = useLoadedImage(analysis.baseImageUrl);

  const transform = React.useMemo(
    () =>
      computeFitTransform(
        stageSize.width,
        stageSize.height,
        analysis.referenceWidth,
        analysis.referenceHeight,
        'cover'
      ),
    [
      analysis.referenceHeight,
      analysis.referenceWidth,
      stageSize.height,
      stageSize.width,
    ]
  );

  const isComplete = analysis.statusBadge === 'Analysis Complete' || analysis.statusBadge === 'Plan Approved';
  const isFailed = analysis.statusBadge === 'Analysis Failed';

  return (
    <section
      aria-label="Battlefield Analysis"
      className="flex h-full flex-col rounded-2xl border-[1.5px] border-[#B832D4]/55 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_0_28px_-6px_rgba(184,50,212,0.45)] sm:p-3.5"
    >
      {/* Panel Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#FFC247]/55 bg-[#481B59] text-[#FFC247]">
            <Castle className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg truncate">
            Battlefield Analysis
          </h2>
        </div>

        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-extrabold whitespace-nowrap',
            isAnalyzing
              ? 'bg-[#FFC247] text-[#190D29]'
              : isFailed
                ? 'bg-[#E45C55] text-[#F8F1FF]'
                : isComplete
                  ? 'bg-[#49B77A] text-[#0D2317]'
                  : 'bg-[#A78BFA]/30 text-[#F8F1FF] border border-[#A78BFA]/50'
          )}
        >
          {isAnalyzing ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : null}
          <span>{analysis.statusBadge}</span>
        </span>
      </div>

      {/* Compact Layer Visibility Toolbar */}
      <div className="pb-2">
        <BattlefieldToolbar layers={layers} onToggleLayer={onToggleLayer} />
      </div>

      {/* Interactive React Konva Canvas Viewport */}
      <div
        ref={containerRef}
        data-testid="battlefield-canvas-container"
        data-zoom={zoom}
        className="relative w-full flex-1 min-h-[280px] sm:min-h-[330px] lg:min-h-[330px] overflow-hidden rounded-xl border border-[#B832D4]/45 bg-[#150824]"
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
            {/* Unified Zoom + Pan Group anchored to stage center */}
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
              {/* Coordinate-Space Container scaled from 1200x896 reference image */}
              <Group
                x={transform.offsetX}
                y={transform.offsetY}
                scaleX={transform.scale}
                scaleY={transform.scale}
              >
                {/* Base Enemy Village Layer */}
                {baseImage ? (
                  <KonvaImage
                    image={baseImage}
                    width={analysis.referenceWidth}
                    height={analysis.referenceHeight}
                    onClick={() => onSelectBuilding(null)}
                    onTap={() => onSelectBuilding(null)}
                  />
                ) : null}

                {/* Funnel Zones (Purple Translucent Regions + Dashed Boundary + Callout) */}
                {layers.funnelZones
                  ? analysis.funnelZones.map((zone) => {
                      const badge = clampCalloutPosition(
                        zone.labelPosition.x,
                        zone.labelPosition.y,
                        analysis.referenceWidth,
                        analysis.referenceHeight
                      );
                      const targetX = zone.points[0] + 60;
                      const targetY = zone.points[1];
                      return (
                        <Group key={zone.id}>
                          <Line
                            points={zone.points}
                            closed
                            fill="rgba(184, 50, 212, 0.28)"
                            stroke="#E47BFF"
                            strokeWidth={3}
                            dash={[10, 6]}
                            shadowColor="#B832D4"
                            shadowBlur={12}
                          />
                          <Line
                            points={[badge.x, badge.y, targetX, targetY]}
                            stroke="#E47BFF"
                            strokeWidth={2.5}
                          />
                          <Label x={badge.x} y={badge.y}>
                            <Tag
                              fill="#5B1E8C"
                              stroke="#E47BFF"
                              strokeWidth={1.5}
                              cornerRadius={8}
                              shadowColor="rgba(10, 4, 20, 0.85)"
                              shadowBlur={10}
                            />
                            <Text
                              text={`◎ ${zone.label}`}
                              fontFamily="Plus Jakarta Sans, sans-serif"
                              fontSize={17}
                              fontStyle="bold"
                              fill="#F8F1FF"
                              padding={8}
                            />
                          </Label>
                        </Group>
                      );
                    })
                  : null}

                {/* Attack Entry Paths (Glowing Green Arrows + Main Entry Label) */}
                {layers.attackPaths
                  ? analysis.attackPaths.map((path) => {
                      const badge = path.badgePosition
                        ? clampCalloutPosition(
                            path.badgePosition.x,
                            path.badgePosition.y,
                            analysis.referenceWidth,
                            analysis.referenceHeight,
                            185,
                            56
                          )
                        : null;
                      return (
                        <Group key={path.id}>
                          <Arrow
                            points={path.points}
                            pointerLength={22}
                            pointerWidth={22}
                            fill="#65E84D"
                            stroke="#65E84D"
                            strokeWidth={9}
                            shadowColor="#235E18"
                            shadowBlur={14}
                          />
                          {badge ? (
                            <Label x={badge.x} y={badge.y}>
                              <Tag
                                fill="#2E7D32"
                                stroke="#8CF576"
                                strokeWidth={1.5}
                                cornerRadius={10}
                                shadowColor="rgba(10, 4, 20, 0.88)"
                                shadowBlur={12}
                              />
                              <Text
                                text={`⚔ ${path.label}`}
                                fontFamily="Plus Jakarta Sans, sans-serif"
                                fontSize={17}
                                fontStyle="bold"
                                fill="#F8F1FF"
                                padding={9}
                              />
                            </Label>
                          ) : null}
                        </Group>
                      );
                    })
                  : null}

                {/* Spell Zones (Cyan Translucent Circles + Callout) */}
                {layers.spellZones
                  ? analysis.spellZones.map((spell) => {
                      const badge = spell.calloutOffset
                        ? clampCalloutPosition(
                            spell.x + spell.calloutOffset.dx,
                            spell.y + spell.calloutOffset.dy,
                            analysis.referenceWidth,
                            analysis.referenceHeight,
                            175,
                            56
                          )
                        : null;
                      return (
                        <Group key={spell.id}>
                          <Circle
                            x={spell.x}
                            y={spell.y}
                            radius={spell.radius + 10}
                            stroke="#43C7D9"
                            strokeWidth={2}
                            opacity={0.45}
                          />
                          <Circle
                            x={spell.x}
                            y={spell.y}
                            radius={spell.radius}
                            fill="rgba(67, 199, 217, 0.22)"
                            stroke="#7DE2EF"
                            strokeWidth={3.5}
                            shadowColor="#43C7D9"
                            shadowBlur={16}
                          />
                          {badge ? (
                            <>
                              <Line
                                points={[badge.x - 10, badge.y + 20, spell.x, spell.y - spell.radius + 6]}
                                stroke="#7DE2EF"
                                strokeWidth={2.5}
                              />
                              <Label x={badge.x} y={badge.y}>
                                <Tag
                                  fill="#145D70"
                                  stroke="#7DE2EF"
                                  strokeWidth={1.5}
                                  cornerRadius={9}
                                  pointerDirection="down"
                                  pointerWidth={12}
                                  pointerHeight={9}
                                  shadowColor="rgba(10, 4, 20, 0.85)"
                                  shadowBlur={10}
                                />
                                <Text
                                  text={`⚗ ${spell.label}`}
                                  fontFamily="Plus Jakarta Sans, sans-serif"
                                  fontSize={16}
                                  fontStyle="bold"
                                  fill="#F8F1FF"
                                  padding={8}
                                />
                              </Label>
                            </>
                          ) : null}
                        </Group>
                      );
                    })
                  : null}

                {/* Suspected Traps (Yellow Dashed Circles) */}
                {layers.suspectedTraps
                  ? analysis.suspectedTraps.map((trap) => (
                      <Group key={trap.id}>
                        <Circle
                          x={trap.x}
                          y={trap.y}
                          radius={trap.radius}
                          fill="rgba(255, 194, 71, 0.16)"
                          stroke="#FFC247"
                          strokeWidth={2.5}
                          dash={[7, 5]}
                        />
                        <Text
                          x={trap.x - 7}
                          y={trap.y - 10}
                          text="!"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                          fontSize={20}
                          fontStyle="bold"
                          fill="#FFC247"
                        />
                      </Group>
                    ))
                  : null}

                {/* Detected Buildings & High Threat Defense Markers */}
                {layers.highThreat || layers.buildingBoxes
                  ? analysis.detectedBuildings.map((bldg) => (
                      <DetectionMarker
                        key={bldg.id}
                        building={bldg}
                        referenceWidth={analysis.referenceWidth}
                        referenceHeight={analysis.referenceHeight}
                        showBoxes={layers.buildingBoxes}
                        isSelected={selectedBuildingId === bldg.id}
                        isHovered={hoveredBuildingId === bldg.id}
                        onSelect={(id) =>
                          onSelectBuilding(selectedBuildingId === id ? null : id)
                        }
                        onHoverChange={onHoverBuilding}
                      />
                    ))
                  : null}
              </Group>
            </Group>
          </Layer>
        </Stage>
        </div>

        {/* Active / Hovered Building Inspection Tooltip */}
        {activeBuilding ? (
          <div
            role="status"
            className="absolute left-3 top-3 z-20 w-64 rounded-xl border border-[#FFC247]/55 bg-[#190D29]/92 p-3 text-xs shadow-2xl backdrop-blur-md"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-bold text-[#F8F1FF]">
                  {activeBuilding.name} (Lv.{activeBuilding.level})
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#FFC247] capitalize">
                  Threat: {activeBuilding.threat} · Confidence{' '}
                  {Math.round(activeBuilding.confidence * 100)}%
                </p>
              </div>
              {selectedBuildingId ? (
                <button
                  type="button"
                  onClick={() => onSelectBuilding(null)}
                  aria-label="Close building inspection"
                  className="inline-flex h-5 w-5 items-center justify-center rounded text-[#D3C0E6] hover:text-[#F8F1FF] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>
            <p className="mt-1.5 text-[10.5px] font-mono text-[#B89FD4]">
              Box: x={activeBuilding.bbox.x}, y={activeBuilding.bbox.y},{' '}
              {activeBuilding.bbox.width}×{activeBuilding.bbox.height}
            </p>
          </div>
        ) : null}

        {/* Analyzing Overlay */}
        {isAnalyzing ? (
          <div
            role="status"
            aria-live="polite"
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#190D29]/60 backdrop-blur-[2px]"
          >
            <div className="flex items-center gap-2.5 rounded-2xl border border-[#FFC247]/65 bg-[#2A0E42]/95 px-5 py-3 shadow-2xl">
              <Loader2 className="h-5 w-5 animate-spin text-[#FFC247]" aria-hidden="true" />
              <span className="font-display text-base tracking-wide text-[#F8F1FF]">
                {analysis.statusBadge}
              </span>
            </div>
          </div>
        ) : null}

        {/* Floating Zoom & Reset Controls (Bottom-Right Matching Reference) */}
        <div
          aria-label="Battlefield zoom controls"
          className="absolute bottom-3 right-3 z-20 flex flex-col gap-1.5"
        >
          <button
            type="button"
            onClick={onZoomIn}
            aria-label="Zoom in battlefield"
            title="Zoom in"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#F8F1FF]/25 bg-[#1B092B]/85 text-[#F8F1FF] shadow-lg backdrop-blur-md transition-colors hover:border-[#FFC247]/70 hover:bg-[#3B1554] cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onZoomOut}
            aria-label="Zoom out battlefield"
            title="Zoom out"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#F8F1FF]/25 bg-[#1B092B]/85 text-[#F8F1FF] shadow-lg backdrop-blur-md transition-colors hover:border-[#FFC247]/70 hover:bg-[#3B1554] cursor-pointer"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onResetView}
            aria-label="Reset battlefield view"
            title="Reset zoom and pan"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#F8F1FF]/25 bg-[#1B092B]/85 text-[#F8F1FF] shadow-lg backdrop-blur-md transition-colors hover:border-[#FFC247]/70 hover:bg-[#3B1554] cursor-pointer"
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Bottom Interactive Legend */}
      <BattlefieldLegend layers={layers} onToggleLayer={onToggleLayer} />
    </section>
  );
}
