import type {
  AttackPreferencesState,
  BattleAnalysisRequestPayload,
  BattleAnalysisResult,
  BattleStrategyOption,
  TroopSlot,
  UploadedBaseImage,
} from '@/features/battle/types/battle';

/**
 * Isolated development mock data for Page 02: Battle Intelligence.
 * Never present mock values as live Clash of Clans telemetry or real model metrics.
 */
export const BATTLE_REFERENCE_IMAGE_WIDTH = 1200;
export const BATTLE_REFERENCE_IMAGE_HEIGHT = 896;

export const DEMO_BASE_IMAGE: UploadedBaseImage = {
  id: 'demo-th14-bastion',
  name: 'sample-th14-war-base.png',
  sizeBytes: 460_738,
  mimeType: 'image/webp',
  dataUrl: '/images/battle/enemy-base-map.png',
  width: BATTLE_REFERENCE_IMAGE_WIDTH,
  height: BATTLE_REFERENCE_IMAGE_HEIGHT,
  source: 'demo',
};

export const INITIAL_ARMY_TROOPS: TroopSlot[] = [
  {
    id: 'barbarian',
    name: 'Barbarian',
    quantity: 8,
    maxQuantity: 40,
    housingSpace: 1,
    iconUrl: '/images/troops/barbarian.png',
    category: 'troop',
  },
  {
    id: 'archer',
    name: 'Archer',
    quantity: 10,
    maxQuantity: 40,
    housingSpace: 1,
    iconUrl: '/images/troops/archer.png',
    category: 'troop',
  },
  {
    id: 'dragon',
    name: 'Dragon',
    quantity: 2,
    maxQuantity: 14,
    housingSpace: 20,
    iconUrl: '/images/troops/dragon.png',
    category: 'troop',
  },
  {
    id: 'hog-rider',
    name: 'Hog Rider',
    quantity: 3,
    maxQuantity: 36,
    housingSpace: 5,
    iconUrl: '/images/troops/hog-rider.png',
    category: 'troop',
  },
  {
    id: 'archer-queen',
    name: 'Archer Queen',
    quantity: 1,
    maxQuantity: 1,
    housingSpace: 0,
    iconUrl: '/images/troops/queen-portrait.png',
    category: 'hero',
  },
  {
    id: 'rage-spell',
    name: 'Rage & Heal Spells',
    quantity: 4,
    maxQuantity: 11,
    housingSpace: 2,
    iconUrl: '/images/battle/spell-potion.png',
    category: 'spell',
  },
];

export const INITIAL_ATTACK_PREFERENCES: AttackPreferencesState = {
  strategy: 'Queen Charge + Hybrid',
  goal: '3 Stars (Max)',
  constraints: 'Keep Heroes Safe',
};

export const STRATEGY_OPTIONS: readonly BattleStrategyOption[] = [
  'Queen Charge + Hybrid',
  'Air Attack',
  'Ground Attack',
  'Balanced Strategy',
];

export const GOAL_OPTIONS = [
  '3 Stars (Max)',
  '2 Stars (Safe)',
  'Resource-focused',
] as const;

export const CONSTRAINT_OPTIONS = [
  'Keep Heroes Safe',
  'Avoid High-risk Entry',
  'Prioritize Safe Funnel',
] as const;

const STRATEGY_METRICS: Record<
  BattleStrategyOption,
  {
    confidence: number;
    risk: 'Low' | 'Moderate' | 'High';
    stars: 1 | 2 | 3;
    tacticianFinding: string;
    criticFinding: string;
    phase3Instruction: string;
    spellTimingLabel: string;
  }
> = {
  'Queen Charge + Hybrid': {
    confidence: 92,
    risk: 'Low',
    stars: 3,
    tacticianFinding: 'Queen Charge Hybrid strategy recommended.',
    criticFinding: 'Strategy is viable. Minor risk at Inferno Tower.',
    phase3Instruction: 'Send main army (Hogs + Miners).',
    spellTimingLabel: 'Spell Zone (Rage)',
  },
  'Air Attack': {
    confidence: 87,
    risk: 'Moderate',
    stars: 3,
    tacticianFinding: 'Hydra Dragon + Balloon entry via South-West Air Defense.',
    criticFinding: 'Watch single-target Inferno lock-on near core.',
    phase3Instruction: 'Deploy Dragons + Balloons behind Warden.',
    spellTimingLabel: 'Spell Zone (Rage + Freeze)',
  },
  'Ground Attack': {
    confidence: 89,
    risk: 'Low',
    stars: 3,
    tacticianFinding: 'Ground Smash through West compartment with Siege support.',
    criticFinding: 'Heavy splash zone near Eagle Artillery; keep Heal ready.',
    phase3Instruction: 'Send Ground Core + Heroes into center.',
    spellTimingLabel: 'Spell Zone (Heal + Rage)',
  },
  'Balanced Strategy': {
    confidence: 85,
    risk: 'Low',
    stars: 2,
    tacticianFinding: 'Conservative two-wing push securing Town Hall & 75%+ destruction.',
    criticFinding: 'Low trap exposure along southern flank; safe hero pathing.',
    phase3Instruction: 'Deploy balanced main squad into core.',
    spellTimingLabel: 'Spell Zone (Rage)',
  },
};

export function buildMockBattleAnalysis(
  payload?: Partial<BattleAnalysisRequestPayload>,
  options?: { initialSeed?: boolean }
): BattleAnalysisResult {
  const strategy = payload?.preferences?.strategy ?? INITIAL_ATTACK_PREFERENCES.strategy;
  const goal = payload?.preferences?.goal ?? INITIAL_ATTACK_PREFERENCES.goal;
  const constraints = payload?.preferences?.constraints ?? INITIAL_ATTACK_PREFERENCES.constraints;
  const metrics = STRATEGY_METRICS[strategy];

  const adjustedStars: 1 | 2 | 3 = goal === '2 Stars (Safe)' ? 2 : metrics.stars;
  const adjustedConfidence =
    constraints === 'Keep Heroes Safe' ? metrics.confidence : Math.max(81, metrics.confidence - 2);

  return {
    analysisId: options?.initialSeed ? 'battle-demo-seed-01' : `battle-mock-${Date.now()}`,
    referenceWidth: BATTLE_REFERENCE_IMAGE_WIDTH,
    referenceHeight: BATTLE_REFERENCE_IMAGE_HEIGHT,
    baseImageUrl: DEMO_BASE_IMAGE.dataUrl,
    statusBadge: 'Analysis Complete',
    isMockData: true,
    generatedAt: new Date().toISOString(),
    detectedBuildings: [
      {
        id: 'bldg-th14',
        name: 'Town Hall Citadel',
        level: 14,
        category: 'town_hall',
        threat: 'critical',
        confidence: 0.98,
        bbox: { x: 545, y: 122, width: 126, height: 118 },
        center: { x: 608, y: 185 },
        calloutLabel: 'High Threat',
        calloutOffset: { dx: 0, dy: -115 },
      },
      {
        id: 'bldg-inferno-nw',
        name: 'Single-Target Inferno Tower',
        level: 8,
        category: 'defense',
        threat: 'high',
        confidence: 0.95,
        bbox: { x: 432, y: 298, width: 76, height: 76 },
        center: { x: 470, y: 336 },
      },
      {
        id: 'bldg-eagle',
        name: 'Eagle Artillery',
        level: 5,
        category: 'defense',
        threat: 'critical',
        confidence: 0.96,
        bbox: { x: 560, y: 405, width: 88, height: 84 },
        center: { x: 604, y: 447 },
      },
      {
        id: 'bldg-inferno-east',
        name: 'Multi-Target Inferno Tower',
        level: 8,
        category: 'defense',
        threat: 'high',
        confidence: 0.94,
        bbox: { x: 785, y: 455, width: 78, height: 80 },
        center: { x: 824, y: 495 },
      },
      {
        id: 'bldg-inferno-south',
        name: 'Inferno Tower (South Core)',
        level: 8,
        category: 'defense',
        threat: 'high',
        confidence: 0.93,
        bbox: { x: 562, y: 638, width: 74, height: 76 },
        center: { x: 599, y: 676 },
      },
      {
        id: 'bldg-scatter-west',
        name: 'Scattershot (West Flank)',
        level: 3,
        category: 'defense',
        threat: 'high',
        confidence: 0.91,
        bbox: { x: 375, y: 365, width: 72, height: 70 },
        center: { x: 411, y: 400 },
      },
    ],
    funnelZones: [
      {
        id: 'funnel-west',
        label: 'Funnel Zone',
        points: [165, 455, 290, 355, 365, 435, 240, 535],
        labelPosition: { x: 255, y: 315 },
        description: 'Clear outer collectors & Army Camp to steer Queen inward.',
      },
      {
        id: 'funnel-se',
        label: 'Funnel Zone',
        points: [760, 625, 885, 525, 985, 610, 860, 710],
        labelPosition: { x: 760, y: 748 },
        description: 'Trim right-side barracks with Barbarians & Archers.',
      },
    ],
    attackPaths: [
      {
        id: 'entry-sw-1',
        label: 'Attack Entry (Main)',
        points: [315, 735, 435, 620],
        badgePosition: { x: 265, y: 735 },
      },
      {
        id: 'entry-sw-2',
        label: 'Secondary Entry Push',
        points: [425, 785, 535, 675],
      },
    ],
    spellZones: [
      {
        id: 'spell-rage-east',
        label: metrics.spellTimingLabel,
        spellType: 'Rage',
        x: 792,
        y: 482,
        radius: 95,
        timing: '0:55–1:25',
        calloutOffset: { dx: 70, dy: -135 },
      },
    ],
    suspectedTraps: [
      {
        id: 'trap-1',
        label: 'Suspected Giant Bomb',
        x: 495,
        y: 598,
        radius: 26,
        confidence: 0.78,
      },
      {
        id: 'trap-2',
        label: 'Suspected Seeking Air Mine',
        x: 688,
        y: 356,
        radius: 26,
        confidence: 0.81,
      },
    ],
    agentFindings: [
      {
        id: 'scout',
        name: 'Scout Agent',
        responsibility: 'Base layout, defenses and key threats identification.',
        iconUrl: '/images/icons/agent-icons/scout.png',
        status: 'Complete',
        shortFinding: 'Base layout, defenses and key threats identified.',
        details: [
          'Identified 14th-tier Town Hall in North compartment with 3 Inferno Towers and central Eagle Artillery.',
          'Mapped two low-DPS funnel pockets on West and South-East outer walls.',
        ],
        confidenceScore: 96,
        isMock: true,
      },
      {
        id: 'tactician',
        name: 'Battle Tactician',
        responsibility: 'Attack strategy and army composition recommendations.',
        iconUrl: '/images/icons/agent-icons/tactician.png',
        status: 'Complete',
        shortFinding: metrics.tacticianFinding,
        details: [
          `Selected ${strategy} optimized for "${goal}" under constraint "${constraints}".`,
          'Recommended South-West main entry into Eagle Artillery core.',
        ],
        confidenceScore: adjustedConfidence,
        isMock: true,
      },
      {
        id: 'critic',
        name: 'Critic Agent',
        responsibility: 'Strategy verification and possible risk identification.',
        iconUrl: '/images/icons/agent-icons/critic.png',
        status: 'Reviewed',
        shortFinding: metrics.criticFinding,
        details: [
          'Verified funnel width prevents troop split around South-East corner.',
          'Flagged Inferno Tower + suspected Giant Bomb lane along South-West compartment.',
        ],
        confidenceScore: 90,
        isMock: true,
      },
      {
        id: 'reviewer',
        name: 'Chief Reviewer',
        responsibility: 'Final recommendation review.',
        iconUrl: '/images/icons/agent-icons/reviewer.png',
        status: 'Approved',
        shortFinding: 'Final plan verified and ready for execution.',
        details: [
          'All constraint checks passed (demonstration review state). Player approval required before launch.',
        ],
        confidenceScore: adjustedConfidence,
        isMock: true,
      },
    ],
    recommendation: {
      strategyName: strategy,
      expectedStars: adjustedStars,
      expectedResultLabel: adjustedStars === 3 ? '(High)' : '(Safe)',
      confidencePct: adjustedConfidence,
      riskLevel: metrics.risk,
      approvalStatus: 'pending_review',
      notes: `Illustrative mock plan tailored for ${goal} while enforcing "${constraints}".`,
      isMock: true,
    },
    phases: [
      {
        id: 'phase-1',
        phaseNumber: 1,
        title: 'Phase 1',
        timing: '(0:00 – 0:30)',
        instruction: 'Create funnel and Queen entry.',
        artworkUrl: '/images/troops/queen-portrait.png',
        status: 'completed',
        linkedLayer: 'funnelZones',
      },
      {
        id: 'phase-2',
        phaseNumber: 2,
        title: 'Phase 2',
        timing: '(0:30 – 1:30)',
        instruction: 'Deploy Queen Charge and clear key defenses.',
        artworkUrl: '/images/troops/queen-portrait.png',
        status: 'active',
        linkedLayer: 'highThreat',
      },
      {
        id: 'phase-3',
        phaseNumber: 3,
        title: 'Phase 3',
        timing: '(1:30 – 2:15)',
        instruction: metrics.phase3Instruction,
        artworkUrl: '/images/troops/hog-portrait.png',
        status: 'pending',
        linkedLayer: 'attackPaths',
      },
      {
        id: 'phase-4',
        phaseNumber: 4,
        title: 'Phase 4',
        timing: '(2:15 – 2:45)',
        instruction: 'Use Rage & Heal spells at core.',
        artworkUrl: '/images/battle/spell-potion.png',
        status: 'pending',
        linkedLayer: 'spellZones',
      },
      {
        id: 'phase-5',
        phaseNumber: 5,
        title: 'Phase 5',
        timing: '(2:45 – End)',
        instruction: `Cleanup and secure ${adjustedStars} Stars.`,
        artworkUrl: '/images/battle/three-stars.png',
        status: 'pending',
      },
    ],
  };
}
