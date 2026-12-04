import { create } from 'zustand';
import type { StrategicMode, WorkflowStageId } from '@/utils/workflow';

export interface UserPreferences {
  requireCriticApproval: boolean;
  requireHumanSignOff: boolean;
  preferThreeStarStrategies: boolean;
  protectDarkElixirPriority: boolean;
}

interface AppState {
  selectedMode: StrategicMode;
  workflowStage: WorkflowStageId;
  useMockData: boolean;
  preferences: UserPreferences;
  setSelectedMode: (mode: StrategicMode) => void;
  setWorkflowStage: (stage: WorkflowStageId) => void;
  setUseMockData: (enabled: boolean) => void;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
}

const initialMockEnv = import.meta.env.VITE_USE_MOCK_DATA !== 'false';

export const useAppStore = create<AppState>((set) => ({
  selectedMode: 'battle',
  workflowStage: 'intake',
  useMockData: initialMockEnv,
  preferences: {
    requireCriticApproval: true,
    requireHumanSignOff: true,
    preferThreeStarStrategies: true,
    protectDarkElixirPriority: false,
  },
  setSelectedMode: (selectedMode) => set({ selectedMode }),
  setWorkflowStage: (workflowStage) => set({ workflowStage }),
  setUseMockData: (useMockData) => set({ useMockData }),
  updatePreferences: (patch) =>
    set((state) => ({
      preferences: { ...state.preferences, ...patch },
    })),
}));
