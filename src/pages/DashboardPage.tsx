import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { LoadingState } from '@/components/ui/LoadingState';
import { ActiveAgentsPanel } from '@/features/dashboard/components/ActiveAgentsPanel';
import { BattleFeatureCard } from '@/features/dashboard/components/BattleFeatureCard';
import { BuilderLabSummary } from '@/features/dashboard/components/BuilderLabSummary';
import { DashboardHero } from '@/features/dashboard/components/DashboardHero';
import { RecentRecommendationsPanel } from '@/features/dashboard/components/RecentRecommendationsPanel';
import { ResourceOverview } from '@/features/dashboard/components/ResourceOverview';
import { UpcomingWarPanel } from '@/features/dashboard/components/UpcomingWarPanel';
import { VillageFeatureCard } from '@/features/dashboard/components/VillageFeatureCard';
import { VillageSummaryCard } from '@/features/dashboard/components/VillageSummaryCard';
import { useWarRoomDashboardQuery } from '@/hooks/useFoundationQueries';

export function DashboardPage() {
  const { data, isLoading, isError, refetch } = useWarRoomDashboardQuery();
  const dashboard = data?.data;

  if (isLoading) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 pt-20 pb-8 sm:px-6 lg:px-8">
        <LoadingState
          title="Preparing War Room"
          description="Loading CLANVYRE strategic overview and village status."
        />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 pt-20 pb-8 sm:px-6 lg:px-8">
        <ErrorState
          title="Unable to Load War Room Dashboard"
          description="Could not retrieve dashboard overview data. Retry or check mock development settings."
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 pt-20 pb-8 sm:px-6 lg:px-8">
        <EmptyState
          title="No War Room Data Available"
          description="Switch to mock mode or refresh to populate your Clash of Clans War Room overview."
          actionLabel="Reload Dashboard"
          onAction={() => refetch()}
        />
      </div>
    );
  }

  return (
    <div className="pb-6">
      {/* Full-bleed Castle Hero with Barbarian & Archer Queen */}
      <DashboardHero />

      {/* Main Dashboard Card Stack */}
      <div className="relative z-20 mx-auto -mt-7 max-w-[1440px] space-y-4 px-4 sm:px-6 lg:px-7">
        {/* Row 1: Two Large Feature Action Cards */}
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <BattleFeatureCard />
          <VillageFeatureCard />
        </div>

        {/* Row 2: Village TH Summary + 4 Resources + Builders & Laboratory */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 xl:grid-cols-[2.6fr_5.7fr_3.7fr]">
          <div className="md:col-span-6 xl:col-span-1">
            <VillageSummaryCard village={dashboard.village} />
          </div>
          <div className="md:col-span-12 xl:col-span-1">
            <ResourceOverview resources={dashboard.resources} />
          </div>
          <div className="md:col-span-6 xl:col-span-1">
            <BuilderLabSummary builderLab={dashboard.builderLab} />
          </div>
        </div>

        {/* Row 3: Active Agents + Upcoming War + Recent Recommendations */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5 flex">
            <ActiveAgentsPanel
              agents={dashboard.agents}
              statusSummary={dashboard.agentsStatusSummary}
            />
          </div>
          <div className="lg:col-span-3 flex">
            <UpcomingWarPanel upcomingWar={dashboard.upcomingWar} />
          </div>
          <div className="lg:col-span-4 flex">
            <RecentRecommendationsPanel recommendations={dashboard.recommendations} />
          </div>
        </div>
      </div>
    </div>
  );
}
