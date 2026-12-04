export type VillageTabId =
  | 'overview'
  | 'upgrade-plan'
  | 'builder-plan'
  | 'research'
  | 'resources';

export type VillageViewMode = 'standard' | 'defense' | 'resource' | 'upgrades';

export type ResourceKind = 'gold' | 'elixir' | 'darkElixir';

export type VillagePriorityLevel = 'High' | 'Medium' | 'Low';

export interface VillageResourceBalances {
  gold: number;
  goldCapacity: number;
  elixir: number;
  elixirCapacity: number;
  darkElixir: number;
  darkElixirCapacity: number;
  gems: number;
}

export interface VillageBuildingMarker {
  id: string;
  name: string;
  category: 'town_hall' | 'defense' | 'resource' | 'hero' | 'laboratory';
  currentLevel: number;
  maxLevel: number;
  x: number;
  y: number;
  width: number;
  height: number;
  upgradePriority?: VillagePriorityLevel;
  statusSummary: string;
  isMock: boolean;
}

export interface VillageUpgradeItem {
  id: string;
  name: string;
  category: 'hero' | 'defense' | 'offense' | 'resource';
  currentLevel: number;
  targetLevel: number;
  durationHours: number;
  durationLabel: string;
  priority: VillagePriorityLevel;
  costAmount: number;
  costResource: ResourceKind;
  iconUrl: string;
  warImpactNote: string;
  conflictNote?: string;
  assignedBuilderId?: string;
  details: string[];
}

export interface VillageBuilderSlot {
  id: string;
  builderNumber: number;
  name: string;
  portraitUrl: string;
  status: 'Busy' | 'Available';
  assignedUpgradeId?: string;
  assignedName?: string;
  remainingHours?: number;
  remainingLabel?: string;
  completionPct?: number;
}

export interface VillageAIRecommendation {
  id: string;
  title: string;
  shortReason: string;
  impactCategory: 'War Offense' | 'Base Defense' | 'Builder Flexibility' | 'Economy';
  details: string[];
  reviewStatus: 'pending' | 'accepted' | 'dismissed';
  isMock: boolean;
}

export interface VillageWarAwareness {
  eventTitle: string;
  roundLabel: string;
  startsAtIso: string;
  statusLabel: string;
  readinessNote: string;
  shieldIconUrl: string;
  calendarIconUrl: string;
}

export interface SuggestedResearchItem {
  id: string;
  troopName: string;
  currentLevel: number;
  targetLevel: number;
  durationHours: number;
  durationLabel: string;
  costAmount: number;
  costResource: 'elixir' | 'darkElixir';
  priority: 'High' | 'Medium';
  reason: string;
}

export interface VillageLabResearch {
  id: string;
  troopName: string;
  currentLevel: number;
  targetLevel: number;
  remainingHours: number;
  remainingLabel: string;
  progressPct: number;
  statusLabel: 'Researching' | 'Queued';
  costAmount: number;
  costResource: 'elixir' | 'darkElixir';
  iconUrl: string;
  renderUrl: string;
  details: string[];
  suggestedNext: SuggestedResearchItem[];
}

export interface VillageIntelligenceData {
  townHallLevel: number;
  townHallProgressPct: number;
  referenceWidth: number;
  referenceHeight: number;
  villageImageUrl: string;
  resources: VillageResourceBalances;
  upgrades: VillageUpgradeItem[];
  builders: VillageBuilderSlot[];
  recommendations: VillageAIRecommendation[];
  warAwareness: VillageWarAwareness;
  laboratory: VillageLabResearch;
  buildingMarkers: VillageBuildingMarker[];
  isMockData: boolean;
  updatedAt: string;
}

export interface BuilderAssignmentPayload {
  builderId: string;
  upgradeId: string | null;
}
