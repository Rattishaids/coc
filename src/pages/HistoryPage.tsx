import * as React from 'react';
import { HistoryPageHeader } from '@/features/history/components/HistoryPageHeader';
import { HistoryStatsRow } from '@/features/history/components/HistoryStatsRow';
import { PastAttacksList } from '@/features/history/components/PastAttacksList';
import { AttackReplayDetails } from '@/features/history/components/AttackReplayDetails';
import { AgentMemoryPanel } from '@/features/history/components/AgentMemoryPanel';
import { StrategyPatternsChart } from '@/features/history/components/StrategyPatternsChart';
import { KeyTakeawaysPanel } from '@/features/history/components/KeyTakeawaysPanel';
import { StrategyMemoryTab } from '@/features/history/components/StrategyMemoryTab';
import { AgentMemoryTab } from '@/features/history/components/AgentMemoryTab';
import { InsightsTab } from '@/features/history/components/InsightsTab';
import {
  INITIAL_ATTACK_RECORDS,
  INITIAL_HISTORY_STATS,
  INITIAL_STRATEGY_DISTRIBUTION,
} from '@/features/history/data/history.mock';
import type { HistoryTabId } from '@/features/history/types/history';

export function HistoryPage() {
  const [activeTab, setActiveTab] = React.useState<HistoryTabId>('Attack History');
  const [attacks] = React.useState(INITIAL_ATTACK_RECORDS);
  const [selectedAttackId, setSelectedAttackId] = React.useState(INITIAL_ATTACK_RECORDS[0].id);
  const [stats] = React.useState(INITIAL_HISTORY_STATS);
  const [distribution] = React.useState(INITIAL_STRATEGY_DISTRIBUTION);

  const selectedAttack = React.useMemo(
    () => attacks.find((a) => a.id === selectedAttackId) ?? attacks[0],
    [attacks, selectedAttackId]
  );

  return (
    <div className="min-h-screen bg-[#190D29] text-[#F8F1FF]">
      <HistoryPageHeader activeTab={activeTab} onSelectTab={setActiveTab} />

      <main className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:pl-[132px] space-y-4">
        {activeTab === 'Attack History' ? (
          <>
            {/* Top Statistics Row */}
            <HistoryStatsRow stats={stats} />

            {/* Main Content Grid: Left Past Attacks, Right Attack Replay & Details */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.75fr)]">
              <PastAttacksList
                attacks={attacks}
                selectedAttackId={selectedAttack.id}
                onSelectAttack={setSelectedAttackId}
              />
              <AttackReplayDetails attack={selectedAttack} />
            </div>

            {/* Lower Row: Agent Memory, Strategy Patterns, Key Takeaways */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <AgentMemoryPanel findings={selectedAttack.agentFindings} />
              <StrategyPatternsChart
                distribution={distribution}
                totalAttacks={stats.totalAttacks}
              />
              <KeyTakeawaysPanel takeaways={selectedAttack.takeaways} />
            </div>
          </>
        ) : activeTab === 'Strategy Memory' ? (
          <StrategyMemoryTab attacks={attacks} />
        ) : activeTab === 'Agent Memory' ? (
          <AgentMemoryTab attacks={attacks} />
        ) : (
          <InsightsTab attacks={attacks} />
        )}
      </main>
    </div>
  );
}

export default HistoryPage;
