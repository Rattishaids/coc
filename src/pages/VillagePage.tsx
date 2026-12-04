import { X } from 'lucide-react';
import { ErrorState } from '@/components/ui/ErrorState';
import { LoadingState } from '@/components/ui/LoadingState';
import {
  AIRecommendationsPanel,
  BuilderAllocationPanel,
  BuilderPlanTab,
  LaboratoryResearchCard,
  ResearchTab,
  ResourcePlanningPanel,
  ResourcesTab,
  UpgradePlanTab,
  UpgradePriorityPanel,
  VillageLayoutPanel,
  VillagePageHeader,
  VillageResourceSummary,
  WarAwarenessCard,
  useUpgradePlan,
  useVillageData,
} from '@/features/village';
import { cn } from '@/utils/cn';

export function VillagePage() {
  const {
    villageData,
    isLoading,
    isError,
    errorMessage,
    refetch,
    viewMode,
    setViewMode,
    selectedBuildingId,
    setSelectedBuildingId,
    hoveredBuildingId,
    setHoveredBuildingId,
    activeBuilding,
    feedbackBanner,
    setFeedbackBanner,
    assignBuilder,
    isUpdatingBuilder,
    reviewRecommendation,
  } = useVillageData();

  const {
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
  } = useUpgradePlan(villageData.upgrades);

  return (
    <div className="pb-5">
      <VillagePageHeader activeTab={activeTab} onSelectTab={setActiveTab} />

      <div className="relative z-20 mx-auto -mt-2.5 max-w-[1440px] space-y-2.5 px-4 sm:px-6 lg:px-7">
        {/* Top Resource & Status Summary Row */}
        <VillageResourceSummary village={villageData} />

        {/* Status / Feedback Banner */}
        {feedbackBanner ? (
          <div
            role="status"
            className={cn(
              'flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold',
              feedbackBanner.tone === 'success'
                ? 'border-[#49B77A]/50 bg-[#183828]/85 text-[#7AE0A6]'
                : feedbackBanner.tone === 'warning'
                  ? 'border-[#FFC247]/50 bg-[#3B2614]/85 text-[#FFE28A]'
                  : feedbackBanner.tone === 'critical'
                    ? 'border-[#E45C55]/50 bg-[#3D1620]/85 text-[#F69893]'
                    : 'border-[#B832D4]/45 bg-[#2A0E42]/85 text-[#E2D2F2]'
            )}
          >
            <span>{feedbackBanner.message}</span>
            <button
              type="button"
              onClick={() => setFeedbackBanner(null)}
              aria-label="Dismiss notification"
              className="inline-flex h-5 w-5 items-center justify-center rounded text-current opacity-80 hover:opacity-100 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : null}

        {isLoading ? (
          <LoadingState
            title="Loading Village Intelligence"
            description="Synchronizing mock village layout, builders, and upgrade priorities..."
          />
        ) : isError ? (
          <ErrorState
            title="Unable to Load Village Data"
            description={errorMessage}
            onRetry={() => refetch()}
          />
        ) : activeTab === 'overview' ? (
          <div
            id="village-panel-overview"
            role="tabpanel"
            aria-labelledby="village-tab-overview"
            className="space-y-2.5"
          >
            {/* Middle 3-Column Row: Large Village Layout | Next Upgrades | AI Recommendations + War Awareness */}
            <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-12 xl:grid-cols-[minmax(0,1.42fr)_minmax(0,1.02fr)_minmax(0,1.04fr)] lg:items-stretch">
              <div className="min-w-0 lg:col-span-12 xl:col-span-1">
                <VillageLayoutPanel
                  village={villageData}
                  viewMode={viewMode}
                  onChangeViewMode={setViewMode}
                  selectedBuildingId={selectedBuildingId}
                  hoveredBuildingId={hoveredBuildingId}
                  activeBuilding={activeBuilding}
                  onSelectBuilding={setSelectedBuildingId}
                  onHoverBuilding={setHoveredBuildingId}
                />
              </div>

              <div className="min-w-0 lg:col-span-6 xl:col-span-1">
                <UpgradePriorityPanel
                  upgrades={topThreeUpgrades}
                  expandedIds={expandedUpgradeIds}
                  onToggleExpand={toggleUpgradeExpanded}
                  onViewFullPlan={() => setActiveTab('upgrade-plan')}
                />
              </div>

              <div className="flex min-w-0 flex-col justify-between gap-2.5 lg:col-span-6 xl:col-span-1">
                <AIRecommendationsPanel
                  recommendations={villageData.recommendations}
                  expandedIds={expandedRecommendationIds}
                  onToggleExpand={toggleRecommendationExpanded}
                  onReview={(id, status) => reviewRecommendation({ id, status })}
                />
                <WarAwarenessCard warAwareness={villageData.warAwareness} />
              </div>
            </div>

            {/* Bottom 3-Column Row: Resource Planning | Builder Allocation | Laboratory Research */}
            <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-12 xl:grid-cols-[minmax(0,0.98fr)_minmax(0,1.24fr)_minmax(0,0.98fr)] lg:items-stretch">
              <div className="min-w-0 lg:col-span-4 xl:col-span-1">
                <ResourcePlanningPanel resources={villageData.resources} />
              </div>

              <div className="min-w-0 lg:col-span-4 xl:col-span-1">
                <BuilderAllocationPanel
                  builders={villageData.builders}
                  upgrades={villageData.upgrades}
                  onAssignBuilder={assignBuilder}
                  isUpdating={isUpdatingBuilder}
                />
              </div>

              <div className="min-w-0 lg:col-span-4 xl:col-span-1">
                <LaboratoryResearchCard
                  laboratory={villageData.laboratory}
                  detailsOpen={researchDetailsOpen}
                  onToggleDetails={() => setResearchDetailsOpen((open) => !open)}
                />
              </div>
            </div>
          </div>
        ) : activeTab === 'upgrade-plan' ? (
          <UpgradePlanTab
            upgrades={filteredUpgrades}
            allUpgradesCount={villageData.upgrades.length}
            priorityFilter={priorityFilter}
            onChangePriorityFilter={setPriorityFilter}
            expandedUpgradeIds={expandedUpgradeIds}
            onToggleUpgradeExpand={toggleUpgradeExpanded}
            warAwareness={villageData.warAwareness}
            onGoToBuilders={() => setActiveTab('builder-plan')}
          />
        ) : activeTab === 'builder-plan' ? (
          <BuilderPlanTab
            village={villageData}
            onAssignBuilder={assignBuilder}
            isUpdatingBuilder={isUpdatingBuilder}
          />
        ) : activeTab === 'research' ? (
          <ResearchTab
            laboratory={villageData.laboratory}
            detailsOpen={researchDetailsOpen}
            onToggleDetails={() => setResearchDetailsOpen((open) => !open)}
          />
        ) : (
          <ResourcesTab village={villageData} />
        )}
      </div>
    </div>
  );
}
