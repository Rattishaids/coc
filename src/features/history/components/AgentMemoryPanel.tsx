import { CheckCircle2, Cpu } from 'lucide-react';
import type { AttackRecord } from '@/features/history/types/history';

export interface AgentMemoryPanelProps {
  findings: AttackRecord['agentFindings'];
}

export function AgentMemoryPanel({ findings }: AgentMemoryPanelProps) {
  return (
    <section
      aria-label="Agent Memory (From This Attack)"
      className="flex h-full flex-col rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3"
    >
      <div className="flex items-center gap-2 pb-1">
        <Cpu className="h-5 w-5 text-[#43C7D9]" aria-hidden="true" />
        <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
          Agent Memory (From This Attack)
        </h2>
      </div>

      <div className="space-y-2.5">
        {findings.map((item) => (
          <div
            key={item.id}
            className="flex items-start gap-3 rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-3"
          >
            <img
              src={item.avatarUrl}
              alt={item.agentName}
              className="h-10 w-10 shrink-0 rounded-lg border border-[#B832D4]/50 object-cover shadow"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-[#FFC247]">{item.agentName}</p>
                {item.verified ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#7AE0A6]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Verified</span>
                  </span>
                ) : null}
              </div>
              <p className="text-xs text-[#F8F1FF] leading-snug">{item.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
