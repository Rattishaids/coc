import { ChevronDown, Radio } from 'lucide-react';
import type {
  AgentId,
  AgentTimelineEvent,
  SpecializedAgent,
} from '@/features/agents/types/agents';
import {
  filterAgentTimeline,
  getAgentStatusBadgeStyle,
} from '@/features/agents/utils/agentWorkflow';
import type { SseConnectionState } from '@/services/eventService';
import { cn } from '@/utils/cn';

export interface LiveActivityTimelineProps {
  events: AgentTimelineEvent[];
  agents: SpecializedAgent[];
  agentFilter: 'all' | AgentId;
  onChangeAgentFilter: (filter: 'all' | AgentId) => void;
  expandedEventIds: string[];
  onToggleEventExpand: (id: string) => void;
  isMockData: boolean;
  sseState: SseConnectionState;
}

export function LiveActivityTimeline({
  events,
  agents,
  agentFilter,
  onChangeAgentFilter,
  expandedEventIds,
  onToggleEventExpand,
  isMockData,
  sseState,
}: LiveActivityTimelineProps) {
  const visibleEvents = filterAgentTimeline(events, agentFilter);

  return (
    <section
      aria-label="Live Activity Timeline"
      className="flex h-full flex-col rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-2 min-w-0">
          <Radio className="h-4.5 w-4.5 shrink-0 text-[#FFC247]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg truncate">
            Live Activity Timeline
          </h2>
          <span className="rounded-md border border-[#A78BFA]/35 bg-[#2A0E42]/90 px-1.5 py-0.5 text-[10px] font-semibold text-[#C7B5FD]">
            {isMockData
              ? 'Mock Events'
              : sseState === 'connected'
                ? 'SSE Live'
                : 'Stream Idle'}
          </span>
        </div>

        <div className="relative shrink-0">
          <select
            id="timeline-agent-filter"
            aria-label="Filter timeline by agent"
            value={agentFilter}
            onChange={(e) => onChangeAgentFilter(e.target.value as 'all' | AgentId)}
            className="appearance-none rounded-lg border border-[#B832D4]/45 bg-[#240B38] py-1 pl-2.5 pr-6 text-[11px] font-semibold text-[#F8F1FF] focus:border-[#FFC247] focus:outline-none cursor-pointer"
          >
            <option value="all" className="bg-[#190D29]">
              All Agents
            </option>
            {agents.map((a) => (
              <option key={a.id} value={a.id} className="bg-[#190D29]">
                {a.name}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 text-[#D3C0E6]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Scrollable Chronological Feed */}
      <div className="relative max-h-[188px] overflow-y-auto pr-1 space-y-0.5">
        {visibleEvents.length === 0 ? (
          <p className="py-6 text-center text-xs text-[#D3C0E6]">
            No timeline events for the selected agent filter.
          </p>
        ) : (
          visibleEvents.map((event, idx) => {
            const expanded = expandedEventIds.includes(event.id);
            const statusStyle = getAgentStatusBadgeStyle(event.status);

            return (
              <div key={event.id} className="relative pl-5">
                {/* Vertical connector line */}
                {idx < visibleEvents.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-[5px] top-2.5 bottom-[-4px] w-[1.5px] bg-[#B832D4]/45"
                  />
                ) : null}

                {/* Glowing Magenta Node Dot */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#1B092B]',
                    event.isNew
                      ? 'bg-[#FFC247] shadow-[0_0_8px_#FFC247]'
                      : 'bg-[#F06ACB]'
                  )}
                />

                <button
                  type="button"
                  onClick={() => onToggleEventExpand(event.id)}
                  aria-expanded={expanded}
                  className="flex w-full items-center justify-between gap-2 rounded-lg px-2 py-0.5 text-left text-[11.5px] transition-colors hover:bg-[#3B1554]/55 cursor-pointer"
                >
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <span className="w-[54px] shrink-0 text-[11px] font-semibold tabular-nums text-[#C9B3E3]">
                      {event.timestampLabel}
                    </span>
                    <img
                      src={event.nodeIconUrl}
                      alt=""
                      className="h-4 w-4 shrink-0 rounded-full object-contain"
                    />
                    <span className="shrink-0 font-bold text-[#F8F1FF]">
                      {event.agentName}
                    </span>
                    <span className="truncate text-[#DECFF0]">
                      {event.description}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {event.isNew ? (
                      <span className="rounded bg-[#FFC247]/20 px-1 py-0.5 text-[9px] font-extrabold text-[#FFC247]">
                        NEW
                      </span>
                    ) : null}
                    <span
                      className={cn(
                        'hidden sm:inline-block rounded px-1.5 py-0.5 text-[9.5px] font-bold border',
                        statusStyle.bgClass,
                        statusStyle.textClass,
                        statusStyle.borderClass
                      )}
                    >
                      {event.status}
                    </span>
                  </div>
                </button>

                {expanded ? (
                  <div className="ml-2 mb-1.5 rounded-lg border border-[#B832D4]/30 bg-[#180726]/85 px-2.5 py-1.5 text-[11px] text-[#D7C4EB] space-y-0.5">
                    {event.details.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
