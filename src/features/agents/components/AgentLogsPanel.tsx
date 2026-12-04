import * as React from 'react';
import { ChevronDown, FileText } from 'lucide-react';
import { EmptyState } from '@/components/ui/EmptyState';
import type {
  AgentExecutionLogEntry,
  AgentId,
  AgentLifecycleStatus,
  SpecializedAgent,
} from '@/features/agents/types/agents';
import {
  filterAgentLogs,
  getAgentStatusBadgeStyle,
} from '@/features/agents/utils/agentWorkflow';
import { cn } from '@/utils/cn';

const LOG_STATUS_OPTIONS: ReadonlyArray<'all' | AgentLifecycleStatus> = [
  'all',
  'Completed',
  'Processing',
  'Reviewed',
  'Approved',
  'Needs Revision',
  'Failed',
];

export interface AgentLogsPanelProps {
  logs: AgentExecutionLogEntry[];
  agents: SpecializedAgent[];
}

export function AgentLogsPanel({ logs, agents }: AgentLogsPanelProps) {
  const [agentFilter, setAgentFilter] = React.useState<'all' | AgentId>('all');
  const [statusFilter, setStatusFilter] = React.useState<
    'all' | AgentLifecycleStatus
  >('all');
  const [expandedLogIds, setExpandedLogIds] = React.useState<string[]>([]);

  const filteredLogs = filterAgentLogs(logs, agentFilter, statusFilter);

  const toggleLog = (id: string) => {
    setExpandedLogIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="agent-panel-agent-logs"
      role="tabpanel"
      aria-labelledby="agent-tab-agent-logs"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-[#F8F1FF]">
              Agent Execution Logs
            </h2>
            <p className="text-xs text-[#D3C0E6]">
              Task identifiers, start/completion timestamps, findings, and execution traces (Mock Data)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter logs by agent"
            value={agentFilter}
            onChange={(e) => setAgentFilter(e.target.value as 'all' | AgentId)}
            className="rounded-lg border border-[#B832D4]/45 bg-[#240B38] px-2.5 py-1.5 text-xs font-semibold text-[#F8F1FF] focus:border-[#FFC247] focus:outline-none cursor-pointer"
          >
            <option value="all">All Agents</option>
            {agents.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter logs by status"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'all' | AgentLifecycleStatus)
            }
            className="rounded-lg border border-[#B832D4]/45 bg-[#240B38] px-2.5 py-1.5 text-xs font-semibold text-[#F8F1FF] focus:border-[#FFC247] focus:outline-none cursor-pointer"
          >
            {LOG_STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status === 'all' ? 'All Statuses' : status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredLogs.length === 0 ? (
        <EmptyState
          title="No Matching Execution Logs"
          description="Adjust the agent or status filter above to inspect execution history."
          actionLabel="Reset Log Filters"
          onAction={() => {
            setAgentFilter('all');
            setStatusFilter('all');
          }}
        />
      ) : (
        <div className="space-y-2">
          {filteredLogs.map((log) => {
            const expanded = expandedLogIds.includes(log.id);
            const style = getAgentStatusBadgeStyle(log.status);
            return (
              <div
                key={log.id}
                className="rounded-xl border border-[#B832D4]/30 bg-[#1F0A32]/85 transition-colors hover:border-[#F06ACB]/50"
              >
                <button
                  type="button"
                  onClick={() => toggleLog(log.id)}
                  aria-expanded={expanded}
                  className="flex w-full flex-col gap-2 p-3 text-left sm:flex-row sm:items-center sm:justify-between cursor-pointer"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#321344] px-2 py-0.5 text-[10.5px] font-extrabold text-[#FFC247] tabular-nums">
                        {log.taskId}
                      </span>
                      <span className="text-sm font-bold text-[#F8F1FF]">
                        {log.agentName}
                      </span>
                      <span
                        className={cn(
                          'rounded px-2 py-0.5 text-[10px] font-bold border',
                          style.bgClass,
                          style.textClass,
                          style.borderClass
                        )}
                      >
                        {log.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#D7C4EB]">{log.findings}</p>
                    {log.errorMessage ? (
                      <p className="text-xs font-semibold text-[#F28C87]">
                        Error: {log.errorMessage}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex items-center gap-3 shrink-0 text-[11px] text-[#C9B3E3] tabular-nums">
                    <span>
                      {log.startedAt} → {log.completedAt}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform',
                        expanded && 'rotate-180 text-[#FFC247]'
                      )}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                {expanded ? (
                  <div className="border-t border-[#F8F1FF]/10 bg-[#160724]/85 px-3 py-2 text-xs text-[#D7C4EB] space-y-1 rounded-b-xl">
                    {log.traceDetails.map((line, idx) => (
                      <p key={idx}>{line}</p>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
