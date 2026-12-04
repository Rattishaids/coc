import * as React from 'react';
import { RaidPageHeader } from '@/features/raid/components/RaidPageHeader';
import { BattlefieldViewerRaid } from '@/features/raid/components/BattlefieldViewerRaid';
import { LiveBattleStatus } from '@/features/raid/components/LiveBattleStatus';
import { AITacticalGuidance } from '@/features/raid/components/AITacticalGuidance';
import { BattlePhaseTracker } from '@/features/raid/components/BattlePhaseTracker';
import { AgentUpdatesLive } from '@/features/raid/components/AgentUpdatesLive';
import { CurrentTroopsSpells } from '@/features/raid/components/CurrentTroopsSpells';
import { GuidanceHistory } from '@/features/raid/components/GuidanceHistory';
import { RaidBottomControls } from '@/features/raid/components/RaidBottomControls';
import { INITIAL_RAID_SESSION } from '@/features/raid/data/raid.mock';
import type { RaidMode } from '@/features/raid/types/raid';

export function RaidPage() {
  const [session, setSession] = React.useState(INITIAL_RAID_SESSION);

  const handleModeChange = (mode: RaidMode) => {
    setSession((prev) => ({ ...prev, mode }));
  };

  const handleTogglePlay = () => {
    setSession((prev) => ({ ...prev, isPlaying: !prev.isPlaying }));
  };

  const handleSpeedChange = (playbackSpeed: string) => {
    setSession((prev) => ({ ...prev, playbackSpeed }));
  };

  const handleTogglePauseGuidance = () => {
    setSession((prev) => ({ ...prev, isGuidancePaused: !prev.isGuidancePaused }));
  };

  const handleEndRaid = () => {
    setSession((prev) => ({ ...prev, status: 'completed' as const, isPlaying: false }));
  };

  return (
    <div className="min-h-screen bg-[#190D29] text-[#F8F1FF]">
      <RaidPageHeader currentMode={session.mode} onChangeMode={handleModeChange} />

      <main className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:pl-[132px] space-y-4">
        {/* Main Grid: Left Battlefield Viewer, Right Status & AI Guidance */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,1fr)]">
          {/* Battlefield Viewer takes 2 columns on large screens */}
          <div className="lg:col-span-1.5 flex flex-col">
            <BattlefieldViewerRaid
              mapImageUrl={session.mapImageUrl}
              referenceWidth={session.referenceWidth}
              referenceHeight={session.referenceHeight}
              isPlaying={session.isPlaying}
              elapsedSeconds={session.elapsedSeconds}
              totalDurationSeconds={session.totalDurationSeconds}
              playbackSpeed={session.playbackSpeed}
              onTogglePlay={handleTogglePlay}
              onSpeedChange={handleSpeedChange}
            />
          </div>

          {/* Right Column 1: Live Battle Status & Phase Tracker */}
          <div className="space-y-4">
            <LiveBattleStatus
              timeRemainingStr={session.timeRemainingStr}
              destructionPct={session.destructionPct}
              starsCount={session.starsCount}
              troops={session.troops}
            />
            <BattlePhaseTracker phases={session.phases} />
          </div>

          {/* Right Column 2: AI Tactical Guidance & Live Agent Updates */}
          <div className="space-y-4">
            <AITacticalGuidance guidance={session.currentGuidance} />
            <AgentUpdatesLive updates={session.liveUpdates} />
          </div>
        </div>

        {/* Bottom Grid: Troops & Spells, Guidance History */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <CurrentTroopsSpells items={session.troops} />
          <GuidanceHistory history={session.history} />
        </div>

        {/* Bottom Control Bar & Disclaimer */}
        <RaidBottomControls
          isGuidancePaused={session.isGuidancePaused}
          onTogglePauseGuidance={handleTogglePauseGuidance}
          onEndRaid={handleEndRaid}
        />
      </main>
    </div>
  );
}

export default RaidPage;
