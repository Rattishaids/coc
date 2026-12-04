import { Circle, Group, Label, Line, Rect, Tag, Text } from 'react-konva';
import type { DetectedBuilding } from '@/features/battle/types/battle';
import { clampCalloutPosition } from '@/features/battle/utils/coordinateMapper';

export interface DetectionMarkerProps {
  building: DetectedBuilding;
  referenceWidth: number;
  referenceHeight: number;
  showBoxes: boolean;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (buildingId: string) => void;
  onHoverChange: (buildingId: string | null) => void;
}

export function DetectionMarker({
  building,
  referenceWidth,
  referenceHeight,
  showBoxes,
  isSelected,
  isHovered,
  onSelect,
  onHoverChange,
}: DetectionMarkerProps) {
  const isCriticalOrHigh =
    building.threat === 'critical' || building.threat === 'high';
  const strokeColor =
    building.threat === 'critical'
      ? '#FF4D4D'
      : building.threat === 'high'
        ? '#E45C55'
        : '#FFC247';

  const circleRadius =
    building.category === 'town_hall'
      ? 48
      : building.id === 'bldg-eagle'
        ? 44
        : 38;

  const calloutPoint = building.calloutOffset
    ? clampCalloutPosition(
        building.center.x + building.calloutOffset.dx,
        building.center.y + building.calloutOffset.dy,
        referenceWidth,
        referenceHeight
      )
    : null;

  return (
    <Group
      onClick={() => onSelect(building.id)}
      onTap={() => onSelect(building.id)}
      onMouseEnter={(e) => {
        const container = e.target.getStage()?.container();
        if (container) container.style.cursor = 'pointer';
        onHoverChange(building.id);
      }}
      onMouseLeave={(e) => {
        const container = e.target.getStage()?.container();
        if (container) container.style.cursor = 'grab';
        onHoverChange(null);
      }}
    >
      {/* Optional Bounding Box Frame */}
      {showBoxes || isSelected || isHovered ? (
        <Rect
          x={building.bbox.x}
          y={building.bbox.y}
          width={building.bbox.width}
          height={building.bbox.height}
          stroke={isSelected ? '#FFC247' : strokeColor}
          strokeWidth={isSelected ? 3 : 2}
          dash={[6, 4]}
          cornerRadius={6}
          fill={isSelected ? 'rgba(255, 194, 71, 0.12)' : 'rgba(228, 92, 85, 0.08)'}
        />
      ) : null}

      {/* Threat Marker Halo & Ring */}
      {isCriticalOrHigh ? (
        <>
          <Circle
            x={building.center.x}
            y={building.center.y}
            radius={circleRadius + 6}
            stroke={strokeColor}
            strokeWidth={2}
            opacity={isSelected || isHovered ? 0.65 : 0.35}
          />
          <Circle
            x={building.center.x}
            y={building.center.y}
            radius={circleRadius}
            stroke={isSelected ? '#FFC247' : '#FF5A52'}
            strokeWidth={isSelected || isHovered ? 4.5 : 3.5}
            fill="rgba(228, 92, 85, 0.14)"
            shadowColor="#FF3B30"
            shadowBlur={14}
            shadowOpacity={0.8}
          />
        </>
      ) : null}

      {/* Callout Badge with Connection Line (e.g. High Threat on Town Hall) */}
      {building.calloutLabel && calloutPoint ? (
        <>
          <Line
            points={[
              calloutPoint.x,
              calloutPoint.y + 18,
              building.center.x,
              building.center.y - circleRadius + 4,
            ]}
            stroke="#FF5A52"
            strokeWidth={3}
            shadowColor="#190D29"
            shadowBlur={6}
          />
          <Label x={calloutPoint.x} y={calloutPoint.y}>
            <Tag
              fill="#C92A2A"
              stroke="#FF8787"
              strokeWidth={1.5}
              cornerRadius={8}
              pointerDirection="down"
              pointerWidth={14}
              pointerHeight={10}
              shadowColor="rgba(10, 4, 20, 0.85)"
              shadowBlur={12}
            />
            <Text
              text={`⚠ ${building.calloutLabel}`}
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize={18}
              fontStyle="bold"
              fill="#F8F1FF"
              padding={9}
            />
          </Label>
        </>
      ) : null}
    </Group>
  );
}
