import * as React from 'react';
import type {
  VillagePriorityLevel,
  VillageTabId,
  VillageUpgradeItem,
} from '@/features/village/types/village';

export function useUpgradePlan(upgrades: VillageUpgradeItem[]) {
  const [activeTab, setActiveTab] = React.useState<VillageTabId>('overview');
  const [priorityFilter, setPriorityFilter] = React.useState<'All' | VillagePriorityLevel>('All');
  const [expandedUpgradeIds, setExpandedUpgradeIds] = React.useState<string[]>([]);
  const [expandedRecommendationIds, setExpandedRecommendationIds] = React.useState<string[]>([]);
  const [researchDetailsOpen, setResearchDetailsOpen] = React.useState(false);

  const toggleUpgradeExpanded = React.useCallback((id: string) => {
    setExpandedUpgradeIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const toggleRecommendationExpanded = React.useCallback((id: string) => {
    setExpandedRecommendationIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const filteredUpgrades = React.useMemo(() => {
    if (priorityFilter === 'All') return upgrades;
    return upgrades.filter((item) => item.priority === priorityFilter);
  }, [priorityFilter, upgrades]);

  const topThreeUpgrades = React.useMemo(() => upgrades.slice(0, 3), [upgrades]);

  return {
    activeTab,
    setActiveTab,
    priorityFilter,
    setPriorityFilter,
    filteredUpgrades,
    topThreeUpgrades,
    expandedUpgradeIds,
    toggleUpgradeExpanded,
    expandedRecommendationIds,
    toggleRecommendationExpanded,
    researchDetailsOpen,
    setResearchDetailsOpen,
  };
}
