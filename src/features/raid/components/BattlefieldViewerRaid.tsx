import * as React from 'react';
import {
  Group,
  Image as KonvaImage,
  Layer,
  Line,
  Stage,
  Circle,
} from 'react-konva';
import { ChevronDown, Fullscreen, Maximize2, Minus, Pause, Play, Plus } from 'lucide-react';
import { computeFitTransform, clampCanvasZoom, ZOOM_STEP } from '@/features/battle/utils/coordinateMapper';

function useBaseImage(src: string): HTMLImageElement | null {
  const [img, setImg] = React.useState<HTMLImageElement | null>(null);
  React.useEffect(() => {
    let cancelled = false;
    const image = new window.Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      if (!cancelled) setImg(image);
    };
    image.onerror = () => {
      if (!cancelled) setImg(null);
    };
    image.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);
  return img;
}

export interface BattlefieldViewerRaidProps {
  mapImageUrl: string;
  referenceWidth: number;
  referenceHeight: number;
  isPlaying: boolean;
  elapsedSeconds: number;
  totalDurationSeconds: number;
  playbackSpeed: string;
  onTogglePlay: () => void;
  onSpeedChange: (speed: string) => void;
}

export function BattlefieldViewerRaid({
  mapImageUrl,
  referenceWidth,
  referenceHeight,
  isPlaying,
  elapsedSeconds,
  totalDurationSeconds,
  playbackSpeed,
  onTogglePlay,
  onSpeedChange,
}: BattlefieldViewerRaidProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [stageSize, setStageSize] = React.useState({ width: 620, height: 330 });
  const [zoom, setZoom] = React.useState(1);
  const [pan, setPan] = React.useState({ x: 0, y: 0 });
  const [layoutView, setLayoutView] = React.useState('Standard');

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: Math.round(rect.width), height: Math.round(rect.height) });
      }
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const baseImage = useBaseImage(mapImageUrl);
  const transform = React.useMemo(
    () => computeFitTransform(stageSize.width, stageSize.height, referenceWidth, referenceHeight, 'cover'),
    [referenceHeight, referenceWidth, stageSize.height, stageSize.width]
  );

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <section
      aria-label="Battlefield Viewer — Enemy Base"
      className="flex h-full flex-col rounded-2xl border-[1.5px] border-[#B832D4]/55 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3.5 shadow-[0_0_28px_-6px_rgba(184,50,212,0.45)]"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-3 w-3 rounded-full bg-[#E45C55] animate-pulse" />
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            Battlefield Viewer — Enemy Base
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <select
              aria-label="Layout View"
              value={layoutView}
              onChange={(e) => setLayoutView(e.target.value)}
              className="appearance-none rounded-lg border border-[#B832D4]/55 bg-[#2A0E42]/95 py-1 pl-3 pr-7 text-xs font-semibold text-[#F8F1FF] transition-colors hover:border-[#F06ACB] focus:border-[#FFC247] focus:outline-none cursor-pointer"
            >
              <option value="Standard">Layout View</option>
              <option value="Defense Focus">Defense Focus</option>
              <option value="Trap Map">Trap Map</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D3C0E6]"
              aria-hidden="true"
            />
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Toggle Fullscreen"
            title="Fullscreen"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#B832D4]/55 bg-[#2A0E42]/95 text-[#F8F1FF] transition-colors hover:bg-[#3B1554] cursor-pointer"
          >
            <Fullscreen className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Konva Stage Container */}
      <div
        ref={containerRef}
        className="relative w-full flex-1 min-h-[250px] sm:min-h-[280px] lg:min-h-[300px] overflow-hidden rounded-xl border border-[#B832D4]/40 bg-[#150824]"
      >
        <div className="absolute inset-0">
          <Stage width={stageSize.width} height={stageSize.height}>
            <Layer>
              <Group
                x={pan.x + stageSize.width / 2}
                y={pan.y + stageSize.height / 2}
                offsetX={stageSize.width / 2}
                offsetY={stageSize.height / 2}
                scaleX={zoom}
                scaleY={zoom}
                draggable
                onDragEnd={(e) => {
                  setPan({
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
                    <KonvaImage image={baseImage} width={referenceWidth} height={referenceHeight} />
                  ) : null}

                  {/* Tactical Attack Path Arrow & Troops from South-West */}
                  <Line
                    points={[80, 270, 150, 210, 220, 165]}
                    stroke="#FFC247"
                    strokeWidth={3.5}
                    dash={[6, 4]}
                    lineCap="round"
                    lineJoin="round"
                  />
                  <Circle x={80} y={270} radius={12} fill="#E45C55" stroke="#F8F1FF" strokeWidth={2} />
                  <Circle x={110} y={245} radius={10} fill="#B832D4" stroke="#FFC247" strokeWidth={2} />
                  <Circle x={140} y={220} radius={10} fill="#43C7D9" stroke="#F8F1FF" strokeWidth={2} />
                </Group>
              </Group>
            </Layer>
          </Stage>
        </div>

        {/* Floating Zoom Controls */}
        <div className="absolute bottom-3 right-3 z-20 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => clampCanvasZoom(z + ZOOM_STEP))}
            aria-label="Zoom in"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#F8F1FF]/25 bg-[#1B092B]/85 text-[#F8F1FF] shadow-lg backdrop-blur-md hover:border-[#FFC247] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => clampCanvasZoom(z - ZOOM_STEP))}
            aria-label="Zoom out"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#F8F1FF]/25 bg-[#1B092B]/85 text-[#F8F1FF] shadow-lg backdrop-blur-md hover:border-[#FFC247] cursor-pointer"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 0 });
            }}
            aria-label="Reset view"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#F8F1FF]/25 bg-[#1B092B]/85 text-[#F8F1FF] shadow-lg backdrop-blur-md hover:border-[#FFC247] cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Replay Timeline Scrubber & Speed */}
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause replay' : 'Play replay'}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FFC247]/60 bg-[#481B59] text-[#FFC247] shadow-md hover:bg-[#5E2475] cursor-pointer"
        >
          {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
        </button>

        <span className="text-xs font-bold tabular-nums text-[#F8F1FF] shrink-0">
          {formatTime(elapsedSeconds)} / {formatTime(totalDurationSeconds)}
        </span>

        <div className="relative flex-1">
          <input
            type="range"
            min={0}
            max={totalDurationSeconds}
            value={elapsedSeconds}
            readOnly
            aria-label="Replay timeline scrubber"
            className="h-2 w-full appearance-none rounded-lg bg-[#2A0E42] accent-[#FFC247] cursor-pointer"
          />
        </div>

        <select
          aria-label="Playback speed"
          value={playbackSpeed}
          onChange={(e) => onSpeedChange(e.target.value)}
          className="rounded-lg border border-[#B832D4]/55 bg-[#2A0E42] px-2.5 py-1 text-xs font-bold text-[#FFC247] cursor-pointer"
        >
          <option value="0.5x">0.5x</option>
          <option value="1.0x">1.0x</option>
          <option value="2.0x">2.0x</option>
        </select>
      </div>
    </section>
  );
}
