import * as React from 'react';
import {
  buildMockBattleAnalysis,
  DEMO_BASE_IMAGE,
  INITIAL_ARMY_TROOPS,
  INITIAL_ATTACK_PREFERENCES,
} from '@/features/battle/data/battle.mock';
import type {
  AttackPreferencesState,
  BattleAnalysisResult,
  BattleAnnotationLayers,
  BattleWorkflowStage,
  DetectedBuilding,
  TroopSlot,
  UploadedBaseImage,
} from '@/features/battle/types/battle';
import {
  canApproveRecommendation,
  clampCanvasZoom,
  validateArmyConfiguration,
  validateBaseImageFile,
  ZOOM_STEP,
} from '@/features/battle/utils/coordinateMapper';
import { battleService } from '@/services/battleService';

const DEFAULT_LAYERS: BattleAnnotationLayers = {
  highThreat: true,
  funnelZones: true,
  attackPaths: true,
  spellZones: true,
  suspectedTraps: true,
  buildingBoxes: false,
};

export function useBattleAnalysis() {
  const [workflowStage, setWorkflowStage] = React.useState<BattleWorkflowStage>('setup');
  const [uploadedBase, setUploadedBase] = React.useState<UploadedBaseImage | null>(
    DEMO_BASE_IMAGE
  );
  const [uploadError, setUploadError] = React.useState<string | null>(null);
  const [troops, setTroops] = React.useState<TroopSlot[]>(INITIAL_ARMY_TROOPS);
  const [armyError, setArmyError] = React.useState<string | null>(null);
  const [preferences, setPreferences] = React.useState<AttackPreferencesState>(
    INITIAL_ATTACK_PREFERENCES
  );

  const [analysisResult, setAnalysisResult] = React.useState<BattleAnalysisResult>(() =>
    buildMockBattleAnalysis(
      { preferences: INITIAL_ATTACK_PREFERENCES },
      { initialSeed: true }
    )
  );
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [analysisError, setAnalysisError] = React.useState<string | null>(null);
  const [actionFeedback, setActionFeedback] = React.useState<{
    tone: 'success' | 'warning' | 'info' | 'critical';
    message: string;
  } | null>(null);

  // Canvas interaction state
  const [zoom, setZoom] = React.useState(1);
  const [pan, setPan] = React.useState({ x: 0, y: 0 });
  const [layers, setLayers] = React.useState<BattleAnnotationLayers>(DEFAULT_LAYERS);
  const [selectedBuildingId, setSelectedBuildingId] = React.useState<string | null>(null);
  const [hoveredBuildingId, setHoveredBuildingId] = React.useState<string | null>(null);

  // Blueprint & Agent UI state
  const [selectedPhaseId, setSelectedPhaseId] = React.useState<string>('phase-2');
  const [expandedAgentIds, setExpandedAgentIds] = React.useState<string[]>([]);
  const [planModalOpen, setPlanModalOpen] = React.useState(false);

  const timersRef = React.useRef<number[]>([]);

  React.useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const clearStageTimers = React.useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const handleFileUpload = React.useCallback(async (file: File) => {
    const validation = validateBaseImageFile({
      name: file.name,
      size: file.size,
      type: file.type,
    });

    if (!validation.valid) {
      setUploadError(validation.error ?? 'Invalid image file.');
      return false;
    }

    setUploadError(null);

    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result ?? ''));
      reader.onerror = () => reject(new Error('Failed to read image file.'));
      reader.readAsDataURL(file);
    }).catch(() => '');

    if (!dataUrl) {
      setUploadError('Could not read the selected image file.');
      return false;
    }

    const dimensions = await new Promise<{ width: number; height: number }>((resolve) => {
      const img = new Image();
      img.onload = () =>
        resolve({
          width: img.naturalWidth || 1200,
          height: img.naturalHeight || 896,
        });
      img.onerror = () => resolve({ width: 1200, height: 896 });
      img.src = dataUrl;
    });

    setUploadedBase({
      id: `upload-${Date.now()}`,
      name: file.name,
      sizeBytes: file.size,
      mimeType: file.type || 'image/png',
      dataUrl,
      width: dimensions.width,
      height: dimensions.height,
      source: 'upload',
    });
    setActionFeedback({
      tone: 'info',
      message: `Loaded "${file.name}". Click Start AI Analysis to scout this base.`,
    });
    setWorkflowStage('setup');
    return true;
  }, []);

  const removeBaseImage = React.useCallback(() => {
    setUploadedBase(null);
    setUploadError(null);
    setWorkflowStage('setup');
    setActionFeedback({
      tone: 'warning',
      message: 'Base screenshot removed. Upload a PNG/JPG image or load the sample base.',
    });
  }, []);

  const loadDemoBaseImage = React.useCallback(() => {
    setUploadedBase(DEMO_BASE_IMAGE);
    setUploadError(null);
    setWorkflowStage('setup');
    setActionFeedback({
      tone: 'info',
      message: 'Loaded demonstration TH14 war base (sample mock asset).',
    });
  }, []);

  const updateTroopQuantity = React.useCallback((troopId: string, delta: number) => {
    setTroops((prev) => {
      const next = prev.map((slot) => {
        if (slot.id !== troopId) return slot;
        const clamped = Math.max(0, Math.min(slot.maxQuantity, slot.quantity + delta));
        return { ...slot, quantity: clamped };
      });
      const validation = validateArmyConfiguration(next);
      setArmyError(validation.valid ? null : validation.error ?? null);
      return next;
    });
  }, []);

  const updatePreference = React.useCallback(
    <K extends keyof AttackPreferencesState>(key: K, value: AttackPreferencesState[K]) => {
      setPreferences((prev) => ({ ...prev, [key]: value }));
      setWorkflowStage('setup');
    },
    []
  );

  const startAnalysis = React.useCallback(
    async (options?: { simulateError?: boolean }) => {
      if (!uploadedBase) {
        setUploadError(
          'Please upload an enemy base screenshot (PNG/JPG) or load the sample demo base first.'
        );
        return;
      }

      const armyCheck = validateArmyConfiguration(troops);
      if (!armyCheck.valid) {
        setArmyError(armyCheck.error ?? 'Army configuration is incomplete.');
        return;
      }

      clearStageTimers();
      setUploadError(null);
      setArmyError(null);
      setAnalysisError(null);
      setActionFeedback(null);
      setIsAnalyzing(true);
      setWorkflowStage('analysis');

      // Show realistic processing states on the agent cards while request runs
      setAnalysisResult((prev) => ({
        ...prev,
        statusBadge: 'Analyzing Base...',
        agentFindings: prev.agentFindings.map((agent, idx) => ({
          ...agent,
          status: idx === 0 ? 'Processing' : 'Pending',
          shortFinding:
            idx === 0
              ? 'Scanning uploaded base geometry and defense threat clusters...'
              : 'Waiting for upstream stage completion...',
        })),
      }));

      const t1 = window.setTimeout(() => {
        setWorkflowStage('strategy');
        setAnalysisResult((prev) => ({
          ...prev,
          statusBadge: 'Evaluating Strategy...',
          agentFindings: prev.agentFindings.map((agent) => {
            if (agent.id === 'scout') {
              return { ...agent, status: 'Complete' };
            }
            if (agent.id === 'tactician' || agent.id === 'critic') {
              return {
                ...agent,
                status: 'Processing',
                shortFinding: 'Synthesizing entry lanes, spells, and risk checks...',
              };
            }
            return agent;
          }),
        }));
      }, 220);
      timersRef.current.push(t1);

      try {
        const response = await battleService.analyzeBattleIntelligence({
          baseImage: {
            id: uploadedBase.id,
            name: uploadedBase.name,
            sizeBytes: uploadedBase.sizeBytes,
            mimeType: uploadedBase.mimeType,
            width: uploadedBase.width,
            height: uploadedBase.height,
            source: uploadedBase.source,
          },
          army: troops.map((t) => ({
            id: t.id,
            name: t.name,
            quantity: t.quantity,
            category: t.category,
          })),
          preferences,
          simulateError: options?.simulateError,
        });

        clearStageTimers();

        const nextData: BattleAnalysisResult = {
          ...response.data,
          baseImageUrl:
            uploadedBase.source === 'upload'
              ? uploadedBase.dataUrl
              : response.data.baseImageUrl,
          referenceWidth:
            uploadedBase.source === 'upload'
              ? uploadedBase.width
              : response.data.referenceWidth,
          referenceHeight:
            uploadedBase.source === 'upload'
              ? uploadedBase.height
              : response.data.referenceHeight,
        };

        setAnalysisResult(nextData);
        setWorkflowStage('review');
        setIsAnalyzing(false);
        setActionFeedback({
          tone: 'success',
          message:
            'AI War Room review complete (mock analysis). Review findings below and approve or request revision.',
        });
      } catch (err) {
        clearStageTimers();
        const message =
          err instanceof Error ? err.message : 'Unable to complete battle analysis.';
        setAnalysisError(message);
        setIsAnalyzing(false);
        setWorkflowStage('setup');
        setAnalysisResult((prev) => ({
          ...prev,
          statusBadge: 'Analysis Failed',
          agentFindings: prev.agentFindings.map((agent, idx) =>
            idx === 0
              ? {
                  ...agent,
                  status: 'Failed',
                  shortFinding: message,
                }
              : agent
          ),
        }));
      }
    },
    [clearStageTimers, preferences, troops, uploadedBase]
  );

  const toggleAgentExpanded = React.useCallback((agentId: string) => {
    setExpandedAgentIds((prev) =>
      prev.includes(agentId) ? prev.filter((id) => id !== agentId) : [...prev, agentId]
    );
  }, []);

  const toggleLayer = React.useCallback((layerKey: keyof BattleAnnotationLayers) => {
    setLayers((prev) => ({ ...prev, [layerKey]: !prev[layerKey] }));
  }, []);

  const zoomIn = React.useCallback(() => {
    setZoom((z) => clampCanvasZoom(z + ZOOM_STEP));
  }, []);

  const zoomOut = React.useCallback(() => {
    setZoom((z) => clampCanvasZoom(z - ZOOM_STEP));
  }, []);

  const resetCanvasView = React.useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const selectPhase = React.useCallback((phaseId: string) => {
    setSelectedPhaseId(phaseId);
    setAnalysisResult((prev) => {
      const target = prev.phases.find((p) => p.id === phaseId);
      if (target?.linkedLayer) {
        setLayers((curr) => ({ ...curr, [target.linkedLayer!]: true }));
      }
      return {
        ...prev,
        phases: prev.phases.map((p) => {
          if (p.id !== phaseId) return p;
          const nextStatus =
            p.status === 'pending'
              ? 'active'
              : p.status === 'active'
                ? 'completed'
                : 'active';
          return { ...p, status: nextStatus };
        }),
      };
    });
  }, []);

  const handleRecommendationDecision = React.useCallback(
    async (decision: 'approve' | 'reject' | 'revise') => {
      if (decision === 'approve' && !canApproveRecommendation(workflowStage, analysisResult.recommendation.approvalStatus)) {
        setActionFeedback({
          tone: 'warning',
          message: 'Run Start AI Analysis to reach Review stage before approving.',
        });
        return;
      }

      const res = await battleService.submitRecommendationDecision({
        analysisId: analysisResult.analysisId,
        decision,
      });

      const nextApproval = res.data.approvalStatus;

      setAnalysisResult((prev) => ({
        ...prev,
        statusBadge:
          nextApproval === 'approved'
            ? 'Plan Approved'
            : nextApproval === 'rejected'
              ? 'Plan Rejected'
              : 'Revision Requested',
        recommendation: {
          ...prev.recommendation,
          approvalStatus: nextApproval,
        },
        agentFindings: prev.agentFindings.map((agent) => {
          if (agent.id === 'reviewer') {
            return {
              ...agent,
              status:
                nextApproval === 'approved'
                  ? 'Approved'
                  : nextApproval === 'revision_requested'
                    ? 'Needs Revision'
                    : 'Reviewed',
              shortFinding:
                nextApproval === 'approved'
                  ? 'Player approved attack blueprint for war execution.'
                  : nextApproval === 'rejected'
                    ? 'Player rejected this recommendation.'
                    : 'Revision requested — adjust troops or preferences and re-run.',
            };
          }
          if (agent.id === 'critic' && nextApproval === 'revision_requested') {
            return { ...agent, status: 'Needs Revision' };
          }
          return agent;
        }),
      }));

      if (nextApproval === 'revision_requested') {
        setWorkflowStage('setup');
        setActionFeedback({
          tone: 'warning',
          message:
            'Revision requested. Adjust Attack Preferences or Army Configuration and run AI Analysis again.',
        });
      } else if (nextApproval === 'approved') {
        setActionFeedback({
          tone: 'success',
          message: 'Recommendation approved! Attack blueprint is locked for Live Raid.',
        });
      } else {
        setActionFeedback({
          tone: 'critical',
          message: 'Recommendation rejected. Select an alternate Strategy or upload another base.',
        });
      }
    },
    [analysisResult.analysisId, analysisResult.recommendation.approvalStatus, workflowStage]
  );

  const activeBuilding: DetectedBuilding | null = React.useMemo(() => {
    const targetId = selectedBuildingId ?? hoveredBuildingId;
    if (!targetId) return null;
    return analysisResult.detectedBuildings.find((b) => b.id === targetId) ?? null;
  }, [analysisResult.detectedBuildings, hoveredBuildingId, selectedBuildingId]);

  const approvalEnabled = canApproveRecommendation(
    workflowStage,
    analysisResult.recommendation.approvalStatus
  );

  return {
    workflowStage,
    uploadedBase,
    uploadError,
    troops,
    armyError,
    preferences,
    analysisResult,
    isAnalyzing,
    analysisError,
    actionFeedback,
    zoom,
    pan,
    setPan,
    layers,
    selectedBuildingId,
    setSelectedBuildingId,
    hoveredBuildingId,
    setHoveredBuildingId,
    activeBuilding,
    selectedPhaseId,
    expandedAgentIds,
    planModalOpen,
    setPlanModalOpen,
    approvalEnabled,
    handleFileUpload,
    removeBaseImage,
    loadDemoBaseImage,
    updateTroopQuantity,
    updatePreference,
    startAnalysis,
    toggleAgentExpanded,
    toggleLayer,
    zoomIn,
    zoomOut,
    resetCanvasView,
    selectPhase,
    handleRecommendationDecision,
  };
}
