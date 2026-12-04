import { AgentDiscussionItem } from '@/features/agents/components/AgentDiscussionItem';
import type { AgentDiscussionMessage } from '@/features/agents/types/agents';

export interface AgentDiscussionPanelProps {
  messages: AgentDiscussionMessage[];
  expandedIds: string[];
  onToggleExpand: (id: string) => void;
}

export function AgentDiscussionPanel({
  messages,
  expandedIds,
  onToggleExpand,
}: AgentDiscussionPanelProps) {
  return (
    <section
      aria-label="Agent Discussion Key Insights"
      className="flex h-full flex-col justify-between rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)]"
    >
      <div className="flex items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src="/images/village/village-castle-icon.png"
            alt=""
            className="h-5 w-5 shrink-0 object-contain"
          />
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg truncate">
            Agent Discussion (Key Insights)
          </h2>
        </div>

        <span className="text-[10.5px] font-medium text-[#B89FD4] shrink-0">
          Structured Findings
        </span>
      </div>

      <div className="space-y-1.5">
        {messages.map((msg) => (
          <AgentDiscussionItem
            key={msg.id}
            message={msg}
            expanded={expandedIds.includes(msg.id)}
            onToggleExpand={() => onToggleExpand(msg.id)}
          />
        ))}
      </div>
    </section>
  );
}
