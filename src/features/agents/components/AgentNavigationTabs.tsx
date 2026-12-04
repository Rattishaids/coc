import { Clock, FileText, GitBranch, RefreshCw } from 'lucide-react';
import type { AgentCollaborationTabId } from '@/features/agents/types/agents';
import { cn } from '@/utils/cn';

const AGENT_TABS: ReadonlyArray<{
  id: AgentCollaborationTabId;
  label: string;
  Icon: typeof RefreshCw;
}> = [
  { id: 'collaboration', label: 'Collaboration', Icon: RefreshCw },
  { id: 'agent-logs', label: 'Agent Logs', Icon: FileText },
  { id: 'decision-flow', label: 'Decision Flow', Icon: GitBranch },
  { id: 'past-runs', label: 'Past Runs', Icon: Clock },
];

export interface AgentNavigationTabsProps {
  activeTab: AgentCollaborationTabId;
  onSelectTab: (tab: AgentCollaborationTabId) => void;
}

export function AgentNavigationTabs({
  activeTab,
  onSelectTab,
}: AgentNavigationTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Agent Collaboration sections"
      className="flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-[#B832D4]/45 bg-[#2A0E42]/85 p-1 shadow-[0_8px_22px_rgba(10,4,20,0.55)] backdrop-blur-md no-scrollbar"
    >
      {AGENT_TABS.map(({ id, label, Icon }) => {
        const isActive = id === activeTab;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            id={`agent-tab-${id}`}
            aria-selected={isActive}
            aria-controls={`agent-panel-${id}`}
            onClick={() => onSelectTab(id)}
            className={cn(
              'inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11.5px] font-bold transition-all duration-150 whitespace-nowrap cursor-pointer',
              isActive
                ? 'border border-[#F06ACB]/85 bg-gradient-to-r from-[#D93DF2] via-[#B832D4] to-[#6E1A9E] text-[#F8F1FF] shadow-[0_0_16px_rgba(216,61,242,0.55)]'
                : 'border border-transparent text-[#DDD0EC] hover:border-[#B832D4]/40 hover:bg-[#3B1554]/70 hover:text-[#F8F1FF]'
            )}
          >
            <Icon
              className={cn(
                'h-3.5 w-3.5 shrink-0',
                isActive ? 'text-[#FFC247]' : 'text-[#D3C0E6]'
              )}
              aria-hidden="true"
            />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
