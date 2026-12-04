import { Calendar, Shield } from 'lucide-react';
import type { WarSettingsConfig } from '@/features/settings/types/settings';
import { cn } from '@/utils/cn';

export interface WarProtectionRulesProps {
  config: WarSettingsConfig;
  onChange: (patch: Partial<WarSettingsConfig>) => void;
}

export function WarProtectionRules({ config, onChange }: WarProtectionRulesProps) {
  return (
    <section
      aria-label="War Protection Rules"
      className="rounded-2xl border border-[#B832D4]/45 bg-gradient-to-b from-[#34124C]/94 via-[#260C3A]/96 to-[#1B092B]/98 p-4 shadow-[0_12px_28px_-8px_rgba(10,4,20,0.8)] space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-[#F8F1FF]/10">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
          <div>
            <h2 className="text-base font-bold text-[#F8F1FF] sm:text-lg">
              War Protection Rules
            </h2>
            <p className="text-xs text-[#D3C0E6]">Set when to avoid war attacks</p>
          </div>
        </div>

        {/* Enabled Toggle */}
        <button
          type="button"
          role="switch"
          aria-checked={config.protectionEnabled}
          onClick={() => onChange({ protectionEnabled: !config.protectionEnabled })}
          className={cn(
            'flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold transition-colors cursor-pointer',
            config.protectionEnabled
              ? 'bg-[#49B77A] text-[#190D29]'
              : 'bg-[#2A0E42] text-[#D3C0E6] border border-[#B832D4]/50'
          )}
        >
          <span>{config.protectionEnabled ? 'Enabled' : 'Disabled'}</span>
          <span
            className={cn(
              'h-3.5 w-3.5 rounded-full bg-[#F8F1FF] transition-transform',
              config.protectionEnabled ? 'translate-x-0.5' : '-translate-x-0.5'
            )}
          />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          {/* Protect Exam Week */}
          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={config.protectExamWeek}
              onChange={(e) => onChange({ protectExamWeek: e.target.checked })}
              className="h-4 w-4 rounded border-[#B832D4] bg-[#190D29] accent-[#FFC247] cursor-pointer"
            />
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#FFC247]" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold text-[#F8F1FF]">Protect during exam week</p>
                <p className="text-[11px] text-[#D3C0E6]">Auto-avoid wars during exams</p>
              </div>
            </div>
          </label>

          {/* Protect Projects */}
          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={config.protectProjects}
              onChange={(e) => onChange({ protectProjects: e.target.checked })}
              className="h-4 w-4 rounded border-[#B832D4] bg-[#190D29] accent-[#FFC247] cursor-pointer"
            />
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#43C7D9]" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold text-[#F8F1FF]">Protect during projects</p>
                <p className="text-[11px] text-[#D3C0E6]">Avoid wars during major projects</p>
              </div>
            </div>
          </label>

          {/* Minimum Heroes */}
          <div className="flex items-center justify-between rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFC247]/20 text-[#FFC247] font-bold">
                👑
              </span>
              <div>
                <p className="text-xs font-bold text-[#F8F1FF]">Minimum Heroes</p>
                <p className="text-[10.5px] text-[#D3C0E6]">Require at least {config.minimumHeroes} heroes</p>
              </div>
            </div>
            <input
              type="number"
              min={1}
              max={4}
              value={config.minimumHeroes}
              onChange={(e) => onChange({ minimumHeroes: Number(e.target.value) || 1 })}
              className="w-16 rounded-lg border border-[#B832D4]/55 bg-[#1B092B] px-2 py-1 text-xs font-bold text-[#FFC247] text-center"
            />
          </div>
        </div>

        {/* Protection Period & Date Range */}
        <div className="space-y-3 rounded-xl border border-[#B832D4]/30 bg-[#1D092E]/90 p-3">
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-[#D3C0E6]">Protection Period</label>
            <select
              value={config.protectionPeriod}
              onChange={(e) => onChange({ protectionPeriod: e.target.value })}
              className="w-full rounded-xl border border-[#B832D4]/55 bg-[#1B092B] px-3 py-1.5 text-xs font-semibold text-[#F8F1FF]"
            >
              <option value="Custom Range">Custom Range</option>
              <option value="Full Week">Full Week</option>
              <option value="Month View">Month View</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="block text-[10.5px] font-bold text-[#B89FD4]">Start Date</label>
              <div className="flex items-center gap-1 rounded-xl border border-[#B832D4]/55 bg-[#1B092B] px-2.5 py-1 text-xs font-semibold text-[#F8F1FF]">
                <Calendar className="h-3.5 w-3.5 text-[#FFC247] shrink-0" aria-hidden="true" />
                <input
                  type="date"
                  value={config.startDate}
                  onChange={(e) => onChange({ startDate: e.target.value })}
                  className="w-full bg-transparent text-[11px] text-[#F8F1FF] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-[10.5px] font-bold text-[#B89FD4]">End Date</label>
              <div className="flex items-center gap-1 rounded-xl border border-[#B832D4]/55 bg-[#1B092B] px-2.5 py-1 text-xs font-semibold text-[#F8F1FF]">
                <Calendar className="h-3.5 w-3.5 text-[#FFC247] shrink-0" aria-hidden="true" />
                <input
                  type="date"
                  value={config.endDate}
                  onChange={(e) => onChange({ endDate: e.target.value })}
                  className="w-full bg-transparent text-[11px] text-[#F8F1FF] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
