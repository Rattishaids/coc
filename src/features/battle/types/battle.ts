/**
 * Page 02: Battle Intelligence TypeScript Contracts.
 * Provisional frontend DTOs awaiting finalized backend API schemas.
 */

export type BattleWorkflowStage = 'setup' | 'analysis' | 'strategy' | 'review';

export type BattleStrategyOption =
  | 'Queen Charge + Hybrid'
  | 'Air Attack'
  | 'Ground Attack'
  | 'Balanced Strategy';

export type BattleGoalOption =
  | '3 Stars (Max)'
  | '2 Stars (Safe)'
  | 'Resource-focused';

export type BattleConstraintOption =
  | 'Keep Heroes Safe'
  | 'Avoid High-risk Entry'
  | 'Prioritize Safe Funnel';

export interface UploadedBaseImage {
  id: string;
  name: string;
  sizeBytes: number;
  mimeType: string;
  dataUrl: string;
  width: number;
  height: number;
  source: 'upload' | 'demo';
}

export interface TroopSlot {
  id: string;
  name: string;
  quantity: number;
  maxQuantity: number;
  housingSpace: number;
  iconUrl: string;
  category: 'troop' | 'hero' | 'spell';
}

export interface AttackPreferencesState {
  strategy: BattleStrategyOption;
  goal: BattleGoalOption;
  constraints: BattleConstraintOption;
}

export interface BoundingBox2D {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DetectedBuilding {
  id: string;
  name: string;
  level: number;
  category: 'town_hall' | 'defense' | 'resource' | 'trap';
  threat: 'critical' | 'high' | 'moderate' | 'low';
  confidence: number;
  bbox: BoundingBox2D;
  center: { x: number; y: number };
  calloutLabel?: string;
  calloutOffset?: { dx: number; dy: number };
}

export interface FunnelZoneOverlay {
  id: string;
  label: string;
  points: number[];
  labelPosition: { x: number; y: number };
  description: string;
}

export interface AttackPathOverlay {
  id: string;
  label: string;
  points: number[];
  badgePosition?: { x: number; y: number };
}

export interface SpellZoneOverlay {
  id: string;
  label: string;
  spellType: 'Rage' | 'Heal' | 'Freeze';
  x: number;
  y: number;
  radius: number;
  timing: string;
  calloutOffset?: { dx: number; dy: number };
}

export interface SuspectedTrapOverlay {
  id: string;
  label: string;
  x: number;
  y: number;
  radius: number;
  confidence: number;
}

export interface BattleAnnotationLayers {
  highThreat: boolean;
  funnelZones: boolean;
  attackPaths: boolean;
  spellZones: boolean;
  suspectedTraps: boolean;
  buildingBoxes: boolean;
}

export type BattleAgentFindingStatus =
  | 'Pending'
  | 'Processing'
  | 'Complete'
  | 'Reviewed'
  | 'Approved'
  | 'Needs Revision'
  | 'Failed';

export interface BattleAgentFinding {
  id: 'scout' | 'tactician' | 'critic' | 'reviewer';
  name: string;
  responsibility: string;
  iconUrl: string;
  status: BattleAgentFindingStatus;
  shortFinding: string;
  details: string[];
  confidenceScore?: number;
  isMock: boolean;
}

export type RecommendationApprovalStatus =
  | 'pending_review'
  | 'approved'
  | 'rejected'
  | 'revision_requested';

export interface FinalBattleRecommendation {
  strategyName: string;
  expectedStars: 1 | 2 | 3;
  expectedResultLabel: string;
  confidencePct: number;
  riskLevel: 'Low' | 'Moderate' | 'High';
  approvalStatus: RecommendationApprovalStatus;
  notes: string;
  isMock: boolean;
}

export interface AttackPhaseStep {
  id: string;
  phaseNumber: number;
  title: string;
  timing: string;
  instruction: string;
  artworkUrl: string;
  status: 'pending' | 'active' | 'completed';
  linkedLayer?: keyof BattleAnnotationLayers;
}

export interface BattleAnalysisResult {
  analysisId: string;
  referenceWidth: number;
  referenceHeight: number;
  baseImageUrl: string;
  statusBadge: string;
  detectedBuildings: DetectedBuilding[];
  funnelZones: FunnelZoneOverlay[];
  attackPaths: AttackPathOverlay[];
  spellZones: SpellZoneOverlay[];
  suspectedTraps: SuspectedTrapOverlay[];
  agentFindings: BattleAgentFinding[];
  recommendation: FinalBattleRecommendation;
  phases: AttackPhaseStep[];
  generatedAt: string;
  isMockData: boolean;
}

export interface BattleAnalysisRequestPayload {
  baseImage: Pick<UploadedBaseImage, 'id' | 'name' | 'sizeBytes' | 'mimeType' | 'width' | 'height' | 'source'>;
  army: Array<Pick<TroopSlot, 'id' | 'name' | 'quantity' | 'category'>>;
  preferences: AttackPreferencesState;
  simulateError?: boolean;
}

export interface BattleRecommendationDecisionPayload {
  analysisId: string;
  decision: 'approve' | 'reject' | 'revise';
  reason?: string;
}
