import { Cpu } from 'lucide-react';
import type { AttackRecord } from '@/features/history/types/history';

export interface AgentMemoryTabProps {
  attacks: AttackRecord[];
}

export function AgentMemoryTab({ attacks }: AgentMemoryTabProps) {
  const allFindings = attacks.flatMap((a) =>
    a.agentFindings.map((f) => ({ ...f, opponentName: a.opponentName, timestampLabel: a.timestampLabel }))
  );

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-5 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-4">
        <div className="flex items-center gap-2">
          <Cpu className="h-6 w-6 text-[#43C7D9]" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-[#F8F1FF]">Agent Memory Logs</h2>
            <p className="text-xs text-[#D3C0E6]">
              Chronological observations from Scout, Battle Tactician, Critic, and Chief Reviewer across all recorded raids.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {allFindings.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="flex items-start gap-3 rounded-xl border border-[#B832D4]/35 bg-[#1D092E]/90 p-3.5"
            >
              <img
                src={item.avatarUrl}
                alt={item.agentName}
                className="h-11 w-11 shrink-0 rounded-xl border border-[#FFC247]/50 object-cover shadow"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-[#FFC247]">{item.agentName}</p>
                    <span className="rounded bg-[#321344] px-2 py-0.5 text-[10px] font-semibold text-[#D3C0E6]">
                      {item.opponentName}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold tabular-nums text-[#B89FD4]">
                    {item.timestampLabel}
                  </span>
                </div>
                <p className="text-xs text-[#F8F1FF] leading-relaxed">{item.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
