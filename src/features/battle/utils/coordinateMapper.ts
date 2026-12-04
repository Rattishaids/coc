import type {
  BattleWorkflowStage,
  RecommendationApprovalStatus,
  TroopSlot,
} from '@/features/battle/types/battle';

export const MAX_BASE_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
export const ACCEPTED_BASE_MIME_TYPES = ['image/png', 'image/jpeg', 'image/jpg'] as const;
export const ACCEPTED_BASE_EXTENSIONS = ['.png', '.jpg', '.jpeg'] as const;

export const MIN_CANVAS_ZOOM = 0.75;
export const MAX_CANVAS_ZOOM = 2.5;
export const ZOOM_STEP = 0.25;

export interface BaseImageValidationResult {
  valid: boolean;
  error?: string;
}

export function validateBaseImageFile(file: {
  name: string;
  size: number;
  type: string;
}): BaseImageValidationResult {
  const lowerName = file.name.toLowerCase();
  const hasAcceptedExt = ACCEPTED_BASE_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasAcceptedMime = ACCEPTED_BASE_MIME_TYPES.includes(
    file.type.toLowerCase() as (typeof ACCEPTED_BASE_MIME_TYPES)[number]
  );

  if (!hasAcceptedExt && !hasAcceptedMime) {
    return {
      valid: false,
      error: 'Unsupported format. Please upload a PNG, JPG, or JPEG base screenshot.',
    };
  }

  if (file.size <= 0) {
    return {
      valid: false,
      error: 'The selected image file appears to be empty.',
    };
  }

  if (file.size > MAX_BASE_IMAGE_BYTES) {
    return {
      valid: false,
      error: 'File exceeds the 10 MB size limit. Please choose a smaller screenshot.',
    };
  }

  return { valid: true };
}

export function validateArmyConfiguration(troops: TroopSlot[]): BaseImageValidationResult {
  const activeTroopCount = troops
    .filter((slot) => slot.category === 'troop')
    .reduce((acc, slot) => acc + slot.quantity, 0);

  if (activeTroopCount <= 0) {
    return {
      valid: false,
      error: 'Select at least 1 troop in Army Configuration before starting AI analysis.',
    };
  }

  return { valid: true };
}

export interface CanvasFitTransform {
  scale: number;
  offsetX: number;
  offsetY: number;
  renderedWidth: number;
  renderedHeight: number;
}

/**
 * Computes responsive contain-fit scale and centering offsets from reference image
 * coordinates (e.g. 1200x896) to the live React Konva Stage dimensions.
 */
export function computeFitTransform(
  stageWidth: number,
  stageHeight: number,
  imageWidth: number,
  imageHeight: number,
  mode: 'contain' | 'cover' = 'contain'
): CanvasFitTransform {
  if (stageWidth <= 0 || stageHeight <= 0 || imageWidth <= 0 || imageHeight <= 0) {
    return {
      scale: 1,
      offsetX: 0,
      offsetY: 0,
      renderedWidth: imageWidth,
      renderedHeight: imageHeight,
    };
  }

  const scale =
    mode === 'cover'
      ? Math.max(stageWidth / imageWidth, stageHeight / imageHeight)
      : Math.min(stageWidth / imageWidth, stageHeight / imageHeight);
  const renderedWidth = imageWidth * scale;
  const renderedHeight = imageHeight * scale;
  const offsetX = (stageWidth - renderedWidth) / 2;
  const offsetY = (stageHeight - renderedHeight) / 2;

  return {
    scale,
    offsetX,
    offsetY,
    renderedWidth,
    renderedHeight,
  };
}

export function clampCanvasZoom(zoom: number): number {
  return Math.min(MAX_CANVAS_ZOOM, Math.max(MIN_CANVAS_ZOOM, Number(zoom.toFixed(2))));
}

export function clampCalloutPosition(
  x: number,
  y: number,
  referenceWidth: number,
  referenceHeight: number,
  badgeWidth = 150,
  badgeHeight = 44
): { x: number; y: number } {
  const halfW = badgeWidth / 2;
  const halfH = badgeHeight / 2;
  return {
    x: Math.max(halfW + 12, Math.min(referenceWidth - halfW - 12, x)),
    y: Math.max(halfH + 12, Math.min(referenceHeight - halfH - 12, y)),
  };
}

export function canApproveRecommendation(
  stage: BattleWorkflowStage,
  approvalStatus: RecommendationApprovalStatus
): boolean {
  return stage === 'review' && approvalStatus !== 'rejected';
}
