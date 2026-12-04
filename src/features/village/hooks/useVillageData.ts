import * as React from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { INITIAL_VILLAGE_DATA } from '@/features/village/data/village.mock';
import type {
  VillageIntelligenceData,
  VillageViewMode,
} from '@/features/village/types/village';
import { validateBuilderAssignment } from '@/features/village/utils/villageMetrics';
import { settingsService } from '@/services/settingsService';
import { villageService } from '@/services/villageService';

const VILLAGE_QUERY_KEY = ['village', 'intelligence'] as const;

export function useVillageData() {
  const queryClient = useQueryClient();
  const [viewMode, setViewMode] = React.useState<VillageViewMode>('standard');
  const [selectedBuildingId, setSelectedBuildingId] = React.useState<string | null>(null);
  const [hoveredBuildingId, setHoveredBuildingId] = React.useState<string | null>(null);
  const [feedbackBanner, setFeedbackBanner] = React.useState<{
    tone: 'success' | 'warning' | 'critical' | 'info';
    message: string;
  } | null>(null);

  const villageQuery = useQuery({
    queryKey: VILLAGE_QUERY_KEY,
    queryFn: () => villageService.getVillageIntelligence(),
    staleTime: 60_000,
  });

  const settingsQuery = useQuery({
    queryKey: ['settings', 'rules'],
    queryFn: () => settingsService.getRulesSettings(),
    staleTime: 60_000,
  });

  const villageData: VillageIntelligenceData =
    villageQuery.data?.data ?? INITIAL_VILLAGE_DATA;

  const activeBuilding = React.useMemo(() => {
    const targetId = hoveredBuildingId ?? selectedBuildingId;
    if (!targetId) return null;
    return villageData.buildingMarkers.find((b) => b.id === targetId) ?? null;
  }, [hoveredBuildingId, selectedBuildingId, villageData.buildingMarkers]);

  const builderMutation = useMutation({
    mutationFn: async ({
      builderId,
      upgradeId,
    }: {
      builderId: string;
      upgradeId: string | null;
    }) => {
      const check = validateBuilderAssignment(
        villageData.builders,
        villageData.upgrades,
        builderId,
        upgradeId
      );
      if (!check.valid) {
        throw new Error(check.reason ?? 'Invalid builder assignment.');
      }
      await villageService.assignBuilderPlan({ builderId, upgradeId });
      return { builderId, upgradeId };
    },
    onSuccess: ({ builderId, upgradeId }) => {
      queryClient.setQueryData(
        VILLAGE_QUERY_KEY,
        (old: Awaited<ReturnType<typeof villageService.getVillageIntelligence>> | undefined) => {
          const base = old?.data ?? villageData;
          const upgrade = upgradeId
            ? base.upgrades.find((u) => u.id === upgradeId)
            : undefined;

          const nextBuilders = base.builders.map((b) => {
            if (b.id !== builderId) return b;
            if (!upgrade) {
              return {
                id: b.id,
                builderNumber: b.builderNumber,
                name: b.name,
                portraitUrl: b.portraitUrl,
                status: 'Available' as const,
              };
            }
            return {
              ...b,
              status: 'Busy' as const,
              assignedUpgradeId: upgrade.id,
              assignedName: upgrade.name,
              remainingHours: upgrade.durationHours,
              remainingLabel: upgrade.durationLabel,
              completionPct: 5,
            };
          });

          const nextUpgrades = base.upgrades.map((u) => {
            if (u.assignedBuilderId === builderId && u.id !== upgradeId) {
              return { ...u, assignedBuilderId: undefined };
            }
            if (upgradeId && u.id === upgradeId) {
              return { ...u, assignedBuilderId: builderId };
            }
            return u;
          });

          return {
            success: true,
            isMockData: base.isMockData,
            timestamp: new Date().toISOString(),
            data: {
              ...base,
              builders: nextBuilders,
              upgrades: nextUpgrades,
              updatedAt: new Date().toISOString(),
            },
          };
        }
      );

      const builderName =
        villageData.builders.find((b) => b.id === builderId)?.name ?? 'Builder';
      if (upgradeId) {
        const upgName =
          villageData.upgrades.find((u) => u.id === upgradeId)?.name ?? 'Upgrade';
        setFeedbackBanner({
          tone: 'success',
          message: `Planning update: ${builderName} assigned to ${upgName}. (Planning simulation — does not alter in-game village.)`,
        });
      } else {
        setFeedbackBanner({
          tone: 'info',
          message: `${builderName} released to Available pool in your village plan.`,
        });
      }
    },
    onError: (err) => {
      setFeedbackBanner({
        tone: 'critical',
        message: err instanceof Error ? err.message : 'Unable to update builder plan.',
      });
    },
  });

  const recommendationMutation = useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: string;
      status: 'accepted' | 'dismissed';
    }) => {
      await villageService.reviewRecommendation(id, status);
      return { id, status };
    },
    onSuccess: ({ id, status }) => {
      queryClient.setQueryData(
        VILLAGE_QUERY_KEY,
        (old: Awaited<ReturnType<typeof villageService.getVillageIntelligence>> | undefined) => {
          const base = old?.data ?? villageData;
          return {
            success: true,
            isMockData: base.isMockData,
            timestamp: new Date().toISOString(),
            data: {
              ...base,
              recommendations: base.recommendations.map((rec) =>
                rec.id === id ? { ...rec, reviewStatus: status } : rec
              ),
            },
          };
        }
      );
      setFeedbackBanner({
        tone: status === 'accepted' ? 'success' : 'warning',
        message:
          status === 'accepted'
            ? 'Recommendation accepted into your upgrade planning view.'
            : 'Recommendation dismissed for this session.',
      });
    },
  });

  return {
    villageData,
    rulesConfig: settingsQuery.data?.data,
    isLoading: villageQuery.isLoading,
    isError: villageQuery.isError,
    errorMessage:
      villageQuery.error instanceof Error
        ? villageQuery.error.message
        : 'Unable to load Village Intelligence.',
    refetch: villageQuery.refetch,
    viewMode,
    setViewMode,
    selectedBuildingId,
    setSelectedBuildingId,
    hoveredBuildingId,
    setHoveredBuildingId,
    activeBuilding,
    feedbackBanner,
    setFeedbackBanner,
    assignBuilder: builderMutation.mutateAsync,
    isUpdatingBuilder: builderMutation.isPending,
    reviewRecommendation: recommendationMutation.mutate,
  };
}
