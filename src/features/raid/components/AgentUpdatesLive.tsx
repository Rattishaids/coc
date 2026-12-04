import { Users } from 'lucide-react';
import type { LiveAgentUpdateItem } from '@/features/raid/types/raid';

export interface AgentUpdatesLiveProps {
  updates: LiveAgentUpdateItem[];
}

export function AgentUpdatesLive({ updates }: AgentUpdatesLiveProps) {
  return (
    <section
      aria-label="Agent Updates (Live)"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-3.5 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-2.5"
    >
      <div className="flex items-center gap-2 pb-1">
        <Users className="h-5 w-5 text-[#43C7D9]" aria-hidden="true" />
        <h2 className="text-base font-bold text-[#F8F1FF]">Agent Updates (Live)</h2>
      </div>

      <div className="space-y-2">
        {updates.map((item) => (
          <div
            key={item.id}
            className="flex items-start gap-2.5 rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/85 p-2.5"
          >
            <img
              src={item.avatarUrl}
              alt={item.agentName}
              className="h-8 w-8 shrink-0 rounded-lg border border-[#B832D4]/50 object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-[#FFC247] truncate">{item.agentName}</p>
                <span className="text-[10.5px] font-semibold tabular-nums text-[#D3C0E6] shrink-0">
                  {item.timestamp}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#F8F1FF] leading-snug">{item.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
