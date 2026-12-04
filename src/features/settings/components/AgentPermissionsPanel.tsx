import { ShieldCheck } from 'lucide-react';
import type { AgentPermissionItem } from '@/features/settings/types/settings';
import { cn } from '@/utils/cn';

export interface AgentPermissionsPanelProps {
  agents: AgentPermissionItem[];
  onToggleAgent: (id: string) => void;
}

export function AgentPermissionsPanel({ agents, onToggleAgent }: AgentPermissionsPanelProps) {
  return (
    <section
      aria-label="Agent Permissions"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-3"
    >
      <div className="flex items-center gap-2 pb-1">
        <ShieldCheck className="h-5 w-5 text-[#49B77A]" aria-hidden="true" />
        <div>
          <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
            Agent Permissions
          </h2>
          <p className="text-xs text-[#D3C0E6]">Control which agents can perform actions</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-3.5 text-center shadow"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#2A0E42] p-2 border border-[#FFC247]/30 shadow-inner">
              <img
                src={agent.avatarUrl}
                alt={agent.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <p className="text-xs font-bold text-[#F8F1FF] leading-snug">{agent.name}</p>

            <button
              type="button"
              role="switch"
              aria-checked={agent.enabled}
              onClick={() => onToggleAgent(agent.id)}
              aria-label={`Toggle permission for ${agent.name}`}
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none',
                agent.enabled ? 'bg-[#49B77A]' : 'bg-[#321344]'
              )}
            >
              <span
                className={cn(
                  'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out',
                  agent.enabled ? 'translate-x-5' : 'translate-x-0'
                )}
              />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
